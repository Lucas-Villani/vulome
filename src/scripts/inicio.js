// Inicio: aparición al hacer scroll, contadores (18 g y 80 °C), filtros por línea y el ritual animado con videos.

(()=>{
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- reveal: solo lo que está bajo el pliegue espera ---- */
const rvs=[...document.querySelectorAll('.rv')];
if(!RM && 'IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const el=e.target;const d=el.dataset.d||0;setTimeout(()=>el.classList.remove('wait'),d);io.unobserve(el);}}),{rootMargin:'0px 0px -8% 0px'});
  rvs.forEach(el=>{const r=el.getBoundingClientRect();if(r.top>innerHeight){el.classList.add('wait');io.observe(el);}});
  // cascada dentro de cada grilla
  document.querySelectorAll('.mos,.stg,.hm').forEach(g=>[...g.children].forEach((c,i)=>c.dataset.d=i*120));
}

/* ---- contadores de los datos: 18 g sube desde 0, 80 °C baja desde 100 ---- */
if(!RM && 'IntersectionObserver' in window){
  document.querySelectorAll('[data-cuenta]').forEach(el=>{
    const fin=+el.dataset.cuenta, ini=+(el.dataset.de||0);
    const io2=new IntersectionObserver(es=>{if(!es.some(e=>e.isIntersecting))return;io2.disconnect();const t0=performance.now();
      const tick=t=>{const k=Math.min(1,(t-t0)/900);el.textContent=Math.round(ini+(fin-ini)*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(tick);};requestAnimationFrame(tick);},{threshold:.5});
    io2.observe(el);
  });
}

/* ---- filtros por línea ---- */
document.querySelectorAll('.chips[data-grid]').forEach(tf=>{const tg=document.getElementById(tf.dataset.grid);tf.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tf.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));const f=b.dataset.f;tg.querySelectorAll('.card').forEach(c=>{c.hidden=!(f==='all'||c.dataset.t===f);});});});

