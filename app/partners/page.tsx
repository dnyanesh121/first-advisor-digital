import { PARTNER_FOR, PARTNER_PLANS, PARTNER_WHY, CONFIG, ph, escapeHtml, mail } from "@/lib/data";
import { pageHeroHTML, featHTML } from "@/lib/ui";

export default function PartnersPage() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: pageHeroHTML({
        title: "You grow, we grow. Together.",
        lead: "Join the First Advisors Partner Programme and earn recurring income by referring clients or reselling our services under your own brand.",
        crumbs: [["Become a Partner"]], art: "partner", seed: 3,
        extra: '<div class="ctas"><a class="btn btn--red" href="#apply">Apply as Partner</a></div>',
      }) }} />
      <section className="sec">
        <div className="container">
          <div className="sec-head center"><h2 className="h-big h-red">Who it&apos;s for</h2></div>
          <div dangerouslySetInnerHTML={{ __html: featHTML(PARTNER_FOR, { red: true }) }} />
        </div>
      </section>
      <section className="sec sec--grey">
        <div className="container">
          <div className="sec-head center"><h2 className="h-big">Partner options</h2></div>
          <table className="plan-tbl"><thead><tr><th scope="col">Plan</th><th scope="col">How it works</th><th scope="col">You earn</th></tr></thead>
            <tbody dangerouslySetInnerHTML={{ __html: PARTNER_PLANS.map((p) => `<tr><td>${escapeHtml(p.name)}</td><td>${escapeHtml(p.how)}</td><td>${ph(p.earn)}</td></tr>`).join("") }} />
          </table>
        </div>
      </section>
      <section className="sec">
        <div className="container">
          <div className="sec-head center"><h2 className="h-big grey upper">Why partner with us</h2></div>
          <div dangerouslySetInnerHTML={{ __html: featHTML(PARTNER_WHY) }} />
        </div>
      </section>
      <section className="sec sec--band" id="apply">
        <div className="container two-col">
          <div>
            <h2 className="h-big">How to <span className="h-red">join</span></h2>
            <ol className="steps mt-6">
              <li><div><b>Fill the partner application</b><span>Takes about 2 minutes.</span></div></li>
              <li><div><b>Quick onboarding call</b><span>We understand your clients and agree the right plan.</span></div></li>
              <li><div><b>Get your partner kit and start earning</b><span>Sales deck, proposals, case studies and dashboard access.</span></div></li>
            </ol>
            <p className="muted mt-6" style={{ fontSize: 13 }} dangerouslySetInnerHTML={{ __html: `Questions? Email ${mail(CONFIG.partnersEmail)}.` }} />
          </div>
          <div className="box">
            <h3>Partner <span className="h-red">application</span></h3>
            <p className="lead-s">We&apos;ll call you within two working days.</p>
            <form className="f-grid f-grid--2" id="partnerForm" data-validate data-success-title="Thank you" data-success="Your partner application is in. Our partnerships team will call you within two working days.">
              <div className="field"><label htmlFor="pa-name">Name*</label><input className="input" id="pa-name" name="name" required autoComplete="name" /></div>
              <div className="field"><label htmlFor="pa-email">Email*</label><input className="input" id="pa-email" type="email" required autoComplete="email" /></div>
              <div className="field"><label htmlFor="pa-phone">Phone*</label><input className="input" id="pa-phone" data-phone required autoComplete="tel" /></div>
              <div className="field"><label htmlFor="pa-city">City*</label><input className="input" id="pa-city" required autoComplete="address-level2" /></div>
              <div className="field"><label htmlFor="pa-prof">Profession*</label><select className="select" id="pa-prof" required><option value="">Select one...</option><option>Freelancer</option><option>Web developer / designer</option><option>Business consultant / CA</option><option>Small agency</option><option>Influencer / community builder</option><option>Other</option></select></div>
              <div className="field"><label htmlFor="pa-type">Partner Type*</label><select className="select" id="pa-type" required><option value="">Select one...</option>{PARTNER_PLANS.map((p) => <option key={p.name}>{p.name}</option>)}</select></div>
              <div className="field"><label htmlFor="pa-n">Approx. clients you can refer per year*</label><select className="select" id="pa-n" required><option value="">Select one...</option><option>1–5</option><option>6–15</option><option>16–30</option><option>30+</option></select></div>
              <label className="check full"><input type="checkbox" required /> I agree to be contacted about the partner programme.</label>
              <div className="full submit-c"><button className="btn btn--red" type="submit">Apply as Partner</button></div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
