"use client";

import { useEffect } from "react";

export default function ArticleTools({ title }: { title: string }) {
  useEffect(() => {
    const url = location.href;
    const copy = document.querySelector<HTMLElement>("#copyLink");
    const wa = document.querySelector<HTMLAnchorElement>("#shWa");
    const li = document.querySelector<HTMLAnchorElement>("#shIn");
    const onClick = async () => {
      try { await navigator.clipboard.writeText(url); if (copy) copy.textContent = "Link copied"; }
      catch { if (copy) copy.textContent = "Copy failed"; }
    };
    copy?.addEventListener("click", onClick);
    if (wa) wa.href = `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`;
    if (li) li.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("#toc a"));
    const heads = Array.from(document.querySelectorAll<HTMLElement>("#artBody h2"));
    const spy = () => {
      const y = scrollY + 160;
      let cur = 0;
      heads.forEach((h, i) => { if (h.getBoundingClientRect().top + scrollY <= y) cur = i; });
      links.forEach((a, i) => a.classList.toggle("is-active", i === cur));
    };
    addEventListener("scroll", spy, { passive: true });
    spy();
    return () => {
      copy?.removeEventListener("click", onClick);
      removeEventListener("scroll", spy);
    };
  }, [title]);
  return null;
}
