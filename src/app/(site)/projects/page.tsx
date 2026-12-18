import type { Metadata } from "next";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Projects",
  description: "CTF writeups, forensics case studies and web pentest work by Tuna Gökgöz.",
};

export default function Page() {
  return (
    <div className="k-page">
      <section className="k-list-hero">
        <div className="k-eyebrow">
          <b>[</b> 01 // today&apos;s board <b>]</b>
        </div>
        <h1 className="k-plain-title">Fresh from the board</h1>
        <p className="k-lead">
          CTF writeups, forensics labs and pentest receipts — cut to order, served cold.
        </p>
      </section>
      <ProjectsClient />
    </div>
  );
}
