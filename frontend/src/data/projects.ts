export type Metric = {
  value: string;
  label: string;
  detail?: string;
};

export type CaseStudySection = {
  title: string;
  body?: string[];
  items?: { title: string; body: string }[];
};

export type Project = {
  slug: "sentinel" | "interceptiq" | "focusmate";
  index: string;
  title: string;
  category: string;
  descriptor: string;
  summary: string;
  metrics: Metric[];
  stack: string[];
  proofLine: string[];
  github: string;
  demo?: string;
  demoNote?: string;
  disclaimer: string;
  caseStudy: {
    eyebrow: string;
    headline: string;
    intro: string[];
    sections: CaseStudySection[];
  };
};
