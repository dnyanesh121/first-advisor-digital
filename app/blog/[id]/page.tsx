import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { POSTS, ph } from "@/lib/data";
import { mktArt } from "@/lib/mktart";
import { escapeHtml, postCardHTML } from "@/lib/ui";
import { formatDate } from "@/lib/data";
import ArticleTools from "@/components/ArticleTools";

export function generateStaticParams() {
  return POSTS.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = POSTS.find((x) => x.id === Number(id));
  return { title: p ? `${p.title} – The Growth Journal` : "The Growth Journal", description: p?.excerpt };
}

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = POSTS.find((x) => x.id === Number(id));
  if (!p) notFound();
  const rel = [
    ...POSTS.filter((x) => x.id !== p.id && x.cat === p.cat),
    ...POSTS.filter((x) => x.id !== p.id && x.cat !== p.cat),
  ].slice(0, 3);
  return (
    <>
      <section className="p-hero p-hero--center">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/blog">Blog</a><span>/</span><a href={`/blog?cat=${encodeURIComponent(p.cat)}`}>{p.cat}</a></nav>
          <h1 className="h-big" style={{ maxWidth: "24ch", marginInline: "auto" }}>{p.title}</h1>
          <p className="mt-4" style={{ color: "var(--grey)", maxWidth: "60ch", marginInline: "auto" }}>{p.excerpt}</p>
          <p className="muted" style={{ fontSize: "12.5px" }}>{formatDate(p.date)} · {p.read} min read · First Advisors Digital team</p>
        </div>
      </section>
      <section className="sec">
        <div className="container art-wrap">
          <article>
            <div className="art-cover" dangerouslySetInnerHTML={{ __html: mktArt(p.art, p.id) }} />
            <div className="prose" dangerouslySetInnerHTML={{ __html: p.body.map((s, i) => `<h2 id="s${i + 1}">${escapeHtml(s[0])}</h2><p>${ph(s[1])}</p>`).join("") }} />
            <div className="share"><span>Share:</span><button type="button" className="chip" id="copyLink">Copy link</button><a className="chip" id="shWa" target="_blank" rel="noopener">WhatsApp</a><a className="chip" id="shIn" target="_blank" rel="noopener">LinkedIn</a></div>
          </article>
          <aside className="side">
            <div className="box"><h3>In this article</h3><ol className="toc" id="toc" dangerouslySetInnerHTML={{ __html: p.body.map((s, i) => `<li><a href="#s${i + 1}">${escapeHtml(s[0])}</a></li>`).join("") }} /></div>
            <div className="side-cta"><h3>Want this done for you?</h3><p>Get a free audit with three quick wins for your business.</p><a className="btn btn--white" href="/free-audit">Get My Free Audit</a></div>
          </aside>
        </div>
      </section>
      <section className="sec sec--grey">
        <div className="container">
          <div className="sec-head center"><h2 className="h-big grey">Keep reading</h2></div>
          <div className="grid-3" dangerouslySetInnerHTML={{ __html: rel.map((x, i) => postCardHTML(x, i)).join("") }} />
        </div>
      </section>
      <ArticleTools title={p.title} />
    </>
  );
}
