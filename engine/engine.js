import * as T from 'three';
// Cartoon Studio engine: ink style, characters, rooms, overlay text, grain, iris wipes. Shared by every episode.
const Q=new URLSearchParams(location.search);export const EP=Q.get('ep'),LANG=Q.get('lang')||'en',tr=(en,es)=>LANG=='es'?es:en;

const INK='#0e0b0c',W=1080,H=1920,RED='#e5281e',YEL='#f5c21a',GRN='#1fc460',BLU='#2ba6de',PNK='#f58fb1',CRM='#fdf9ec',TAN='#e9ac52',GRY='#9a9ca3',BRN='#b9651f';
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.BasicShadowMap;
const cam=new T.PerspectiveCamera(42,W/H,.05,60);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)},lerp=(a,b,k)=>a+(b-a)*k;
const pop=x=>{x=cl(x);return x<=0?0:x>=1?1:1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)};
const rnd=i=>{const s=Math.sin(i*127.1+3)*43758.5;return s-Math.floor(s)};
const gm=new T.DataTexture(new Uint8Array([0,255]),2,1,T.RedFormat);gm.minFilter=gm.magFilter=T.NearestFilter;gm.needsUpdate=true;
const mat=(c,o={})=>new T.MeshToonMaterial({color:c,gradientMap:gm,...o}),flat=(c,o={})=>new T.MeshBasicMaterial({color:c,...o});
const ink=flat(INK,{side:T.BackSide}),inkF=flat(INK);
const at=(o,x,y,z)=>{o.position.set(x,y,z);return o},V=(x,y,z)=>new T.Vector3(x,y,z);
function hull(g,w){const h=g.clone(),p=h.attributes.position,n=h.attributes.normal;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+n.getX(i)*w,p.getY(i)+n.getY(i)*w,p.getZ(i)+n.getZ(i)*w);return new T.Mesh(h,ink)}
function box(w,h,d,m,e=.024,cast=true){const G=new T.Group(),b=new T.Mesh(new T.BoxGeometry(w,h,d),m.isMaterial||Array.isArray(m)?m:mat(m));b.castShadow=cast;b.receiveShadow=true;G.add(b);
 for(const[a,l,u,v]of[['x',w,h,d],['y',h,w,d],['z',d,w,h]])for(const s of[-1,1])for(const q of[-1,1]){const c=new T.Mesh(new T.CylinderGeometry(e/2,e/2,l+e*.6,8),inkF);
  if(a=='x'){c.rotation.z=Math.PI/2;c.position.set(0,s*u/2,q*v/2)}if(a=='y')c.position.set(s*u/2,0,q*v/2);if(a=='z'){c.rotation.x=Math.PI/2;c.position.set(s*u/2,q*v/2,0)}G.add(c)}return G}
