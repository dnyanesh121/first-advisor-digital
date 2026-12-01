import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SERVICES, PROCESS, CONFIG, getService, ph } from "@/lib/data";
import { icon, starsHTML } from "@/lib/art";
import { pageHeroHTML, trustHTML, featHTML, faqHTML, planFormHTML, testiHTML, platformsHTML, escapeHtml } from "@/lib/ui";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.key }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  return { title: s?.meta[0] || "Service – First Advisors Digital", description: s?.meta[1] };
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const label = s.long || s.name;
  const icons = ["search", "target", "chart", "pen", "link", "pin", "sparkle", "doc", "layers", "gear"];
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: pageHeroHTML({
        title: s.title.replace(/<\/?em>/g, ""), lead: escapeHtml(s.intro), art: s.art, seed: 7,
        crumbs: [["Services", "/services"], [escapeHtml(label)]],
        extra: `<div class="ctas"><a class="btn btn--red" href="#planForm">${escapeHtml(s.cta)}</a><button type="button" class="btn btn--outline" data-consult>Talk to a strategist</button></div>`,
      }) }} />
      <div className="container" dangerouslySetInnerHTML={{ __html: trustHTML() }} />

      <section className="sec">
        <div className="container">
          <div className="sec-head center"><h2 className="h-big h-red">What does our {label} include?</h2></div>
          <div dangerouslySetInnerHTML={{ __html: featHTML(s.included.map((x, i) => ({ t: x, icon: icons[i % icons.length] })), { red: true }) }} />
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 10 }}>
        <div className="container">
          <div className="sec-head center"><h2 className="h-big"><span className="h-under">Sound familiar?</span></h2></div>
          <div dangerouslySetInnerHTML={{ __html: featHTML(s.problem.map((p, i) => ({ t: p[0], d: p[1], icon: ["trendDown", "help", "clock"][i] }))) }} />
        </div>
      </section>

      <section className="quote-band">
        <div className="container">
          <h2>{s.intro.split(". ")[0].replace(/\.$/, "")}.</h2>
          <span className="tag">{CONFIG.hashtag}</span>
          <a className="btn btn--red" href="#planForm">Get A Plan</a>
        </div>
      </section>

      {s.packages && (
        <section className="sec sec--grey" id="pkgSec">
          <div className="container">
            <div className="sec-head center"><h2 className="h-big">Choose your <span className="h-red">package</span></h2><p className="lead">Every package includes a dedicated account manager and monthly analytics. Prices shown as placeholders until confirmed.</p></div>
            <div className="pkgs" dangerouslySetInnerHTML={{ __html: s.packages.map((p) =>
              `<article class="pkg${p.popular ? " pop" : ""}">${p.popular ? '<span class="badge">Most popular</span>' : ""}<h3>${escapeHtml(p.name)}</h3><p class="desc">${escapeHtml(p.desc)}</p><div class="price">${ph(p.price)}</div><ul>${p.items.map((x) => `<li>${icon("check")}${escapeHtml(x)}</li>`).join("")}</ul><a class="btn ${p.popular ? "btn--red" : "btn--outline"}" href="#planForm" data-pkg="${escapeHtml(p.name)}">Choose ${escapeHtml(p.name)}</a></article>`
            ).join("") }} />
          </div>
        </section>
      )}

      <section className="sec">
        <div className="container">
          <div className="sec-head center"><h2 className="h-big grey upper">Our 4-step process</h2></div>
          <div dangerouslySetInnerHTML={{ __html: featHTML(PROCESS, { four: true, red: true }) }} />
          <div className="sec-head center" style={{ margin: "60px 0 34px" }}><h2 className="h-big grey upper">Results we measure you on</h2></div>
          <div dangerouslySetInnerHTML={{ __html: featHTML(s.kpis.map((k, i) => ({ t: k, icon: ["chart", "trend", "target", "users"][i] })), { four: true }) }} />
          <div className="center-btn"><button type="button" className="btn btn--red" data-consult>Talk To Us</button></div>
        </div>
      </section>

      <div dangerouslySetInnerHTML={{ __html: testiHTML() }} />
      <div dangerouslySetInnerHTML={{ __html: platformsHTML({ cta: "Get Personalised Plan" }) }} />
      <div dangerouslySetInnerHTML={{ __html: faqHTML(s.faqs, "FAQs") }} />
      <div dangerouslySetInnerHTML={{ __html: planFormHTML({ title: `Get a Customised ${s.short || s.name} Plan`, msg: `I'd like help with ${label}.` }) }} />
    </>
  );
}
