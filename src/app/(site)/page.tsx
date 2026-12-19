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

const cvHref = "/cv/cv-latest.pdf";

export default function Home() {
  return (
    <div className="k-page">
      <section className="k-hero-grid">
        <div>
          <h1 className="k-name">
            <span className="tuna-line">
              <span className="tuna-cut">
                <span className="meat">Tuna</span>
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
            <Link className="k-btn k-btn-pri" href="/cv">read the cv ↗</Link>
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
              </div>
            </div>
            <div className="rec-rule" />
            <p className="rec-summary">
              Management Information Systems student at Boğaziçi University with a background in QA testing,
              data analysis, and cybersecurity. A proactive learner who balances technical skills with a
              high-pressure work ethic gained from professional kitchen environments and team-based projects.
              Focused on practical problem-solving and adaptable to international work environments.
            </p>
            <div className="rec-foot">
              <span className="stamp">served warm</span>
              <a href={cvHref} target="_blank" rel="noopener noreferrer">full recipe → cv ↗</a>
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
        </div>
        <ProjectBoard items={projects} />
      </section>
    </div>
  );
}