/* ---- ritual: escena controlada por el scroll ---- */
const sec=document.getElementById('ritual'); if(!sec) return; const cv=document.getElementById('cv'), ctx=cv.getContext('2d');
const chaps=[...sec.querySelectorAll('.chap')], dots=[...sec.querySelectorAll('.dots button')], bar=document.getElementById('bar');
const css=getComputedStyle(document.documentElement);
const HU='245,243,239';
let W=0,H=0,DPR=1, P=0, shown=0, visible=false;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function size(){const r=cv.getBoundingClientRect();DPR=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);ctx.setTransform(DPR,0,0,DPR,0,0);}
// granos: posiciones fijas pseudoaleatorias
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(7);
const beans=[...Array(34)].map(()=>({x:rnd()-.5,ph:rnd(),r:rnd()*Math.PI,s:.8+rnd()*.4}));
const grounds=[...Array(260)].map(()=>{const a=rnd()*Math.PI*2,d=Math.sqrt(rnd());return {a,d,n:rnd()};});
const st=(a)=>`rgba(${HU},${a})`;
function bean(x,y,r,s,k){ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.beginPath();ctx.ellipse(0,0,7*s*k,10*s*k,0,0,Math.PI*2);ctx.fillStyle=st(.9);ctx.fill();ctx.beginPath();ctx.moveTo(0,-8*s*k);ctx.quadraticCurveTo(-3*k,0,0,8*s*k);ctx.strokeStyle='rgba(21,18,15,.8)';ctx.lineWidth=1.4*k;ctx.stroke();ctx.restore();}
function rr(x,y,w,h,r){ctx.beginPath();ctx.roundRect?ctx.roundRect(x,y,w,h,r):ctx.rect(x,y,w,h);}
function scene1(t,k,cx,cy,time){
  // tolva
  ctx.strokeStyle=st(.55);ctx.lineWidth=1.5*k;
  ctx.beginPath();ctx.moveTo(cx-90*k,cy-270*k);ctx.lineTo(cx+90*k,cy-270*k);ctx.lineTo(cx+22*k,cy-190*k);ctx.lineTo(cx-22*k,cy-190*k);ctx.closePath();ctx.stroke();
  ctx.beginPath();ctx.moveTo(cx-10*k,cy-190*k);ctx.lineTo(cx-10*k,cy-172*k);ctx.moveTo(cx+10*k,cy-190*k);ctx.lineTo(cx+10*k,cy-172*k);ctx.stroke();
  // granos en la tolva (bajan a medida que se vacía)
  const left=1-t;
  for(let i=0;i<14;i++){const bx=cx+(((i*37)%120)-60)*k*.9*(.4+.6*left), by=cy-(205+((i*53)%50)*left)*k; if(by<cy-200*k-50*k*left)continue; bean(bx,by,i,1,k*.85);}
  // granos cayendo
  const top=cy-170*k, bottom=cy+30*k-t*70*k;
  if(t<.995) beans.forEach(b=>{const q=((b.ph+t*7+time*.00035)%1);const y=top+q*(bottom-top);bean(cx+b.x*36*k*q,y,b.r+q*4,b.s,k);});
  // taza sobre la balanza
  const cupTop=cy-20*k, cupBot=cy+120*k;
  ctx.save();ctx.beginPath();ctx.moveTo(cx-78*k,cupTop);ctx.lineTo(cx+78*k,cupTop);ctx.lineTo(cx+62*k,cupBot);ctx.lineTo(cx-62*k,cupBot);ctx.closePath();ctx.clip();
  const lvl=cupBot-(t*96)*k; ctx.fillStyle=st(.16);ctx.fillRect(cx-90*k,lvl,180*k,cupBot-lvl);
  for(let i=0;i<Math.floor(t*40);i++){bean(cx+(((i*29)%120)-60)*k,cupBot-((i*7)%Math.max(1,t*96))*k-6*k,i,.9,k*.8);}
  ctx.restore();
  ctx.strokeStyle=st(.85);ctx.lineWidth=1.6*k;ctx.beginPath();ctx.moveTo(cx-78*k,cupTop);ctx.lineTo(cx-62*k,cupBot);ctx.lineTo(cx+62*k,cupBot);ctx.lineTo(cx+78*k,cupTop);ctx.stroke();
  // balanza
  rr(cx-150*k,cy+122*k,300*k,14*k,4*k);ctx.fillStyle=st(.85);ctx.fill();
  rr(cx-175*k,cy+140*k,350*k,64*k,14*k);ctx.fillStyle='#2A2622';ctx.fill();ctx.strokeStyle=st(.3);ctx.lineWidth=1*k;ctx.stroke();
  for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(cx-150*k,cy+(150+i*4)*k);ctx.lineTo(cx+150*k,cy+(150+i*4)*k);ctx.strokeStyle=st(.05);ctx.stroke();}
  rr(cx-70*k,cy+160*k,140*k,32*k,5*k);ctx.fillStyle='#15120F';ctx.fill();
  ctx.fillStyle=st(.95);ctx.font=`500 ${20*k}px "Space Grotesk Variable", "Space Grotesk", system-ui, sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText((18*t).toFixed(1)+' g',cx,cy+177*k);
  ctx.fillStyle=st(.5);ctx.font=`500 ${8*k}px "Space Grotesk Variable", "Space Grotesk", system-ui, sans-serif`;ctx.fillText('TARE',cx-120*k,cy+177*k);ctx.fillText('MODE',cx+120*k,cy+177*k);
}
function scene2(t,k,cx,cy){
  const R=165*k;
  // mango del portafiltro
  ctx.save();ctx.translate(cx,cy);ctx.rotate(.55);rr(R+10*k,-22*k,190*k,44*k,22*k);ctx.fillStyle='#2A2622';ctx.fill();ctx.strokeStyle=st(.35);ctx.lineWidth=1.2*k;ctx.stroke();ctx.restore();
  ctx.beginPath();ctx.arc(cx,cy,R+18*k,0,Math.PI*2);ctx.fillStyle='#2A2622';ctx.fill();ctx.strokeStyle=st(.5);ctx.lineWidth=1.5*k;ctx.stroke();
  ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.fillStyle='#15120F';ctx.fill();ctx.strokeStyle=st(.8);ctx.stroke();
  // café: de irregular a parejo
  const u=1-t;
  grounds.forEach(g=>{const off=u*(Math.sin(g.a*3+g.n*6)*26+g.n*18)*k; const rr2=clamp(g.d*(R-10*k)+off,0,R-6*k); const x=cx+Math.cos(g.a)*rr2, y=cy+Math.sin(g.a)*rr2; const a=.25+.55*(t*0.6+ (1-t)*g.n); ctx.fillStyle=st(a*.6); ctx.fillRect(x,y,2.2*k,2.2*k);});
  // relieve irregular
  ctx.beginPath();for(let i=0;i<=120;i++){const a=i/120*Math.PI*2;const r=(R*.62)+u*Math.sin(a*5+1)*24*k+u*Math.cos(a*3)*14*k;const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.strokeStyle=st(.25*u+.06);ctx.lineWidth=1*k;ctx.stroke();
  // distribuidor (aparece y gira)
  const ap=clamp(t*3,0,1), ang=t*Math.PI*4;
  ctx.save();ctx.globalAlpha*=ap;ctx.translate(cx,cy);ctx.rotate(ang);
  ctx.beginPath();ctx.arc(0,0,R-14*k,0,Math.PI*2);ctx.strokeStyle=st(.9);ctx.lineWidth=2*k;ctx.stroke();
  for(let i=0;i<3;i++){ctx.rotate(Math.PI*2/3);ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(50*k,-30*k,R-20*k,-8*k);ctx.strokeStyle=st(.85);ctx.lineWidth=3*k;ctx.stroke();}
  ctx.beginPath();ctx.arc(0,0,22*k,0,Math.PI*2);ctx.fillStyle=st(.9);ctx.fill();
  ctx.restore();
  ctx.fillStyle=st(.55);ctx.font=`500 ${10*k}px "Space Grotesk Variable", "Space Grotesk", system-ui, sans-serif`;ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillText('Ø 58 MM',cx,cy+R+46*k);
}
function carafe(cx,cy,k){ctx.beginPath();ctx.moveTo(cx-70*k,cy-30*k);ctx.lineTo(cx+70*k,cy-30*k);ctx.bezierCurveTo(cx+70*k,cy+20*k,cx+130*k,cy+60*k,cx+130*k,cy+130*k);ctx.bezierCurveTo(cx+130*k,cy+200*k,cx+80*k,cy+230*k,cx,cy+230*k);ctx.bezierCurveTo(cx-80*k,cy+230*k,cx-130*k,cy+200*k,cx-130*k,cy+130*k);ctx.bezierCurveTo(cx-130*k,cy+60*k,cx-70*k,cy+20*k,cx-70*k,cy-30*k);ctx.closePath();}
function scene3(t,k,cx,cy,time){
  // gotero
  const ty=cy-250*k, by=cy-110*k;
  ctx.beginPath();ctx.moveTo(cx-130*k,ty);ctx.lineTo(cx+130*k,ty);ctx.lineTo(cx+28*k,by);ctx.lineTo(cx-28*k,by);ctx.closePath();ctx.fillStyle=st(.06);ctx.fill();ctx.strokeStyle=st(.85);ctx.lineWidth=1.6*k;ctx.stroke();
  for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(cx+i*34*k,ty+6*k);ctx.lineTo(cx+i*8*k,by-4*k);ctx.strokeStyle=st(.12);ctx.lineWidth=1*k;ctx.stroke();}
  // café en el filtro (baja)
  const bed=ty+(30+t*60)*k; const hw=(y)=>130*k-(y-ty)/(by-ty)*102*k;
  ctx.beginPath();ctx.moveTo(cx-hw(bed),bed);ctx.lineTo(cx+hw(bed),bed);ctx.lineTo(cx+28*k,by);ctx.lineTo(cx-28*k,by);ctx.closePath();ctx.fillStyle=st(.28);ctx.fill();
  // chorro
  const surf=cy+226*k-t*150*k;
  if(t<.97){ctx.beginPath();const wob=RM?0:Math.sin(time*.012)*1.2*k;ctx.moveTo(cx,by+4*k);ctx.bezierCurveTo(cx+wob,by+80*k,cx-wob,surf-60*k,cx,surf);ctx.strokeStyle=st(.75);ctx.lineWidth=(3.4-t*1.6)*k;ctx.stroke();
    for(let i=0;i<3;i++){const q=((time*.0012+i/3+t*3)%1);ctx.beginPath();ctx.arc(cx+(i-1)*1.5*k,by+8*k+q*(surf-by-12*k),2*k,0,Math.PI*2);ctx.fillStyle=st(.6*(1-q));ctx.fill();}}
  // jarra
  ctx.save();carafe(cx,cy,k);ctx.clip();
  ctx.beginPath();ctx.moveTo(cx-140*k,cy+240*k);ctx.lineTo(cx-140*k,surf);for(let x=-140;x<=140;x+=6){ctx.lineTo(cx+x*k,surf+Math.sin(x*.06+time*.003*(RM?0:1))*2.2*k);}ctx.lineTo(cx+140*k,cy+240*k);ctx.closePath();ctx.fillStyle=st(.32);ctx.fill();
  ctx.restore();
  carafe(cx,cy,k);ctx.strokeStyle=st(.9);ctx.lineWidth=1.6*k;ctx.stroke();
  ctx.beginPath();ctx.moveTo(cx+108*k,cy+40*k);ctx.bezierCurveTo(cx+190*k,cy+30*k,cx+190*k,cy+170*k,cx+118*k,cy+170*k);ctx.strokeStyle=st(.7);ctx.lineWidth=5*k;ctx.stroke();
  ctx.beginPath();ctx.ellipse(cx,cy-30*k,70*k,8*k,0,0,Math.PI*2);ctx.strokeStyle=st(.5);ctx.lineWidth=1.2*k;ctx.stroke();
  // vapor
  if(t>.6){const a=(t-.6)/.4;for(let i=-1;i<=1;i++){ctx.beginPath();for(let s=0;s<=20;s++){const y=cy-50*k-s*6*k;const x=cx+i*36*k+Math.sin(s*.5+time*.002*(RM?0:1)+i)*8*k;s?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.strokeStyle=st(.18*a);ctx.lineWidth=1.4*k;ctx.stroke();}}
}
const NS=Math.max(1,sec.querySelectorAll('.chap').length);
const clumps=[...Array(8)].map((_,i)=>({a:i*2.4+.3,d:.25+((i*37)%60)/100}));
function basket(k,cx,cy,R){ctx.save();ctx.translate(cx,cy);ctx.rotate(.55);rr(R+10*k,-22*k,190*k,44*k,22*k);ctx.fillStyle='#2A2622';ctx.fill();ctx.strokeStyle=st(.35);ctx.lineWidth=1.2*k;ctx.stroke();ctx.restore();
  ctx.beginPath();ctx.arc(cx,cy,R+18*k,0,Math.PI*2);ctx.fillStyle='#2A2622';ctx.fill();ctx.strokeStyle=st(.5);ctx.lineWidth=1.5*k;ctx.stroke();
  ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.fillStyle='#15120F';ctx.fill();ctx.strokeStyle=st(.8);ctx.stroke();}
function sceneWDT(t,k,cx,cy){
  const R=165*k,u=1-clamp(t*1.25,0,1);
  basket(k,cx,cy,R);
  grounds.forEach((g,n)=>{const c=clumps[n%clumps.length];const ux=Math.cos(g.a)*g.d*(R-12*k),uy=Math.sin(g.a)*g.d*(R-12*k);
    const kx=Math.cos(c.a)*c.d*R+Math.cos(g.a*7)*g.n*16*k,ky=Math.sin(c.a)*c.d*R+Math.sin(g.a*7)*g.n*16*k;
    const x=cx+ux+(kx-ux)*u*.85,y=cy+uy+(ky-uy)*u*.85;ctx.fillStyle=st(.18+.35*g.n);ctx.fillRect(x,y,2.2*k,2.2*k);});
  clumps.forEach(c=>{if(u<.05)return;ctx.beginPath();ctx.arc(cx+Math.cos(c.a)*c.d*R,cy+Math.sin(c.a)*c.d*R,(10+c.d*14)*k*u,0,Math.PI*2);ctx.strokeStyle=st(.35*u);ctx.lineWidth=1.2*k;ctx.stroke();});
  const ap=clamp(t*4,0,1)*(1-clamp((t-.9)*10,0,1));
  const pos=tt=>{const a=tt*Math.PI*6,r=(.15+.55*Math.abs(Math.sin(tt*Math.PI*2.5)))*R*.8;return [cx+Math.cos(a)*r,cy+Math.sin(a)*r,a];};
  const [hx,hy,ha]=pos(t);
  ctx.save();ctx.globalAlpha*=ap;
  ctx.beginPath();for(let s2=0;s2<=40;s2++){const [x,y]=pos(Math.max(0,t-s2*.006));s2?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.strokeStyle=st(.2);ctx.lineWidth=1.2*k;ctx.stroke();
  for(let i=0;i<12;i++){const b=i/12*Math.PI*2+ha;const r=(i%2?9:17)*k;ctx.beginPath();ctx.arc(hx+Math.cos(b)*r,hy+Math.sin(b)*r,1.8*k,0,Math.PI*2);ctx.fillStyle=st(.95);ctx.fill();}
  ctx.beginPath();ctx.arc(hx-16*k,hy-26*k,24*k,0,Math.PI*2);ctx.fillStyle='rgba(42,38,34,.88)';ctx.fill();ctx.strokeStyle=st(.85);ctx.lineWidth=1.5*k;ctx.stroke();
  ctx.restore();
  ctx.fillStyle=st(.55);ctx.font=`500 ${10*k}px "Space Grotesk Variable", "Space Grotesk", system-ui, sans-serif`;ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillText(t<.5?'CON GRUMOS':'SUELTO Y PAREJO',cx,cy+R+46*k);
}
function sceneTamp(t,k,cx,cy){
  const d=1-Math.pow(1-clamp(t/.55,0,1),3), pr=clamp((t-.55)/.4,0,1);
  const top=cy+40*k, bot=cy+170*k;
  rr(cx+140*k,top+18*k,190*k,40*k,20*k);ctx.fillStyle='#2A2622';ctx.fill();ctx.strokeStyle=st(.35);ctx.lineWidth=1.2*k;ctx.stroke();
  ctx.beginPath();ctx.moveTo(cx-150*k,top);ctx.lineTo(cx-128*k,bot);ctx.lineTo(cx+128*k,bot);ctx.lineTo(cx+150*k,top);ctx.closePath();ctx.fillStyle='#2A2622';ctx.fill();ctx.strokeStyle=st(.6);ctx.lineWidth=1.5*k;ctx.stroke();
  const bed=top+24*k+pr*20*k;
  ctx.save();ctx.beginPath();ctx.moveTo(cx-150*k,top);ctx.lineTo(cx-128*k,bot);ctx.lineTo(cx+128*k,bot);ctx.lineTo(cx+150*k,top);ctx.closePath();ctx.clip();
  ctx.beginPath();ctx.moveTo(cx-160*k,bot);for(let x=-160;x<=160;x+=8){ctx.lineTo(cx+x*k,bed+Math.sin(x*.09)*(1-pr)*5*k);}ctx.lineTo(cx+160*k,bot);ctx.closePath();ctx.fillStyle=st(.16+pr*.08);ctx.fill();ctx.restore();
  const base=cy-190*k+(bed-(cy-190*k))*d;
  rr(cx-126*k,base-26*k,252*k,26*k,4*k);ctx.fillStyle='#2A2622';ctx.fill();ctx.strokeStyle=st(.9);ctx.lineWidth=1.6*k;ctx.stroke();
  const sh=(86-30*pr)*k, sTop=base-26*k-sh;
  ctx.beginPath();for(let s2=0;s2<=10;s2++){const y=base-26*k-s2*sh/10,x=cx+(s2%2?36:-36)*k;s2?ctx.lineTo(x,y):ctx.moveTo(cx-36*k,y);}ctx.strokeStyle=st(.8);ctx.lineWidth=2*k;ctx.stroke();
  ctx.beginPath();ctx.moveTo(cx,base-26*k);ctx.lineTo(cx,sTop);ctx.strokeStyle=st(.3);ctx.lineWidth=6*k;ctx.stroke();
  rr(cx-50*k,sTop-118*k,100*k,118*k,44*k);ctx.fillStyle='#2A2622';ctx.fill();ctx.strokeStyle=st(.75);ctx.lineWidth=1.5*k;ctx.stroke();
  if(pr>0){ctx.globalAlpha*=pr;ctx.fillStyle=st(.95);ctx.font=`500 ${16*k}px "Space Grotesk Variable", "Space Grotesk", system-ui, sans-serif`;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText('30 lb',cx+60*k,base-26*k-sh/2);ctx.globalAlpha=1;}
  ctx.fillStyle=st(.55);ctx.font=`500 ${10*k}px "Space Grotesk Variable", "Space Grotesk", system-ui, sans-serif`;ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillText('PRESIÓN PAREJA',cx,bot+46*k);
}
const scenes=[scene1,sceneWDT,scene2,sceneTamp].slice(0,NS);while(scenes.length<NS)scenes.push(scene1);
// El dibujo de líneas ya no se usa (lo reemplazan los videos y sus fotos fijas): no se dibuja.
const DIBUJO=false;
function draw(time){
  if(!DIBUJO||!W||!H)return;
  ctx.clearRect(0,0,W,H);
  const k=Math.min(W/520,H/560), cx=W/2, cy=H/2+20*k;
  const f=clamp(P*NS,0,NS-.0001), i=Math.floor(f), t=f-i;
  const X=.86;
  if(t>X && i<NS-1){const a=(t-X)/(1-X);ctx.globalAlpha=1-a;scenes[i](1,k,cx,cy,time);ctx.globalAlpha=a;scenes[i+1](0,k,cx,cy,time);ctx.globalAlpha=1;}
  else {ctx.globalAlpha=1;scenes[i](clamp(t/X,0,1),k,cx,cy,time);}
}
function progress(){const r=sec.getBoundingClientRect();const total=r.height-innerHeight;P=clamp(-r.top/Math.max(1,total),0,1);vidUpdate();
  const c=Math.min(NS-1,Math.floor(P*NS*0.9999+0.0001));
  if(c!==shown){shown=c;swapGhost(c);chaps.forEach((el,j)=>el.classList.toggle('on',j===c));dots.forEach((d,j)=>{d.classList.toggle('on',j===c);d.setAttribute('aria-selected',j===c);});}
  bar.style.width=(P*100)+'%';}
const ghost=document.getElementById('ghost');const gsrc=chaps.map(ch=>ch.querySelector('.mini img').src);
function swapGhost(c){if(!ghost)return;ghost.classList.add('sw');setTimeout(()=>{ghost.src=gsrc[c];ghost.classList.remove('sw');},RM?0:260);}
const vids=[...sec.querySelectorAll('.scene .sv')], capEl=sec.querySelector('.scene .cap');
// _ok: el video ya mostró un cuadro. Desde ahí queda visible aunque el navegador lo marque
// "no listo" un instante cada vez que lo adelantamos o atrasamos con el scroll (antes eso
// dejaba ver el dibujo de respaldo y la foto del producto por detrás).
vids.forEach(v=>{v.addEventListener('error',()=>{if(v.src){v._bad=true;v.style.opacity=0;}});v.addEventListener('loadedmetadata',()=>vidUpdate());v.addEventListener('loadeddata',()=>{v._ok=true;vidUpdate();});v.addEventListener('seeked',()=>vidUpdate());});
// Fotos fijas (primer cuadro de cada video) mientras se descargan los videos.
function fotos(){vids.forEach(v=>{const u=v.dataset.poster;if(!u||v._pf)return;v._pf=1;const im=new Image();im.onload=()=>{v.poster=u;v._pst=true;vidUpdate();};im.src=u;});}
// Los videos se descargan enteros y se usan desde la memoria del navegador: así se pueden
// adelantar y atrasar con el scroll en cualquier celular o compu, aunque el servidor no
// entregue el archivo por partes. Se cargan en orden, empezando por el primer paso.
function prime1(v){v.muted=true;const p=v.play();if(p&&p.then)p.then(()=>v.pause()).catch(()=>{});}
function cargar(v){const url=v.dataset.src;if(!url)return Promise.resolve();
  return fetch(url).then(r=>{if(!r.ok)throw new Error(r.status);return r.blob();})
    .then(b=>{v.src=URL.createObjectURL(b);},()=>{v.src=url;})
    .then(()=>{v.load();prime1(v);});}
let cargando=null;
const ahorro=navigator.connection&&navigator.connection.saveData;
const chico=matchMedia('(max-width:760px)').matches;
vids.forEach(v=>{if(chico&&v.dataset.srcM)v.dataset.src=v.dataset.srcM;});
function prime(){fotos();if(ahorro)return;if(!cargando)cargando=vids.reduce((p,v)=>p.then(()=>cargar(v)),Promise.resolve());}
// se empiezan a bajar cuando el ritual está a menos de una pantalla de distancia
new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){o.disconnect();prime();}},{rootMargin:'100% 0px'}).observe(sec);
// Se muestra el video; si no carga, su foto fija; si tampoco, la foto del producto en grande.
const listo=v=>!!v&&((v._ok&&!v._bad)||v._pst);
const escena=sec.querySelector('.scene');
function vidUpdate(){
  const f=clamp(P*NS,0,NS-.0001), i=Math.floor(f), t=f-i, X=.86; let on=false;
  vids.forEach(v=>{const s=+v.dataset.step;let a=0,q=0;
    // el video del paso queda entero; el siguiente aparece encima (así nunca se ve nada por detrás)
    if(i===s){a=1;q=clamp(t/X,0,1);}else if(i===s-1&&t>X){a=(t-X)/(1-X);}else if(i>s){q=1;}
    if(!listo(v))a=0;
    v.style.opacity=a;if(i===s&&a)on=true;
    // se adelanta/atrasa de a un salto por vez: el próximo sale cuando termina el anterior
    if(v._ok&&v.duration&&!v.seeking){const tg=q*(v.duration-.05);if(Math.abs(v.currentTime-tg)>.03){try{v.currentTime=tg;}catch(e){}}}});
  if(ghost)ghost.style.opacity=on?0:'';if(escena)escena.classList.toggle('sinv',!on);
}
let raf=0;
function loop(t){progress();draw(t);raf=visible&&!RM?requestAnimationFrame(loop):0;}
const io3=new IntersectionObserver(es=>es.forEach(e=>{visible=e.isIntersecting;if(visible)prime();if(visible&&!raf){raf=requestAnimationFrame(loop);}}));io3.observe(sec);
addEventListener('scroll',()=>{if(RM||!visible){progress();draw(0);}},{passive:true});
new ResizeObserver(()=>{size();progress();draw(0);}).observe(cv);
dots.forEach(d=>d.addEventListener('click',()=>{const j=+d.dataset.go;const top=sec.offsetTop+(sec.offsetHeight-innerHeight)*((j+.45)/NS);scrollTo({top,behavior:RM?'auto':'smooth'});}));
document.fonts&&document.fonts.ready.then(()=>draw(0));
size();progress();draw(0);
})();

