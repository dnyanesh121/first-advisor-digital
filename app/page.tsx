import { SERVICES, CONFIG } from "@/lib/data";
import { home } from "@/lib/home";
import { leadFormHTML, trustHTML, featHTML, ctaBandHTML, platformsHTML, testiHTML } from "@/lib/ui";

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="container grid">
          <div>
            <h1>{CONFIG.hashtag}</h1>
            <h2>It&apos;s data-driven, it&apos;s personalised, it&apos;s growth you can measure</h2>
            <div className="tiles" dangerouslySetInnerHTML={{ __html: home.tiles }} />
            <div className="also"><h4>Also Explore</h4><div className="flex" dangerouslySetInnerHTML={{ __html: home.also }} /></div>
          </div>
          <div className="hero-right">
            <div className="pic" dangerouslySetInnerHTML={{ __html: home.heroPic }} />
            <div className="lead-box">
              <h3>Get a personalised growth plan from our marketing experts</h3>
              <div dangerouslySetInnerHTML={{ __html: leadFormHTML({ prefix: "home" }) }} />
            </div>
          </div>
        </div>
        <div className="container" dangerouslySetInnerHTML={{ __html: trustHTML() }} />
      </section>

      <div dangerouslySetInnerHTML={{ __html: testiHTML() }} />

      <section className="sec">
        <div className="container">
          <div className="sec-head center">
            <h2 className="h-big grey">Why First Advisors Digital?</h2>
            <div className="sub" dangerouslySetInnerHTML={{ __html: home.whySub }} />
          </div>
          <div dangerouslySetInnerHTML={{ __html: featHTML(home.why) }} />
          <div className="center-btn"><button type="button" className="btn btn--red" data-consult>Talk To Us</button></div>
        </div>
      </section>

      <div dangerouslySetInnerHTML={{ __html: ctaBandHTML({ title: "You grow, we grow. Together.", text: "Freelancers, consultants and web developers: refer clients or white-label our services and earn recurring commission.", cta: "Become a Partner", art: "partner" }) }} />
      <div dangerouslySetInnerHTML={{ __html: platformsHTML() }} />
    </>
  );
}
