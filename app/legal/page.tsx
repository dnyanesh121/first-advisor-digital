import { LEGAL } from "@/lib/legal";
import LegalTabs from "@/components/LegalTabs";

export default function LegalPage() {
  return (
    <>
      <section className="p-hero p-hero--center">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span aria-current="page">Legal</span></nav>
          <h1 className="h-big" id="legalTitle">Privacy Policy</h1>
        </div>
      </section>
      <section className="sec">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="chips" id="legalTabs" role="group" aria-label="Policies"
            dangerouslySetInnerHTML={{ __html: Object.entries(LEGAL).map(([k, d]) => `<button type="button" class="chip" data-doc="${k}">${d.t}</button>`).join("") }} />
          <div className="draft"><b>Draft outline.</b> Have these policies reviewed by a lawyer before publishing.</div>
          <div className="legal" id="legalBody" />
        </div>
      </section>
      <LegalTabs />
    </>
  );
}