function solid(g,c,w=.022){const G=new T.Group(),b=new T.Mesh(g,c.isMaterial?c:mat(c));b.castShadow=b.receiveShadow=true;G.add(b,hull(g,w));return G}
function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.lineJoin=x.lineCap='round';f(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.userData={x,c};return t}
await Promise.all([document.fonts.load('60px L'),document.fonts.load('700 60px F')]);
// ---- 2D inking helpers: flat fill, solid black crescent shade, fat outline
const P=s=>typeof s=='string'?new Path2D(s):s;
const ell=(cx,cy,rx,ry,r=0)=>{const p=new Path2D();p.ellipse(cx,cy,rx,ry,r,0,7);return p};
function inkS(x,p,fill,o={}){p=P(p);const{lw=22,dx=0,dy=0}=o;x.fillStyle=fill;x.fill(p);if(dx||dy){x.save();x.clip(p);const q=new Path2D();q.rect(-900,-900,9000,9000);q.addPath(p,new DOMMatrix([1,0,0,1,dx,dy]));x.fillStyle=INK;x.fill(q,'evenodd');x.restore()}if(lw){x.lineWidth=lw;x.strokeStyle=INK;x.stroke(p)}}
function ln(x,d,lw=18,c=INK){x.lineWidth=lw;x.strokeStyle=c;x.stroke(P(d))}
function dots(x,a,r=8){x.fillStyle=INK;for(const[p,q]of a){x.beginPath();x.arc(p,q,r,0,7);x.fill()}}
function pie(x,cx,cy,rx,ry,o){ // pie-cut eye with heavy lid
 const e=ell(cx,cy,rx,ry);inkS(x,e,'#fff',{lw:0});x.save();x.clip(e);const px=cx+(o.lx||0),py=cy+(o.ly||0),pr=o.pr||.62;x.fillStyle=INK;x.beginPath();x.ellipse(px,py,rx*pr,ry*pr,0,0,7);x.fill();
 if(o.cut!==0){x.fillStyle='#fff';x.beginPath();x.moveTo(px+rx*.05,py);x.arc(px,py,ry*1.2,-1.15,-.35);x.closePath();x.fill()}
 if(o.lid>0){x.fillStyle=o.skin;x.save();x.translate(cx,cy-ry+2*ry*o.lid);x.rotate(o.tilt||0);x.fillRect(-rx*2,-ry*3,rx*4,ry*3);x.lineWidth=20;x.strokeStyle=INK;x.beginPath();x.moveTo(-rx*2,0);x.lineTo(rx*2,0);x.stroke();x.restore()}x.restore();x.lineWidth=20;x.strokeStyle=INK;x.stroke(e)}
