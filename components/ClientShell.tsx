"use client";

import { useEffect, useState } from "react";
import { CONFIG, SERVICES, CASES, NEEDS, svcUrl, ph, isPh, mail, waUrl, escapeHtml } from "@/lib/data";
import { icon, logoSVG } from "@/lib/art";
import { caseStoryHTML, initAcc } from "@/lib/ui";

const logo = logoSVG();
const tickerText = () => {
  const parts = [
    escapeHtml(CONFIG.hashtag),
    "Google Partner " + ph("[if certified]"),
    "Meta Business Partner " + ph("[if certified]"),
    ph(CONFIG.stats[0].big) + " brands grown",
    "In-house strategists, designers, writers &amp; developers",
    "GSTIN: " + ph(CONFIG.gstin),
  ];
  const one = parts.join("&nbsp; | &nbsp;") + "&nbsp; ▶ &nbsp;";
  return one + one;
};

const Icon = ({ name, cls }: { name: string; cls?: string }) => (
  <span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: icon(name, cls) }} />
);

const jobForm = `<form class="f-grid" id="jobForm" data-validate data-success-title="Application received" data-success="Thanks for applying. Our hiring team will get back to you."><input type="hidden" id="jb-role"><div class="field"><label for="jb-name">Full Name*</label><input class="input" id="jb-name" name="name" required autocomplete="name"></div><div class="field"><label for="jb-email">Email*</label><input class="input" id="jb-email" type="email" required autocomplete="email"></div><div class="field"><label for="jb-phone">Phone*</label><input class="input" id="jb-phone" data-phone required></div><div class="field"><label for="jb-link">Portfolio / LinkedIn URL</label><input class="input" id="jb-link" data-url></div><div class="field"><label for="jb-cv">CV (PDF or DOC)*</label><input class="input" id="jb-cv" type="file" accept=".pdf,.doc,.docx" required></div><div class="submit-c"><button class="btn btn--red" type="submit">Submit Application</button></div></form>`;

function modal(id: string, title: string, sub: string, body: string, wide = false, open = false, onClose?: () => void) {
  return (
    <div className={`modal${open ? " is-open" : ""}`} id={id} aria-hidden={!open} key={id}>
      <div className="scrim" data-close-modal onClick={onClose} />
      <div className={`mbox${wide ? " mbox--wide" : ""}`} role="dialog" aria-modal="true" aria-labelledby={`${id}-t`}>
        <button type="button" className="icon-btn close" data-close-modal aria-label="Close" onClick={onClose}><Icon name="x" /></button>
        <h3 id={`${id}-t`} dangerouslySetInnerHTML={{ __html: title }} />
        {sub && <p className="msub">{sub}</p>}
        <div dangerouslySetInnerHTML={{ __html: body }} />
      </div>
    </div>
  );
}

