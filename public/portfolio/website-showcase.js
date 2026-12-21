// Software landing-page enhancement only. Existing storefront rendering, survey,
// authentication, product status and commerce are untouched. Native migration is
// staged in the storefront repository.
(() => {
 'use strict';
 const id='leazen-website-development';
 const markup=`<style>
 :host{display:block;isolation:isolate;color:#f6f1e6;background:#1b201e;font:16px/1.65 system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;box-sizing:border-box}
 *,*:before,*:after{box-sizing:border-box}
 section{max-width:1320px;padding:clamp(50px,7vw,105px) clamp(24px,5vw,80px);margin:auto}
 .eyebrow{font-size:12px;text-transform:uppercase;letter-spacing:.19em;font-weight:650;color:#d6bf96;margin:0 0 15px}
 h2{font-family:Georgia,'Times New Roman',serif;font-size:clamp(38px,5vw,66px);font-weight:400;letter-spacing:-.035em;line-height:1.06;margin:0 0 20px}
 h2 em{color:#e3cba4;font-weight:400}p{margin:0;color:#d4d4cb}
 .grid{display:grid;grid-template-columns:1fr 1.08fr;align-items:center;gap:clamp(30px,6vw,80px)}
 ul{list-style:none;padding:0;margin:26px 0;display:grid;gap:12px}
 li{border-top:1px solid #ffffff24;padding-top:10px;color:#eee8db;display:flex;gap:10px;align-items:baseline}
 li:before{content:'◆';color:#cdb58b;font-size:10px}
 .links{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
 a{color:inherit;text-decoration:none}a:focus-visible{outline:3px solid #ebce9d;outline-offset:4px}
 .button{display:inline-flex;align-items:center;gap:10px;justify-content:center;padding:13px 20px;font-weight:600;font-size:14px;background:#dfc59c;color:#1c211e;border:1px solid #dfc59c;min-height:46px}
 .button:hover{background:#f4dfbc}
 .example{background:#f7f4ed;color:#272822;display:block;border:1px solid #ddc6a4;box-shadow:0 22px 50px #0005;overflow:hidden;transition:transform .2s}
 .example:hover{transform:translateY(-3px)}
 .browser{height:35px;display:flex;align-items:center;gap:5px;background:#262b28;padding:0 12px;color:#e6e0d4;font-size:11px}
 .dot{height:7px;width:7px;border-radius:50%;background:#b6ab95}.address{margin:auto;padding-right:20px;white-space:nowrap}
 .preview{display:grid;grid-template-columns:.9fr 1.1fr;min-height:242px;align-items:stretch}
 .preview-text{padding:clamp(15px,3vw,35px);align-self:center;background:#f3eee2}
 .preview-text small{font-size:9px;text-transform:uppercase;letter-spacing:.16em;color:#8c7450}
 .preview-text strong{display:block;font:clamp(22px,3vw,38px)/1.06 Georgia,serif;margin:12px 0;color:#23251f}
 .preview-text span{font-size:11px;color:#635d50}
 .preview img{width:100%;height:100%;min-height:242px;object-fit:cover}
 .caption{display:flex;justify-content:space-between;gap:16px;align-items:center;padding:16px 18px;border-top:1px solid #d4c6af;font-size:13px;font-weight:650}
 .caption small{font-weight:400;color:#6b6253}
 .secondary{display:block;margin-top:18px;font-size:14px;color:#e3cba4;text-decoration:underline;text-underline-offset:4px}
 @media(max-width:780px){.grid{grid-template-columns:1fr}.preview{min-height:190px}.preview img{min-height:190px}.caption{align-items:start}.caption small{display:block}}
 @media(prefers-reduced-motion:reduce){.example{transition:none}}
 </style>
 <section aria-labelledby="website-dev-title"><div class="grid"><div><p class="eyebrow">Website development</p><h2 id="website-dev-title">A better website.<br><em>A better first impression.</em></h2><p>Give your business a website that reflects the quality of your work and makes it easier for customers to reach you. We design and develop custom, mobile-friendly websites around your goals.</p><ul><li>Modern website design and redesign</li><li>Interactive portfolios and product showcases</li><li>Customer inquiries, surveys and service workflows</li><li>Custom integrations and business tools</li></ul><div class="links"><a class="button" href="mailto:dev@leazendesign.com?subject=Website%20development%20inquiry">Discuss your website <span aria-hidden="true">↗</span></a></div></div><div><a class="example" href="/portfolio/" aria-label="Explore the live Le’Azen architectural portfolio website"><div class="browser" aria-hidden="true"><i class="dot"></i><i class="dot"></i><i class="dot"></i><span class="address">leazenproducts.com/portfolio/</span></div><div class="preview"><div class="preview-text"><small>Le’Azen Design</small><strong>Architecture, beautifully presented.</strong><span>Selected work · Interactive models · Professional portfolio</span></div><img src="/portfolio/assets/223-living.webp" alt="Architectural visualization featured in the live portfolio" loading="lazy" width="600" height="480"></div><div class="caption"><div>Explore a live website example<br><small>Le’Azen architectural portfolio</small></div><span aria-hidden="true">↗</span></div></a><a class="secondary" href="/">See our custom software storefront →</a></div></div></section>`;
 let frame=0;
 const install=()=>{
  frame=0;
  const path=location.pathname.replace(/\/$/,'');
  const current=document.getElementById(id);
  if(path!=='/software'){current?.remove();return}
  // Insert after hydration into the page's main region, outside the existing
  // SoftwareCinema component. React never owns the contents of this shadow root.
  const main=document.querySelector('main');
  if(!main||!main.querySelector('.forge-closing')||main.querySelector('[data-native-website-showcase]')){current?.remove();return}
  if(current)return;
  const host=document.createElement('div');host.id=id;host.attachShadow({mode:'open'}).innerHTML=markup;main.appendChild(host);
 };
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(install)};
 const start=()=>{schedule();new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});window.addEventListener('popstate',schedule)};
 if(document.readyState==='complete')setTimeout(start,150);else window.addEventListener('load',()=>setTimeout(start,150),{once:true});
})();
