import{BLU,BRN,CRM,GRN,GRY,H,INK,P,PNK,RED,T,TAN,V,W,YEL,arm,at,box,bulldog,burst,cam,caps,character,check,cl,dots,ell,flat,glove,go,hull,inkS,lerp,ln,look,mat,mix,pie,pop,pr,rnd,room,run,sm,solid,sq,star,swoosh,teeth,tex,ticks,tm,tomato,word,x,tr}from'/engine/engine.js';
const HP=[[-.3,.3],[.0,.38],[.3,.3],[-.38,0],[.38,0],[-.3,-.3],[.3,-.3]];
const BT=[0,1,2,3,4,5,6,7].map(n=>tex(1024,1024,x=>{x.scale(2,2);x.fillStyle=TAN;x.fillRect(0,0,512,512);inkS(x,ell(256,256,158,158),RED,{lw:12});inkS(x,'M150 190C220 150 292 150 362 190L262 380Z',YEL,{lw:12,dx:-10});inkS(x,'M140 200C210 145 302 145 372 200L360 226C300 180 212 180 152 226Z',BRN,{lw:12});dots(x,[[228,246],[290,246]],13);ln(x,'M228 280q31 34 62 0',11);
 for(const[a,b]of HP.slice(0,n)){x.fillStyle=INK;x.beginPath();x.arc(256+a*512,256+b*512,19,0,7);x.fill();for(const q of[.6,2.4,4.2])ln(x,`M${256+a*512+Math.cos(q)*24} ${256+b*512+Math.sin(q)*24}L${256+a*512+Math.cos(q)*36} ${256+b*512+Math.sin(q)*36}`,6)}}));
function pbox(m){const c=mat(TAN),mt=mat('#fff',{map:m}),b=box(.95,.17,.95,[c,c,mt,c,c,c],.03);b.userData.top=mt;return b}
function pizza(sad){const G=new T.Group();G.add(solid(new T.CylinderGeometry(.45,.41,.09,48),sad?'#a98046':BRN,.026));
 const t=tex(1024,1024,x=>{x.scale(2,2);x.fillStyle=sad?'#a98046':BRN;x.fillRect(0,0,512,512);
  let e='';for(let i=0;i<=40;i++){const a=i/40*6.2832,r=205+(sad?14:7)*Math.sin(a*7)+(sad?8:4)*Math.sin(a*11+1);e+=(i?'L':'M')+(256+Math.cos(a)*r)+' '+(256+Math.sin(a)*r)}inkS(x,e+'Z',sad?'#d8b64a':YEL,{lw:15});
  for(const[a,b]of[[118,215],[395,215],[150,350],[362,356],[256,412],[190,110],[322,110]])inkS(x,ell(a,b,33,33),sad?'#a4402f':RED,{lw:12,dx:-7,dy:-6});
  if(sad){for(const s of[-1,1]){inkS(x,ell(256+s*46,220,36,46),'#fff',{lw:13});dots(x,[[256+s*42,234]],13);inkS(x,`M${256+s*62} 276c-16 30-12 44 2 44s18-14-2-44Z`,BLU,{lw:8})}ln(x,'M196 330q20-40 40-14t40-2t40 18',15)}
  else{inkS(x,'M160 196H352L340 246C320 262 280 262 268 220H244C232 262 192 262 172 246Z',INK,{lw:8});ln(x,'M184 212l24 22M290 212l24 22',11,'#fff');teeth(x,'M200 292C240 310 290 306 326 276C322 336 220 350 200 292Z',4,2,200,326)}});
 const m=new T.Mesh(new T.CircleGeometry(.44,48),flat('#fff',{map:t}));m.rotation.x=-Math.PI/2;G.add(at(m,0,.05,0));return G}
