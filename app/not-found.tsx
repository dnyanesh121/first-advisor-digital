import { SERVICES } from "@/lib/data";
import { tileHTML } from "@/lib/ui";

export default function NotFound() {
  return (
    <section className="sec sec--grey nf center">
      <div className="container">
        <div className="big">404</div>
        <h1 className="h-big">This page didn&apos;t make it to <span className="h-red">page one</span></h1>
        <p className="muted mt-4">The link may be old or mistyped. Try one of these instead.</p>
        <div className="flex mt-6" style={{ justifyContent: "center" }}><a className="btn btn--red" href="/">Go to Home</a><a className="btn btn--outline" href="/free-audit">Get a Free Audit</a></div>
        <div className="tiles" style={{ maxWidth: 420, margin: "50px auto 0" }} dangerouslySetInnerHTML={{ __html: SERVICES.filter((s) => s.home).map(tileHTML).join("") }} />
      </div>
    </section>
  );
}
