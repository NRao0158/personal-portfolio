"""Portfolio API. Lists intentionally reset when this process restarts."""

from datetime import datetime, timezone
from pathlib import Path
import json
import hashlib
import secrets
from threading import Lock
from typing import Annotated
from uuid import UUID, uuid4

from fastapi import FastAPI, Header, HTTPException, Query, Response, status
from pydantic import BaseModel, ConfigDict, EmailStr, Field

app = FastAPI(
    title="Nihal Rao Portfolio API",
    version="1.1.0",
    description=(
        "Portfolio projects and visitor-owned inquiry CRUD. "
        "Inquiries are a classroom demo, are not emailed, and are not durable. "
        "Do not submit confidential information."
    ),
    docs_url="/api/docs",
    redoc_url=None,
    openapi_url="/api/openapi.json",
)


class Project(BaseModel):
    index: str
    descriptor: str
    metrics: list[dict]
    proofLine: list[str]
    caseStudy: dict
    demoNote: str | None = None
    slug: str
    title: str
    category: str
    summary: str
    stack: list[str]
    github: str
    demo: str | None = None
    disclaimer: str


class ProjectResults(BaseModel):
    total: int
    projects: list[Project]


class InquiryCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

    name: str = Field(min_length=1, max_length=80, description="Sender's name")
    email: EmailStr = Field(max_length=254, description="Sender's reply address")
    project_slug: str = Field(
        min_length=1, max_length=50, description="A known project slug"
    )
    message: str = Field(
        min_length=10, max_length=2000, description="A project question; demo only"
    )


class Inquiry(InquiryCreate):
    token_hash: str = Field(exclude=True)
    id: UUID
    created_at: datetime


class InquiryReceipt(BaseModel):
    edit_token: str | None = None
    id: UUID
    project_slug: str
    created_at: datetime
    status: str = "accepted"
    message: str = "Saved in temporary memory only. This demo does not send email."


class APIError(BaseModel):
    detail: str


# Real portfolio content has one source of truth. React loads it through the API.
projects: list[Project] = [
    Project(**item)
    for item in json.loads(
        (Path(__file__).parent / "data" / "projects.json").read_text(encoding="utf-8")
    )
]
inquiries: list[Inquiry] = []
inquiry_lock = Lock()
MAX_INQUIRIES = 500


@app.get("/api/projects", response_model=ProjectResults, tags=["Projects"])
def list_projects(
    q: Annotated[
        str | None,
        Query(
            min_length=1,
            max_length=100,
            pattern=r"\S",
            description="Case-insensitive title, category, summary, or skill search",
        ),
    ] = None,
    skill: Annotated[
        str | None,
        Query(
            min_length=1,
            max_length=50,
            pattern=r"\S",
            description="Case-insensitive exact technology name, e.g. Python",
        ),
    ] = None,
) -> ProjectResults:
    """Retrieve projects from the list; combine optional filters with AND. No matches returns 200 and an empty list; invalid parameters return 422."""
    results = projects
    if q is not None:
        term = q.strip().casefold()
        results = [
            p
            for p in results
            if term in " ".join([p.title, p.category, p.summary, *p.stack]).casefold()
        ]
    if skill is not None:
        term = skill.strip().casefold()
        results = [
            p for p in results if any(term == item.casefold() for item in p.stack)
        ]
    return ProjectResults(total=len(results), projects=results)


@app.get(
    "/api/projects/{slug}",
    response_model=Project,
    responses={404: {"model": APIError, "description": "Unknown project slug"}},
    tags=["Projects"],
)
def get_project(slug: str) -> Project:
    """Find one project in the list by its slug (sentinel, interceptiq, or focusmate)."""
    for project in projects:
        if project.slug == slug:
            return project
    raise HTTPException(status_code=404, detail="Project not found")


@app.post(
    "/api/inquiries",
    response_model=InquiryReceipt,
    status_code=status.HTTP_201_CREATED,
    responses={
        404: {"model": APIError, "description": "Unknown project slug"},
        503: {"model": APIError, "description": "Temporary inquiry list is full"},
    },
    tags=["Inquiries"],
)
def create_inquiry(submission: InquiryCreate, response: Response) -> InquiryReceipt:
    """Validate a project inquiry and append an Inquiry object to the in-memory list. Invalid JSON fields return 422. This does not send email."""
    get_project(submission.project_slug)
    with inquiry_lock:
        if len(inquiries) >= MAX_INQUIRIES:
            raise HTTPException(
                status_code=503,
                detail="Demo inquiry capacity reached; please use the portfolio email link",
            )
        token = secrets.token_urlsafe(32)
        inquiry = Inquiry(
            **submission.model_dump(),
            id=uuid4(),
            created_at=datetime.now(timezone.utc),
            token_hash=hashlib.sha256(token.encode()).hexdigest(),
        )
        inquiries.append(inquiry)
    response.headers["Cache-Control"] = "no-store"
    return InquiryReceipt(
        id=inquiry.id,
        project_slug=inquiry.project_slug,
        created_at=inquiry.created_at,
        edit_token=token,
    )


def owned_inquiry(inquiry_id: UUID, authorization: str | None) -> tuple[int, Inquiry]:
    """Require the unguessable edit token returned only to the creating visitor."""
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=401, detail="Your inquiry edit token is required"
        )
    digest = hashlib.sha256(authorization[7:].encode()).hexdigest()
    for index, inquiry in enumerate(inquiries):
        if inquiry.id == inquiry_id:
            if not secrets.compare_digest(digest, inquiry.token_hash):
                raise HTTPException(
                    status_code=403, detail="This inquiry belongs to another visitor"
                )
            return index, inquiry
    raise HTTPException(
        status_code=404,
        detail="This temporary inquiry has expired or was deleted. Submit a new inquiry.",
    )


@app.put(
    "/api/inquiries/{inquiry_id}",
    response_model=InquiryReceipt,
    tags=["Inquiries"],
    responses={code: {"model": APIError} for code in (401, 403, 404)},
)
def update_inquiry(
    inquiry_id: UUID,
    submission: InquiryCreate,
    response: Response,
    authorization: Annotated[str | None, Header()] = None,
) -> InquiryReceipt:
    """Update a visitor's own inquiry. Requires its Bearer edit token; invalid fields return 422."""
    with inquiry_lock:
        index, previous = owned_inquiry(inquiry_id, authorization)
        get_project(submission.project_slug)
        updated = Inquiry(
            **submission.model_dump(),
            id=previous.id,
            created_at=previous.created_at,
            token_hash=previous.token_hash,
        )
        inquiries[index] = updated
    response.headers["Cache-Control"] = "no-store"
    return InquiryReceipt(
        id=updated.id,
        project_slug=updated.project_slug,
        created_at=updated.created_at,
        status="updated",
    )


@app.delete(
    "/api/inquiries/{inquiry_id}",
    status_code=204,
    response_class=Response,
    tags=["Inquiries"],
    responses={code: {"model": APIError} for code in (401, 403, 404)},
)
def delete_inquiry(
    inquiry_id: UUID, authorization: Annotated[str | None, Header()] = None
) -> Response:
    """Delete only the inquiry identified by its UUID and the creating visitor's Bearer token."""
    with inquiry_lock:
        index, _ = owned_inquiry(inquiry_id, authorization)
        inquiries.pop(index)
    return Response(status_code=204, headers={"Cache-Control": "no-store"})
