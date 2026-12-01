import { POSTS, BLOG_CATS } from "@/lib/data";
import { postCardHTML, pageHeroHTML } from "@/lib/ui";
import Filters from "@/components/Filters";

export default function BlogPage() {
  const sorted = [...POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: pageHeroHTML({
        title: 'The Growth <span class="h-red">Journal</span>',
        lead: "Practical guides on SEO, ads, social media and websites, written by people who run campaigns every day.",
        crumbs: [["Blog"]], center: true,
      }) }} />
      <section className="sec">
        <div className="container">
          <div className="chips" id="cats" role="group" aria-label="Filter by category"
            dangerouslySetInnerHTML={{ __html: ["All", ...BLOG_CATS].map((c) => `<button type="button" class="chip" data-cat="${c}" aria-pressed="${c === "All"}">${c}</button>`).join("") }} />
          <div style={{ maxWidth: 360, margin: "-10px auto 30px" }}><label className="sr-only" htmlFor="q">Search articles</label><input className="input" id="q" type="search" placeholder="Search articles" /></div>
          <div className="grid-3" id="posts" aria-live="polite"
            dangerouslySetInnerHTML={{ __html: sorted.map((p, i) => `<div data-cat="${p.cat}">${postCardHTML(p, i)}</div>`).join("") }} />
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="nl">
            <div><h3>Get one actionable marketing tip <span className="h-red">every week</span></h3><p className="muted" style={{ margin: "6px 0 0" }}>In your inbox. Unsubscribe any time.</p></div>
            <form data-validate data-success-title="Subscribed" data-success="Your first tip arrives next week."><div className="field"><label className="sr-only" htmlFor="nl2">Email</label><input className="input" id="nl2" type="email" required placeholder="Your email address" /></div><button className="btn btn--red" type="submit">Subscribe</button></form>
          </div>
        </div>
      </section>
      <Filters chipSelector="#cats .chip" itemSelector="#posts > div" attr="cat" />
    </>
  );
}