export default function ClientShell({ children }: { children: React.ReactNode }) {
  const [drawer, setDrawer] = useState(false);
  const [modalId, setModalId] = useState<string | null>(null);
  const [jobTitle, setJobTitle] = useState("General application");
  const [caseId, setCaseId] = useState<number | null>(null);
  const [top, setTop] = useState(false);

  useEffect(() => {
    const closeAll = () => { setModalId(null); setCaseId(null); document.body.style.overflow = ""; };
    const onClick = (e: Event) => {
      const t = e.target as HTMLElement;
      const b = t.closest<HTMLElement>("[data-consult]");
      const login = t.closest<HTMLElement>("[data-login]");
      const job = t.closest<HTMLElement>("[data-job]");
      const cs = t.closest<HTMLElement>("[data-case]");
      const pkg = t.closest<HTMLElement>("[data-pkg]");
      const dd = t.closest<HTMLElement>("[data-dd] > button");
      const closeDrawer = t.closest<HTMLElement>("[data-close-drawer]");
      const closeModal = t.closest<HTMLElement>("[data-close-modal]");
      const burger = t.closest<HTMLElement>("#burger");

      if (pkg) {
        const m = document.querySelector<HTMLTextAreaElement>("#pf-msg");
        if (m) m.value = `I'm interested in the ${pkg.dataset.pkg} package.`;
      }
      if (burger) { e.preventDefault(); setDrawer(true); return; }
      if (closeDrawer) { setDrawer(false); return; }
      if (closeModal) { closeAll(); return; }
      if (dd) { dd.parentElement?.classList.toggle("is-open"); dd.setAttribute("aria-expanded", String(dd.parentElement?.classList.contains("is-open"))); return; }
      if (b) { e.preventDefault(); setModalId("consultModal"); document.body.style.overflow = "hidden"; return; }
      if (login) { e.preventDefault(); setDrawer(false); setModalId("loginModal"); document.body.style.overflow = "hidden"; return; }
      if (job) {
        e.preventDefault();
        setJobTitle(job.dataset.job || "General application");
        setModalId("jobModal");
        document.body.style.overflow = "hidden";
        requestAnimationFrame(() => {
          const r = document.querySelector<HTMLElement>("#jobRole");
          const h = document.querySelector<HTMLInputElement>("#jb-role");
          if (r) r.textContent = job.dataset.job || "General application";
          if (h) h.value = job.dataset.job || "General application";
          const s = document.querySelector<HTMLElement>("#jobForm")?.parentElement?.querySelector<HTMLElement>(".form-success");
          s?.remove();
        });
        return;
      }
      if (cs) {
        e.preventDefault();
        setCaseId(Number(cs.dataset.case));
        setModalId("caseModal");
        document.body.style.overflow = "hidden";
        requestAnimationFrame(() => {
          const c = CASES.find((x) => x.id === Number(cs.dataset.case));
          const title = document.querySelector<HTMLElement>("#caseModal-t");
          const body = document.querySelector<HTMLElement>("#caseBody");
          if (c && title) title.textContent = c.client;
          if (c && body) body.innerHTML = caseStoryHTML(c);
        });
        return;
      }

      const tprev = t.closest<HTMLElement>("[data-tprev]"), tnext = t.closest<HTMLElement>("[data-tnext]");
      if (tprev || tnext) {
        const track = document.querySelector<HTMLElement>(".t-track");
        if (track) {
          const cards = track.querySelectorAll<HTMLElement>(".tcard");
          const per = innerWidth <= 600 ? 1 : innerWidth <= 900 ? 2 : 3;
          const m41 = new DOMMatrix(getComputedStyle(track).transform).m41;
          const cur = Math.round(-m41 / ((cards[0]?.getBoundingClientRect().width || 0) + 26 || 1));
          const max = Math.max(0, cards.length - per);
          const next = tprev ? (cur <= 0 ? max : cur - 1) : (cur >= max ? 0 : cur + 1);
          track.style.transform = `translateX(-${next * ((cards[0]?.getBoundingClientRect().width || 0) + 26)}px)`;
        }
      }
    };

    const submit = (e: Event) => {
      const form = e.target as HTMLFormElement;
      if (!form.matches?.("form[data-validate]")) return;
      e.preventDefault();
      let ok = true;
      form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>("input,textarea,select").forEach((inp) => {
        const field = inp.closest(".field") || inp.parentElement;
        if (!field) return;
        let err = field.querySelector<HTMLElement>(".err");
        const msg = (v: string) => {
          if (!err) { err = document.createElement("span"); err.className = "err"; err.setAttribute("aria-live", "polite"); field.appendChild(err); }
          err.textContent = v;
        };
        const val = (inp.value || "").trim();
        let problem = "";
        if (inp.hasAttribute("required") && !val) problem = "This field is required.";
        else if (val && inp.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) problem = "Enter a valid email.";
        else if (val && inp.hasAttribute("data-phone") && !/^[6-9]\d{9}$/.test(val.replace(/[\s-]/g, ""))) problem = "Enter a valid 10-digit Indian mobile number.";
        else if (val && inp.hasAttribute("data-url") && !/^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(val)) problem = "Enter a valid URL.";
        else if (val && inp.hasAttribute("data-min") && val.length < Number(inp.getAttribute("data-min"))) problem = `Please enter at least ${inp.getAttribute("data-min")} characters.`;
        else if (inp.type === "checkbox" && inp.hasAttribute("required") && !(inp as HTMLInputElement).checked) problem = "Please confirm to continue.";
        msg(problem);
        if (problem) ok = false;
      });
      if (!ok) return;
      const title = form.getAttribute("data-success-title") || "Thank you";
      const text = form.getAttribute("data-success") || "We'll be in touch shortly.";
      const box = document.createElement("div");
      box.className = "form-success";
      box.innerHTML = icon("check") + `<div><b>${escapeHtml(title)}</b><span>${escapeHtml(text)}</span></div>`;
      form.replaceWith(box);
    };

    const scroll = () => setTop(scrollY > 400);
    document.addEventListener("click", onClick);
    document.addEventListener("submit", submit);
    addEventListener("scroll", scroll, { passive: true });
    initAcc(document);
    scroll();
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("submit", submit);
      removeEventListener("scroll", scroll);
    };
  }, []);

  const closeModal = () => { setModalId(null); setCaseId(null); document.body.style.overflow = ""; };
  const wa = waUrl("Hi, I'd like to talk about growing my business.");
  const link = (href: string, label: string) => <a href={href}>{label}</a>;

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header" id="hdr">
        <div className="hdr">
          <a className="logo" href="/" aria-label={`${CONFIG.brand} home`} dangerouslySetInnerHTML={{ __html: logo }} />
          <div className="hdr-top">
            <div className="ticker" aria-label="Credentials"><span className="ticker-track" dangerouslySetInnerHTML={{ __html: tickerText() }} /></div>
            <div className="hdr-phones">
              <a href={`tel:${CONFIG.phoneRaw}`}><Icon name="phone" />{CONFIG.phone}</a>
              <a href={wa} {...(isPh(CONFIG.whatsapp) ? {} : { target: "_blank", rel: "noopener" })}><Icon name="whats" />WhatsApp</a>
            </div>
          </div>
          <nav className="nav" aria-label="Primary">
            {link("/partners", "Become a Partner")}
            {link("/free-audit", "Free Growth Audit")}
            <div className="dd" data-dd>
              <button type="button" aria-expanded="false" aria-controls="ddSvc">Services <Icon name="chevron" /></button>
              <div className="dd-menu" id="ddSvc">
                {SERVICES.map((s) => <a key={s.key} href={svcUrl(s)}><Icon name={s.icon} />{s.long || s.name}</a>)}
                <a className="all" href="/services">View all services</a>
              </div>
            </div>
            {link("/contact", "Contact")}
            {link("/about", "About Us")}
            {link("/blog", "Blog")}
            <a href="#" data-login>Client Login</a>
            <a className="btn btn--red btn--sm" href="/free-audit">Get Free Audit</a>
          </nav>
          <a className="btn btn--red btn--sm hdr-cta-m" href="/free-audit">Get Free Audit</a>
          <button type="button" className="burger" id="burger" aria-label="Open menu" aria-expanded={drawer} aria-controls="drawer"><span /></button>
        </div>
      </header>

      <div className={`drawer${drawer ? " is-open" : ""}`} id="drawer" aria-hidden={!drawer}>
        <div className="scrim" data-close-drawer onClick={() => setDrawer(false)} />
        <div className="panel" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="p-head">
            <a className="logo" href="/" dangerouslySetInnerHTML={{ __html: logo }} />
            <button type="button" className="icon-btn" data-close-drawer aria-label="Close menu" onClick={() => setDrawer(false)}><Icon name="x" /></button>
          </div>
          <nav>
            <a href="/">Home</a>
            <details><summary>Services<Icon name="chevron" /></summary><a href="/services">All services</a>{SERVICES.map((s) => <a key={s.key} href={svcUrl(s)}>{s.long || s.name}</a>)}</details>
            <a href="/free-audit">Free Growth Audit</a>
            <a href="/case-studies">Case Studies</a>
            <a href="/partners">Become a Partner</a>
            <a href="/about">About Us</a>
            <a href="/careers">Careers</a>
            <a href="/blog">Blog</a>
            <a href="/contact">Contact</a>
            <div className="d-cta">
              <a className="btn btn--red" href="/free-audit">Get Free Audit</a>
              <button type="button" className="btn btn--outline" data-login>Client Login</button>
              <a className="btn btn--outline" href={`tel:${CONFIG.phoneRaw}`}><Icon name="phone" />{CONFIG.phone}</a>
            </div>
          </nav>
        </div>
      </div>

      <main id="main">{children}</main>

      <footer className="site-footer">
        <div className="container">
          <div className="f-main">
            <div className="f-brand"><b>FIRST ADVISORS DIGITAL</b><div className="socials"><a href="#" aria-label="Instagram"><Icon name="ig" /></a><a href="#" aria-label="Facebook"><Icon name="fb" /></a><a href="#" aria-label="X"><Icon name="xs" /></a><a href="#" aria-label="LinkedIn"><Icon name="in" /></a><a href="#" aria-label="YouTube"><Icon name="yt" /></a></div><p>Strategy, creative and performance under one roof.</p></div>
            <div className="f-col"><ul>{SERVICES.map((s) => <li key={s.key}><a href={svcUrl(s)}>{s.long || s.name}</a></li>)}<li><a href="/free-audit">Free Growth Audit</a></li><li><a href="#" data-login>Client Login</a></li></ul></div>
            <div className="f-col"><ul><li><a href="/about">About Us</a></li><li><a href="/case-studies">Case Studies</a></li><li><a href="/careers">Careers</a></li><li><a href="/partners">Become a Partner</a></li><li><a href="/blog">Blog</a></li><li><a href="/legal?doc=privacy">Privacy Policy</a></li><li><a href="/legal?doc=terms">Terms &amp; Conditions</a></li><li><a href="/legal?doc=refund">Refund &amp; Cancellation Policy</a></li></ul></div>
            <div className="f-contact"><p dangerouslySetInnerHTML={{ __html: ph(CONFIG.legalEntity) }} /><p>(A {CONFIG.group} company)</p><p className="ink mt-4">Email : <span dangerouslySetInnerHTML={{ __html: mail(CONFIG.email) }} /></p><p className="ink">Phone : <a href={`tel:${CONFIG.phoneRaw}`}>{CONFIG.phone}</a></p><p>{CONFIG.hours}</p><a className="link-red" href="/contact#offices">Our Offices <Icon name="arrow" /></a></div>
          </div>
          <div className="f-copy"><b>© {new Date().getFullYear()} First Advisors Digital</b><div><p dangerouslySetInnerHTML={{ __html: `${ph(CONFIG.legalEntity)} · CIN: ${ph(CONFIG.cin)} · GSTIN: ${ph(CONFIG.gstin)}` }} /><p>{CONFIG.address}</p></div></div>
        </div>
      </footer>

      <button type="button" className={`to-top${top ? " show" : ""}`} id="toTop" aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}><Icon name="arrowUp" /></button>

      {modal("loginModal", "Client Login", "View live reports, approve content and raise requests.",
        '<form class="f-grid" data-validate data-success-title="Signed in" data-success="On the live site you would now see your reporting dashboard."><div class="field"><label for="lg-email">Work Email*</label><input class="input" id="lg-email" type="email" required autocomplete="email"></div><div class="field"><label for="lg-pass">Password*</label><input class="input" id="lg-pass" type="password" required data-min="6" autocomplete="current-password"></div><div class="flex" style="justify-content:space-between"><label class="check"><input type="checkbox"> Keep me signed in</label><a class="link-red" href="#">Forgot password?</a></div><div class="submit-c"><button class="btn btn--red" type="submit">Sign In</button></div><p class="muted center" style="font-size:12.5px;margin:0">Not a client yet? <a class="link-red" href="/free-audit">Get a free audit</a></p></form>',
        false, modalId === "loginModal", closeModal)}

      {modal("consultModal", "Talk to a growth strategist", "Tell us a little about your business and we'll call you back within one working day.",
        `<form class="f-grid" data-validate data-success-title="Thank you" data-success="A growth strategist will call you within one working day."><div class="field"><label for="cm-name">Name*</label><input class="input" id="cm-name" name="name" required autocomplete="name"></div><div class="field"><label for="cm-phone">Phone / WhatsApp*</label><input class="input" id="cm-phone" data-phone required></div><div class="field"><label for="cm-need">What do you need?</label><select class="select" id="cm-need">${NEEDS.map((n) => `<option>${n}</option>`).join("")}</select></div><div class="submit-c"><button class="btn btn--red" type="submit">Request a Call</button></div></form>`,
        false, modalId === "consultModal", closeModal)}

      {modal("caseModal", caseId != null ? (CASES.find((c) => c.id === caseId)?.client || "") : "", "", '<div id="caseBody"></div>', true, modalId === "caseModal", closeModal)}

      {modal("jobModal", "Apply: <span id='jobRole'></span>", "Send your details and portfolio. We reply to every application.", jobForm, false, modalId === "jobModal", closeModal)}
    </>
  );
}
