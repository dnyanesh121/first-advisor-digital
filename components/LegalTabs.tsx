"use client";

import { useEffect } from "react";
import { LEGAL } from "@/lib/legal";
import { escapeHtml, ph } from "@/lib/data";

export default function LegalTabs() {
  useEffect(() => {
    const tabs = document.querySelector<HTMLElement>("#legalTabs");
    const title = document.querySelector<HTMLElement>("#legalTitle");
    const body = document.querySelector<HTMLElement>("#legalBody");
    if (!tabs || !title || !body) return;
    let doc = new URLSearchParams(location.search).get("doc") || "privacy";
    if (!LEGAL[doc]) doc = "privacy";
    const render = () => {
      const d = LEGAL[doc];
      document.title = `${d.t} – First Advisors Digital`;
      title.textContent = d.t;
      body.innerHTML = `<p class="muted">Last updated: ${ph("[add date]")}</p>` + d.s.map((x) => `<h2>${escapeHtml(x[0])}</h2><p>${ph(x[1])}</p>`).join("");
      tabs.querySelectorAll<HTMLElement>(".chip").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.doc === doc)));
    };
    const onClick = (e: Event) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>("[data-doc]");
      if (!b) return;
      doc = b.dataset.doc || "privacy";
      history.replaceState(null, "", `?doc=${doc}`);
      render();
    };
    tabs.addEventListener("click", onClick);
    render();
    return () => tabs.removeEventListener("click", onClick);
  }, []);
  return null;
}
