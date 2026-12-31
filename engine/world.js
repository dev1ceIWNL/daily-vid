// Outdoor kit: full-body figures, brick workers, trucks with faces, cement sacks, trailers, landscapes.
import*as K from'/engine/engine.js';
const{T,INK,RED,YEL,GRN,BLU,PNK,CRM,TAN,GRY,BRN,W,H,cam,mat,flat,at,V,ell,inkS,ln,dots,pie,teeth,tex,star,box,solid,hull,rnd,tomato,bulldog,x,pr,arm,glove}=K;
const inkF=flat(INK);
export function rod(a,b,e=.035,m=inkF){const d=b.clone().sub(a),c=new T.Mesh(new T.CylinderGeometry(e/2,e/2,d.length()+e*.5,8),m);c.position.copy(a).addScaledVector(d,.5);c.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return c}
// solid from a side silhouette [[x,y],...], width w along z, inked edges
export function prism(pts,w,m,e=.035){const G=new T.Group(),s=new T.Shape(pts.map(p=>new T.Vector2(...p))),g=new T.ExtrudeGeometry(s,{depth:w,bevelEnabled:false});g.translate(0,0,-w/2);const b=new T.Mesh(g,m.isMaterial?m:mat(m));b.castShadow=b.receiveShadow=true;G.add(b);
 pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];for(const z of[-w/2,w/2])G.add(rod(V(p[0],p[1],z),V(q[0],q[1],z),e));G.add(rod(V(p[0],p[1],-w/2),V(p[0],p[1],w/2),e))});return G}
// flat inked panel from 4 corners, counter-clockwise seen from outside
export function panel(c,col,lw=.03){const G=new T.Group(),mid=c.reduce((a,b)=>a.clone().add(b),V(0,0,0)).multiplyScalar(.25),n=c[1].clone().sub(c[0]).cross(c[2].clone().sub(c[0])).normalize();
 const q=(k,o,m)=>{const g=new T.BufferGeometry().setFromPoints(c.map(p=>p.clone().sub(mid).setLength(Math.max(.01,p.distanceTo(mid)-k)).add(mid).addScaledVector(n,o)));g.setIndex([0,1,2,0,2,3]);return new T.Mesh(g,m)};G.add(q(0,.012,inkF),q(lw*1.4,.02,flat(col)));return G}
const hub=tex(256,256,x=>{inkS(x,ell(128,128,116,116),'#d9dade',{lw:20});star(x,128,132,72,YEL)});
function wheel(r,w){const G=new T.Group(),t=new T.Mesh(new T.CylinderGeometry(r,r,w,28),flat('#35343b'));t.rotation.x=Math.PI/2;t.castShadow=true;const h=hull(new T.CylinderGeometry(r,r,w,28),.03);h.rotation.x=Math.PI/2;G.add(t,h);for(const s of[-1,1]){const d=new T.Mesh(new T.CircleGeometry(r*.64,24),flat('#fff',{map:hub}));d.position.z=s*(w/2+.035);if(s<0)d.rotation.y=Math.PI;G.add(d)}return G}
// truck faces: headlights are eyes, grille is the mouth
const faceT=(c,mood)=>tex(768,384,x=>{x.fillStyle=c;x.fillRect(0,0,768,384);
 if(mood=='dead')for(const s of[-1,1])ln(x,`M${384+s*250-46} 100l92 92m0-92l-92 92`,30);
 else for(const s of[-1,1])pie(x,384+s*250,140,82,92,{lx:-s*14,ly:16,lid:mood=='happy'?0:mood=='smug'?.44:.36,tilt:mood=='tough'?-s*.32:mood=='smug'?-s*.08:0,skin:c});
 if(mood=='happy'){inkS(x,'M214 236Q384 290 554 236Q540 350 384 352T214 236Z',INK);teeth(x,'M226 246Q384 294 542 246L528 296Q384 334 240 296Z',7,5,226,542)}
 else if(mood=='dead'){inkS(x,'M230 330Q384 220 538 330Z',INK)}
 else teeth(x,'M200 238Q384 214 568 238L548 336Q384 352 220 336Z',8,6,200,568,288)});