function teeth(x,p,n,gold,x0,x1,mid){x.save();inkS(x,p,'#fff',{lw:0});x.clip(P(p));const w=(x1-x0)/n;x.fillStyle=YEL;x.fillRect(x0+w*gold,-999,w,3000);for(let i=1;i<n;i++)ln(x,`M${x0+w*i} 0V1200`,11);if(mid)ln(x,`M${x0-50} ${mid}H${x1+50}`,11);x.restore();ln(x,p,20)}
function tomato(x,f,k){ // Rosa: a tomato with an attitude
 inkS(x,'M250 1230C240 960 300 800 450 800S660 960 650 1230Z',INK);
 inkS(x,'M318 930H582L620 1230H280Z',YEL,{dx:-26});ln(x,'M318 930L345 800M582 930L556 800',20,YEL);inkS(x,ell(450,1060,46,42),RED,{lw:16});
 const hd='M450 262C560 200 800 250 812 520C822 760 640 868 450 868S78 760 88 520C100 250 340 200 450 262Z';inkS(x,hd,RED,{dx:-46,dy:-34,lw:26});
 x.save();x.globalAlpha=1;ln(x,'M162 470C172 400 205 350 262 322',20,'#fff');ln(x,'M158 545V552',20,'#fff');x.restore();
 inkS(x,'M450 292C400 350 330 372 236 352C290 318 312 292 322 262C262 262 214 240 176 196C262 206 330 196 384 206C392 160 398 120 446 72C486 118 500 160 512 206C580 192 650 206 726 192C690 240 640 262 578 262C590 296 612 320 664 350C570 372 500 350 450 292Z',GRN,{dx:-16,dy:-14,lw:24});
 inkS(x,'M424 176C420 110 440 70 480 28L528 56C492 92 478 130 480 178Z',GRN,{dx:-14,lw:22});
 dots(x,[[182,640],[214,668],[176,690],[700,640],[668,668],[706,690]],9);
 const bk=k.blink,an=f=='angry',lid=bk?.96:an?.34:f=='smug'?.42:0;
 if(f=='happy'){ln(x,'M252 540C262 440 372 440 382 540M518 540C528 440 638 440 648 540',26)}
 else{pie(x,338,510,84,112,{lx:12,ly:20,lid,tilt:an?.3:.04,skin:RED});pie(x,562,510,84,112,{lx:-12,ly:20,lid,tilt:an?-.3:-.04,skin:RED})}
 if(an)ln(x,'M226 380L400 440M674 380L500 440',34);
 if(k.open!=null&&(an||f=='happy')){const y=an?680:640,s=an?.75+.5*k.open:.42+.62*k.open;x.save();x.translate(0,y);x.scale(1,s);x.translate(0,-y)}
 if(an)teeth(x,'M300 690C390 660 510 660 600 690L580 780C500 796 400 796 320 780Z',6,4,300,600,732);
 else if(f=='happy'){inkS(x,'M250 640C370 690 530 690 650 640C640 780 560 836 450 836S260 780 250 640Z',INK);x.save();x.clip(P('M250 640C370 690 530 690 650 640C640 780 560 836 450 836S260 780 250 640Z'));inkS(x,ell(450,846,120,66),PNK,{lw:12});x.restore();teeth(x,'M268 650C370 690 530 690 632 650L618 716C540 740 360 740 282 716Z',6,4,268,632);ln(x,'M232 620L262 655M668 620L638 655',20)}
 else{teeth(x,'M340 712C440 740 560 720 640 660C640 750 560 790 460 784C400 780 360 760 340 712Z',5,3,340,640);ln(x,'M622 640L664 672',20)}
 if(k.open!=null&&(an||f=='happy'))x.restore();
}
function bulldog(x,f,k){ // Bruno: a shoulder-heavy bulldog
 const sh=f=='shock',hp=f=='happy',o=k.open??(sh||hp?1:0);inkS(x,'M450 700C640 660 860 720 872 900C880 1020 850 1230 850 1230H50C50 1230 20 1020 28 900C40 720 260 660 450 700Z',GRN,{dx:-40,lw:26});
 inkS(x,'M330 720L450 1010L570 720Z','#fff',{lw:20});inkS(x,'M330 716L236 800L330 850L300 900L450 1090L450 1000ZM570 716L664 800L570 850L600 900L450 1090L450 1000Z',GRN,{lw:20});dots(x,[[450,1150]],0);inkS(x,ell(450,1160,24,24),YEL,{lw:14});
 const F=GRY;
 inkS(x,'M232 330C150 290 90 330 84 420C82 470 120 480 150 450C176 424 200 410 236 408Z',F,{dx:16,lw:24});inkS(x,'M668 330C750 290 810 330 816 420C818 470 780 480 750 450C724 424 700 410 664 408Z',F,{dx:-22,lw:24});
 inkS(x,'M226 380C226 240 330 200 450 200S674 240 674 380C680 470 720 540 700 640C680 740 560 770 450 770S220 740 200 640C180 540 220 470 226 380Z',F,{dx:-34,lw:26});
 inkS(x,'M262 276C200 250 160 190 196 128C222 84 280 84 306 100C330 34 400 8 450 10S574 34 596 100C628 80 684 88 706 130C738 194 700 250 638 276L640 330H260Z','#fff',{dx:-34,lw:24});ln(x,'M262 276C380 300 520 300 638 276M350 190V240M452 170V246M548 190V240',16);
 if(o>.06){const m=730+100*o;inkS(x,`M320 640H580L560 ${m}C520 ${m+50} 380 ${m+50} 340 ${m}Z`,INK);if(o>.4)inkS(x,ell(450,m+8,78,36*o),RED,{lw:12})}
 const lj=700+100*o;teeth(x,`M322 ${lj}C400 ${lj-28} 500 ${lj-28} 578 ${lj}L566 ${lj+52}C500 ${lj+66} 400 ${lj+66} 334 ${lj+52}Z`,5,1,322,578);
 inkS(x,'M450 560C520 540 640 570 652 650C660 726 560 748 500 716C474 702 456 690 450 676C444 690 426 702 400 716C340 748 240 726 248 650C260 570 380 540 450 560Z','#d9dadd',{dx:-16,dy:-14,lw:24});
 dots(x,[[320,630],[352,660],[310,668],[580,630],[548,660],[590,668]],8);inkS(x,'M376 520C400 500 500 500 524 520C530 570 480 600 450 600S370 570 376 520Z',INK,{lw:10});ln(x,'M412 530C424 522 440 522 452 526',11,'#fff');ln(x,'M450 600V676',18);
 const an=f=='angry',lid=k.blink?.96:an?.36:f=='smug'?.46:0;
 if(sh){for(const s of[-1,1]){inkS(x,ell(450+s*106,400,100,124),'#fff',{lw:24});dots(x,[[450+s*96,412]],15);ln(x,`M${450+s*60} 505L${450+s*40} 520`,10)}ln(x,'M270 250L356 226M630 250L544 226',30)}
 else if(hp){ln(x,'M272 462C282 372 400 372 410 462M490 462C500 372 618 372 628 462',26)}
 else if(f=='sad'){pie(x,346,440,72,84,{lx:4,ly:26,lid:.36,tilt:-.34,skin:F});pie(x,554,440,72,84,{lx:-4,ly:26,lid:.36,tilt:.34,skin:F});ln(x,'M262 372L398 318M638 372L502 318',34)}
 else{pie(x,346,440,72,84,{lx:8,ly:14,lid,tilt:an?.32:.05,skin:F});pie(x,554,440,72,84,{lx:-8,ly:14,lid,tilt:an?-.32:-.05,skin:F});if(an||f=='smug')ln(x,an?'M250 350L410 404M650 350L490 404':'M262 350L402 372M638 322L500 352',34);ln(x,'M440 380V416M462 380V416',12)}
}
function character(fn){const t=tex(1350,1800,()=>{}),m=new T.Mesh(new T.PlaneGeometry(1.7,2.267),flat('#fff',{map:t,transparent:true,alphaTest:.3}));
 m.userData.draw=(f,n)=>{const x=t.userData.x;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,1350,1800);x.setTransform(1.5,0,0,1.5,0,0);x.lineJoin=x.lineCap='round';const j=n%3-1;x.translate(450,1200);x.rotate(j*.004);x.scale(1+j*.004,1-j*.004);x.translate(-450,-1200);fn(x,f,{blink:(n+14)%31<2&&f!='shock'&&f!='happy'});t.needsUpdate=true};return m}
