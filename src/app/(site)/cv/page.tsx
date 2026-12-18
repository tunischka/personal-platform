import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CV",
  description: "Curriculum vitae of Tuna Gökgöz — one page, no buzzwords.",
};

const cvHref = "/cv/cv-latest.pdf";

export default function CVPage() {
  return (
    <div className="k-page">
      <section className="k-list-hero">
        <div className="k-eyebrow">
          <b>[</b> curriculum vitae <b>]</b>
        </div>
        <h1 className="k-plain-title">Curriculum Vitae</h1>
        <p className="k-lead">
          One page, no buzzwords: education, labs and the tools I actually use.
        </p>
        <div className="k-ctas">
          <a className="k-btn k-btn-pri" href={cvHref} target="_blank" rel="noopener noreferrer">
            download pdf ↓
          </a>
        </div>
      </section>

      <div className="k-cv-frame">
        <iframe src={`${cvHref}#view=FitH`} title="Tuna Gökgöz Curriculum Vitae" />
      </div>
    </div>
  );
}
