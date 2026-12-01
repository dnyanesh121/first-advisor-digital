import { CONFIG, NEEDS, BUDGETS, INDUSTRIES, ph } from "@/lib/data";
import { icon } from "@/lib/art";
import { pageHeroHTML, trustHTML, featHTML, escapeHtml } from "@/lib/ui";

const gets = [
  { t: "Website health score", d: "Speed, SEO and conversion health, scored and explained.", icon: "gauge" },
  { t: "Competitor comparison", d: "Who's beating you on Google, and why.", icon: "compare" },
  { t: "Ad account review", d: "If you're running ads: wasted spend and quick fixes.", icon: "target" },
  { t: "Social media benchmark", d: "How your social presence compares with your industry.", icon: "thumbs" },
  { t: "30-minute strategy call", d: "A senior strategist walks you through every finding.", icon: "phone" },
  { t: "Three quick wins", d: "Changes you can make this week, even if you don't hire us.", icon: "bolt" },
];

export default function AuditPage() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: pageHeroHTML({
        title: "Get your free digital growth audit",
        lead: "A personalised review of your website, SEO, ads and social, with a clear action plan.",
        crumbs: [["Free Growth Audit"]], art: "audit", seed: 2,
        extra: `<span class="worth">${icon("award")}<span>Worth ${ph(CONFIG.auditWorth)}, free for a limited number of businesses each month.</span></span>`,
      }) }} />
      <div className="container" dangerouslySetInnerHTML={{ __html: trustHTML() }} />
      <section className="sec">
        <div className="container">
          <div className="sec-head center"><h2 className="h-big h-red">What you&apos;ll get</h2></div>
          <div dangerouslySetInnerHTML={{ __html: featHTML(gets, { red: true }) }} />
        </div>
      </section>
      <section className="sec sec--grey" id="auditSec">
        <div className="container two-col">
          <div>
            <h2 className="h-big">How it <span className="h-red">works</span></h2>
            <ol className="steps mt-6">
              <li><div><b>Submit the form</b><span>2 minutes</span></div></li>
              <li><div><b>Our team analyses your digital presence</b><span>48 hours</span></div></li>
              <li><div><b>Strategy call</b><span>We walk you through findings and recommendations</span></div></li>
            </ol>
            <p className="muted mt-6" style={{ fontSize: 13 }}>No spam, no obligation. We reply within one working day.</p>
          </div>
          <div className="box">
            <h3>Claim your <span className="h-red">free audit</span></h3>
            <p className="lead-s">The more you tell us, the more useful the audit.</p>
            <form className="f-grid f-grid--2" id="auditForm" data-validate data-success-title="Thank you" data-success="Your audit request is in. A growth strategist will call you within one working day to confirm details.">
              <div className="field"><label htmlFor="au-name">Name*</label><input className="input" id="au-name" name="name" required autoComplete="name" /></div>
              <div className="field"><label htmlFor="au-co">Company Name*</label><input className="input" id="au-co" required autoComplete="organization" /></div>
              <div className="field"><label htmlFor="au-email">Business Email*</label><input className="input" id="au-email" type="email" required autoComplete="email" /></div>
              <div className="field"><label htmlFor="au-phone">Phone / WhatsApp*</label><input className="input" id="au-phone" data-phone required autoComplete="tel" /></div>
              <div className="field"><label htmlFor="au-web">Website URL*</label><input className="input" id="au-web" data-url required placeholder="yourbrand.com" /></div>
              <div className="field"><label htmlFor="au-ind">Industry*</label><select className="select" id="au-ind" required><option value="">Select one...</option>{INDUSTRIES.map((i) => <option key={i}>{i}</option>)}</select></div>
              <div className="field full"><label id="au-svc-l">Services interested in*</label><div className="chk-grid" id="auSvc" role="group" aria-labelledby="au-svc-l">{NEEDS.map((n) => <label className="check" key={n}><input type="checkbox" /> {n}</label>)}</div></div>
              <div className="field full"><label htmlFor="au-budget">Monthly Budget*</label><select className="select" id="au-budget" required><option value="">Select one...</option>{BUDGETS.map((b) => <option key={b}>{b}</option>)}</select></div>
              <div className="field full"><label htmlFor="au-chal">Biggest marketing challenge</label><textarea className="textarea" id="au-chal" data-min="10" placeholder="e.g. Our ads bring leads but very few convert into sales." /></div>
              <label className="check full"><input type="checkbox" required /> I agree to be contacted about my audit by call, email or WhatsApp.</label>
              <div className="full submit-c"><button className="btn btn--red" type="submit">Claim My Free Audit</button></div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