// ---- rooms
function star(x,cx,cy,r,c,rot=0){const p=new Path2D();for(let i=0;i<10;i++){const a=-Math.PI/2+rot+i*Math.PI/5,q=i%2?r*.48:r;p.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q)}p.closePath();inkS(x,p,c,{dx:-r*.13,dy:-r*.1,lw:12})}
function room(p){const S=new T.Scene();S.background=new T.Color(p.wall);const L=new T.DirectionalLight('#ffffff',Math.PI);L.position.set(-3,5,4);L.castShadow=true;L.shadow.mapSize.set(2048,2048);Object.assign(L.shadow.camera,{left:-4,right:4,top:4,bottom:-3});L.shadow.normalBias=.02;S.add(L);
 const wt=tex(2560,1536,(x,w,h)=>{x.fillStyle=p.wall;x.fillRect(0,0,w,h);
  // loose brick marks
  for(let i=0;i<46;i++){const a=rnd(i+p.seed)*w,b=rnd(i*3+p.seed+9)*900,s=70+rnd(i)*30;if(a>900&&a<1660&&b>180)continue;ln(x,`M${a} ${b}h${s}M${a+20} ${b+44}h${s}M${a+s} ${b}v44`,9)}
  // checker wainscot
  for(let i=0;i<32;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?INK:CRM;x.fillRect(i*80,1010+j*80,81,81)}x.fillStyle=p.trim;x.fillRect(0,950,w,64);ln(x,`M0 950H${w}M0 1014H${w}`,16);
  if(p.plain)return;
  // window with moon, and framed doodles
  const wx=p.side>0?560:1700;inkS(x,`M${wx} 300h300v360h-300Z`,BLU,{lw:26});inkS(x,ell(wx+200,400,56,56),YEL,{lw:14,dx:-14,dy:-10});inkS(x,`M${wx} 660V520h70v-60h80v90h60v-40h90v150Z`,INK,{lw:8});x.fillStyle=YEL;for(const[a,b]of[[25,560],[95,500],[95,560],[230,580],[180,600]])x.fillRect(wx+a,b,18,24);ln(x,`M${wx+150} 300V660M${wx} 480H${wx+300}`,18);inkS(x,`M${wx-24} 660h348v34h-348Z`,p.trim,{lw:18});
  const fx=p.side>0?1720:590;inkS(x,`M${fx} 330h230v270h-230Z`,CRM,{lw:28});if(p.side>0){inkS(x,`M${fx+45} 420C${fx+90} 390 ${fx+150} 390 ${fx+190} 420L${fx+116} 555Z`,YEL,{lw:14,dx:-10});dots(x,[[fx+95,440],[fx+138,440]],10);ln(x,`M${fx+92} 470q24 26 48 0`,10)}else{inkS(x,`M${fx+50} 440c-30-50 20-70 32-34h66c12-36 62-16 32 34c30 50-20 70-32 34h-66c-12 36-62 16-32-34Z`,'#fff',{lw:14,dx:-8})}});
 S.add(at(new T.Mesh(new T.PlaneGeometry(10,6),flat('#fff',{map:wt})),0,2.4,-2.2));
 S.add(at(box(6,1,1.3,p.counter),0,.5,.1));S.add(at(box(6.1,.09,1.45,p.top),0,1.0,.1));
 if(!p.plain){const s=p.side;S.add(at(box(1.5,.08,.35,p.trim),-1.55*s,2.62,-1.95));[RED,YEL,GRN].forEach((q,i)=>{const c=[RED,YEL,GRN,BLU][(i+(s<0?1:0))%4];S.add(at(solid(new T.CylinderGeometry(.11,.12,.32,20),c),(-2.0+i*.4)*s,2.83,-1.93));S.add(at(solid(new T.CylinderGeometry(.07,.07,.08,16),'#fff'),(-2.0+i*.4)*s,3.05,-1.93))})}
 return S}
