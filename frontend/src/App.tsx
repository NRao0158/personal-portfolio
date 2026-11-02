import Home from "@/pages/Home";
import { portfolioPath, withBase } from "@/lib/paths";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CaseStudyRoute } from "@/components/CaseStudyRoute";

export default function App() {
  const path = portfolioPath(window.location.pathname);
  const match = path?.match(/^\/projects\/([^/]+)\/?$/);
  const slug = match?.[1];
  const isHome = path === "/";

  return (
    <>
      <a href="#main-content" className="skip-link focus-ring">
        Skip to content
      </a>

      <Navbar />

      {isHome ? (
        <Home />
      ) : slug ? (
        <CaseStudyRoute slug={slug} />
      ) : (
        <main
          id="main-content"
          className="site-container min-h-[65vh] py-40"
        >
          <p className="section-kicker">404 / NOT FOUND</p>

          <h1 className="mt-6 text-5xl font-semibold">
            Page not found.
          </h1>

          <p className="mt-6 text-[var(--text-secondary)]">
            This page isn’t part of the portfolio.
          </p>

          <a href={withBase("/")} className="button-primary focus-ring mt-9">
            Back to homepage →
          </a>
        </main>
      )}

      <Footer />
    </>
  );
}
