import { CONFIG, SERVICES, WHY, ph } from "./data";
import { icon } from "./art";
import { heroArt } from "./mktart";
import { tileHTML } from "./ui";

export const home = {
  tiles: SERVICES.filter((s) => s.home).map(tileHTML).join(""),
  also: [
    ["Online Reputation", "/services/online-reputation-management"],
    ["Branding", "/services/branding"],
    ["Marketing Audit", "/free-audit"],
  ].map((a) => `<a class="btn btn--ghost" href="${a[1]}">${a[0]}</a>`).join(""),
  heroPic: heroArt(),
  whySub: `Growing brands since ${ph(CONFIG.founded)}<i></i>${icon("award").replace("<svg", '<svg style="width:20px;height:20px"')}Google &amp; Meta certified`,
  why: WHY.slice(2),
};