export function truck({L=4.3,Wd=1.5,Hh=1.6,bed=1.75,cab=1.15,clear=.38,hb=.52,r=.34,c='#fff',name='',moods=['happy'],ink2=RED}){
 const G=new T.Group(),B=new T.Group();G.add(B);const x0=-L/2,x1=x0+bed,x2=x1+cab,x3=L/2,belt=clear+hb,wt=Wd,mc=mat(c);
 B.add(prism([[x1,clear],[x3,clear],[x3,belt-.05],[x2+.06,belt+.05],[x2-.3,Hh],[x1+.1,Hh],[x1,belt]],wt,mc));
 for(const s of[-1,1]){B.add(at(box(bed,hb,.08,mc,.035),x0+bed/2,clear+hb/2,s*(wt/2-.04)));
  const z=s*wt/2,win=[V(x1+.16,belt+.03,z),V(x2-.06,belt+.05,z),V(x2-.36,Hh-.08,z),V(x1+.2,Hh-.08,z)];B.add(panel(s>0?win:win.reverse(),'#bfe9fb'));
  B.add(rod(V(x1+.12,clear+.06,z+s*.01),V(x1+.12,belt,z+s*.01),.022),rod(V(x2-.02,clear+.06,z+s*.01),V(x2-.02,belt+.03,z+s*.01),.022),at(box(.16,.045,.03,flat('#fff'),.016),x1+.3,belt-.13,z+s*.015))}
 B.add(at(box(bed,.08,wt-.1,flat('#5b5a62'),.025),x0+bed/2,clear+.14,0));
 const wz=wt/2-.1;B.add(panel([V(x2+.0,belt+.1,wz),V(x2+.0,belt+.1,-wz),V(x2-.25,Hh-.07,-wz),V(x2-.25,Hh-.07,wz)],'#bfe9fb'));B.add(panel([V(x1+.02,belt+.06,-wz),V(x1+.02,belt+.06,wz),V(x1+.09,Hh-.08,wz),V(x1+.09,Hh-.08,-wz)],'#bfe9fb'));
 const faces={};for(const m of moods)faces[m]=faceT(c,m);const fm=flat('#fff',{map:faces[moods[0]]}),fp=new T.Mesh(new T.PlaneGeometry(wt-.06,hb-.1),fm);fp.rotation.y=Math.PI/2;B.add(at(fp,x3+.022,clear+hb/2-.03,0));
 const tg=new T.Group();tg.add(box(.08,hb,wt-.02,mc,.035));const tt=tex(1024,320,x=>{x.fillStyle=c;x.fillRect(0,0,1024,320);for(const q of[24,900])inkS(x,`M${q} 60h100v200h-100Z`,RED,{lw:16});x.font='150px L';x.textAlign='center';x.textBaseline='middle';const k=Math.min(1,680/x.measureText(name).width);x.translate(512,166);x.scale(k,k);x.lineWidth=26;x.strokeStyle=INK;x.strokeText(name,0,0);x.fillStyle=ink2;x.fillText(name,0,0)});
 const tp=new T.Mesh(new T.PlaneGeometry(wt-.06,hb-.06),flat('#fff',{map:tt}));tp.rotation.y=-Math.PI/2;tg.add(at(tp,-.062,0,0));B.add(at(tg,x0,clear+hb/2,0));
 B.add(at(box(.14,.16,wt+.1,flat('#d9dade'),.03),x3+.06,clear+.02,0),at(box(.14,.14,wt+.06,flat('#d9dade'),.03),x0-.08,clear+.0,0));
 const wh=[];for(const a of[x0+bed*.52,x3-.52])for(const s of[-1,1]){const w=wheel(r,.26);G.add(at(w,a,r,s*(wt/2-.02)));wh.push(w)}
 G.userData={B,wh,tg,bedY:clear+.18,x0,x1,x3,wt,Hh,face:m=>{fm.map=faces[m]},roll:a=>wh.forEach(w=>w.rotation.z=-a)};return G}
