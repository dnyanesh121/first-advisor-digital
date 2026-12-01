import { CASES, CASE_FILTERS } from "@/lib/data";
import { caseCardHTML, pageHeroHTML, trustHTML, ctaBandHTML, testiHTML } from "@/lib/ui";
import Filters from "@/components/Filters";

export default function CasesPage() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: pageHeroHTML({
        title: 'Real brands. <span class="h-red">Real numbers.</span>',
        lead: "Here’s what happens when strategy, creative and performance work as one team.",
        crumbs: [["Case Studies"]], center: true,
      }) }} />
      <section className="sec">
        <div className="container">
          <div className="chips" id="filters" role="group" aria-label="Filter case studies"
            dangerouslySetInnerHTML={{ __html: CASE_FILTERS.map((f) => `<button type="button" class="chip" data-f="${f}" aria-pressed="${f === "All"}">${f}</button>`).join("") }} />
          <div className="grid-3" id="cases" aria-live="polite"
            dangerouslySetInnerHTML={{ __html: CASES.map((c, i) => `<div data-tags="${c.tags.join("|")}">${caseCardHTML(c, i)}</div>`).join("") }} />
          <p className="note-sm">Sample case-study layout. Replace with real results, used with each client&apos;s permission. If a client prefers anonymity, describe the industry and city instead of the name.</p>
        </div>
      </section>
      <div dangerouslySetInnerHTML={{ __html: ctaBandHTML({ title: "Want results like these?", text: "Get your free audit: a personalised review of your website, SEO, ads and social, with a clear action plan.", cta: "Get Your Free Audit", href: "/free-audit", art: "ads" }) }} />
      <div dangerouslySetInnerHTML={{ __html: testiHTML() }} />
      <Filters chipSelector="#filters .chip" itemSelector="#cases > div" attr="tags" />
    </>
  );
}
