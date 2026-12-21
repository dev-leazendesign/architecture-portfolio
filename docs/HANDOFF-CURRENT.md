# Le’Azen architectural portfolio — luxury 5 — 2026-12-20

## VERIFIED assets and user intent
- Public portfolio URL https://leazenproducts.com/portfolio/ and front card direct QR (300 DPI; QR independently decoded at full and half size). Software QR remains https://leazenproducts.com/software without pixel changes.
- Original provided PDFs were reviewed visually. Only selected embedded artwork and already-public visualizations are included; no original resume PDF, phone, private email, full drawing sets, or address-bearing drawing sheets are in this source; legacy already-public image filenames remain unchanged. Public résumé at bottom transcribes/summarizes the supplied latest one-page résumé, with company email replacing personal contacts. No claim of professional architect licensure.
- Gallery: Heritage House, Eagle Pavilion, Gulf Park Science Village, residential presentation studies, Wesley Foundation student center, fire station exterior rendering, apartment complex exterior. Gulf Park is explicitly a team project, with user contribution scoped. Existing AI-assisted renderings labeled as presentation studies. Fire station basic floor plan omitted. Images enlarge via accessible lightbox.
- Navigation 3D: two original lightweight interactive mesh interpretations based on provided renderings and illustrated pavilion geometry; not exact BIM/CAD, construction geometry or measured models. Native source geometry of the user projects was not supplied.
- Fonts locally hosted under their OFL, no trackers or third-party runtime libraries. Responsive layouts, keyboard controls, and CSP. Old uncurated full drawing-sheet links not featured and not re-uploaded.
- Card artifacts retained in the user's private documents; do not commit raw personal PDFs or private project files.

## Deploy / resume
- Existing independent Cloudflare Worker leazen-architecture-portfolio (Free plan; routes exactly leazenproducts.com/portfolio* and www.leazenproducts.com/portfolio*). Preserve routes; do not redeploy leazen-products-store or change the live survey, licensing, checkout, or payment gates. Existing deployed exhibition-4 version bf1e5e36 can be rolled back via Worker deployments.
- Config wrangler.jsonc + worker.mjs + public/portfolio; deploy with `npx wrangler deploy` only in authorized no-additional-cost environment. No GitHub Actions required or supplied. The Cloudflare free-plan Git build integration may deploy it from this repository. Do not upgrade plan or enable paid usage.
- Run `node --check public/portfolio/app.js` and `node --check worker.mjs`, verify all local images resolve, mobile layout, lightbox, model rotate/zoom/reset and bottom résumé; after deployment GET /portfolio/ and check header X-LeAzen-Portfolio: luxury-5. Verify /api/sales/survey remains 422 invalid for a safe same-origin empty JSON POST.
- Full visual and deployed verification status must be checked against current Worker version before reporting success.

## Cloudflare connection — VERIFIED
- 2026-12-20: connected the existing free-plan leazen-architecture-portfolio Worker to dev-leazendesign/architecture-portfolio, production main, deploy command npx wrangler deploy; preview builds disabled. The dashboard confirmed the connection and requested a new commit to trigger its first build. This commit is that deployment trigger. Live validation remains pending until the deployment succeeds.
- Source commit 9b3814a4f600e8b11a7697e811bfe9d920f4ef64 includes all 32 source, asset and handoff files. Static path checks, Node syntax checks, résumé section placement and private contact exclusion checks passed locally. No GitHub Actions workflow was added or used.

## Live acceptance — VERIFIED 2026-12-20
- Production URL returned HTTP 200 with X-LeAzen-Portfolio: luxury-5. Actual browser confirmed the hero, navigation, gallery lightbox (fire station rendering opens/closes), both 3D canvases, orbit/zoom/top/reset buttons and résumé at bottom. The desktop screenshot showed the matching warm ivory, charcoal and gold style.
- Worker route, method and CSP header smoke tests passed locally. Empty same-origin survey POST returned expected HTTP 422 invalid, confirming existing intake remains enabled (no survey data submitted). The drafting QR is direct to the live portfolio. Front normal/bleed/preview Library IDs: libfile_db6e2f151dd481919e1ec8a372687142, libfile_cd991340832c81919b63d7778f2506f8, libfile_7ded695ddce0819187db9a9bc2b03024.
- This follow-up commit corrects model ground-plane occlusion by sorting base, site surfaces and geometry in separate layers and fits the model to its canvas. JS cache-busted to 20261220b. Final follow-up publication and phone-sized layout verification pending until assessed. No native CAD files were available.