const sackT=(()=>{const f=(w,h,txt)=>tex(w,h,x=>{x.fillStyle='#efe6cf';x.fillRect(0,0,w,h);if(txt){x.fillStyle=BLU;x.fillRect(0,h*.36,w,h*.34);x.font=h*.26+'px L';x.textAlign='center';x.textBaseline='middle';x.lineWidth=h*.06;x.strokeStyle=INK;x.strokeText('CEMENTO',w/2,h*.54);x.fillStyle='#fff';x.fillText('CEMENTO',w/2,h*.54)}x.lineWidth=20;x.strokeStyle=INK;x.strokeRect(6,6,w-12,h-12)});const a=flat('#fff',{map:f(256,110)}),b=flat('#fff',{map:f(384,110)}),t=flat('#fff',{map:f(384,256,1)});return[a,a,t,t,b,b]})();
export const sack=()=>{const m=new T.Mesh(new T.BoxGeometry(.64,.19,.44),sackT);m.castShadow=true;return m};
// slot i of a neat stack: 2 long x 3 wide per layer
export const slot=(t,i)=>{const u=t.userData,l=Math.floor(i/6),k=i%6;return V(u.x0+.46+(k%2)*.68+(l%2)*.04,u.bedY+.1+l*.195,(Math.floor(k/2)-1)*.46+(l%2)*.03)};
export function trailer(L=3.4,Wd=1.7){const G=new T.Group(),B=new T.Group();G.add(B);B.add(at(box(L,.14,Wd,'#5b5a62',.035),0,.62,0));B.add(rod(V(L/2,.56,.5),V(L/2+.8,.5,0),.09),rod(V(L/2,.56,-.5),V(L/2+.8,.5,0),.09));const wh=[];for(const a of[-.55,.15])for(const s of[-1,1]){const w=wheel(.28,.22);G.add(at(w,a-.2,.28,s*(Wd/2+.04)));wh.push(w)}G.userData={B,wh,roll:a=>wh.forEach(w=>w.rotation.z=-a)};return G}
export function digger(){const G=new T.Group();G.add(at(box(1.35,.32,1.1,'#4a4951',.035),0,.18,0));for(const s of[-1,1])for(const q of[-.42,0,.42]){const d=new T.Mesh(new T.CircleGeometry(.11,18),flat('#d9dade'));d.position.set(q,.18,s*.575);if(s<0)d.rotation.y=Math.PI;G.add(d)}
 G.add(prism([[-.62,.4],[.5,.4],[.5,.8],[.12,.86],[.06,1.45],[-.42,1.45],[-.62,.9]],.92,YEL));for(const s of[-1,1]){const w=[V(-.36,.92,s*.46),V(.0,.92,s*.46),V(-.02,1.34,s*.46),V(-.34,1.34,s*.46)];G.add(panel(s>0?w:w.reverse(),'#bfe9fb'))}
 G.add(prism([[.36,.62],[.5,.5],[1.02,1.5],[.9,1.62]],.2,YEL),prism([[.9,1.62],[1.02,1.44],[1.42,.8],[1.3,.72]],.18,YEL),prism([[1.16,.82],[1.5,.92],[1.5,.5],[1.12,.44]],.42,'#9a9ca3'));return G}
// ---- people. draw(face,n) redraws; shoulder points come from pt(); arms() inks arms+gloves over the frame
export function brick(x,f,k){ // site worker: a brick with a hard hat
 inkS(x,'M190 330L700 300L724 1180L176 1190Z','#e8762c',{dx:-40,dy:-22,lw:26});dots(x,[[240,860],[300,1040],[640,900],[610,1090],[250,1120],[560,1130],[655,760]],11);
 inkS(x,'M150 352C150 130 290 60 446 60S740 130 744 336Z',YEL,{dx:-34,lw:26});inkS(x,'M110 344Q446 270 792 330L786 392Q446 336 116 404Z',YEL,{dy:-14,lw:24});ln(x,'M380 74C366 150 364 220 368 296M516 74C530 150 534 220 532 290',18);
 mug(x,f,k,'#e8762c');if(k.arm!=null)tinyArms(x,[[190,800],[712,800]],k.arm)}