// steam/dust puff with a face: cloud(0) happy, cloud(1) angry
const cloud=m=>tex(320,320,x=>{const c=[[160,110,70],[95,150,62],[225,150,62],[120,210,62],[200,210,62],[160,165,80]];x.fillStyle=INK;for(const[a,b,r]of c){x.beginPath();x.arc(a,b,r+15,0,7);x.fill()}x.fillStyle='#fff';for(const[a,b,r]of c){x.beginPath();x.arc(a,b,r,0,7);x.fill()}
 for(const s of[-1,1]){x.fillStyle=INK;x.beginPath();x.ellipse(160+s*32,150,14,24,0,0,7);x.fill()}if(m){ln(x,'M100 102L146 128M220 102L174 128',15);ln(x,'M120 215q40-34 80 0',14)}else{inkS(x,'M112 190Q160 210 208 190Q196 250 160 250T112 190Z',RED,{lw:12})}});
// ---- overlay drawing
const o=document.getElementById('o'),x=o.getContext('2d');x.lineJoin=x.lineCap='round';
const pr=v=>{const q=v.clone().project(cam),d=v.clone().applyMatrix4(cam.matrixWorldInverse).z;return{x:(q.x+1)*W/2,y:(1-q.y)*H/2,u:H/2/Math.tan(cam.fov*Math.PI/360)/-d}};
function glove(p,kind,rot,flip=1,s=1){x.save();x.translate(p.x,p.y);x.rotate(rot);const k=p.u*.0024*s;x.scale(k*flip,k);
 const sh=kind=='open'?[[0,0,46,44,0],[-44,-52,17,40,-.5],[-8,-68,18,44,-.08],[30,-60,17,42,.32],[54,-6,38,17,-.35]]:[[0,0,50,44,0],[-32,-26,20,25,0],[2,-32,20,26,0],[34,-24,19,24,0],[-6,16,40,20,.15]];
 const cu=ell(0,50,40,17);x.lineWidth=22;x.strokeStyle=INK;for(const e of sh){x.beginPath();x.ellipse(...e,0,7);x.stroke()}x.stroke(cu);x.fillStyle='#fff';x.fill(cu);for(const e of sh){x.beginPath();x.ellipse(...e,0,7);x.fill()}
 ln(x,'M-38 52Q0 66 38 52',8);if(kind=='open')ln(x,'M-16 0V-26M8 0V-28',9);else{ln(x,'M-16 -40V-12M18 -42V-12',9);ln(x,'M-40 14Q-6 0 32 14',9)}x.restore()}