const PA={wall:'#ffd84d',trim:RED,counter:GRN,top:CRM,side:1,seed:5},PB={wall:PNK,trim:BLU,counter:BLU,top:CRM,side:-1,seed:40};
const A=room(PA),rosa=character(tomato);A.add(at(rosa,-.12,1.78,-.72));const aB=pbox(BT[0]);A.add(at(aB,.12,1.135,.3));for(let i=0;i<5;i++){const b=pbox(BT[7]);b.rotation.y=(i%2-.5)*.14;A.add(at(b,-1.5,1.135+i*.185,-.1))}
const B=room(PB),bru=character(bulldog);B.add(at(bru,.06,1.78,-.72));const bB=pbox(BT[0]);B.add(at(bB,-.05,1.135,.3));const tp=box(.15,.014,1.0,'#fff',.02),tp2=box(1.0,.014,.15,'#fff',.02);B.add(tp,tp2);
function open(sad){const G=new T.Group(),k=TAN,f=flat(TAN);G.add(at(box(1.04,.03,1.04,f),0,.015,0),at(box(.03,.16,1.04,f),-.52,.09,0),at(box(.03,.16,1.04,f),.52,.09,0),at(box(1.04,.16,.03,k),0,.09,.52));const lid=new T.Group();lid.add(at(box(1.04,1.04,.03,flat('#f3c477')),0,.52,0));lid.position.set(0,.16,-.52);G.add(lid);G.userData.lid=lid;lid.rotation.x=-1.12;const p=pizza(sad);G.add(at(p,0,.12,0));G.userData.p=p;return G}
const C=room(PA),ro2=character(tomato);C.add(at(ro2,-.05,1.98,-1.35));const cB=open(0);C.add(at(cB,.05,1.05,.25));
const D=room(PB),br2=character(bulldog);D.add(at(br2,.0,1.98,-1.35));const dB=open(1);D.add(at(dB,-.05,1.05,.25));
const pud=solid(new T.SphereGeometry(.5,40,12),flat('#e08a2c'),.03);pud.scale.set(1.6,.05,1.15);D.add(at(pud,-.05,1.055,.42));
const E=room({...PB,wall:BLU,trim:RED,counter:RED,plain:1,seed:80}),cut=new T.Group();E.add(at(cut,0,1.06,.35));const kf=flat(TAN);
cut.add(at(box(1.7,.05,1,kf),0,.025,0),at(box(.05,.86,1,kf),-.85,.45,0),at(box(.05,.86,1,kf),.85,.45,0),at(new T.Mesh(new T.PlaneGeometry(1.7,.86),flat('#a5682a')),0,.45,-.49));
const topS=at(box(1.78,.06,1.02,flat('#f3c477')),0,.9,0);cut.add(topS);const topH=new T.Group();[[-.7,.35],[-.235,.33],[.235,.33],[.7,.35]].forEach(([x,w])=>topH.add(at(box(w,.06,1.02,flat('#f3c477')),x,.9,0)));cut.add(topH);
const pz=pizza(0),pz2=pizza(1);for(const p of[pz,pz2]){p.rotation.x=.3;p.traverse(c=>c.castShadow=false);cut.add(at(p,0,.24,.02))}
const cloud=m=>tex(320,320,x=>{const c=[[160,110,70],[95,150,62],[225,150,62],[120,210,62],[200,210,62],[160,165,80]];x.fillStyle=INK;for(const[a,b,r]of c){x.beginPath();x.arc(a,b,r+15,0,7);x.fill()}x.fillStyle='#fff';for(const[a,b,r]of c){x.beginPath();x.arc(a,b,r,0,7);x.fill()}
 for(const s of[-1,1]){x.fillStyle=INK;x.beginPath();x.ellipse(160+s*32,150,14,24,0,0,7);x.fill()}if(m){ln(x,'M100 102L146 128M220 102L174 128',15);ln(x,'M120 215q40-34 80 0',14)}else{inkS(x,'M112 190Q160 210 208 190Q196 250 160 250T112 190Z',RED,{lw:12})}});
