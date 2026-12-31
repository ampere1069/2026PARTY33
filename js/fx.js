// ===== 金羊主視覺動態（GSAP）=====
const FX=(()=>{
 if(!window.gsap||matchMedia('(prefers-reduced-motion:reduce)').matches)return{play(){}};
 const W=1920,H=1080,LT=typeof LITE!=='undefined'&&LITE,Q=LT?.5:2/3,cv=document.createElement('canvas'),c=cv.getContext('2d');cv.width=W*Q;cv.height=H*Q;cv.setAttribute('aria-hidden','true');
 const R=(a,b)=>a+Math.random()*(b-a),T=Math.PI*2;
 // 每張圖的設定：stars 星芒、path 流星路徑、veil 金紗、burst 進場爆點
 const G={
  leap:{stars:[[1810,372,1.5],[1457,205],[1140,240],[1606,210],[1304,195],[1051,286],[647,50,1.2],[520,120],[796,137],[122,95],[418,125],[570,775],[1198,840],[1652,909],[1400,868]],
   path:[[-90,420],[180,565],[470,700],[800,742],[1150,752],[1500,744],[1800,620],[1862,455],[1810,372]],
   veil:[[[520,985],[960,905],[1360,850],[1690,880],[2010,690]],[[-80,95],[170,150],[330,300],[420,470],[230,610],[-60,560]]],burst:[640,360]},
  stand:{stars:[[1810,372,1.5],[1457,211],[1140,240],[1609,210],[1304,195],[1051,286],[688,262,1.2],[545,345],[802,375],[799,515],[910,630],[886,944],[241,765]],
   path:[[-90,930],[250,985],[700,930],[1100,815],[1500,744],[1800,620],[1862,455],[1810,372]],
   veil:[[[640,1000],[1080,905],[1440,890],[1720,770],[2010,730]],[[-80,700],[60,470],[260,395],[440,430],[455,330],[370,190]]],burst:[650,520]}};
 G.sect={...G.stand,stars:G.stand.stars.filter(s=>s[0]<960).concat([[1760,235],[1143,952],[1401,1019],[1873,790]]),path:[[-90,930],[250,985],[700,930],[1100,815],[1480,700],[1740,560],[1820,380],[1760,235]]};
 // 光點貼圖
 const spr=(s,f)=>{const o=document.createElement('canvas');o.width=o.height=s;f(o.getContext('2d'),s/2);return o};
 const glow=spr(64,(g,r)=>{const a=g.createRadialGradient(r,r,0,r,r,r);a.addColorStop(0,'rgba(255,253,235,1)');a.addColorStop(.18,'rgba(255,232,150,.9)');a.addColorStop(.45,'rgba(245,180,60,.28)');a.addColorStop(1,'rgba(200,110,10,0)');g.fillStyle=a;g.fillRect(0,0,64,64)});
 const bok=spr(96,(g,r)=>{const a=g.createRadialGradient(r,r,0,r,r,r);a.addColorStop(0,'rgba(255,214,120,.5)');a.addColorStop(.72,'rgba(255,205,105,.42)');a.addColorStop(.84,'rgba(255,232,170,.75)');a.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=a;g.fillRect(0,0,96,96)});
 const star=spr(256,(g,r)=>{g.globalCompositeOperation='lighter';g.translate(r,r);[[1,.05],[.5,.035]].forEach(([l,w],k)=>{for(let i=0;i<4;i++){g.save();g.rotate(i*Math.PI/2+k*Math.PI/4);const a=g.createLinearGradient(0,0,r*l,0);a.addColorStop(0,'rgba(255,255,245,1)');a.addColorStop(.3,'rgba(255,238,175,.65)');a.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=a;g.beginPath();g.moveTo(0,-r*w);g.lineTo(r*l,0);g.lineTo(0,r*w);g.fill();g.restore()}});g.drawImage(glow,-r*.42,-r*.42,r*.84,r*.84)});
 const cat=(p,t)=>{const n=p.length-1,f=Math.min(n-1e-6,Math.max(0,t*n)),i=f|0,u=f-i,q=j=>p[Math.max(0,Math.min(n,j))],[a,b,d,e]=[q(i-1),q(i),q(i+1),q(i+2)];return[0,1].map(k=>.5*(2*b[k]+(d[k]-a[k])*u+(2*a[k]-5*b[k]+4*d[k]-e[k])*u*u+(3*b[k]-a[k]-3*d[k]+e[k])*u*u*u))};
 let g=null,ctx=null,dust=[],bk=[],sp=[],st=[],cm={t:0,a:0},time=0,lv=LT?.5:1,slow=0,on=false,pw=[];
 const mk=(d,y)=>{d.x=R(-40,W);d.y=y??R(0,H);d.r=Math.pow(Math.random(),2.2)*17+4.5;d.vx=R(6,30);d.vy=-R(8,38)*(.5+d.r/18);d.p=R(0,T);d.f=R(1.2,4.5);d.a=R(.35,1);return d};
 function spark(x,y,n,v){for(let i=0;i<n&&sp.length<420;i++){const a=R(0,T),s=v*Math.pow(Math.random(),.6);sp.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-v*.12,l:0,m:R(.7,2.1),r:R(9,30)})}}
 function veil(p,k){const n=lv>.7?28:14,m=36;c.lineWidth=2.3;for(let i=0;i<n;i++){const u=i/(n-1)-.5;c.beginPath();for(let j=0;j<=m;j++){const t=j/m,[x,y]=cat(p,t),e=Math.sin(t*Math.PI),w=(62+34*Math.sin(t*5+time*.5+k))*Math.cos(t*4.4+time*.62+k*2);const yy=y+u*w*2+Math.sin(t*6.3+time*.85+u*2.2+k)*22*e,xx=x+Math.sin(t*4+time*.5+u*3)*13*e;j?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.globalAlpha=(.17+.42*Math.pow(.5+.5*Math.sin(u*9+time*1.1+k),3))*vl.a;c.stroke()}}
 const vl={a:0};
 function draw(t,dt){const s=Math.min(.05,dt/1000);time+=s;
  if(dt>34)slow++;else slow=Math.max(0,slow-.5);if(slow>45&&lv>.4){lv-=.3;slow=0} // 電腦較慢時自動減量
  c.setTransform(Q,0,0,Q,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,W,H);c.globalCompositeOperation='lighter';
  const gr=c.createLinearGradient(0,0,W,0);[0,.25,.5,.75,1].forEach((o,i)=>gr.addColorStop(o,i%2?'#ffe9a6':'#d8912f'));c.strokeStyle=gr;g.veil.forEach((p,i)=>veil(p,i*2.1));
  bk.forEach(b=>{b.x+=b.vx*s;b.y+=b.vy*s;if(b.y<-90||b.x>W+90){b.x=R(-60,W*.9);b.y=H+80}c.globalAlpha=b.a*(.55+.45*Math.sin(time*b.f+b.p));c.drawImage(bok,b.x-b.r,b.y-b.r,b.r*2,b.r*2)});
  const nd=dust.length*lv|0;for(let i=0;i<nd;i++){const d=dust[i];d.x+=(d.vx+Math.sin(time*.7+d.p)*16)*s;d.y+=(d.vy+Math.cos(time*.6+d.p*2)*9)*s;if(d.y<-20||d.x>W+20)mk(d,H+R(0,60));c.globalAlpha=d.a*(.3+.7*Math.pow(.5+.5*Math.sin(time*d.f+d.p),2));c.drawImage(glow,d.x-d.r,d.y-d.r,d.r*2,d.r*2)}
  if(cm.a>0){for(let i=26;i>=0;i--){const q=cm.t-i*.0075;if(q<0)continue;const[x,y]=cat(g.path,q),k=1-i/27,r=(14+58*k*k)*(i?1:1.6);c.globalAlpha=cm.a*k*.85;c.drawImage(glow,x-r,y-r,r*2,r*2)}const[x,y]=cat(g.path,cm.t);if(Math.random()<.9)spark(x,y,lv>.7?5:2,110)}
  sp=sp.filter(p=>(p.l+=s)<p.m);sp.forEach(p=>{p.vx*=1-1.1*s;p.vy=p.vy*(1-1.1*s)+34*s;p.x+=p.vx*s;p.y+=p.vy*s;const k=1-p.l/p.m,r=p.r*(.35+.65*k);c.globalAlpha=k*(.6+.4*Math.sin(p.l*24+p.r));c.drawImage(glow,p.x-r,p.y-r,r*2,r*2)});
  st.forEach(o=>{if(o.s<=.01)return;const r=o.s*92*o.k;c.save();c.translate(o.x,o.y);c.rotate(o.q);c.globalAlpha=Math.min(1,o.s*1.2);c.drawImage(star,-r,-r,r*2,r*2);c.restore()});c.globalAlpha=1;
  pw.forEach(w=>{w.clearRect(0,0,960,540);w.drawImage(cv,0,0,960,540)})} // 直式版面：複製到上下兩個視窗
 const tick=(t,dt)=>draw(t,dt);
 function sweep(h,d=2.3){const[a,b]=h.querySelectorAll('.glint i');return gsap.timeline().set([a,b],{opacity:1}).fromTo(a,{x:-600},{x:2050,duration:d,ease:'sine.inOut'},0).fromTo(b,{x:-330},{x:2350,duration:d,ease:'sine.inOut'},.12).set([a,b],{opacity:0})}
 function twinkle(o){return gsap.timeline({delay:R(.4,6),onComplete:()=>ctx&&ctx.add(()=>twinkle(o))}).set(o,{q:R(-.25,.1),k:o.b*R(.65,1.15)}).to(o,{s:1,duration:.38,ease:'power2.out'}).to(o,{q:'+=.4',duration:1.15,ease:'none'},0).to(o,{s:0,duration:.75,ease:'power2.in'},.42)}
 function stop(){if(!on)return;on=false;gsap.ticker.remove(tick);ctx&&ctx.revert();ctx=null}
 function play(sec){stop();const h=sec.querySelector('.hero');if(!h||!G[sec.dataset.h])return;g=G[sec.dataset.h];on=true;slow=0;
  const z=h.querySelector('.zoom'),bl=h.querySelector('.bloom');z.appendChild(cv);pw=[...h.querySelectorAll('.pw canvas')].map(k=>k.getContext('2d'));const zs=[z,...h.querySelectorAll('.goat>div')];
  sp=[];dust=Array.from({length:230},()=>mk({}));bk=Array.from({length:15},()=>({x:R(0,W),y:R(0,H),r:R(16,58),vx:R(4,16),vy:-R(8,24),a:R(.14,.36),p:R(0,T),f:R(.4,1.1)}));st=g.stars.map(([x,y,b=1])=>({x,y,b,k:b,s:0,q:0}));Object.assign(cm,{t:0,a:0});vl.a=0;
  const[ex,ey]=g.path[g.path.length-1];bl.style.background=`radial-gradient(circle 640px at ${ex}px ${ey}px,rgba(255,226,140,.6),rgba(255,170,50,.2) 45%,transparent 72%)`;
  gsap.ticker.add(tick);
  ctx=gsap.context(()=>{
   // 進場：由近拉回、爆出金粉、第一道流光
   gsap.timeline().fromTo(zs,{scale:1.09},{scale:1.012,duration:2.6,ease:'power3.out'}).to(vl,{a:1,duration:2.4,ease:'power1.out'},0).call(()=>{spark(...g.burst,150,340);spark(...g.burst,130,820);gsap.fromTo(bl,{opacity:.9},{opacity:0,duration:1.1,ease:'power2.out'})},null,.25).add(sweep(h,1.9),.35)
    .to(zs,{scale:1.05,duration:16,ease:'sine.inOut',repeat:-1,yoyo:true},2.6);
   // 流星沿路徑飛行，抵達時點亮文字
   gsap.timeline({repeat:-1,repeatDelay:4.5,delay:3.4}).set(cm,{t:0,a:0}).to(cm,{a:1,duration:.4},0).to(cm,{t:1,duration:3,ease:'power1.inOut'},0).to(cm,{a:0,duration:.35},2.75)
    .call(()=>spark(ex,ey,110,520),null,2.95).to(bl,{opacity:1,duration:.25,ease:'power2.out'},2.92).to(bl,{opacity:0,duration:1.5,ease:'power2.out'},3.17).to(st[0],{s:1.7,duration:.25,ease:'power2.out'},2.92).to(st[0],{s:0,duration:1.1,ease:'power2.in'},3.2).add(sweep(h),3.05);
   st.slice(1).forEach(twinkle);
   const tx=sec.querySelectorAll('.t');if(tx.length)gsap.from(tx,{y:46,autoAlpha:0,duration:.95,stagger:.16,delay:.3,ease:'power3.out',clearProps:'transform,opacity,visibility'})})}
 return{play,stop,get level(){return lv}}})();