function arm(a,b,col,bend,w=.085){const p=pr(a),q=pr(b),mx=(p.x+q.x)/2+bend*p.u*.3,my=(p.y+q.y)/2+.12*p.u,d=`M${p.x} ${p.y}Q${mx} ${my} ${q.x} ${q.y}`;ln(x,d,w*p.u+24);ln(x,d,w*p.u,col);return{p,q}}
function ticks(cx,cy,a,r,s=1){for(let i=-1;i<=1;i++){const q=a+i*.32,l=(i?26:38)*s;ln(x,`M${cx+Math.cos(q)*r} ${cy+Math.sin(q)*r}l${Math.cos(q)*l} ${Math.sin(q)*l}`,13)}}
function swoosh(cx,cy,r,a){for(const k of[1,1.28]){x.beginPath();x.arc(cx,cy,r*k,a-.32,a+.32);x.lineWidth=12;x.strokeStyle=INK;x.stroke()}}
function word(s,cx,cy,size,col,k,rot=0,n=0){if(k<=0)return;x.save();x.translate(cx,cy);x.rotate(rot);x.scale(k,k);x.font=size+'px L';x.textAlign='center';x.textBaseline='middle';let w=[...s].map(c=>x.measureText(c).width*.97),t=w.reduce((a,b)=>a+b),X=-t/2;const M=Math.min(1,960/t);x.scale(M,M);
 for(const ps of[0,1,2]){let X2=X;[...s].forEach((c,i)=>{x.save();x.translate(X2+w[i]/2,(i%2?7:-7)+(n+i)%3-1);x.rotate((i%2?1:-1)*.035);X2+=w[i];if(ps==0){x.lineWidth=size*.2;x.strokeStyle=INK;for(let q=0;q<=5;q++)x.strokeText(c,q*3,q*4)}if(ps==1){x.fillStyle=col;x.fillText(c,0,0)}x.restore()})}x.restore()}
function burst(cx,cy,r,k,col,n){if(k<=0)return;x.save();x.translate(cx,cy);x.rotate((n%2)*.04);x.scale(k,k);const p=new Path2D();for(let i=0;i<30;i++){const a=i/30*6.283,q=i%2?r*.72:r*(1+.12*rnd(i));p.lineTo(Math.cos(a)*q*1.5,Math.sin(a)*q*.85)}p.closePath();inkS(x,p,col,{lw:22,dx:-14,dy:-14});x.restore()}
function check(cx,cy,k){if(k<=0)return;x.save();x.translate(cx,cy);x.scale(k,k);for(const[w,c]of[[58,INK],[28,GRN]])ln(x,'M-45 0L-10 40L60 -50',w,c);x.restore()}
const tm=await(await fetch(`/${EP}/timing.${LANG}.json`)).json();
const caps=[];{const w=tm.words;for(let i=0;i<w.length;){let n=1;if(w[i+1]&&!/[.,?!]$/.test(w[i][1])&&(w[i][1]+w[i+1][1]).length<11)n=2;caps.push([w[i][0],w.slice(i,i+n).map(q=>q[1]).join(' ').replace(/[.,:]/g,'').split(' ').map(q=>/\d/.test(q)?q:q.toLowerCase()).join(' ')]);i+=n}}
const look=(p,q,sx=0,sy=0)=>{cam.position.set(p[0]+sx,p[1]+sy,p[2]);cam.lookAt(q[0]+sx*.6,q[1]+sy*.6,q[2]);cam.updateMatrixWorld()};
const mix=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));
const go=S=>{R.render(S,cam);x.drawImage(R.domElement,0,0,W,H)};
const sq=(m,k)=>m.scale.set(1+k,1-k,1);
// ---- print grain: dark specks + light specks, changes on twos
const grain=[0,1,2].map(k=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),d=g.createImageData(W,H);let s=k*7919+17;for(let i=0;i<W*H;i++){s=(s*1664525+1013904223)>>>0;const v=(s>>>8)&255;const w=v<128;d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=w?0:255;d.data[i*4+3]=w?(128-v)*.36:(v-128)*.2}g.putImageData(d,0,0);return c});

