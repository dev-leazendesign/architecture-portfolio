'use strict';
// Self-contained, dependency-free 3D mesh viewer; these are new simplified interpretive studies,
// not imported CAD/BIM data. Each face is projected and depth sorted into a real orbitable 3D view.
(() => {
 const dialog=document.querySelector('#lightbox'), big=dialog.querySelector('img'), caption=dialog.querySelector('p');
 document.addEventListener('click',e=>{const a=e.target.closest('a[data-lightbox]');if(!a||!dialog.showModal)return;e.preventDefault();big.src=a.href;big.alt=a.querySelector('img').alt;caption.textContent=big.alt;dialog.showModal()});
 dialog.querySelector('button').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>{big.removeAttribute('src')});
 const math={clamp:(x,l,h)=>Math.max(l,Math.min(h,x)),rad:x=>x*Math.PI/180};
 const colors={stone:'#d7cbb5',sand:'#c6b8a0',roof:'#8f8370',glass:'#91a8a7',dark:'#766e61',green:'#a0a27b',lawn:'#c5c5a0',water:'#a3c3c2',path:'#e2d7c0',trim:'#efe5d2'};
 function mesh(){
  const faces=[];let layer=0;
  function setLayer(n){layer=n}
  function face(v,c){faces.push({v,c,layer})}
  function prism(p,y,h,c,top=c){face(p.map(([x,z])=>[x,y+h,z]),top);for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];face([[a[0],y,a[1]],[b[0],y,b[1]],[b[0],y+h,b[1]],[a[0],y+h,a[1]]],c)}}
  function box(x,z,w,d,y,h,c,top){prism([[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]],y,h,c,top)}
  function segment(a,b,width,y,h,c,top){const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);if(!L)return;const u=-dz/L*width/2,v=dx/L*width/2;prism([[a[0]+u,a[1]+v],[b[0]+u,b[1]+v],[b[0]-u,b[1]-v],[a[0]-u,a[1]-v]],y,h,c,top)}
  function disk(x,z,r,y,h,c,n=14){prism(Array.from({length:n},(_,i)=>[x+Math.cos(i*2*Math.PI/n)*r,z+Math.sin(i*2*Math.PI/n)*r]),y,h,c)}
  function tree(x,z,s=1){box(x,z,.13*s,.13*s,0,.8*s,'#786c59');disk(x,z,.48*s,.65*s,.65*s,'#929674',9);disk(x,z,.37*s,1.18*s,.42*s,'#a6ad83',9)}
  return {faces,face,prism,box,segment,disk,tree,setLayer};
 }
 function eagle(){
  const m=mesh();m.setLayer(-3);m.box(0,0,18,14,-.27,.2,'#b8ac96','#e5dfd1');const p=[[-7,-2.7],[-6.5,-4.05],[-4,-5.0],[-1.4,-4.65],[0,-4.12],[1.4,-4.65],[4,-5.0],[6.5,-4.05],[7,-2.7],[6.7,-.8],[4.7,1.75],[2.0,4.0],[.9,4.1],[0,5.4],[-.9,4.1],[-2,4],[-4.7,1.75],[-6.7,-.8]];
  m.setLayer(-2);m.prism(p,-.07,.1,colors.lawn);m.setLayer(-1);m.disk(.2,.05,1.45,.04,.04,colors.water,20);m.disk(-.15,.18,.43,.08,.08,colors.green);m.setLayer(0);m.tree(-.15,.18,.55);[[-3.6,-2.1],[3.6,-2.1],[-2.7,1.5],[2.7,1.5],[-7,4],[7,4]].forEach(a=>m.tree(...a,.8));
  for(let i=0;i<p.length;i++){let a=p[i],b=p[(i+1)%p.length];if(i===12||i===13){m.setLayer(-1);m.segment(a,b,1.3,.02,.1,colors.path);m.setLayer(0);continue}if(Math.hypot(b[0]-a[0],b[1]-a[1])<.1)continue;
   m.segment(a,b,.92,.04,.15,colors.sand);m.segment(a,b,.88,2.32,.28,colors.roof,'#c6b69a');
   for(const t of [0,.5,1]){const x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;m.box(x,z,.16,.16,.17,2.2,colors.dark)}
   if(i%3!==0)m.segment(a,b,.07,.36,1.87,colors.glass);
  }m.setLayer(-1);m.segment([0,5.4],[0,6.8],2,.01,.08,colors.path);return m.faces;
 }
 function science(){
  const m=mesh();m.setLayer(-3);m.box(0,0,23,18,-.22,.2,'#b8ad95','#ded7c8');m.setLayer(-2);m.box(0,1,7,5,0,.08,colors.lawn);m.setLayer(-1);m.box(0,-.8,2,8,.01,.08,colors.path);m.setLayer(0);
  // Rotated building bars and stepped end volumes, with rows of recessed-looking window faces.
  function wing(cx,cz,angle,w,d,h){
   const a=math.rad(angle),co=Math.cos(a),si=Math.sin(a);const tr=(x,y,z)=>[cx+x*co-z*si,y,cz+x*si+z*co];const start=m.faces.length;const n=mesh();n.box(0,0,w,d,0,h,colors.stone);n.box(0,0,w+.42,d+.42,h,.23,colors.roof);
   for(let lvl=0;lvl<Math.floor(h/1.4);lvl++){const y=.47+lvl*1.4;for(let x=-w/2+.62;x<w/2-.35;x+=1.15){n.box(x,-d/2-.02,.51,.04,y,.74,colors.glass);n.box(x,d/2+.02,.51,.04,y,.74,colors.glass)}}
   for(let z=-d/2+.55;z<d/2-.35;z+=1.05){for(let lvl=0;lvl<Math.floor(h/1.4);lvl++){let y=.47+lvl*1.4;n.box(-w/2-.02,z,.04,.48,y,.74,colors.glass);n.box(w/2+.02,z,.04,.48,y,.74,colors.glass)}}
   n.faces.forEach(f=>m.face(f.v.map(p=>tr(...p)),f.c));
  }
  wing(-5.1,-1,-32,8.8,4.1,4.2);wing(5.1,-1,32,8.8,4.1,4.2);wing(-7.6,3.4,-32,5.6,3.5,2.8);wing(7.6,3.4,32,5.6,3.5,2.8);wing(-9,5.3,-32,3.8,3,1.4);wing(9,5.3,32,3.8,3,1.4);
  m.box(0,-3.4,4.3,2.3,.1,3.4,colors.glass);m.box(0,-3.4,4.7,2.55,3.5,.22,colors.roof);
  for(const x of [-2,2]){m.box(x,-3.5,1.0,1.4,0,5.45,colors.glass);m.box(x,-3.5,1.25,1.6,5.45,.17,colors.roof)}
  for(let x=-1.8;x<=1.8;x+=.6)m.box(x,-4.59,.065,.02,.35,3.05,colors.trim);
  for(const a of [[-3.7,4.5],[-1.7,4.5],[1.7,4.5],[3.7,4.5],[-10,-3],[10,-3]])m.tree(...a,.9);return m.faces;
 }
 function shade(hex,f){const n=parseInt(hex.slice(1),16);return 'rgb('+[n>>16&255,n>>8&255,n&255].map(v=>Math.round(math.clamp(v*f,0,255))).join(',')+')'}
 function viewer(id,model,extent,height){
  const canvas=document.getElementById(id);if(!canvas)return;const ctx=canvas.getContext('2d');if(!ctx)return;
  let yaw=-.6,pitch=.57,zoom=1,down=null,raf=0;
  function project(p,w,h){const [x,y,z]=p;const a=x*Math.cos(yaw)-z*Math.sin(yaw),b=x*Math.sin(yaw)+z*Math.cos(yaw);const v=(y-height)*Math.cos(pitch)-b*Math.sin(pitch);const dep=b*Math.cos(pitch)+(y-height)*Math.sin(pitch);const k=Math.min(w/(extent*1.40),h/(extent*1.05))*zoom;return [w/2+a*k,h/2-v*k,dep]}
  function draw(){
   raf=0;const r=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);if(!r.width||!r.height)return;let w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
   const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#faf7ef');g.addColorStop(1,'#d5cbb9');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
   const fs=model.map(f=>{let pts=f.v.map(p=>project(p,w,h));return {pts,dep:pts.reduce((sum,p)=>sum+p[2],0)/pts.length,c:f.c,v:f.v,layer:f.layer}}).sort((a,b)=>a.layer-b.layer||a.dep-b.dep);
   for(let f of fs){const a=f.v[0],b=f.v[1],c=f.v[2],u=b.map((n,i)=>n-a[i]),v=c.map((n,i)=>n-a[i]);const normal=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...normal)||1;let light=.80+.20*Math.abs((normal[0]*.25+normal[1]*.78+normal[2]*.47)/l);ctx.beginPath();f.pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=shade(f.c,light);ctx.fill();ctx.strokeStyle='rgba(80,65,46,.17)';ctx.lineWidth=.6*dpr;ctx.stroke()}
  }
  function update(){if(!raf)raf=requestAnimationFrame(draw)}
  function action(a){if(a==='left')yaw-=.25;if(a==='right')yaw+=.25;if(a==='in')zoom=Math.min(2.4,zoom*1.18);if(a==='out')zoom=Math.max(.55,zoom/1.18);if(a==='top')pitch=1.46;if(a==='reset'){yaw=-.6;pitch=.57;zoom=1}update()}
  canvas.addEventListener('pointerdown',e=>{if(e.button!==0&&e.pointerType==='mouse')return;canvas.focus({preventScroll:true});down=[e.clientX,e.clientY,e.pointerId];canvas.setPointerCapture(e.pointerId)});
  canvas.addEventListener('pointermove',e=>{if(!down||down[2]!==e.pointerId)return;yaw+=(e.clientX-down[0])*.009;pitch=math.clamp(pitch+(e.clientY-down[1])*.007,.08,1.46);down=[e.clientX,e.clientY,e.pointerId];update()});
  for(const evt of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(evt,()=>{down=null});
  canvas.addEventListener('wheel',e=>{if(document.activeElement!==canvas)return;e.preventDefault();zoom=math.clamp(zoom*Math.exp(-e.deltaY*.001),.55,2.4);update()},{passive:false});
  canvas.addEventListener('keydown',e=>{const keys={ArrowLeft:'left',ArrowRight:'right','+':'in','=':'in','-':'out',Home:'reset'};if(keys[e.key]){e.preventDefault();action(keys[e.key])}else if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();pitch=math.clamp(pitch+(e.key==='ArrowUp'?.12:-.12),.08,1.46);update()}});
  document.querySelectorAll('[data-model="'+id+'"] button').forEach(b=>b.addEventListener('click',()=>action(b.dataset.action)));
  if(window.ResizeObserver)new ResizeObserver(update).observe(canvas);else window.addEventListener('resize',update);update();
 }
 viewer('eagle-model',eagle(),18,1.1);viewer('gulf-model',science(),24,1.8);
})();
