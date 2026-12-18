import type { Metadata } from "next";
import Link from "next/link";
import ProjectBoard from "@/components/kitchen/ProjectBoard";
import {
  OnigiriSticker,
  TomatoSticker,
  TamagoSticker,
  TakoyakiSticker,
  BowlSticker,
} from "@/components/kitchen/FoodStickers";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "CV",
  description: "Curriculum vitae of Tuna Gökgöz — education, focus, projects and skills.",
};

const cvHref = "/cv/cv-latest.pdf";

export default function CVPage() {
  return (
    <div className="k-page">
      <section className="k-hero-grid">
        <div>
          <div className="k-eyebrow">
            <b>[</b> chef&apos;s profile // curriculum vitae <b>]</b>
          </div>
          <h1 className="k-name">
            <span className="tuna-line">
              <span className="tuna-cut">
                <span className="meat">Tuna</span>
              </span>
              <span className="catch-tag">
                CV · 2026
                <br />
                <b>1 page</b>
              </span>
            </span>
            <em>Gökgöz</em>
          </h1>
          <p className="k-lead">
            MIS student focused on web application security and practical pentesting.
            I publish concise CTF walkthroughs and build small labs to strengthen fundamentals
            (web-exploitation, privilege escalation, network forensics).
          </p>
          <div className="k-contact">
            <a href="https://github.com/tunischka" target="_blank" rel="noopener noreferrer">github ↗</a>
            <a href="https://www.linkedin.com/in/tuna-g%C3%B6kg%C3%B6z/" target="_blank" rel="noopener noreferrer">linkedin ↗</a>
            <a href="mailto:tunagokgoz19@gmail.com">mail ↗</a>
          </div>
          <div className="k-ctas">
            <a className="k-btn k-btn-pri" href={cvHref} target="_blank" rel="noopener noreferrer">download pdf ↓</a>
            <Link className="k-btn" href="#projects">see the board ↓</Link>
          </div>
        </div>

        <aside className="recipe-wrap" aria-label="Recipe card">
          <div className="recipe-card">
            <OnigiriSticker className="rec-sticker" />
            <div className="rec-head">
              <span>Recipe card</span>
              <span>N° 01</span>
            </div>
            <div className="rec-who">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="rec-avatar" src="/images/avatar.jpeg" alt="Tuna Gökgöz" />
              <div>
                <span className="rec-role">chef&apos;s profile</span>
                <span className="rec-sub">1 serving · served warm</span>
              </div>
            </div>
            <div className="rec-rule" />
            <div className="rec-sec">Ingredients</div>
            <div className="ing"><span>web exploitation</span><span className="leader" /><span className="amt">2 cups</span></div>
            <div className="ing"><span>network forensics</span><span className="leader" /><span className="amt">1 tbsp</span></div>
            <div className="ing"><span>CTF writeups</span><span className="leader" /><span className="amt">to taste</span></div>
            <div className="ing"><span>MIS @ Boğaziçi</span><span className="leader" /><span className="amt">1 leaf</span></div>
            <div className="rec-sec" style={{ marginTop: 12 }}>Method</div>
            <p className="rec-method">
              recon → exploit → report → serve warm.
              <br />
              <span>no filler. no overbaking.</span>
            </p>
            <div className="rec-foot">
              <span className="stamp">served warm</span>
              <Link href="/projects">full recipe → projects ↗</Link>
            </div>
          </div>
        </aside>
      </section>

      <section id="projects" className="k-section">
        <TomatoSticker className="s-tomato" />
        <TamagoSticker className="s-tamago" />
        <TakoyakiSticker className="s-takoyaki" />
        <BowlSticker className="s-bowl" />

        <div className="k-sec-top">
          <span className="label">[ 01 // today&apos;s board ]</span>
          <span className="count">{projects.length} pieces · cut to order</span>
        </div>
        <ProjectBoard items={projects} />
      </section>
    </div>
  );
}
