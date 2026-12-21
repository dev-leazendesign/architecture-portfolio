# Le’Azen architectural portfolio — luxury 5 — 2026-12-20

## VERIFIED assets and user intent
- Public portfolio URL https://leazenproducts.com/portfolio/ and front card direct QR (300 DPI; QR independently decoded at full and half size). Software QR remains https://leazenproducts.com/software without pixel changes.
- Original provided PDFs were reviewed visually. Only selected embedded artwork and already-public visualizations are included; no original resume PDF, phone, private email, full drawing sets, addresses, or client project names are in this source. Public résumé at bottom transcribes/summarizes the supplied latest one-page résumé, with company email replacing personal contacts. No claim of professional architect licensure.
- Gallery: Heritage House, Eagle Pavilion, Gulf Park Science Village, residential presentation studies, Wesley Foundation student center, fire station exterior rendering, apartment complex exterior. Gulf Park is explicitly a team project, with user contribution scoped. Existing AI-assisted renderings labeled as presentation studies. Fire station basic floor plan omitted. Images enlarge via accessible lightbox.
- Navigation 3D: two original lightweight interactive mesh interpretations based on provided renderings and illustrated pavilion geometry; not exact BIM/CAD, construction geometry or measured models. Native source geometry of the user projects was not supplied.
- Fonts locally hosted under their OFL, no trackers or third-party runtime libraries. Responsive layouts, keyboard controls, and CSP. Old uncurated full drawing-sheet links not featured and not re-uploaded.
- Card artifacts retained in the user's private documents; do not commit raw personal PDFs or private project files.

## Deploy / resume
- Existing independent Cloudflare Worker leazen-architecture-portfolio (Free plan; routes exactly leazenproducts.com/portfolio* and www.leazenproducts.com/portfolio*). Preserve routes; do not redeploy leazen-products-store or change the live survey, licensing, checkout, or payment gates. Existing deployed exhibition-4 version bf1e5e36 can be rolled back via Worker deployments.
- Config wrangler.jsonc + worker.mjs + public/portfolio; deploy with `npx wrangler deploy` only in authorized no-additional-cost environment. No GitHub Actions required or supplied. The Cloudflare free-plan Git build integration may deploy it from this repository. Do not upgrade plan or enable paid usage.
- Run `node --check public/portfolio/app.js` and `node --check worker.mjs`, verify all local images resolve, mobile layout, lightbox, model rotate/zoom/reset and bottom résumé; after deployment GET /portfolio/ and check header X-LeAzen-Portfolio: luxury-5. Verify /api/sales/survey remains 422 invalid for a safe same-origin empty JSON POST.
- Full visual and deployed verification status must be checked against current Worker version before reporting success.
