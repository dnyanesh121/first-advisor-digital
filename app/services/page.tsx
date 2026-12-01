import { SERVICES, PROCESS } from "@/lib/data";
import { svcCardHTML, featHTML, trustHTML, ctaBandHTML, platformsHTML, pageHeroHTML } from "@/lib/ui";

export default function ServicesPage() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: pageHeroHTML({
        title: "Everything your brand needs to grow online, under one roof",
        lead: "Most businesses juggle a freelancer for social, another for ads and a developer who never replies. We bring strategy, creative, tech and media together, so every channel pushes toward the same goal.",
        crumbs: [["Services"]], art: "growth", seed: 4,
        extra: '<div class="ctas"><a class="btn btn--red" href="/free-audit">Get a Free Growth Audit</a><button type="button" class="btn btn--outline" data-consult>Talk to us</button></div>',
      }) }} />
      <div className="container" dangerouslySetInnerHTML={{ __html: trustHTML() }} />
      <section className="sec">
        <div className="container">
          <div className="sec-head center"><h2 className="h-big h-red">Our services</h2><p className="lead">Pick one channel or let us run the full funnel. Either way, one team owns the result.</p></div>
          <div className="grid-3" dangerouslySetInnerHTML={{ __html: SERVICES.map((s, i) => svcCardHTML(s, i)).join("") }} />
        </div>
      </section>
      <section className="sec sec--grey">
        <div className="container">
          <div className="sec-head center"><h2 className="h-big grey upper">Our 4-step process</h2></div>
          <div dangerouslySetInnerHTML={{ __html: featHTML(PROCESS, { red: true, four: true }) }} />
        </div>
      </section>
      <div dangerouslySetInnerHTML={{ __html: ctaBandHTML({ title: "Not sure where to start?", text: "Get a free audit of your website, ads and social, with three quick wins you can use even if you don't hire us.", cta: "Get My Free Audit", href: "/free-audit", art: "audit" }) }} />
      <div dangerouslySetInnerHTML={{ __html: platformsHTML() }} />
    </>
  );
}
