"use client";

import { useEffect } from "react";

export default function Filters({ chipSelector, itemSelector, attr }: { chipSelector: string; itemSelector: string; attr: string }) {
  useEffect(() => {
    const chips = Array.from(document.querySelectorAll<HTMLElement>(chipSelector));
    const items = Array.from(document.querySelectorAll<HTMLElement>(itemSelector));
    const search = document.querySelector<HTMLInputElement>("#q");
    let current = "All";

    const apply = () => {
      const q = (search?.value || "").toLowerCase().trim();
      items.forEach((el) => {
        const tags = (el.dataset[attr] || "").split("|");
        const text = (el.textContent || "").toLowerCase();
        const ok = (current === "All" || tags.includes(current)) && (!q || text.includes(q));
        el.style.display = ok ? "" : "none";
      });
    };
    const onClick = (e: Event) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>("[data-cat],[data-f]");
      if (!b) return;
      current = b.dataset.cat || b.dataset.f || "All";
      chips.forEach((c) => c.setAttribute("aria-pressed", String((c.dataset.cat || c.dataset.f) === current)));
      if (b.hasAttribute("data-clear") && search) search.value = "";
      apply();
    };
    document.addEventListener("click", onClick);
    search?.addEventListener("input", apply);
    apply();
    return () => {
      document.removeEventListener("click", onClick);
      search?.removeEventListener("input", apply);
    };
  }, [chipSelector, itemSelector, attr]);
  return null;
}
