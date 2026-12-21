// Progressive enhancement: reveal each composition independently on entry.
// Content is never pre-hidden; reduced-motion, disabled JS and older browsers
// still receive the complete readable portfolio.
(() => {
 'use strict';
 if(!('IntersectionObserver' in window)||!window.matchMedia)return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 if(reduced.matches)return;
 const targets=[...document.querySelectorAll('.hero-text,.hero-image,.section-title,.project-intro,.work-image,.model-card,.resume-block,.resume-experience > h3,.resume-role,.resume-document-copy,.resume-document-preview,footer .shell')];
 const io=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   io.unobserve(entry.target);
   if(!reduced.matches)entry.target.classList.add('portfolio-revealed');
  }
 },{rootMargin:'0px 0px 30px 0px',threshold:.06});
 targets.forEach((el,i)=>{
  // Only paired gallery items get a slight stagger; no extra delay on mobile.
  if(el.matches('.gallery > .work-image:not(.lead)')&&i%2===0)el.classList.add('reveal-stagger');
  if(el.matches('.hero-image,.resume-document-preview'))el.classList.add('reveal-from-right');
  if(el.matches('.hero-text,.resume-document-copy'))el.classList.add('reveal-from-left');
  io.observe(el);
 });
 function onMotionChange(e){if(e.matches){io.disconnect();targets.forEach(el=>el.classList.remove('portfolio-revealed'))}}
 if(reduced.addEventListener)reduced.addEventListener('change',onMotionChange);
 else if(reduced.addListener)reduced.addListener(onMotionChange);
})();