// run({shot(t), hud(t,n), cuts:[times], iris:[times], capY(t)}) wires an episode to the renderer
// Scenes are written on the English clock. timing.es.json has anchors [[es,en],...] and the scene is stretched to fit the Spanish voice.
const AN=tm.anchors||[[0,0],[1,1]],interp=(v,a,b)=>{let i=0;while(i<AN.length-2&&v>=AN[i+1][a])i++;const p=AN[i],q=AN[i+1];return p[b]+(v-p[a])*(q[b]-p[b])/(q[a]-p[a])},warp=t=>interp(t,0,1),unwarp=t=>interp(t,1,0);
let RT=0;const talk=()=>{const m=tm.mouth||[],i=Math.floor(RT*12+1e-6);return(m[i]||0)}; // how open a speaking mouth is right now, 0-1, from the voice
function run({shot,hud,cuts,iris,capY}){const FD=.2;cuts=cuts.map(unwarp);
 const caption=t=>{let c='';const cu=Math.max(0,...cuts.filter(q=>t>=q));for(const q of caps)if(t>=q[0]-.03)c=q[0]>=cu-.15?q[1]:'';if(t<tm.dur-.25&&c){c=c.toUpperCase();x.save();x.font='700 124px F';x.textAlign='center';x.textBaseline='middle';x.lineWidth=40;x.strokeStyle=INK;const q=caps.findLast(q=>t>=q[0]-.03),k=Math.min(1,940/x.measureText(c).width)*(1+.14*(1-cl((t-q[0]+.03)/.1)));x.translate(540,capY(warp(t)));x.scale(k,k);x.strokeText(c,0,5);x.fillStyle=/\d/.test(c)?YEL:'#fff';x.fillText(c,0,0);x.restore()}};
 window.duration=tm.dur;
 window.frame=rt=>{RT=rt;const t=warp(rt);x.globalAlpha=1;const n=Math.floor(t*12+1e-6);shot(t);const c=iris.find(c=>t>=c&&t<c+FD);
  if(c){const k=(t-c)/FD,keep=document.createElement('canvas');keep.width=W;keep.height=H;keep.getContext('2d').drawImage(o,0,0);shot(c-.02);x.save();const p=new Path2D();p.arc(540,980,Math.max(1,k*k*1250),0,7);ln(x,p,60);x.clip(p);x.drawImage(keep,0,0);x.restore()}
  x.drawImage(grain[n%3],0,0);hud(t,n);caption(rt);return o.toDataURL('image/jpeg',.95)};
 window.ready=1}
export{BLU,BRN,CRM,GRN,GRY,H,INK,P,PNK,RED,T,TAN,V,W,YEL,arm,at,box,bulldog,burst,cam,caps,character,check,cl,dots,ell,flat,glove,go,hull,inkS,lerp,ln,look,mat,mix,pie,pop,pr,rnd,room,run,sm,solid,sq,star,swoosh,teeth,tex,ticks,tm,tomato,word,x,cloud,talk};