// shared face for extras, drawn around (450,650)
function mug(x,f,k,skin){const o=k.open??1;
 if(f=='happy'){ln(x,'M250 560C262 460 374 460 386 560M514 560C526 460 638 460 650 560',26);x.save();x.translate(0,650);x.scale(1,.4+.65*o);x.translate(0,-650);inkS(x,'M260 650Q450 710 640 650Q630 860 450 866T260 650Z',INK);inkS(x,ell(450,838,90,40),PNK,{lw:10});teeth(x,'M276 662Q450 714 624 662L606 726Q450 760 292 726Z',6,1,276,624);x.restore()}
 else{const sh=f=='shock';for(const s of[-1,1])pie(x,450+s*116,530,88,sh?118:100,{lx:-s*10,ly:sh?0:14,pr:sh?.24:.62,cut:sh?0:1,lid:k.blink?.96:sh?0:.36,tilt:0,skin});if(sh)inkS(x,ell(450,780,64,92*(.55+.45*o)),INK);else ln(x,'M340 770Q450 730 570 776',24)}}
// arms painted inside the figure (for extras that stand behind things). up: 0 down .. 1 up
function tinyArms(x,sh,up){sh.forEach(([a,b],i)=>{const s=i?1:-1,X=a+s*130,Y=b+150-430*up;ln(x,`M${a} ${b}Q${a+s*150} ${b+40} ${X} ${Y}`,34);const g=[[X,Y,46,44],[X-34,Y-48,16,34],[X,Y-60,16,36],[X+34,Y-48,16,34]];x.fillStyle=INK;for(const e of g){x.beginPath();x.ellipse(e[0],e[1],e[2]+11,e[3]+11,0,0,7);x.fill()}x.fillStyle='#fff';for(const e of g){x.beginPath();x.ellipse(e[0],e[1],e[2],e[3],0,0,7);x.fill()}})}
export function cone(x,f,k){inkS(x,'M330 190Q450 120 570 190L760 1080H140Z','#ff7a1a',{dx:-44,lw:26});inkS(x,'M300 340Q450 390 600 340L584 262Q450 310 316 262Z','#fff',{dx:-20,lw:20});inkS(x,'M190 930Q450 1000 710 930L738 1040Q450 1110 162 1040Z','#fff',{dx:-30,lw:20});inkS(x,'M90 1080H810V1180H90Z','#ff7a1a',{dy:-20,lw:26});mug(x,f,k,'#ff7a1a');if(k.arm!=null)tinyArms(x,[[222,880],[678,880]],k.arm)}
export function bucket(x,f,k){x.lineWidth=24;x.strokeStyle=INK;x.beginPath();x.ellipse(450,330,270,220,0,Math.PI,0);x.stroke();inkS(x,'M150 330H750L680 1180H220Z','#9fd3e6',{dx:-48,lw:26});inkS(x,ell(450,330,310,70),'#c9e8f2',{lw:24});inkS(x,ell(450,336,240,42),'#8d8b92',{lw:16});ln(x,'M196 960Q450 1010 704 960',18);mug(x,f,k,'#9fd3e6');if(k.arm!=null)tinyArms(x,[[200,830],[700,830]],k.arm)}
const LEG={tomato:{fn:tomato,arm:INK,w:.05,sh:[[262,910],[640,910]],legs:[360,540],lw:34,lc:INK,shoe:RED},bulldog:{fn:bulldog,arm:GRN,w:.15,sh:[[86,850],[814,850]],legs:[250,650],lw:170,lc:'#3b3a55',shoe:BRN},cone:{fn:cone,arm:INK,w:.05,sh:[[222,880],[678,880]],legs:[340,560],lw:36,lc:INK,shoe:BLU},bucket:{fn:bucket,arm:INK,w:.05,sh:[[200,830],[700,830]],legs:[340,560],lw:36,lc:INK,shoe:YEL},brick:{fn:brick,arm:INK,w:.05,sh:[[200,820],[704,820]],legs:[330,570],lw:40,lc:INK,shoe:BRN}};
const paper=(x,t)=>0;
// res: 1 = lead character, .6 = small extra
export function figure(kind,s=1,res=1){const d=LEG[kind],t=tex(1200*res,1600*res,()=>{}),m=new T.Mesh(new T.PlaneGeometry(1.7,2.267).translate(0,1.133,0),flat('#fff',{map:t,transparent:true,alphaTest:.3})),X=t.userData.x;m.scale.setScalar(s);m.rotation.order='YXZ';
 const sd=new T.Mesh(new T.CircleGeometry(.5,28),flat(INK));sd.rotation.x=-Math.PI/2;sd.scale.set(kind=='bulldog'?1.35:.85,.42,1);sd.position.y=.013;m.add(sd);
 m.userData={d,s,pose:{},draw(f,n,step=0){X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,1200,1600);X.setTransform(4/3*res,0,0,4/3*res,0,0);X.lineJoin=X.lineCap='round';const j=n%3-1;
  d.legs.forEach((lx,i)=>{const sx=450+(lx-450)*.8,o=i?1:-1,l=Math.max(0,Math.sin(step+i*Math.PI))*34,a=`M${sx} 900L${sx+o*6} ${1120-l}`;X.lineCap='butt';ln(X,a,d.lw+36);ln(X,a,d.lw,d.lc);X.lineCap='round';inkS(X,`M${sx-o*46} ${1172-l}C${sx-o*60} ${1096-l} ${sx+o*10} ${1080-l} ${sx+o*46} ${1100-l}C${sx+o*120} ${1106-l} ${sx+o*134} ${1172-l} ${sx+o*118} ${1176-l}Z`,d.shoe,{dy:-12,lw:20})});
  X.save();X.translate(450,960);X.rotate(j*.005);X.scale(.8*(1+j*.004),.8);X.translate(-450,-1200);X.save();const cp=new Path2D('M-200 -200H1100V1186H-200Z');X.clip(cp);d.fn(X,f,{blink:(n+14+d.legs[0])%31<2&&f!='shock'&&f!='happy',...m.userData.pose});X.restore();
  ln(X,kind=='bulldog'?'M52 1186H848':kind=='brick'?'M178 1186H722':kind=='cone'?'M90 1186H810':kind=='bucket'?'M220 1186H680':'M270 1186H630',26);X.restore();t.needsUpdate=true},
  pt(cx,cy){m.updateMatrixWorld();return m.localToWorld(V((450+(cx-450)*.8-450)/900*1.7,(600-cy*.8)/1200*2.267+1.133,.02))}};return m}
