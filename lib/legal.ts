/* Converted from assets/js/pages/legal.js — drafts requiring legal review before publishing. */
export interface LegalDoc { t: string; s: [string, string][] }

export const LEGAL: Record<string, LegalDoc> = {
  privacy: { t: "Privacy Policy", s: [
    ["What we collect", "Details you share in our forms (name, email, phone, company, website and your message), cookies, analytics data and advertising pixels (such as Google Analytics and the Meta pixel) that record how you use this website."],
    ["Why we collect it", "To respond to your enquiry, prepare audits and proposals, deliver services to clients, improve this website and measure our own marketing."],
    ["How it's stored", "[Describe where data is stored, for how long, and the security measures in place.]"],
    ["Third parties", "We use trusted providers such as Google, Meta and our CRM [add CRM name] to run this website and our marketing. We do not sell your personal data."],
    ["Your rights under India's DPDP Act, 2023", "You can ask to access, correct or erase your personal data, withdraw consent, and raise a grievance. We will respond within the timelines required by law."],
    ["Contact for privacy requests", "Email [add privacy contact email] or write to our head office. [Add Data Protection / Grievance Officer name.]"]
  ] },
  terms: { t: "Terms & Conditions", s: [
    ["Scope of services", "The services, deliverables and timelines for each client are set out in the proposal or statement of work agreed in writing."],
    ["Client responsibilities", "Timely approvals, accurate information, access to required accounts and assets, and compliance of your products and claims with applicable law."],
    ["Payment terms", "[Add invoicing cycle, due dates and late-payment terms.] Advertising spend is paid by the client directly to the platforms."],
    ["Intellectual property", "On full payment, the client owns approved final creatives and content. Ad accounts, analytics and websites built for the client belong to the client. [Add any exceptions, e.g. stock assets or our internal tools.]"],
    ["Confidentiality", "Both parties keep each other's confidential information private and use it only for the engagement."],
    ["No guaranteed results", "We do not guarantee specific rankings, traffic, leads or sales, as these depend on platforms, markets and factors outside our control."],
    ["Limitation of liability", "[Add the agreed limit of liability.]"],
    ["Governing law", "These terms are governed by the laws of India, and courts at [city] have exclusive jurisdiction."]
  ] },
  refund: { t: "Refund & Cancellation", s: [
    ["Ending a retainer", "Either party may end a monthly retainer with [30] days' written notice. Work in progress during the notice period is completed and billed."],
    ["Setup fees", "One-time setup and onboarding fees are non-refundable once work has started."],
    ["Project milestones", "Fixed-scope projects (such as websites and branding) are billed by milestone. Completed milestones are non-refundable. [Add your milestone split.]"],
    ["Advertising spend", "Ad spend paid directly to Google, Meta or other platforms is governed by those platforms' policies and is not refundable by the agency."],
    ["How to request", "Email [add billing email] with your invoice number. We respond within [7] working days."]
  ] }
};
