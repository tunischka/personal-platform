import { notFound } from "next/navigation";
import Link from "next/link";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import PDF from "@/components/PDF";
import { projects } from "@/data/projects";
import { getTagLabel } from "@/content/tags";

export const runtime = "nodejs";

const ROOT = path.join(process.cwd(), "src", "content", "projects");

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const file = path.join(ROOT, `${slug}.mdx`);
  if (!fs.existsSync(file)) return notFound();

  const src = fs.readFileSync(file, "utf8");
  const { content, data } = matter(src);
  const meta = projects.find((p) => p.href === `/projects/${slug}`);

  const mdx = await MDXRemote({
    source: content,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
      },
    },
    components: { PDF },
  });

  return (
    <article className="k-article k-page">
      <Link className="k-back" href="/projects">
        ← back to the board
      </Link>
      <div className="k-eyebrow">
        <b>[</b> writeup // case study <b>]</b>
      </div>
      <h1 className="k-article-title">{(data as { title?: string }).title ?? meta?.title ?? slug}</h1>
      {meta && (
        <div className="k-tagrow">
          {meta.tags.map((t) => (
            <span className="k-tag" key={t}>{getTagLabel(t)}</span>
          ))}
        </div>
      )}
      <div className="k-prose">{mdx}</div>
    </article>
  );
}