const cM=[cloud(0),cloud(1)],puffs=[...Array(16)].map(()=>{const s=new T.Mesh(new T.PlaneGeometry(.34,.34),flat('#fff',{map:cM[1],alphaTest:.5}));cut.add(s);return s});
const dropT=tex(128,128,x=>inkS(x,'M64 14C84 50 100 66 100 86A36 34 0 0 1 28 86C28 66 44 50 64 14Z',BLU,{lw:13,dx:-10})),wet=[...Array(9)].map(()=>{const s=new T.Mesh(new T.PlaneGeometry(.12,.12),flat('#fff',{map:dropT,alphaTest:.5}));cut.add(s);return s});
// characters move "on twos" (12 fps, q); camera stays smooth (t)
function shot(t){const n=Math.floor(t*12+1e-6),q=n/12;
 if(t<3){const hits=[.36,.74,1.12,1.45,1.78,2.1,2.45],N=hits.filter(h=>t>=h).length;let near=Math.min(...hits.map(h=>Math.abs(t-h)));aB.userData.top.map=BT[N];const done=N>=7,pv=HP[Math.max(0,N-1)],tg=HP[Math.min(N,6)],k=sm((t-(N?hits[N-1]:0))/.26),hx=.12+lerp(pv[0],tg[0],k)*.95,hz=.3+lerp(pv[1],tg[1],k)*.95,up=done?.42*k:Math.min(.42,near*2.8);
  rosa.userData.draw(done?'happy':'angry',n);sq(rosa,near<.07?.05:.018*Math.sin(q*11));const s=near<.08?.02*Math.sin(t*90):0;
  t<1.12?look(mix([.5,2.6,2.6],[.35,2.45,2.25],t/1.1),[.0,1.6,0],s,s):look(mix([.85,2.25,3.45],[.7,2.15,3.05],(t-1.12)/1.9),[0,1.83,0],s,s);go(A);
  arm(V(-.42,1.42,-.55),V(-.4,1.26,.25),INK,-1.1,.05);glove(pr(V(-.4,1.26,.25)),'open',-.2,-1);
  const tip=pr(V(hx,1.22+up,hz)),hd=V(hx,1.56+up,hz),h=pr(hd);arm(V(.24,1.42,-.55),hd,INK,.9,.05);
  const u=h.u;ln(x,`M${h.x} ${h.y}L${tip.x} ${tip.y}`,u*.035+18);ln(x,`M${h.x} ${h.y}L${tip.x} ${tip.y}`,u*.022,'#fff');const hy=h.y-u*.17;ln(x,`M${h.x} ${h.y+u*.1}V${hy}`,u*.075+22);ln(x,`M${h.x} ${h.y+u*.1}V${hy}`,u*.075,BLU);inkS(x,ell(h.x,hy-u*.02,u*.115,u*.06),BLU,{lw:20,dx:-8,dy:-6});glove(h,'fist',0);
  if(near<.1&&N){const c=pr(V(.12+pv[0]*.95,1.22,.3+pv[1]*.95));ticks(c.x,c.y,-.5,46);ticks(c.x,c.y,Math.PI+.5,46)}else if(!done&&up>.2)swoosh(h.x,h.y,u*.2,-1.2);return}
 if(t<5.05){const u=q-3;bru.userData.draw(u>1.5?'smug':'angry',n);sq(bru,.014*Math.sin(q*10));const k1=sm((u-.3)/.45),k2=sm((u-.95)/.4);tp.visible=k1>0;tp.scale.z=Math.max(.01,k1);tp.position.set(-.05,1.228,.3-.5+.5*k1);tp2.visible=k2>0;tp2.scale.x=Math.max(.01,k2);tp2.position.set(-.55+.5*k2,1.238,.3);
  look(mix([-.85,2.3,3.5],[-.6,2.15,3.05],sm((t-3)/2)),[.02,1.83,0]);go(B);
  const pat=u>1.45,sl=pat?Math.abs(Math.sin((u-1.45)*13))*.16:0,h=pat?V(.3,1.32+sl,.35):u<.9?V(.03,1.42,-.18+k1):V(-.5+k2,1.42,.32);
  arm(V(-.72,1.35,-.6),V(-.6,1.28,.25),GRN,-.5,.15);glove(pr(V(-.6,1.28,.25)),'fist',-.3,-1,1.25);arm(V(.8,1.35,-.6),h,GRN,.5,.15);
  if(!pat){const r=pr(h),z=r.u;x.save();x.translate(r.x-z*.05,r.y+z*.07);x.rotate(-u*10);const p=new Path2D();p.arc(0,0,z*.13,0,7);p.arc(0,0,z*.055,0,7,true);inkS(x,p,'#fff',{lw:20});ln(x,`M${z*.09} 0h${z*.02}`,10);x.restore()}
  const g=pr(h);glove(g,pat?'open':'fist',pat?-1.3:0,1,1.25);if(pat&&sl<.05)ticks(g.x,g.y,-.6,g.u*.2);return}
 if(t<7.6){const u=t-5.05,uq=q-5.05;cB.userData.lid.rotation.x=lerp(1.5,-1.12,pop((uq-.3)/.4));const hp=uq>1.15;ro2.userData.draw(hp?'happy':'smug',n);const b=uq>1.8?Math.abs(Math.sin((uq-1.8)*9)):0;ro2.position.y=1.98+b*.1;sq(ro2,uq>1.8?.05-.09*b:.015*Math.sin(q*9));
  look(u<1.1?mix([.6,2.85,3.75],[.5,2.75,3.45],u):mix([.4,2.8,3.05],[.3,2.7,2.75],(u-1.1)/1.4),[.02,1.76,-.1]);go(C);
  const wv=uq>1.8?.09*Math.sin(uq*22):0,h=hp?V(-.92+wv*.4,1.95+wv+b*.1,-1.1):V(-.8,1.5,-1);arm(V(-.56,1.6,-1.3),h,INK,-.4,.05);glove(pr(h),hp?'open':'fist',hp?-.25+wv*2:0,-1,1.2);if(uq>1.8){const g=pr(h);swoosh(g.x,g.y,g.u*.24,Math.PI+.5)}
  if(uq>.35&&uq<.85){const g=pr(V(.05,1.25,.25));for(const a of[-2.7,-.45])ticks(g.x,g.y,a,g.u*.62,1.6)}return}
 if(t<8.52){const u=t-7.6,uq=q-7.6;br2.userData.draw('shock',n);sq(br2,-.1*Math.cos(uq*26)*Math.exp(-uq*3.5));dB.userData.p.scale.set(1+.04*Math.sin(uq*16),1,1+.04*Math.cos(uq*16));const s=u<.3?.03*Math.sin(u*80)*(1-u/.3):0;
  look(mix([-.35,2.85,3.2],[-.25,2.7,2.75],sm(u/.9)),[-.02,1.8,-.1],s,s);go(D);
  for(const s of[-1,1]){const h=V(s*.95,2.2+.05*Math.sin(uq*40),-1.1);arm(V(s*.72,1.6,-1.25),h,GRN,s*.6,.15);glove(pr(h),'open',s*.25,s,1.35)}
  for(let i=0;i<12;i++){const a=rnd(i)*6.28,v=.6+rnd(i+30)*.7,p=V(-.05+Math.cos(a)*v*uq,1.2+(1.7+rnd(i+9))*uq-4.2*uq*uq,.35+Math.sin(a)*v*uq*.6);if(p.y<1.07)continue;const g=pr(p);inkS(x,ell(g.x,g.y,g.u*.038,g.u*.038),'#e08a2c',{lw:14,dx:-5,dy:-5})}return}
 const s2=t>=11.15,u=s2?t-11.15:t-8.52,uq=Math.max(0,s2?q-11.15:q-8.52);topS.visible=!s2;topH.visible=pz.visible=s2;pz2.visible=!s2;const dr=s2?0:sm((uq-1.2)/1.1);pz2.scale.set(1.6*(1+.08*dr),1.6*(1-.45*dr),1.5);pz.scale.set(1.6,1.6,1.5);
 puffs.forEach((p,i)=>{const ph=(uq*(s2?.62:.7)+rnd(i))%1,sx=(i%8/7-.5)*1.3;p.material.map=cM[s2?0:1];p.rotation.z=.18*Math.sin(uq*7+i);if(!s2){p.visible=uq*1.5>rnd(i+7);p.position.set(sx+.05*Math.sin(uq*9+i),.5+Math.min(.24,ph*.5)+.02*Math.sin(uq*13+i),.3+i*.008);p.scale.setScalar(.62+rnd(i+3)*.3)}
  else{const y=ph*2,hx=[-.468,0,.468][i%3];p.visible=true;p.position.set(lerp(sx,hx,sm(y/.6))+(y>.95?.12*Math.sin(i+y*4):0),.3+y,.2+i*.008);p.scale.setScalar(y<.45?.55:y<.85?.36:Math.min(1,.36+(y-.85)*1.6))}});
 wet.forEach((p,i)=>{const ph=(uq*1.2+rnd(i+20))%1;p.visible=!s2&&uq>.7;p.position.set((i/8-.5)*1.4,.83-ph*ph*.55,.46)});
 look(mix([.75,2.3,4.9],[.4,2.15,4.35],sm(u/2.3)),[0,1.66,0]);go(E)}
