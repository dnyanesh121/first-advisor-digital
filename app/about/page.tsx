import { CONFIG, VALUES, LEADERS, MILESTONES, ph, escapeHtml } from "@/lib/data";
import { mktArt } from "@/lib/mktart";
import { featHTML, ctaBandHTML } from "@/lib/ui";

export default function AboutPage() {
  return (
    <>
      <div className="banner" role="img" aria-label="Illustration of the First Advisors Digital team"
        dangerouslySetInnerHTML={{ __html: mktArt("team", 2).replace('preserveAspectRatio="xMidYMid slice"', 'preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%"') }} />
      <section className="sec we" style={{ paddingTop: 30 }}>
        <div className="container">
          <h2>We</h2>
          <p dangerouslySetInnerHTML={{ __html: `${escapeHtml(CONFIG.brand)} started in ${ph(CONFIG.founded)} with a simple frustration: businesses were spending more on marketing every year and understanding less about what it delivered.` }} />
          <p>Agencies sent pretty reports full of likes and impressions, while founders still wondered where their leads came from. We set out to build a different kind of agency, one that talks in enquiries, sales and ROI, and treats every client budget like our own.</p>
          <p dangerouslySetInnerHTML={{ __html: `Today our team of ${ph("[X]")} strategists, creatives and developers works with ${ph("[X]")}+ brands across India and abroad.` }} />
        </div>
      </section>
      <section className="vision">
        <div className="container">
          <div><h2>Our Mission</h2><p>To make world-class digital marketing accessible, transparent and accountable for every growing business.</p></div>
          <div><h2>Our Vision</h2><p>To be India&apos;s most trusted growth partner for ambitious brands.</p></div>
        </div>
      </section>
      <section className="sec">
        <div className="container">
          <div className="sec-head center"><h2 className="h-big grey">Our values</h2></div>
          <div dangerouslySetInnerHTML={{ __html: featHTML(VALUES, { red: true, four: true }) }} />
        </div>
      </section>
      <section className="leaders-sec">
        <div className="container">
          <h2>Leaders</h2>
          <p>At First Advisors Digital, strategists, creatives and developers work as one team, led by people who have run campaigns themselves.</p>
          <div dangerouslySetInnerHTML={{ __html: LEADERS.map((l) => `<div class="leader"><div class="ph-box" aria-hidden="true">${l.ini}</div><div class="txt"><b>${ph(l.name)}</b><span class="lr-role">${escapeHtml(l.role)}</span><p>${ph(l.bio)}</p></div></div>`).join("") }} />
        </div>
      </section>
      <section className="sec">
        <div className="container">
          <div className="sec-head center"><h2 className="h-big grey">Our milestones</h2></div>
          <ol className="miles" dangerouslySetInnerHTML={{ __html: MILESTONES.map((m) => `<li><i></i><b>${ph(m.y)}</b><span>${ph(m.t)}</span></li>`).join("") }} />
        </div>
      </section>
      <div dangerouslySetInnerHTML={{ __html: ctaBandHTML({ title: "Want to work with a team that cares about your numbers?", text: "Tell us about your goals and we will show you how we would measure success.", cta: "Let's Talk", href: "/contact", art: "social" }) }} />
    </>
  );
}
