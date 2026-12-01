import { CONFIG, SERVICES, CASES, TESTIMONIALS, POSTS, BLOG_CATS, PLATFORMS, NEEDS, BUDGETS, svcUrl, ph, isPh, mail, waUrl, escapeHtml as h, formatDate, type Service, type Feature, type CaseStudy, type Post, type Faq } from "./data";
import { icon as I, starsHTML, emptySVG } from "./art";
import { mktArt } from "./mktart";

export const escapeHtml = h;
const esc = h;

export interface CtaOptions { title: string; sub?: string; b1?: string; b2?: string; href1?: string; href2?: string }
export interface PageHeroOptions { title: string; lead?: string; art?: string; seed?: number; crumbs?: string[][]; extra?: string; tone?: string; center?: boolean }

/* ==========================================================================
   Reusable UI: tiles, cards, testimonials slider, FAQ accordion, icon
   feature grids, trust strip, forms markup, scroll reveal.
   ========================================================================== */

  /* ---------- home hero tile (embossed card) ---------- */
  export const tileHTML = (s: Service): string => {
    var label = { "website-design": "Website", "performance-marketing": "Performance Ads", "email-whatsapp-marketing": "Email & WhatsApp", "social-media-marketing": "Social Media", "content-marketing": "Content" }[s.key] || s.short || s.name;
    return '<a class="tile" href="' + svcUrl(s) + '" aria-label="' + esc(s.long || s.name) + ": " + esc(s.tileCta) + '">' + I(s.icon) + '<span class="lbl">' + esc(label) + '</span><span class="hov"><span>' + esc(s.tileCta) + "</span></span></a>";
  };

  /* ---------- trust strip ---------- */
  export const trustHTML = (): string => {
    var st = CONFIG.stats;
    return '<div class="trust">' +
      "<div>" + I("award") + "<span>Google &amp; Meta certified team</span></div>" +
      "<div>" + I("users") + "<span>" + ph(st[0].big) + " brands grown</span></div>" +
      "<div>" + I("briefcase") + "<span>In-house strategy, creative &amp; tech</span></div>" +
      '<div class="g">' + I("star") + "<span>" + ph(CONFIG.rating) + " rated on Google</span></div></div>";
  };

  /* ---------- testimonials ---------- */
  export const testiHTML = (title?: string): string => {
    return '<section class="sec sec--band"><div class="container"><div class="t-head"><h2 class="h-big">' + (title || "Many have made the shift to growth") + '</h2><div class="t-nav"><button type="button" data-tprev aria-label="Previous review">' + I("chevronL") + '</button><button type="button" data-tnext aria-label="Next review">' + I("chevronR") + "</button></div></div>" +
      '<div class="t-view"><div class="t-track">' + TESTIMONIALS.map(function (t) {
        return '<article class="tcard"><div class="who"><b>' + ph(t.name) + "</b>" + starsHTML(t.rating) + '<span class="t-role">' + ph(t.role) + "</span></div><p>" + ph(t.text) + "</p></article>";
      }).join("") + "</div></div>" +
      '<p class="note-sm">Placeholder reviews: publish only real client reviews with name, company and rating.</p></div></section>';
  };
  /* Testimonial slider interactions are handled in ClientShell.tsx. */

  /* ---------- icon feature grid ---------- */
  export const featHTML = (items: Feature[], o?: any): string => {
    o = o || {};
    return '<div class="feat' + (o.red ? " red" : "") + (o.four ? " feat--4" : "") + '">' + items.map(function (x, n) {
      return '<div class="reveal" style="--d:' + (n % 3) * 0.06 + 's">' + (o.num ? '<span class="num">' + (n + 1) + "</span>" : I(x.icon)) + "<h3>" + ph(x.t) + "</h3>" + (x.d ? "<p>" + ph(x.d) + "</p>" : "") + "</div>";
    }).join("") + "</div>";
  };

  /* ---------- gradient CTA banner ---------- */
  export const ctaBandHTML = (o: any): string => {
    o = o || {};
    return '<section class="cta-band"><div class="container"><div><h2>' + (o.title || "You grow, we grow. Together.") + "</h2>" + (o.text ? "<p>" + o.text + "</p>" : '<div style="height:18px"></div>') +
      '<a class="btn btn--white" href="' + (o.href || "/partners") + '">' + (o.cta || "Become a Partner") + '</a></div><div class="pic">' + mktArt(o.art || "social", 4, { bare: true }) + "</div></div></section>";
  };

  /* ---------- platforms (text tiles: no third-party logos) ---------- */
  export const platformsHTML = (o?: any): string => {
    o = o || {};
    var sub = { "Google Ads": "Search · PMax", "Meta (Facebook & Instagram)": "Ads", "Google Analytics 4": "Analytics", "Search Console": "SEO", "WhatsApp Business API": "Messaging", "Shopify": "E-commerce", "WordPress": "CMS", "HubSpot": "CRM", "Semrush": "SEO tools", "Canva": "Design", "LinkedIn": "Ads · Pages", "YouTube": "Video ads" };
    var names = PLATFORMS.map(function (p) { return p.replace(" (Facebook & Instagram)", ""); });
    return '<section class="sec"><div class="container"><div class="sec-head center"><h2 class="h-big grey">' + (o.title || "Platforms we master") + '</h2></div><div class="logos">' +
      PLATFORMS.map(function (p, n) { return "<span>" + esc(names[n]) + "<i>" + (sub[p] || "") + "</i></span>"; }).join("") +
      '</div><div class="center-btn"><a class="btn btn--red" href="/free-audit">' + (o.cta || "Get Personalised Plan") + "</a></div></div></section>";
  };

  /* ---------- FAQ accordion ---------- */
  export const faqHTML = (faqs: Faq[], title: string): string => {
    return '<section class="faq-sec"><div class="container"><h2>' + (title || "FAQs") + '</h2><div class="acc">' + faqs.map(function (f, n) {
      return '<div class="acc-item"><button type="button" class="acc-btn" aria-expanded="false" aria-controls="faq' + n + '">' + esc(f.q) + '<span class="pm" aria-hidden="true"></span></button><div class="acc-panel" id="faq' + n + '" role="region"><div><p>' + ph(f.a) + "</p></div></div></div>";
    }).join("") + "</div></div></section>";
  };
  export const initAcc = (root: ParentNode): void => {
    root.querySelectorAll<HTMLElement>(".acc-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const it = b.closest(".acc-item"); if (!it) return;
        const open = !it.classList.contains("is-open");
        it.classList.toggle("is-open", open);
        b.setAttribute("aria-expanded", String(open));
      });
    });
  };

  /* ---------- lead form (home hero) ---------- */
  export const leadFormHTML = (opt: any = {}): string => {
    var o = opt || {}; var p = o.prefix || "lf";
    var hidden = (o.subject ? '<input type="hidden" name="subject" value="' + h(o.subject) + '">' : "") +
      (o.job ? '<input type="hidden" name="job" value="' + h(o.job) + '">' : "");
    return '<form class="f-grid' + (o.compact ? " f-grid--2" : "") + '" id="' + p + '-form" data-validate data-success-title="Thank you" data-success="A growth strategist will call you within one working day.">' + hidden +
      '<div class="field"><label for="' + p + '-name">Name*</label><input class="input" id="' + p + '-name" name="name" required autocomplete="name"></div>' +
      '<div class="field"><label for="' + p + '-email">Business Email*</label><input class="input" id="' + p + '-email" type="email" required autocomplete="email"></div>' +
      '<div class="field"><label for="' + p + '-phone">Phone / WhatsApp*</label><input class="input" id="' + p + '-phone" data-phone required autocomplete="tel"></div>' +
      '<div class="field"><label for="' + p + '-web">Website URL</label><input class="input" id="' + p + '-web" data-url autocomplete="url" placeholder="yourbrand.com"></div>' +
      '<div class="field"><label for="' + p + '-need">What do you need?*</label><select class="select" id="' + p + '-need" required><option value="">Select one...</option>' + NEEDS.map(function (n) { return "<option" + (n === o.need ? " selected" : "") + ">" + n + "</option>"; }).join("") + "</select></div>" +
      '<div class="field"><label for="' + p + '-budget">Monthly marketing budget*</label><select class="select" id="' + p + '-budget" required><option value="">Select one...</option>' + BUDGETS.map(function (b) { return "<option>" + b + "</option>"; }).join("") + "</select></div>" +
      '<label class="check"><input type="checkbox" required> I agree to be contacted by ' + CONFIG.brand + " by call, email or WhatsApp.</label>" +
      '<div class="submit-c"><button class="btn btn--red" type="submit">' + (o.cta || "Get My Free Plan") + "</button></div></form>";
  };
  /** "Get a customised plan" band (service pages, as on the reference product pages) */
  export const planFormHTML = (o: any): string => {
    o = o || {};
    return '<section class="quote-form" id="planForm"><div class="container"><h2>' + (o.title || "Get a Customised Plan") + '</h2>' +
      '<form class="f-grid f-grid--2" data-validate data-success-title="Thank you" data-success="A growth strategist will call you within one working day.">' +
      '<div class="field"><label class="sr-only" for="pf-first">First name</label><input class="input" id="pf-first" name="name" required placeholder="First Name*" autocomplete="given-name"></div>' +
      '<div class="field"><label class="sr-only" for="pf-last">Last name</label><input class="input" id="pf-last" placeholder="Last Name" autocomplete="family-name"></div>' +
      '<div class="field"><label class="sr-only" for="pf-phone">Contact number</label><input class="input" id="pf-phone" data-phone required placeholder="Contact No*" autocomplete="tel"></div>' +
      '<div class="field"><label class="sr-only" for="pf-email">Email</label><input class="input" id="pf-email" type="email" required placeholder="Email*" autocomplete="email"></div>' +
      '<div class="field full"><label class="sr-only" for="pf-web">Website</label><input class="input" id="pf-web" data-url placeholder="Website URL"></div>' +
      '<div class="field full"><label class="sr-only" for="pf-msg">Message</label><textarea class="textarea" id="pf-msg" placeholder="Message">' + (o.msg ? esc(o.msg) : "") + "</textarea></div>" +
      '<label class="check full"><input type="checkbox" required> I agree to be contacted about my enquiry.</label>' +
      '<div class="full submit-c"><button class="btn btn--red" type="submit">Submit</button></div></form></div></section>';
  };

  /* ---------- cards ---------- */
  export const svcCardHTML = (s: Service, n: number): string => {
    return '<article class="card svc-card reveal" style="--d:' + (n % 3) * 0.06 + 's"><a class="media" href="' + svcUrl(s) + '" tabindex="-1" aria-hidden="true">' + mktArt(s.art, n + 1) + '</a><div class="body"><span class="ic">' + I(s.icon) + '</span><h3><a href="' + svcUrl(s) + '">' + esc(s.long || s.name) + "</a></h3><p>" + esc(s.tile) + "</p><ul>" +
      s.included.slice(0, 3).map(function (x) { return "<li>" + I("check") + esc(x) + "</li>"; }).join("") + '</ul><div class="foot"><a class="btn btn--red btn--sm" href="/free-audit?service=' + s.key + '">' + esc(s.tileCta) + '</a><a class="link-red" href="' + svcUrl(s) + '">Explore ' + I("arrow") + "</a></div></div></article>";
  };
  export const caseCardHTML = (c: CaseStudy, n: number = 0): string => {
    return '<article class="card reveal" style="--d:' + (n % 3) * 0.06 + 's"><div class="media">' + mktArt(c.art, c.id + 3) + '<span class="tag">' + esc(c.tags[0]) + '</span></div><div class="body"><h3>' + esc(c.client) + "</h3><p><b>Challenge:</b> " + esc(c.challenge) + '</p><ul class="res">' +
      c.results.map(function (r) { return "<li>" + I("trend") + "<span>" + ph(r) + "</span></li>"; }).join("") + '</ul><div class="foot"><button type="button" class="btn btn--ghost" data-case="' + c.id + '">Read full story</button></div></div></article>';
  };
  export const caseStoryHTML = (c: CaseStudy): string => {
    return '<div class="story"><div class="story-pic">' + mktArt(c.art, c.id + 3) + "</div><h4>Challenge</h4><p>" + esc(c.challenge) + "</p><h4>What we did</h4><ul>" + c.did.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") +
      '</ul><h4>Results</h4><ul class="res">' + c.results.map(function (r) { return "<li>" + I("trend") + "<span>" + ph(r) + "</span></li>"; }).join("") +
      '</ul><p class="note-sm" style="text-align:left">Sample layout. Publish only real results, with the client\'s permission.</p><div class="flex mt-4"><a class="btn btn--red" href="/free-audit">Get results like these</a></div></div>';
  };
  export const postCardHTML = (p: Post, n: number = 0): string => {
    var h = "/blog/" + p.id;
    return '<article class="card reveal" style="--d:' + (n % 3) * 0.06 + 's"><a class="media" href="' + h + '" tabindex="-1" aria-hidden="true">' + mktArt(p.art, p.id) + '<span class="tag">' + esc(p.cat) + '</span></a><div class="body"><span class="meta">' + formatDate(p.date) + " · " + p.read + ' min read</span><h3><a href="' + h + '">' + esc(p.title) + "</a></h3><p>" + esc(p.excerpt) + '</p><div class="foot"><a class="link-red" href="' + h + '">Read article ' + I("arrow") + "</a></div></div></article>";
  };
  export const emptyHTML = (t: string, d: string, a?: string): string => { return '<div class="empty">' + emptySVG() + "<h3>" + t + "</h3><p class=\"muted\">" + d + "</p>" + (a || "") + "</div>"; };

  /* ---------- inner page hero ---------- */
  export const pageHeroHTML = (o: PageHeroOptions): string => {
    var crumbs = '<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a>' + (o.crumbs || []).map(function (c) { return "<span>/</span>" + (c[1] ? '<a href="' + c[1] + '">' + c[0] + "</a>" : '<span aria-current="page">' + c[0] + "</span>"); }).join("") + "</nav>";
    if (o.center) return '<section class="p-hero p-hero--center"><div class="container">' + crumbs + '<h1 class="h-big">' + o.title + "</h1>" + (o.lead ? '<p class="mt-4" style="max-width:60ch;color:var(--grey)">' + o.lead + "</p>" : "") + (o.extra || "") + "</div></section>";
    return '<section class="p-hero"><div class="container grid"><div>' + crumbs + "<h1>" + o.title + "</h1>" + (o.lead ? "<p>" + o.lead + "</p>" : "") + (o.extra || "") + '</div><div class="pic">' + mktArt(o.art || "growth", o.seed || 3) + "</div></div></section>";
  };

  /* ---------- scroll reveal ---------- */
  export const reveal = (root?: Element | null): void => {
    var els = Array.from((root || document).querySelectorAll<HTMLElement>(".reveal:not(.is-in)"));
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("is-in"); io.unobserve(x.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  };
  export const needFor = (key: string): string => {
    return { seo: "SEO", "social-media-marketing": "Social Media", "performance-marketing": "Performance Ads", "website-design": "Website", "content-marketing": "Content", "email-whatsapp-marketing": "Email & WhatsApp" }[key] || "Not sure, guide me";
  };