export const face=m=>{m.rotation.y=Math.atan2(cam.position.x-m.position.x,cam.position.z-m.position.z)};
// hand positions are [right,up] offsets in body units from the shoulder; kind 'open'|'fist'
export function arms(m,l,r){const u=m.userData;[l,r].forEach((h,i)=>{if(!h)return;const a=u.pt(...u.d.sh[i]),q=u.pt(u.d.sh[i][0]+h[0]*660,u.d.sh[i][1]-h[1]*660);arm(a,q,u.d.arm,h[4]??(i?.5:-.5),u.d.w*u.s);glove(pr(q),h[2]||'fist',h[3]||0,i?1:-1,u.s*(u.d.fn==bulldog?1.2:1))})}
// ---- landscapes: seamless painted ring around the set
export function yard({sky=YEL,ground=TAN,kind='obra',seed=1}){const S=new T.Scene();S.background=new T.Color(sky);const L=new T.DirectionalLight('#fff',Math.PI);L.position.set(-3,7,6);L.castShadow=true;L.shadow.mapSize.set(2048,2048);Object.assign(L.shadow.camera,{left:-7,right:7,top:6,bottom:-6,far:40});L.shadow.normalBias=.03;S.add(L);
 const g=new T.Mesh(new T.PlaneGeometry(60,60),mat(ground));g.rotation.x=-Math.PI/2;g.receiveShadow=true;S.add(g);
 const w=2800,h=1400,t=tex(w,h,x=>{x.fillStyle=sky;x.fillRect(0,0,w,h);const b=h+10;
  if(kind=='obra')for(let i=0;i<5;i++){const X=60+i*550,f=2+Math.floor(rnd(i+seed)*3),bw=340;for(let k=0;k<f;k++){const y=b-(k+1)*190;inkS(x,`M${X} ${y}h${bw}v190h-${bw}Z`,(i+k)%2?GRY:CRM,{lw:18,dx:-26});for(const q of[60,200])inkS(x,`M${X+q} ${y+60}h84v96h-84Z`,INK,{lw:8})}for(let q=0;q<5;q++)ln(x,`M${X+20+q*75} ${b-f*190}v-${60+rnd(q+i)*40}`,12);if(i==2){ln(x,`M${X+400} ${b}V240M${X+180} 300H${X+620}M${X+400} 240L${X+200} 300M${X+400} 240L${X+610} 300M${X+240} 300V480`,20);inkS(x,`M${X+196} 480h88v70h-88Z`,RED,{lw:16})}}
  if(kind=='desierto'){for(let i=0;i<4;i++){const X=i*700;inkS(x,`M${X+40} ${b}L${X+130} ${b-330}H${X+420}L${X+520} ${b}Z`,'#c9552b',{lw:20,dx:-50});ln(x,`M${X+130} ${b-240}h300`,12);const q=X+600;for(const[lw,c]of[[92,INK],[58,GRN]])ln(x,`M${q} ${b}V${b-300}M${q} ${b-130}h-80v-90M${q} ${b-170}h80v-90`,lw,c)}}
  if(kind=='cerro')for(let i=0;i<4;i++){const X=i*700;inkS(x,`M${X-60} ${b}L${X+300} ${b-620}L${X+680} ${b}Z`,'#7d6bd0',{lw:22,dx:-60});inkS(x,`M${X+214} ${b-470}L${X+300} ${b-620}L${X+392} ${b-470}L${X+340} ${b-500}L${X+300} ${b-450}L${X+256} ${b-505}Z`,'#fff',{lw:16});for(const q of[560,650])inkS(x,`M${X+q} ${b-10}l60-190l60 190Z`,GRN,{lw:16,dx:-14})}
  if(kind=='rayos')for(let i=0;i<14;i+=2){x.fillStyle=CRM;x.fillRect(i*200,0,200,h)}
  if(kind!='rayos'){inkS(x,ell(980,330,110,110),kind=='obra'?RED:YEL,{lw:20,dx:-26,dy:-18});for(const[X,Y]of[[420,300],[1750,240],[2380,420]])inkS(x,`M${X} ${Y}c-60 0-60-80 6-80c10-70 120-70 136-10c70-20 100 90 20 90Z`,'#fff',{lw:16,dy:-14})}});
 t.wrapS=T.RepeatWrapping;t.repeat.set(5,1);const c=new T.Mesh(new T.CylinderGeometry(15,15,2*Math.PI*15/5*h/w,60,1,true),flat('#fff',{map:t,side:T.BackSide}));c.position.y=Math.PI*15/5*h/w-.05;c.scale.x=-1;c.material.side=T.DoubleSide;S.add(c);S.userData.ring=c;return S}
const cT=[K.cloud(0),K.cloud(1)];export const puff=(m=1)=>new T.Mesh(new T.PlaneGeometry(.8,.8),flat('#fff',{map:cT[m],alphaTest:.5}));
