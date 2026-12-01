import { PERKS, ROLES, CONFIG, mail, escapeHtml } from "@/lib/data";
import { icon } from "@/lib/art";
import { pageHeroHTML, featHTML } from "@/lib/ui";

export default function CareersPage() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: pageHeroHTML({
        title: "Build brands. Build your career.",
        lead: "We’re a team of curious marketers, designers and developers who love seeing ideas turn into results. If you like learning fast, owning outcomes and working with brands you’ll be proud of, you’ll fit right in.",
        crumbs: [["Careers"]], art: "team", seed: 6,
        extra: '<div class="ctas"><a class="btn btn--red" href="#roles">See Open Roles</a></div>',
      }) }} />
      <section className="sec sec--grey">
        <div className="container">
          <div className="sec-head center"><h2 className="h-big grey">Why work with us</h2></div>
          <div dangerouslySetInnerHTML={{ __html: featHTML(PERKS, { red: true }) }} />
        </div>
      </section>
      <section className="sec" id="roles">
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="sec-head center"><h2 className="h-big h-red">Open roles</h2><p className="lead">Based in Mumbai, with flexible / hybrid options.</p></div>
          <div dangerouslySetInnerHTML={{ __html: ROLES.map((r) => `<article class="role"><span class="ic">${icon(r.icon)}</span><div><h3>${escapeHtml(r.t)}</h3><div class="meta">${escapeHtml(r.team)} · ${escapeHtml(r.type)} · Mumbai / Hybrid</div></div><button type="button" class="btn btn--red btn--sm" data-job="${escapeHtml(r.t)}">Apply</button></article>`).join("") }} />
          <p className="center mt-8" style={{ fontSize: "13.5px", color: "var(--grey)" }} dangerouslySetInnerHTML={{ __html: `Don't see your role? Send your CV and portfolio to ${mail(CONFIG.careersEmail)} or <a class="link-red" href="#" data-job="General application">apply here</a>.` }} />
        </div>
      </section>
    </>
  );
}
