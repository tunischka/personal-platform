import Link from "next/link";
import ProjectBoard from "@/components/kitchen/ProjectBoard";
import {
  OnigiriSticker,
  SushiSticker,
  TomatoSticker,
  TamagoSticker,
  TakoyakiSticker,
  BowlSticker,
} from "@/components/kitchen/FoodStickers";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <div className="k-page">
      <section className="k-hero">
        <OnigiriSticker className="s-onigiri" />
        <SushiSticker className="s-sushi" />

        <div className="k-eyebrow">
          <b>[</b> cybersecurity · ctf · forensics <b>]</b> — cut fresh daily · sashimi grade
        </div>
        <h1 className="k-name">
          <span className="tuna-line">
            <span className="tuna-cut">
              <span className="meat">Tuna</span>
            </span>
            <span className="catch-tag">
              catch of the day
              <br />
              <b>net 1 dev</b>
            </span>
          </span>
          <em>Gökgöz</em>
        </h1>
        <p className="k-lead">
          Cybersecurity enthusiast working on web exploitation, network forensics and CTF writeups.
          MIS student at Boğaziçi; everything on this site is prepared to order — no filler, just the good cuts.
        </p>
        <div className="k-links">
          <Link href="#projects">the board ↓</Link>
          <Link href="/cv">cv ↗</Link>
          <a href="https://github.com/tunischka" target="_blank" rel="noopener noreferrer">github ↗</a>
          <a href="mailto:tunagokgoz19@gmail.com">mail ↗</a>
        </div>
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
