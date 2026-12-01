import { CONFIG, ph, escapeHtml, mail, waUrl, isPh } from "@/lib/data";
import { icon } from "@/lib/art";
import { pageHeroHTML } from "@/lib/ui";

export default function ContactPage() {
  const wa = isPh(CONFIG.whatsapp) ? ph(CONFIG.whatsapp) : `<a href="${waUrl()}" target="_blank" rel="noopener">+${CONFIG.whatsapp}</a>`;
  const cards = [
    ["phone", "Call us", `<a href="tel:${CONFIG.phoneRaw}">${CONFIG.phone}</a><small>${CONFIG.hours}</small>`],
    ["whats", "WhatsApp", `<p>${wa}</p><small>Quick replies in office hours</small>`],
    ["mail", "Email", `<p>${mail(CONFIG.email)}</p><small>Careers: ${mail(CONFIG.careersEmail)}</small><small>Partners: ${mail(CONFIG.partnersEmail)}</small>`],
    ["pin", "Head office", `<p>${escapeHtml(CONFIG.address)}</p>`],
  ];
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: pageHeroHTML({
        title: 'Let’s talk <span class="h-red">growth</span>',
        lead: "Have a project in mind, or just a question? We reply within one working day, usually much faster.",
        crumbs: [["Contact"]], center: true,
      }) }} />
      <section className="sec">
        <div className="container">
          <div className="c-cards" dangerouslySetInnerHTML={{ __html: cards.map((c) => `<div class="c-card">${icon(c[0])}<h3>${c[1]}</h3>${c[2]}</div>`).join("") }} />
        </div>
      </section>
      <section className="sec sec--band">
        <div className="container two-col">
          <div className="box">
            <h3>Send us a <span className="h-red">message</span></h3>
            <p className="lead-s">Tell us a little about what you need.</p>
            <form className="f-grid f-grid--2" id="contactForm" data-validate data-success-title="Thank you" data-success="Your message is in. We reply within one working day, usually much faster.">
              <div className="field"><label htmlFor="ct-name">Name*</label><input className="input" id="ct-name" name="name" required autoComplete="name" /></div>
              <div className="field"><label htmlFor="ct-email">Email*</label><input className="input" id="ct-email" type="email" required autoComplete="email" /></div>
              <div className="field"><label htmlFor="ct-phone">Phone*</label><input className="input" id="ct-phone" data-phone required autoComplete="tel" /></div>
              <div className="field"><label htmlFor="ct-sub">Subject*</label><select className="select" id="ct-sub" required><option value="">Select one...</option><option>New project</option><option>Partnership</option><option>Careers</option><option>Support</option><option>Other</option></select></div>
              <div className="field full"><label htmlFor="ct-msg">Message*</label><textarea className="textarea" id="ct-msg" required data-min="10" /></div>
              <div className="full submit-c"><button className="btn btn--red" type="submit">Send Message</button></div>
            </form>
          </div>
          <div className="map" dangerouslySetInnerHTML={{ __html: `<iframe title="Map of our head office" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(CONFIG.address)}&output=embed"></iframe><div class="addr"><b>Head office:</b> ${escapeHtml(CONFIG.address)} · <a class="link-red" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.address)}">Get directions</a></div>` }} />
        </div>
      </section>
      <section className="sec" id="offices">
        <div className="container">
          <div className="sec-head center"><h2 className="h-big grey">Our offices</h2></div>
          <div className="offices" dangerouslySetInnerHTML={{ __html: `<div class="office"><b>${escapeHtml(CONFIG.city)} (Head office)</b><p>${escapeHtml(CONFIG.address)}</p></div>` + CONFIG.branches.map((b) => `<div class="office"><b>${ph(b.city)}</b><p>${ph(b.address)}</p></div>`).join("") }} />
        </div>
      </section>
    </>
  );
}
