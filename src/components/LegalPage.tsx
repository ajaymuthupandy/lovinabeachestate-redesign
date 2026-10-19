import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import legal from "@/lib/legal.json";

export type Slug = keyof typeof legal;
type Block = [string, string];

export function legalMetadata(slug: Slug): Metadata {
  const page = legal[slug];
  return { title: `${page.title} | Lovina Beach Estate Bali`, alternates: { canonical: `/${slug}` } };
}

type Item = { kind: "text"; tag: string; text: string } | { kind: "list"; items: string[] };

/** Groups consecutive list items so they render inside one <ul>. */
function group(blocks: Block[]) {
  const out: Item[] = [];
  for (const [tag, text] of blocks) {
    const last = out[out.length - 1];
    if (tag === "li") {
      if (last?.kind === "list") last.items.push(text);
      else out.push({ kind: "list", items: [text] });
    } else out.push({ kind: "text", tag, text });
  }
  return out;
}

export default function LegalPage({ slug }: { slug: Slug }) {
  const page = legal[slug];
  const items = group(page.blocks as Block[]);

  return (
    <>
      <Header home={false} />
      <main className="legal">
        <div className="legal__inner wrap">
          <h1>{page.title}</h1>
          <div className="legal__body">
            {items.map((b, i) => {
              if (b.kind === "list")
                return (
                  <ul key={i} className="ticks">
                    {b.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                );
              if (b.tag === "h2") return <h2 key={i}>{b.text}</h2>;
              if (b.tag === "h3") return <h3 key={i}>{b.text}</h3>;
              return <p key={i}>{b.text}</p>;
            })}
          </div>
          {slug === "partners" && (
            <Link href="/#enquire" className="btn btn--gold legal__cta">
              Send a partner enquiry
            </Link>
          )}
        </div>
      </main>
      <div className="finale finale--plain">
        <Footer home={false} />
      </div>
      <Reveal />
    </>
  );
}
