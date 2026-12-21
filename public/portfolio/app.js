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
  // Visual reconstruction from the owner's portfolio pp.22–25:
  // asymmetrical curved bars, two-storey cream masonry, metal shed roofs,
  // stepped one-storey ends, full-height glazed stairs and curved terrace link.
  const m=mesh(),stone='#e4dece',plinth='#b6ab95',metal='#827e72',metalLight='#a8a297',bronze='#a28d6c',glass='#789092',darkGlass='#526b6b',trim='#c9bba5';
  m.setLayer(-3);m.box(0,1,27,20,-.20,.19,'#b8aa92','#e0d7c6');m.setLayer(-2);
  // Clean presentation base, courtyard paving (not a surveyed site plan).
  m.prism([[-7,-5],[7,-5],[10,1],[7,8],[-7,8],[-10,1]],-.01,.025,'#d1cbb6');
  m.setLayer(0);
  function quad(a,b,c,d,col){m.face([a,b,c,d],col)}
  // Exterior glazing is divided into bronze-framed lights, with each pane offset from the wall.
  function curtain(a,b,y0,y1,n,rows,col=glass){
   const p=(t,y)=>[a[0]+(b[0]-a[0])*t,y,a[1]+(b[1]-a[1])*t];
   for(let i=0;i<n;i++)for(let j=0;j<rows;j++){
    let t=i/n,t2=(i+1)/n,q=y0+(y1-y0)*j/rows,q2=y0+(y1-y0)*(j+1)/rows,dt=.035/n,dy=.055;
    quad(p(t+dt,q+dy),p(t2-dt,q+dy),p(t2-dt,q2-dy),p(t+dt,q2-dy),(i+j)%5===0?darkGlass:col)
   }
   for(let i=0;i<=n;i++){let q=p(i/n,0);m.box(q[0],q[2],.075,.075,y0,y1-y0,bronze)}
   for(let j=0;j<=rows;j++)m.segment(a,b,.075,y0+(y1-y0)*j/rows-.035,.07,bronze)
  }
  function mass(map,stations,height,options={}){
   // Each station is [length, center, half-width, roof-height], strips follow the sweep.
   const roof=stations.map(([u,v,w,h])=>[map(u,v-w,h),map(u,v+w,h)]);
   const edge=(u,v,y)=>map(u,v,y);
   const s=stations;const top=options.top||metal;
   // Segment long, broad walls for correct occlusion and architectural joints.
   for(let i=0;i<s.length-1;i++){
    const [u,v,w,h]=s[i],[u2,v2,w2,h2]=s[i+1];
    for(let side of [-1,1]){
     const a=edge(u,v+side*w,0),b=edge(u2,v2+side*w2,0),at=edge(u,v+side*w,h),bt=edge(u2,v2+side*w2,h2);
     quad(a,b,bt,at,stone);m.segment([a[0],a[2]],[b[0],b[2]],.085,0,.14,plinth);
     const count=Math.max(1,Math.round((u2-u)/.92));
     for(let k=0;k<count;k++)for(let level=0;level<height;level++){
      if(options.glazedEnd && i===s.length-2 && side===options.glazedEnd)continue;
      const t=(k+.5)/count,win=(options.slit&&i<2)? .57:.37, hh=(options.slit&&i<2)? .24:.69;
      const y=.53+level*1.43,offset=.026;
      const centerU=u+(u2-u)*t, centerV=v+(v2-v)*t+side*(w+(w2-w)*t+offset);
      const point=(du,dy)=>edge(centerU+du,centerV+(v2-v+side*(w2-w))/(u2-u)*du,y+dy);
      quad(point(-win/2-.05,-.05),point(win/2+.05,-.05),point(win/2+.05,hh+.05),point(-win/2-.05,hh+.05),bronze);
      quad(point(-win/2,0),point(win/2,0),point(win/2,hh),point(-win/2,hh),darkGlass);
      const div=point(0,0),div2=point(0,hh);m.segment([div[0],div[2]],[div2[0]+.015,div2[2]],.045,div[1],hh,bronze)
     }
    }
    // Broad roof strips with generous overhang, seam lines across the sloping metal roof.
    const over=.23,L=edge(u-(i===0?.20:0),v-w-over,h+.07),R=edge(u-(i===0?.20:0),v+w+over,h+.07),L2=edge(u2+(i===s.length-2?.24:0),v2-w2-over,h2+.07),R2=edge(u2+(i===s.length-2?.24:0),v2+w2+over,h2+.07);
    quad(L,R,R2,L2,top);for(const [a,b] of [[L,L2],[R,R2]])quad(a,b,[b[0],b[1]-.10,b[2]],[a[0],a[1]-.10,a[2]],metal);
    const ribs=Math.max(1,Math.round((u2-u)/.19));for(let r=1;r<=ribs;r++){
     let t=r/(ribs+1),a=L.map((x,k)=>x+(L2[k]-x)*t),b=R.map((x,k)=>x+(R2[k]-x)*t);let a2=a.map((x,k)=>x+(L2[k]-L[k])*.004),b2=b.map((x,k)=>x+(R2[k]-R[k])*.004);
     quad([a[0],a[1]+.012,a[2]],[b[0],b[1]+.012,b[2]],[b2[0],b2[1]+.012,b2[2]],[a2[0],a2[1]+.012,a2[2]],metalLight)
    }
   }
   for(const i of [0,s.length-1]){
    const [u,v,w,h]=s[i],a=edge(u,v-w,0),b=edge(u,v+w,0),aa=edge(u,v-w,h),bb=edge(u,v+w,h);
    quad(a,b,bb,aa,stone);const off=i===0?-.025:.025;
    for(let j=0;j<Math.max(2,Math.round(w*2/1.05));j++)for(let l=0;l<height;l++){
     const n=Math.max(2,Math.round(w*2/1.05)),x=v-w+(j+.5)*2*w/n,y=.52+l*1.43;
     quad(edge(u+off,x-.23,y-.04),edge(u+off,x+.23,y-.04),edge(u+off,x+.23,y+.75),edge(u+off,x-.23,y+.75),bronze);
     quad(edge(u+off*1.7,x-.17,y),edge(u+off*1.7,x+.17,y),edge(u+off*1.7,x+.17,y+.68),edge(u+off*1.7,x-.17,y+.68),darkGlass)
    }
   }
  }
  function local(cx,cz,angle){let a=math.rad(angle),c=Math.cos(a),s=Math.sin(a);return (u,v,y)=>[cx+u*c-v*s,y,cz+u*s+v*c]}
  function tower(map,u,v,w,d,h,cap=true){
   let pts=[[u-w/2,v-d/2],[u+w/2,v-d/2],[u+w/2,v+d/2],[u-w/2,v+d/2]].map(p=>map(p[0],p[1],0));
   for(let i=0;i<4;i++){let a=pts[i],b=pts[(i+1)%4];curtain([a[0],a[2]],[b[0],b[2]],.15,h,2,Math.max(2,Math.round(h/1.06)))}
   m.prism(pts.map(p=>[p[0],p[2]]),0,.14,plinth);if(cap)m.prism(pts.map(p=>[p[0],p[2]]),h,.12,bronze,metal);
   else for(let i=0;i<4;i++){let a=pts[i],b=pts[(i+1)%4];m.segment([a[0],a[2]],[b[0],b[2]],.11,h,.10,bronze)}
  }
  // Left / Oceanography side: narrow curved two-storey bar, cross-shaped outer wing,
  // smaller single-storey classroom wings and projecting entry stair on the link.
  const left=local(-3.5,-4.0,140);
  mass(left,[[0,0,1.45,2.95],[2.0,-.18,1.67,2.98],[4.1,-.34,1.88,3.08],[5.8,-.27,1.93,3.13],[7.9,.05,2.05,3.13],[9.1,.22,1.55,3.12]],2,{slit:true,top:'#a39d90'});
  mass(left,[[5.5,-1.95,.93,3.08],[7.7,-1.95,1.05,3.10],[8.8,-1.95,.93,3.12]],2,{top:'#a39d90'});
  mass(left,[[7.8,1.20,1.62,1.52],[10.5,1.20,1.62,1.52],[11.4,1.20,1.62,1.52]],1,{top:'#a49e90'});
  mass(left,[[6.8,-2.63,1.18,1.50],[9.3,-2.63,1.22,1.50]],1,{top:'#aaa496'});
  tower(left,.1,-1.35,.92,1.16,4.15,true);
  // Right / Hydrography side: broad, dramatically rising curved shed roof,
  // low ribbons, tall glazed entrance, and a detached-looking two-bay garage.
  const right=local(3.5,-4.0,40);
  mass(right,[[0,0,1.67,3.21],[2.2,-.13,1.94,3.32],[4.3,-.27,2.15,3.62],[6.55,-.20,2.30,4.07],[8.65,.05,2.34,4.55]],2,{slit:true,top:'#8f8c82'});
  mass(right,[[4.8,2.07,1.18,1.50],[7.8,2.45,1.18,1.57],[9.25,2.48,1.15,1.58]],1,{top:'#8d8a7e'});
  mass(right,[[6.55,-2.22,1.14,1.48],[9.1,-2.22,1.20,1.55]],1,{top:'#989388'});
  // Tall curtain wall at outer end, transparent-colour glazing and bronze structure.
  tower(right,8.89,.45,.70,1.82,4.48,false);
  tower(right,.05,-1.43,.91,1.16,4.23,false);
  const gm=(u,v,y)=>right(u+9.2,v-1.2,y);
  mass(gm,[[0,0,1.38,1.57],[2.65,0,1.38,1.59]],1,{top:'#928d81'});
  for(let v of [-.69,.69]){let a=gm(2.69,v-.59,.12),b=gm(2.69,v+.59,.12),c=gm(2.69,v+.59,1.28),d=gm(2.69,v-.59,1.28);quad(a,b,c,d,'#beb9aa');for(let j=0;j<10;j++){let y=.15+j*.11;quad(gm(2.70,v-.58,y),gm(2.70,v+.58,y),gm(2.70,v+.58,y+.015),gm(2.70,v-.58,y+.015),'#8e897d')}}
  // Curved, two-storey connector: covered ground-floor link plus open terrace roof
  // with inner and outer arcs rather than the previous solid rectangular block.
  const arc=(r,t)=>[r*Math.sin(t),1-r*Math.cos(t)],steps=24;
  for(let i=0;i<steps;i++){
   let a=-.70+1.4*i/steps,b=-.70+1.4*(i+1)/steps,A=arc(4.3,a),B=arc(4.3,b),C=arc(6.55,b),D=arc(6.55,a);
   m.prism([A,B,C,D],.06,.11,plinth,trim);m.prism([A,B,C,D],2.59,.17,trim,'#dcd3bf');
   // Glazed curved elevations and terrace parapets.
   curtain(A,B,.21,2.58,1,2,(i%3===0?'#9aa9a2':glass));
   curtain(D,C,.21,2.58,1,2,(i%4===0?'#9aa9a2':glass));
   for(const [p,q] of [[A,B],[D,C]]){m.segment(p,q,.08,2.76,.10,trim);m.segment(p,q,.048,3.04,.045,bronze);if(i%2===0)m.box(p[0],p[1],.055,.055,2.86,.20,bronze)}
  }
  return m.faces;
 }
 function shade(hex,f){const n=parseInt(hex.slice(1),16);return 'rgb('+[n>>16&255,n>>8&255,n&255].map(v=>Math.round(math.clamp(v*f,0,255))).join(',')+')'}
 // Depth-tested hardware rendering for the detailed Science Village, avoiding
 // painter-sort artifacts where the curved elevations and stepped wings overlap.
 function gpuRenderer(canvas,faces){
  const gl=canvas.getContext('webgl',{alpha:false,antialias:true});if(!gl)return null;
  const shader=(type,src)=>{const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh));return sh};
  const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,`attribute vec3 position;attribute vec3 color;uniform vec4 orbit;uniform vec4 scale;varying vec3 tint;void main(){float a=position.x*orbit.x-position.z*orbit.y;float b=position.x*orbit.y+position.z*orbit.x;float y=position.y-scale.z;gl_Position=vec4(a*scale.x,(y*orbit.z-b*orbit.w)*scale.y,-(b*orbit.z+y*orbit.w)*scale.w,1.0);tint=color;}`));
  gl.attachShader(program,shader(gl.FRAGMENT_SHADER,`precision mediump float;varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.0);}`));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));gl.useProgram(program);
  const data=[];for(const f of faces){const a=f.v[0],b=f.v[1],c=f.v[2],u=b.map((n,i)=>n-a[i]),v=c.map((n,i)=>n-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1;
   const light=.76+.24*Math.abs((n[0]*.35+n[1]*.83+n[2]*.44)/l),hex=parseInt(f.c.slice(1),16),rgb=[hex>>16&255,hex>>8&255,hex&255].map(v=>v*light/255);
   for(let j=1;j<f.v.length-1;j++)for(const point of [f.v[0],f.v[j],f.v[j+1]])data.push(...point,...rgb);
  }
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);
  for(const [name,offset] of [['position',0],['color',12]]){let idx=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(idx);gl.vertexAttribPointer(idx,3,gl.FLOAT,false,24,offset)}
  const orbit=gl.getUniformLocation(program,'orbit'),scale=gl.getUniformLocation(program,'scale');
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(.946,.925,.88,1);
  return (w,h,yaw,pitch,zoom,extent,height)=>{gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const k=Math.min(w/(extent*1.24),h/(extent*.93))*zoom;gl.uniform4f(orbit,Math.cos(yaw),Math.sin(yaw),Math.cos(pitch),Math.sin(pitch));gl.uniform4f(scale,k*2/w,k*2/h,height,1/(extent*2));gl.drawArrays(gl.TRIANGLES,0,data.length/6)};
 }
 function viewer(id,model,extent,height){
  const canvas=document.getElementById(id);if(!canvas)return;const gpu=id==='gulf-model'?gpuRenderer(canvas,model):null;const ctx=gpu?null:canvas.getContext('2d');if(!gpu&&!ctx)return;
  const defaultYaw=id==='gulf-model'?-.14:-.6,defaultPitch=id==='gulf-model'?.73:.57;let yaw=defaultYaw,pitch=defaultPitch,zoom=1,down=null,raf=0;
  function project(p,w,h){const [x,y,z]=p;const a=x*Math.cos(yaw)-z*Math.sin(yaw),b=x*Math.sin(yaw)+z*Math.cos(yaw);const v=(y-height)*Math.cos(pitch)-b*Math.sin(pitch);const dep=b*Math.cos(pitch)+(y-height)*Math.sin(pitch);const k=Math.min(w/(extent*1.40),h/(extent*1.05))*zoom;return [w/2+a*k,h/2-v*k,dep]}
  function draw(){
   raf=0;const r=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);if(!r.width||!r.height)return;let w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
   if(gpu){gpu(w,h,yaw,pitch,zoom,extent,height);return}
   const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#faf7ef');g.addColorStop(1,'#d5cbb9');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
   const fs=model.map(f=>{let pts=f.v.map(p=>project(p,w,h));return {pts,dep:pts.reduce((sum,p)=>sum+p[2],0)/pts.length,c:f.c,v:f.v,layer:f.layer}}).sort((a,b)=>a.layer-b.layer||a.dep-b.dep);
   for(let f of fs){const a=f.v[0],b=f.v[1],c=f.v[2],u=b.map((n,i)=>n-a[i]),v=c.map((n,i)=>n-a[i]);const normal=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...normal)||1;let light=.80+.20*Math.abs((normal[0]*.25+normal[1]*.78+normal[2]*.47)/l);ctx.beginPath();f.pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=shade(f.c,light);ctx.fill();ctx.strokeStyle='rgba(80,65,46,.17)';ctx.lineWidth=.6*dpr;ctx.stroke()}
  }
  function update(){if(!raf)raf=requestAnimationFrame(draw)}
  function action(a){if(a==='left')yaw-=.25;if(a==='right')yaw+=.25;if(a==='in')zoom=Math.min(2.4,zoom*1.18);if(a==='out')zoom=Math.max(.55,zoom/1.18);if(a==='top')pitch=1.46;if(a==='reset'){yaw=defaultYaw;pitch=defaultPitch;zoom=1}update()}
  canvas.addEventListener('pointerdown',e=>{if(e.button!==0&&e.pointerType==='mouse')return;canvas.focus({preventScroll:true});down=[e.clientX,e.clientY,e.pointerId];canvas.setPointerCapture(e.pointerId)});
  canvas.addEventListener('pointermove',e=>{if(!down||down[2]!==e.pointerId)return;yaw+=(e.clientX-down[0])*.009;pitch=math.clamp(pitch+(e.clientY-down[1])*.007,.08,1.46);down=[e.clientX,e.clientY,e.pointerId];update()});
  for(const evt of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(evt,()=>{down=null});
  canvas.addEventListener('wheel',e=>{if(document.activeElement!==canvas)return;e.preventDefault();zoom=math.clamp(zoom*Math.exp(-e.deltaY*.001),.55,2.4);update()},{passive:false});
  canvas.addEventListener('keydown',e=>{const keys={ArrowLeft:'left',ArrowRight:'right','+':'in','=':'in','-':'out',Home:'reset'};if(keys[e.key]){e.preventDefault();action(keys[e.key])}else if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();pitch=math.clamp(pitch+(e.key==='ArrowUp'?.12:-.12),.08,1.46);update()}});
  document.querySelectorAll('[data-model="'+id+'"] button').forEach(b=>b.addEventListener('click',()=>action(b.dataset.action)));
  if(window.ResizeObserver)new ResizeObserver(update).observe(canvas);else window.addEventListener('resize',update);update();
 }
 viewer('eagle-model',eagle(),18,1.1);viewer('gulf-model',science(),28,1.35);
})();