function hud(t,n){const p=(a,b=99)=>t<a?0:t>b?1-cl((t-b)/.1):pop((t-a)/.22);
 if(t<3)word(tr('HOLES','HOYOS'),540,230,190,'#fff',p(1.14,2.9),-.03,n);
 else if(t<5.05)word(tr('TAPED SHUT','CON CINTA'),540,140,150,YEL,p(4.24),.02,n);
 else if(t<7.6){word('30 MIN',540,165,165,'#fff',p(5.2,6.05),-.02,n);word(tr('CRISPY','CRUJIENTE'),tr(610,630),1040,tr(112,82),GRN,p(6.96),-.02,n);check(935,900,p(7.15)*1.2)}
 else if(t<8.52){burst(490,1050,190,p(8.0),YEL,n);word(tr('SOUP!','¡SOPA!'),487,1048,115,RED,p(8.04),-.05,n)}
 else if(t<11.15){word(tr('STEAM','VAPOR'),540,260,190,'#fff',p(9.12,9.85),-.03,n);word(tr('SPONGE','ESPONJA'),540,260,180,YEL,p(10.56),.02,n)}
 else{word(tr('HOLES','HOYOS'),480,250,170,YEL,p(11.68),-.03,n);check(925,250,p(12.3)*1.3)}
}
run({shot,hud,cuts:[3.0,5.05,7.6,8.52,11.15],iris:[5.05,11.15],capY:t=>t<5.05?1600:t<8.52?1255:1610});
