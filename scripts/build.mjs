// Builds dist/racers/ for the Cloudflare Worker (static assets) at
// https://opensource.solo.engineer/racers/. All game paths are relative, so the
// files are copied as-is; PostHog is injected when POSTHOG_PROJECT_TOKEN is set.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const out = "dist/racers";
rmSync("dist", { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const f of ["game.js", "favicon.ico", "icon.jpg", "screenshot.jpg", "icon-16.png", "icon-32.png", "icon-180.png", "icon-192.png", "icon-512.png"]) {
  cpSync(f, `${out}/${f}`);
}

let html = readFileSync("index.html", "utf8");
const token = process.env.POSTHOG_PROJECT_TOKEN;
if (token) {
  const snippet = `<script>
!function(t,e){var o,n,p,r;e.__SV||(window.posthog&&window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once unregister identify reset get_distinct_id opt_in_capturing opt_out_capturing set_config startSessionRecording stopSessionRecording".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
posthog.init(${JSON.stringify(token)},{api_host:"https://solo.engineer/ingest",ui_host:"https://us.posthog.com",person_profiles:"identified_only",autocapture:true,capture_pageview:"history_change",session_recording:{maskAllInputs:true}});
posthog.register({site:"opensource.solo.engineer",app:"racers"});
</script>`;
  html = html.replace("</head>", `${snippet}\n</head>`);
} else {
  console.warn("[build] POSTHOG_PROJECT_TOKEN not set: building without analytics");
}
writeFileSync(`${out}/index.html`, html);
console.log("[build] dist/racers ready");
