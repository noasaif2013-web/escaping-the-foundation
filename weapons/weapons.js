/* ===== Red Theft Cry 7 — weapons (metres, muzzle points +x, origin at the trigger, y up) ===== */
(function(){
const WM={};
function ctex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rep)t.repeat.set(rep[0],rep[1]);t.anisotropy=8;return t;}
function rnd(s){return()=>{s=(s*16807)%2147483647;return s/2147483647;};}
const TX={};
function metalTex(){return TX.m||(TX.m=ctex(512,512,(x,w,h)=>{x.fillStyle='#9a9a9a';x.fillRect(0,0,w,h);const r=rnd(7);for(let i=0;i<4000;i++){x.fillStyle=`rgba(${r()<.5?255:0},${r()<.5?255:0},${r()<.5?255:0},.04)`;x.fillRect(r()*w,r()*h,2,2);}
  for(let i=0;i<160;i++){x.strokeStyle=`rgba(255,255,255,${.05+r()*.12})`;x.lineWidth=.6;x.beginPath();const sx=r()*w,sy=r()*h;x.moveTo(sx,sy);x.lineTo(sx+(r()-.5)*60,sy+(r()-.5)*12);x.stroke();}},[6,6]));}
function polyTex(){return TX.p||(TX.p=ctex(256,256,(x,w,h)=>{x.fillStyle='#8c8c8c';x.fillRect(0,0,w,h);const r=rnd(3);for(let i=0;i<9000;i++){const v=110+r()*60|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(r()*w,r()*h,1.3,1.3);}},[10,10]));}
function stippleTex(){return TX.s||(TX.s=ctex(256,256,(x,w,h)=>{x.fillStyle='#777';x.fillRect(0,0,w,h);const r=rnd(5);for(let i=0;i<2600;i++){x.fillStyle=r()<.5?'#222':'#cfcfcf';x.beginPath();x.arc(r()*w,r()*h,1.4+r()*1.2,0,7);x.fill();}},[110,110]));}
function grainTex(){return TX.w||(TX.w=ctex(512,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#a8a8a8');g.addColorStop(1,'#8a8a8a');x.fillStyle=g;x.fillRect(0,0,w,h);const r=rnd(11);
  for(let i=0;i<220;i++){x.strokeStyle=`rgba(${r()<.6?40:200},${r()<.6?25:160},10,${.08+r()*.18})`;x.lineWidth=.5+r()*1.8;x.beginPath();let y=r()*h;x.moveTo(0,y);for(let k=0;k<=w;k+=32){y+=(r()-.5)*5;x.lineTo(k,y+Math.sin(k*.02+i)*3);}x.stroke();}},[5,5]));}
function checkTex(){return TX.c||(TX.c=ctex(128,128,(x,w,h)=>{x.fillStyle='#909090';x.fillRect(0,0,w,h);x.strokeStyle='#2a2a2a';x.lineWidth=1.4;for(let i=-w;i<w*2;i+=7){x.beginPath();x.moveTo(i,0);x.lineTo(i+h,h);x.stroke();x.beginPath();x.moveTo(i,h);x.lineTo(i+h,0);x.stroke();}},[90,90]));}
/* engraved marking decal: text + lines, light-filled like worn stampings */
function markTex(lines,opt){opt=opt||{};const W=1024,H=Math.round(1024*(opt.ar||.18));return ctex(W,H,(x,w,h)=>{x.clearRect(0,0,w,h);const n=lines.length;
  lines.forEach((ln,i)=>{const fs=Math.min(h/n*.72,ln.size||999);x.font=`${ln.w||700} ${fs}px ${ln.f||'Arial Narrow, Arial'}`;x.textAlign=ln.a||'left';x.textBaseline='middle';const tx=ln.a==='center'?w/2:ln.a==='right'?w-8:8,ty=h*(i+.5)/n;
    x.fillStyle='rgba(0,0,0,.85)';x.fillText(ln.t,tx+1.5,ty+1.5);x.fillStyle=ln.c||'rgba(225,225,220,.92)';x.fillText(ln.t,tx,ty);});
  if(opt.draw)opt.draw(x,w,h);});}
function mat(k,f){return WM[k]||(WM[k]=f());}
const M={
  poly:()=>mat('poly',()=>new THREE.MeshStandardMaterial({color:0x1d1e21,roughness:.78,metalness:.1,map:polyTex(),bumpMap:polyTex(),bumpScale:.0004})),
  metal:()=>mat('metal',()=>new THREE.MeshStandardMaterial({color:0x34373c,roughness:.42,metalness:.78,map:metalTex(),roughnessMap:metalTex()})),
  blued:()=>mat('blued',()=>new THREE.MeshStandardMaterial({color:0x272a30,roughness:.32,metalness:.85,map:metalTex(),roughnessMap:metalTex()})),
  dark:()=>mat('dark',()=>new THREE.MeshStandardMaterial({color:0x08090a,roughness:.6,metalness:.4})),
  steel:()=>mat('steel',()=>new THREE.MeshStandardMaterial({color:0x8a8e94,roughness:.25,metalness:.95})),
  fde:()=>mat('fde',()=>new THREE.MeshStandardMaterial({color:0xb09670,roughness:.8,metalness:.08,map:polyTex(),bumpMap:polyTex(),bumpScale:.0004})),
  fdeM:()=>mat('fdeM',()=>new THREE.MeshStandardMaterial({color:0xa08a68,roughness:.55,metalness:.4,map:metalTex()})),
  olive:()=>mat('olive',()=>new THREE.MeshStandardMaterial({color:0x5a6240,roughness:.75,metalness:.15,map:metalTex()})),
  canvas:()=>mat('canvas',()=>new THREE.MeshStandardMaterial({color:0x6a6e4c,roughness:1,map:stippleTex(),bumpMap:stippleTex(),bumpScale:.0006})),
  wood:()=>mat('wood',()=>new THREE.MeshStandardMaterial({map:grainTex(),bumpMap:grainTex(),bumpScale:.0006,color:new THREE.Color('#5a2a12').convertSRGBToLinear(),roughness:.55,metalness:.05})),
  brass:()=>mat('brass',()=>new THREE.MeshStandardMaterial({color:0xc9a043,roughness:.3,metalness:.9})),
  amber:()=>mat('amber',()=>new THREE.MeshStandardMaterial({color:0xc08a30,roughness:.15,metalness:.1,transparent:true,opacity:.55})),
  glass:()=>mat('glass',()=>new THREE.MeshStandardMaterial({color:0x6aa0c8,roughness:.05,metalness:.6,transparent:true,opacity:.45})),
  red:()=>mat('red',()=>new THREE.MeshBasicMaterial({color:0xff2a1a})),
  green:()=>mat('green',()=>new THREE.MeshBasicMaterial({color:0x40ff60,transparent:true,opacity:.55,depthWrite:false})),
  rubber:()=>mat('rubber',()=>new THREE.MeshStandardMaterial({color:0x151515,roughness:.95,map:stippleTex(),bumpMap:stippleTex(),bumpScale:.0005})),
  grip:()=>mat('grip',()=>new THREE.MeshStandardMaterial({color:0x232427,roughness:.9,metalness:.05,map:stippleTex(),bumpMap:stippleTex(),bumpScale:.0008})),
  check:()=>mat('check',()=>new THREE.MeshStandardMaterial({color:new THREE.Color('#4a2412').convertSRGBToLinear(),roughness:.6,map:checkTex(),bumpMap:checkTex(),bumpScale:.0008}))
};
function rshape(pts,r){const s=new THREE.Shape(),n=pts.length;if(!r){pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));return s;}
  for(let i=0;i<n;i++){const p=pts[i],a=pts[(i+n-1)%n],b=pts[(i+1)%n],la=Math.hypot(p[0]-a[0],p[1]-a[1]),lb=Math.hypot(p[0]-b[0],p[1]-b[1]),rr=Math.min(r,la*.45,lb*.45);
    const p1=[p[0]+(a[0]-p[0])/la*rr,p[1]+(a[1]-p[1])/la*rr],p2=[p[0]+(b[0]-p[0])/lb*rr,p[1]+(b[1]-p[1])/lb*rr];i?s.lineTo(p1[0],p1[1]):s.moveTo(p1[0],p1[1]);s.quadraticCurveTo(p[0],p[1],p2[0],p2[1]);}s.closePath();return s;}
const RB={};
function rbox(w,h,d){const k=[w,h,d].map(v=>v.toFixed(4)).join();if(RB[k])return RB[k];const r=Math.min(w,h)*.22,bv=Math.min(.003,d*.22,w*.15,h*.15);
  const s=rshape([[-w/2+bv,-h/2+bv],[w/2-bv,-h/2+bv],[w/2-bv,h/2-bv],[-w/2+bv,h/2-bv]],Math.min(r,.006));const g=new THREE.ExtrudeGeometry(s,{depth:Math.max(.0005,d-2*bv),bevelEnabled:true,bevelSize:bv,bevelThickness:bv,bevelSegments:3,curveSegments:5});g.translate(0,0,-(d-2*bv)/2);return RB[k]=g;}
function kit(g){
  const B=(w,h,d,m,x,y,z,rz)=>{const b=new THREE.Mesh(rbox(w,h,d),m);b.position.set(x||0,y||0,z||0);if(rz)b.rotation.z=rz;g.add(b);return b;};
  const C=(r1,r2,l,m,x,y,z,seg)=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,l,Math.max(seg||24,20)),m);c.rotation.z=-Math.PI/2;c.position.set(x||0,y||0,z||0);g.add(c);return c;};
  const E=(pts,d,m,x,y,z,holes,bev,rad)=>{const s=rshape(pts,rad==null?.006:rad);
    for(const h of holes||[]){const hs=rshape(h,h.length>12?0:.012);const p=new THREE.Path(hs.getPoints(6));s.holes.push(p);}
    const b=bev==null?.0028:Math.max(bev,.0015);const geo=new THREE.ExtrudeGeometry(s,{depth:Math.max(.001,d-2*b),bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:8});geo.translate(0,0,-(d-2*b)/2);
    const e=new THREE.Mesh(geo,m);e.position.set(x||0,y||0,z||0);g.add(e);return e;};
  const S=(r,m,x,y,z)=>{const s=new THREE.Mesh(new THREE.SphereGeometry(r,20,14),m);s.position.set(x,y,z);g.add(s);return s;};
  const ES=(pts,d,m,x,y,z,holes,bev,rad)=>{const s=rshape(pts,rad||.02);
    for(const h of holes||[]){const hs=rshape(h,h.length>12?0:.014);s.holes.push(new THREE.Path(hs.getPoints(10)));}
    const b=Math.min(bev||.014,d*.45);let geo=new THREE.ExtrudeGeometry(s,{depth:Math.max(.001,d-2*b),bevelEnabled:true,bevelSize:b*.85,bevelThickness:b,bevelSegments:7,curveSegments:14});geo.translate(0,0,-(d-2*b)/2);
    geo.deleteAttribute('uv');if(THREE.BufferGeometryUtils){geo=THREE.BufferGeometryUtils.mergeVertices(geo,1e-5);}geo.computeVertexNormals();
    const e=new THREE.Mesh(geo,m);e.position.set(x||0,y||0,z||0);g.add(e);return e;};
  return {B,C,E,S,ES};
}
/* engraving on both sides of a part: centre (x,y), half-thickness hz, size w x h */
function mark(g,lines,x,y,hz,w,h,opt){const t=markTex(lines,Object.assign({ar:h/w},opt||{}));const m=new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.5,metalness:.3,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false});
  for(const s of (opt&&opt.one)?[1]:[1,-1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);p.position.set(x,y,s*(hz+.0006));if(s<0){p.rotation.y=Math.PI;}g.add(p);}
}
function serr(B,g,x0,n,step,y,h,z,m){for(let i=0;i<n;i++)B(.0022,h,z,m||M.dark(),x0+i*step,y,0);}
// shared parts
function rail(B,x0,x1,y,m,z){for(let x=x0;x<=x1;x+=.01)B(.005,.004,.021,m,x,y+.003,z||0);B(x1-x0+.01,.006,.022,m,(x0+x1)/2,y,z||0);}
function trigGuard(E,B,x,y,m,w){E([[x-.035,y],[x+.03,y],[x+.03,y-.006],[x+.005,y-.038],[x-.035,y-.038]],w||.012,m,0,0,0,[[[x-.029,y-.005],[x+.022,y-.005],[x+.001,y-.032],[x-.029,y-.032]]]);B(.006,.022,.004,M.dark(),x-.006,y-.014,0,.25);}
function curvedMag(E,x,y,m,len,w){const L=len||.2;E([[x-.03,y],[x+.03,y],[x+.03+L*.28,y-L],[x-.03+L*.32,y-L-.006]],w||.03,m,0,0,0,null,.003);}
function pistolGrip(E,x,y,m,ang){const a=ang||.32;E([[x-.022,y],[x+.022,y],[x+.022-.1*Math.tan(a),y-.1],[x-.026-.1*Math.tan(a),y-.098]],.032,m,0,0,0,null,.004);}
function muzzleBrake(C,B,x,y,m){C(.011,.011,.05,m,x,y,0,8);for(let i=0;i<3;i++)B(.006,.024,.004,M.dark(),x-.012+i*.012,y,0);}

const W={};
/* ---------- ★-★★ : pistols ---------- */
W.glock=()=>{const g=new THREE.Group(),{B,C,E}=kit(g),p=M.poly(),s=M.blued(),d=M.dark();
  E([[-.095,0],[.093,0],[.095,.027],[.09,.031],[-.09,.031],[-.096,.024]],.024,s,0,.04,0);        // slide
                                   // rear serrations
  B(.045,.004,.012,d,.02,.072,0);B(.006,.006,.004,s,.086,.074,0);B(.012,.006,.018,s,-.084,.074,0);// port, sights
  C(.0055,.0055,.004,d,.096,.052,0);
  E([[-.085,.04],[.088,.04],[.088,.028],[.02,.028],[-.03,.028],[-.05,.02],[-.085,.022]],.026,p,0,0,0);   // frame
  E([[-.085,.03],[-.04,.03],[-.062,-.07],[-.074,-.078],[-.103,-.074],[-.1,-.05]],.03,M.grip(),0,0,0,null,.004,.01);    // grip
  for(let i=0;i<5;i++)B(.002,.09,.031,d,-.07-i*.005,-.02,0,.22);
  trigGuard(E,B,-.01,.03,p,.02);B(.008,.03,.03,d,-.068,-.072,0);                                  // trigger, mag base
  mark(g,[{t:'GLOCK 17',w:800},{t:'AUSTRIA   9x19',w:600}],.035,.056,.012,.09,.018);mark(g,[{t:'BXK 4217',w:600}],-.03,.035,.013,.04,.007);
  serr(B,g,-.084,7,.0062,.056,.024,.0255);return g;};
W.beretta=()=>{const g=new THREE.Group(),{B,C,E}=kit(g),s=M.blued(),st=M.steel(),d=M.dark(),w=M.wood();
  E([[-.105,0],[.1,0],[.1,.016],[.03,.016],[.02,.03],[-.1,.03],[-.108,.022]],.026,s,0,.045,0);    // open slide
  C(.0075,.0075,.08,st,.065,.068,0);B(.04,.002,.027,d,.06,.06,0);
  B(.006,.006,.004,s,.095,.079,0);B(.012,.007,.016,s,-.096,.08,0);B(.01,.018,.01,s,-.11,.072,0,-.4);
  E([[-.1,.046],[.09,.046],[.09,.033],[-.1,.033]],.024,s,0,0,0);
  E([[-.095,.036],[-.045,.036],[-.065,-.075],[-.08,-.084],[-.112,-.08],[-.108,-.05]],.028,s,0,0,0,null,.004);
  for(const z of [-.016,.016])E([[-.09,.03],[-.052,.03],[-.068,-.068],[-.105,-.07]],.004,M.check(),0,0,z,null,.0015,.008);
  trigGuard(E,B,-.015,.034,s,.018);mark(g,[{t:'PIETRO BERETTA GARDONE V.T.',w:700},{t:'MOD. 92FS - CAL. 9 PARA',w:600}],.01,.06,.013,.12,.016);
  for(const z of [-.017,.017]){const md=new THREE.Mesh(new THREE.CircleGeometry(.007,20),M.brass());md.position.set(-.08,-.02,z+Math.sign(z)*.0025);if(z<0)md.rotation.y=Math.PI;g.add(md);}return g;};
/* ---------- ★★★ : SMGs ---------- */
W.p90=()=>{const g=new THREE.Group(),{B,C,E,S,ES}=kit(g),p=new THREE.MeshStandardMaterial({color:0x050607,roughness:.5,metalness:.15}),d=M.dark(),br=M.brass();
  // moulded one-piece body: rounded outline + deep rounded sides
  ES([[-.25,-.062],[-.25,.045],[-.235,.056],[.1,.056],[.16,.05],[.215,.03],[.24,.012],[.242,-.01],[.225,-.022],[.2,-.03],[.19,-.06],[.198,-.095],[.188,-.104],[.165,-.1],[.14,-.104],[.035,-.104],
     [.012,-.118],[-.02,-.122],[-.07,-.121],[-.11,-.104],[-.15,-.078],[-.2,-.07],[-.245,-.068]],.046,p,0,0,0,
    [Array.from({length:40},(_,i)=>{const a=i/40*Math.PI*2;return[-.056+.044*Math.cos(a)+.006*Math.sin(a),-.071+.026*Math.sin(a)];}),
     [[.038,-.05],[.128,-.05],[.138,-.066],[.13,-.091],[.046,-.091],[.03,-.072]]],.016,.022);
  ES([[-.252,-.06],[-.238,-.06],[-.238,.04],[-.252,.04]],.048,M.rubber(),0,0,0,null,.006,.006);                                  // butt pad
  // translucent magazine on top, rounds lying across it
  ES([[-.13,.054],[.14,.054],[.145,.084],[-.125,.086]],.038,new THREE.MeshStandardMaterial({color:new THREE.Color('#4a2e14').convertSRGBToLinear(),roughness:.12,metalness:.1,transparent:true,opacity:.7}),0,0,0,null,.01,.008);
  for(let i=0;i<26;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.0028,.0028,.044,8),br);c.rotation.x=Math.PI/2;c.scale.y=.75;c.position.set(-.115+i*.0098,.07+(i%2)*.006,0);g.add(c);}
  
  // rail bridge with side cut-outs
  ES([[.0,.084],[.16,.084],[.165,.14],[.005,.14],[-.02,.11]],.024,p,0,0,0,[[[.025,.096],[.06,.096],[.06,.128],[.028,.125]],[[.07,.096],[.105,.096],[.105,.128],[.07,.128]],[[.115,.096],[.148,.096],[.15,.128],[.115,.128]]],.008,.01);
  B(.175,.012,.026,d,.082,.146,0);for(let i=0;i<16;i++)B(.005,.006,.027,d,.0+i*.011,.155,0);
  ES([[-.02,.11],[.005,.14],[-.003,.142],[-.04,.088],[-.028,.084]],.018,p,0,0,0,null,.007,.006);                                    // rear strut
  B(.02,.05,.03,p,.15,.065,0);                                                                                                    // front post into the body
  // barrel + slotted flash hider, charging handles, selector, trigger, sling loop
  C(.009,.009,.04,M.metal(),.255,.0,0,16);C(.012,.012,.04,d,.29,.0,0,16);for(let i=0;i<4;i++)B(.022,.003,.026,d,.29,.0,0).rotation.x=i*Math.PI/4;
  for(const z of [-1,1]){B(.022,.01,.006,d,.165,.038,z*.024);}
  const sel=new THREE.Mesh(new THREE.CylinderGeometry(.009,.009,.047,18),d);sel.rotation.x=Math.PI/2;sel.position.set(.06,-.1,0);g.add(sel);
  B(.006,.026,.01,d,.085,-.068,0,.25);
  const lp=new THREE.Mesh(new THREE.TorusGeometry(.009,.0025,6,14),M.steel());lp.position.set(-.235,-.05,.024);g.add(lp);
  mark(g,[{t:'FN HERSTAL   P90',w:800},{t:'Cal. 5.7x28   MADE IN BELGIUM',w:500}],-.17,.0,.0235,.11,.02);mark(g,[{t:'5.7x28   50',w:600}],.0,.07,.019,.07,.008);
  return g;};
W.mp5=()=>{const g=new THREE.Group(),{B,C,E,S}=kit(g),m=M.metal(),p=M.poly(),d=M.dark(),st=M.steel();
  C(.022,.022,.34,m,.04,.06,0,18);B(.3,.03,.036,m,.02,.033,0);                                    // receiver
  C(.03,.028,.14,p,.26,.05,0,14);for(let i=0;i<6;i++)C(.0305,.0305,.006,d,.2+i*.022,.05,0,14);       // handguard
  C(.01,.01,.13,m,.21,.093,0,10);C(.011,.011,.06,m,.37,.06,0,10);                                   // cocking tube, barrel
  const hood=new THREE.Mesh(new THREE.TorusGeometry(.013,.004,6,14),m);hood.rotation.y=Math.PI/2;hood.position.set(.33,.1,0);g.add(hood);B(.02,.02,.008,m,.33,.087,0);
  C(.016,.016,.012,m,-.11,.098,0,12);B(.03,.018,.02,m,-.11,.087,0);                                  // drum rear sight
  E([[.04,.02],[.075,.02],[.11,-.07],[.135,-.15],[.105,-.16],[.075,-.08],[.042,-.01]],.022,p,0,0,0,null,.003);  // curved mag
  pistolGrip(E,-.06,.018,M.grip(),.28);trigGuard(E,B,-.015,.018,p,.024);
  for(const z of [-.012,.012])C(.0045,.0045,.18,st,-.2,.055,z,8);B(.02,.07,.045,p,-.295,.04,0);B(.012,.075,.05,M.rubber(),-.307,.038,0);   // retractable stock
  mark(g,[{t:'MP5   Kal. 9mm x19',w:700},{t:'HECKLER & KOCH GmbH',w:500}],-.02,.06,.022,.13,.018);
  mark(g,[{t:'0   1   F',w:800,c:'rgba(240,240,240,.95)'}],-.04,.02,.0185,.05,.01);
  for(let i=0;i<9;i++)B(.0025,.06,.0225,M.dark(),-.095-i*.006,-.02,0,.28);return g;};
W.colt9=()=>{const g=new THREE.Group(),{B,C,E}=kit(g),m=M.metal(),p=M.poly(),d=M.dark();
  E([[-.12,.0],[.11,.0],[.11,.055],[-.12,.055]],.046,m,0,.02,0);                                      // upper
  E([[-.1,.075],[.07,.075],[.07,.11],[.055,.11],[.05,.085],[-.08,.085],[-.085,.11],[-.1,.11]],.012,m,0,0,0,null,.002); // carry handle
  B(.012,.02,.014,m,-.09,.115,0);
  C(.024,.022,.17,p,.2,.045,0,14);for(let i=0;i<7;i++)B(.15,.004,.003,d,.2,.045+Math.sin(i)*.0,(i-3)*.007).position.y=.069;
  C(.008,.008,.12,m,.33,.045,0,10);E([[.29,.05],[.315,.05],[.31,.1],[.3,.1]],.008,m,0,0,0);C(.012,.01,.04,d,.4,.045,0,8); // barrel, front sight, flash hider
  B(.2,.03,.04,m,-.01,.005,0);B(.028,.17,.022,m,.02,-.09,0);B(.03,.01,.026,d,.02,-.18,0);                         // lower + straight 9mm mag
  pistolGrip(E,-.06,-.008,M.grip(),.3);trigGuard(E,B,-.02,-.008,m,.024);
  C(.015,.015,.16,m,-.2,.03,0,10);E([[-.29,.06],[-.2,.045],[-.2,.0],[-.29,-.04],[-.3,-.04],[-.3,.06]],.04,p,0,0,0);mark(g,[{t:'COLT SMG',w:800},{t:'CAL 9MM',w:600}],.02,-.03,.012,.03,.03);mark(g,[{t:'SAFE',w:700},{t:'SEMI',w:700},{t:'AUTO',w:700}],-.035,.005,.021,.018,.02);
  mark(g,[{t:'COLT FIREARMS DIVISION  HARTFORD CONN.',w:600}],-.04,.005,.021,.09,.008);return g;};
/* ---------- ★★★★ : SWAT rifles ---------- */
function ar(o){const g=new THREE.Group(),{B,C,E,S}=kit(g),fd=o.fde,m=fd?M.fdeM():M.metal(),p=fd?M.fde():M.poly(),d=M.dark();
  E([[-.12,0],[.12,0],[.12,.052],[-.12,.052]],.046,m,0,.02,0);rail(B,-.115,.115,.074,m);                    // flat-top upper + rail
  B(.03,.02,.01,d,-.03,.045,.025);
  if(o.quad){B(.2,.05,.05,m,.225,.045,0);rail(B,.13,.32,.073,m);rail(B,.13,.32,.017,m);for(const s of [-1,1]){const r=new THREE.Group();g.add(r);}
      for(const s of [-1,1])for(let x=.13;x<=.32;x+=.01)B(.005,.021,.004,m,x,.045,s*.028);}
  else{C(.026,.024,.19,p,.215,.045,0,14);for(let i=0;i<8;i++)B(.17,.004,.004,d,.215,.045+.022*Math.cos(i*.785),.022*Math.sin(i*.785));}
  const bl=o.len||.14;C(.0085,.0085,bl,m,.31+bl/2,.045,0,10);
  if(!o.supp){E([[.315,.05],[.34,.05],[.335,.105],[.322,.105]],.01,m,0,0,0);C(.012,.01,.045,d,.33+bl,.045,0,8);}
  else{C(.02,.02,.17,p,.33+bl+.06,.045,0,18);}
  B(.2,.032,.042,m,-.005,.003,0);B(.04,.005,.044,m,.05,.018,0);curvedMag(E,.04,-.01,fd?M.fde():M.poly(),.19,.026);
  pistolGrip(E,-.065,-.012,fd?p:M.grip(),.3);trigGuard(E,B,-.025,-.012,m,.024);
  C(.015,.015,.17,m,-.2,.035,0,10);E([[-.31,.07],[-.21,.055],[-.21,.0],[-.25,-.012],[-.31,-.045],[-.33,-.045],[-.33,.07]],.044,p,0,0,0,null,.004);B(.012,.12,.05,M.rubber(),-.335,.012,0);
  if(o.holo){B(.07,.04,.04,M.dark(),-.02,.1,0);const w=new THREE.Mesh(new THREE.PlaneGeometry(.032,.026),M.glass());w.rotation.y=Math.PI/2;w.position.set(-.02,.1,0);g.add(w);S(.0025,M.red(),-.03,.1,0);}
  if(o.acog){C(.02,.018,.13,M.dark(),-.02,.115,0,18);C(.024,.024,.03,M.rubber(),-.09,.115,0,18);C(.023,.02,.035,M.dark(),.055,.115,0,18);B(.05,.03,.03,M.dark(),-.02,.088,0);C(.003,.003,.07,M.red(),-.02,.135,0,6);}
  if(o.irons&&!o.holo&&!o.acog){B(.03,.035,.02,m,-.1,.095,0);}
  if(o.peq){B(.07,.035,.03,fd?M.fde():M.poly(),.25,.045,.05);C(.006,.006,.01,M.dark(),.29,.052,.05,8);const beam=C(.0015,.0015,6,M.green(),.29+3,.052,.05,6);beam.userData.nob=1;if(o.light){C(.013,.013,.07,M.dark(),.27,.02,-.05,12);}}
  if(o.grip){B(.025,.07,.025,p,.2,-.02,0);}
  if(o.m203){C(.024,.024,.3,M.metal(),.2,-.012,0,16);B(.26,.012,.04,M.metal(),.2,.008,0);B(.03,.05,.02,M.poly(),.08,-.045,0);trigGuard(E,B,.06,-.032,M.metal(),.02);E([[.21,.075],[.23,.075],[.25,.12],[.235,.12]],.006,M.metal(),0,0,.03);}
  mark(g,[{t:o.m203?'M4 CARBINE':'M4A1 CARBINE',w:800},{t:'COLT FIREARMS DIVISION',w:600},{t:'CAL 5.56MM   U.S. GOVT PROPERTY',w:500}],-.005,.0,.021,.1,.02);
  mark(g,[{t:'SAFE',w:700},{t:'SEMI',w:700},{t:'AUTO',w:700}],-.04,.012,.021,.022,.02,{one:1});
  mark(g,[{t:'T  1  2  3  4  5  6  7  8  9  10  11  12',w:500}],0,.079,.012,.2,.005);
  if(o.acog)mark(g,[{t:'TRIJICON  ACOG  4x32',w:700}],-.02,.115,.019,.08,.009);
  if(o.m203)mark(g,[{t:'M203  40MM',w:700}],.2,-.012,.023,.07,.01);
  return g;}
W.m4a1=()=>ar({quad:1,holo:1,grip:1});
W.m4carbine=()=>ar({irons:1,m203:1});
W.m4mil=()=>ar({fde:1,quad:1,acog:1,peq:1,light:1,grip:1,supp:1,len:.14});
W.m249=()=>{const g=new THREE.Group(),{B,C,E,S}=kit(g),m=M.metal(),p=M.poly(),d=M.dark(),cv=M.canvas(),st=M.steel();
  E([[-.2,0],[.17,0],[.17,.08],[.12,.095],[-.17,.095],[-.2,.08]],.07,m,0,.0,0,null,.004);           // receiver
  B(.25,.012,.074,m,-.03,.1,0);rail(B,-.14,.08,.106,m);                                                 // feed cover + rail
  C(.016,.016,.36,m,.36,.055,0,12);C(.022,.022,.08,d,.24,.055,0,12);E([[.2,.08],[.4,.075],[.4,.088],[.2,.1]],.03,m,0,0,0);  // barrel, heat shield
  C(.018,.014,.05,d,.56,.055,0,10);E([[.47,.06],[.49,.06],[.485,.11],[.475,.11]],.01,m,0,0,0);
  E([[.12,.095],[.14,.15],[.24,.15],[.26,.095],[.24,.095],[.225,.135],[.155,.135],[.14,.095]],.012,p,0,0,0);  // carry handle
  for(const z of [-.012,.012]){const l=C(.006,.006,.26,st,.36,.025,z,8);}B(.03,.02,.04,m,.24,.03,0);            // folded bipod
  B(.16,.03,.06,p,.27,.015,0);                                                                                   // handguard
  pistolGrip(E,-.11,.0,M.grip(),.3);trigGuard(E,B,-.06,.0,m,.026);
  E([[.0,-.005],[.15,-.005],[.15,-.15],[.13,-.16],[.0,-.16]],.075,cv,0,0,-.03,null,.006);                       // soft ammo pouch
  for(let i=0;i<6;i++){C(.004,.003,.035,M.brass(),.08,.02-i*.0,-.045+i*.0,8).position.set(.02+i*.016,.035,-.05);}
  for(const z of [-.016,.016])C(.006,.006,.2,st,-.3,.05,z,8);B(.02,.1,.06,p,-.4,.035,0);B(.012,.11,.065,M.rubber(),-.412,.033,0);
  mark(g,[{t:'M249  SAW',w:800},{t:'5.56MM   FN MFG INC',w:600}],.03,.04,.036,.12,.026);mark(g,[{t:'U.S. 200 RDS 5.56MM LINKED',w:600,c:'rgba(230,225,200,.9)'}],.075,-.08,.038,.12,.012);return g;};
W.m32=()=>{const g=new THREE.Group(),{B,C,E}=kit(g),m=M.metal(),p=M.poly(),d=M.dark(),ol=M.olive();
  C(.065,.065,.15,m,.06,.03,0,6);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;C(.02,.02,.152,d,.06,.03+Math.cos(a)*.042,Math.sin(a)*.042,12);}
  C(.026,.026,.3,ol,.29,.06,0,16);C(.028,.028,.02,d,.44,.06,0,16);rail(B,.17,.4,.09,m);B(.04,.035,.03,d,.2,.115,0);
  B(.08,.03,.04,m,-.05,.06,0);pistolGrip(E,-.06,.04,p,.25);trigGuard(E,B,-.02,.04,m,.022);B(.03,.08,.03,p,.25,.0,0);
  C(.014,.014,.15,m,-.17,.07,0,10);E([[-.3,.11],[-.18,.09],[-.18,.04],[-.3,0],[-.32,0],[-.32,.11]],.045,p,0,0,0);mark(g,[{t:'MILKOR M32A1   40MM',w:700}],-.05,.06,.021,.075,.012);return g;};
/* ---------- ★★★★★ : military ---------- */
W.rpg=()=>{const g=new THREE.Group(),{B,C,E,S}=kit(g),m=M.blued(),w=M.wood(),ol=M.olive(),d=M.dark();
  C(.025,.025,.95,m,0,0,0,16);C(.04,.04,.24,w,.05,0,0,18);C(.045,.03,.18,m,-.55,0,0,16);                       // tube, heat guard, venturi
  E([[-.06,-.02],[-.02,-.02],[-.04,-.12],[-.075,-.12]],.03,w,0,0,0);E([[.16,-.02],[.2,-.02],[.18,-.11],[.15,-.11]],.03,w,0,0,0);
  B(.08,.04,.03,d,-.02,.045,-.04);C(.012,.016,.04,M.rubber(),-.08,.05,-.04,10);
  const war=new THREE.Mesh(new THREE.LatheGeometry([[0,.42],[.012,.4],[.03,.33],[.045,.27],[.045,.22],[.03,.19],[.022,.08],[.022,0]].map(p=>new THREE.Vector2(p[0],p[1])),18),ol);war.rotation.z=-Math.PI/2;war.position.set(.47,0,0);g.add(war);
  for(let i=0;i<4;i++){const f=B(.06,.002,.05,ol,.51,0,0);f.rotation.x=i*Math.PI/4;}const tg=new THREE.Mesh(new THREE.CylinderGeometry(.0252,.0252,.12,24,1,true),new THREE.MeshStandardMaterial({map:markTex([{t:'РПГ-7В   № 7741',w:700}],{ar:.12}),transparent:true,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false}));tg.rotation.z=-Math.PI/2;tg.position.set(-.25,0,0);g.add(tg);return g;};
W.m2=()=>{const g=new THREE.Group(),{B,C,E}=kit(g),m=M.metal(),d=M.dark(),ol=M.olive(),st=M.steel();
  B(.42,.13,.12,m,0,.0,0);B(.05,.03,.1,m,.18,.08,0);C(.032,.032,.42,m,.42,.02,0,14);for(let i=0;i<10;i++)C(.033,.033,.01,d,.25+i*.035,.02,0,14);
  C(.019,.019,.55,m,.8,.02,0,12);C(.03,.025,.07,d,1.1,.02,0,12);
  for(const z of [-.04,.04]){B(.03,.09,.02,m,-.24,.0,z);B(.07,.02,.02,M.rubber(),-.28,.0,z);}B(.015,.02,.03,d,-.25,.0,0);
  B(.06,.11,.03,m,.1,.12,0);                                                                                          // sight
  B(.2,.13,.1,ol,.05,-.03,-.16);for(let i=0;i<8;i++)C(.006,.005,.07,M.brass(),.06,0,0,8).position.set(-.02+i*.02,.03,-.1);
  for(const a of [0,2.3,-2.3]){const p0=new THREE.Vector3(0,-.09,0),p1=new THREE.Vector3(Math.cos(a)*.5,-.62,Math.sin(a)*.42),l=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,p0.distanceTo(p1),8),st);l.position.copy(p0).add(p1).multiplyScalar(.5);l.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),p1.clone().sub(p0).normalize());g.add(l);}
  B(.08,.06,.08,m,0,-.08,0);mark(g,[{t:'BROWNING MACHINE GUN',w:700},{t:'CAL .50   M2 HB   U.S.',w:600}],-.02,.02,.061,.24,.05);mark(g,[{t:'CARTRIDGES CALIBER .50  M33 BALL',w:600,c:'rgba(240,220,90,.95)'}],.05,-.03,.051,.17,.04,{one:1});return g;};
W.shield=()=>{const g=new THREE.Group(),sh=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,1.1,24,1,true,-.5,1),new THREE.MeshStandardMaterial({color:0x101114,roughness:.45,metalness:.4,side:THREE.DoubleSide}));sh.rotation.y=Math.PI/2;sh.position.x=-.55;g.add(sh);
  const cv=document.createElement('canvas');cv.width=256;cv.height=64;const x=cv.getContext('2d');x.fillStyle='#101114';x.fillRect(0,0,256,64);x.fillStyle='#f2f2f2';x.font='800 46px Arial';x.textAlign='center';x.fillText('POLICE',128,50);
  const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;const lb=new THREE.Mesh(new THREE.PlaneGeometry(.4,.1),new THREE.MeshBasicMaterial({map:t}));lb.rotation.y=Math.PI/2;lb.position.set(.005,-.08,0);g.add(lb);
  const vp=new THREE.Mesh(new THREE.PlaneGeometry(.28,.1),M.glass());vp.rotation.y=Math.PI/2;vp.position.set(.006,.33,0);g.add(vp);
  const fr=new THREE.Mesh(new THREE.TorusGeometry(.12,.01,4,4),M.dark());fr.rotation.set(0,Math.PI/2,Math.PI/4);fr.scale.set(1.4,.6,1);fr.position.set(.004,.33,0);g.add(fr);return g;};
W.flash=()=>{const g=new THREE.Group(),{B,C}=kit(g);const b=C(.022,.022,.11,M.metal(),0,0,0,16);b.rotation.set(0,0,0);b.position.set(0,0,0);
  for(let i=0;i<4;i++)for(let j=0;j<6;j++){const h=new THREE.Mesh(new THREE.CircleGeometry(.004,8),M.dark());const a=j/6*Math.PI*2;h.position.set(Math.cos(a)*.0225,-.035+i*.023,Math.sin(a)*.0225);h.lookAt(Math.cos(a),h.position.y,Math.sin(a));g.add(h);}
  const tp=new THREE.Mesh(new THREE.CylinderGeometry(.015,.02,.025,12),M.steel());tp.position.y=.067;g.add(tp);const sp=new THREE.Mesh(new THREE.BoxGeometry(.012,.1,.004),M.steel());sp.position.set(.025,.03,0);sp.rotation.z=.12;g.add(sp);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.014,.002,6,16),M.steel());ring.position.set(-.015,.085,0);g.add(ring);const lb=new THREE.Mesh(new THREE.CylinderGeometry(.0222,.0222,.045,24,1,true),new THREE.MeshStandardMaterial({map:markTex([{t:'M84 GRENADE, HAND, STUN',w:700},{t:'LOT 0412',w:500}],{ar:.35}),transparent:true,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false}));lb.position.y=-.01;g.add(lb);return g;};
W.frag=()=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(.032,20,14),M.olive());b.scale.y=1.12;g.add(b);
  const tp=new THREE.Mesh(new THREE.CylinderGeometry(.012,.015,.022,12),M.steel());tp.position.y=.042;g.add(tp);const sp=new THREE.Mesh(new THREE.BoxGeometry(.012,.07,.004),M.steel());sp.position.set(.03,.02,0);sp.rotation.z=.25;g.add(sp);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.012,.0018,6,16),M.steel());ring.position.set(-.014,.056,0);g.add(ring);const yb=new THREE.Mesh(new THREE.TorusGeometry(.031,.0025,6,32),new THREE.MeshStandardMaterial({color:0xe0c020,roughness:.6}));yb.rotation.x=Math.PI/2;yb.position.y=.018;g.add(yb);
  const lb=new THREE.Mesh(new THREE.SphereGeometry(.0322,24,16,0,Math.PI*2,Math.PI*.38,Math.PI*.24),new THREE.MeshStandardMaterial({map:markTex([{t:'GRENADE HAND FRAG M67   COMP B',w:700,c:'rgba(240,220,80,.95)'}],{ar:.08}),transparent:true,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false}));lb.scale.y=1.12;g.add(lb);return g;};
W.thompson=()=>{const g=new THREE.Group(),{B,C,E}=kit(g),m=M.blued(),w=M.wood(),d=M.dark();
  E([[-.13,0],[.13,0],[.13,.06],[.08,.07],[-.11,.07],[-.13,.06]],.044,m,0,.0,0,null,.003);B(.03,.02,.02,m,.02,.08,0);C(.008,.008,.02,m,.02,.095,0,10);  // receiver, cocking knob
  E([[-.12,.075],[-.09,.075],[-.095,.105],[-.11,.105]],.012,m,0,0,0);                                                     // rear sight
  C(.012,.012,.3,m,.28,.045,0,12);for(let i=0;i<14;i++)C(.019,.019,.004,m,.15+i*.012,.045,0,12);                         // finned barrel
  C(.016,.016,.07,m,.46,.045,0,12);for(let i=0;i<3;i++)B(.004,.012,.02,d,.45+i*.014,.06,0);B(.004,.012,.004,m,.48,.067,0); // Cutts compensator
  E([[.12,-.01],[.17,-.01],[.185,-.03],[.18,-.11],[.17,-.12],[.13,-.12],[.13,-.05]],.034,w,0,0,0,null,.006);             // front grip
  E([[-.07,-.005],[-.025,-.005],[-.04,-.11],[-.05,-.12],[-.085,-.118],[-.085,-.06]],.032,w,0,0,0,null,.006);            // rear grip
  trigGuard(E,B,-.005,-.002,m,.022);
  const dr=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.045,28),m);dr.rotation.x=Math.PI/2;dr.position.set(.05,-.09,0);g.add(dr);  // 50-round drum
  const hub=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.05,16),d);hub.rotation.x=Math.PI/2;hub.position.set(.05,-.09,0);g.add(hub);
  B(.04,.03,.04,m,.05,-.01,0);
  E([[-.13,.06],[-.13,-.005],[-.2,-.03],[-.38,-.06],[-.39,-.055],[-.39,.055],[-.35,.06],[-.2,.06]],.04,w,0,0,0,null,.008);  // walnut stock
  B(.008,.12,.042,M.blued(),-.392,.0,0);mark(g,[{t:'THOMPSON SUBMACHINE GUN',w:700},{t:'CALIBER .45 AUTOMATIC COLT CARTRIDGE',w:500}],.0,.03,.023,.2,.026);
  mark(g,[{t:'AUTO-ORDNANCE CORPORATION   NEW YORK, N.Y., U.S.A.',w:600}],.0,.011,.023,.2,.008);mark(g,[{t:'FIRE',w:700},{t:'SAFE',w:700}],-.06,.045,.023,.02,.015,{one:1});
  mark(g,[{t:'L  50',w:800,a:'center'}],.05,-.09,.024,.05,.02);return g;};
window.WEAPONS=W;
window.WEAPON_INFO={glock:['Glock 17','★ ★★ Patrol cops'],beretta:['M9 pistol','★ ★★ Patrol cops'],p90:['FN P90','★★★ Armed police'],mp5:['HK MP5','★★★ Armed police'],colt9:['Colt 9mm SMG','★★★ Armed police'],
  m4a1:['M4A1','★★★★ SWAT'],m249:['M249 Para LMG','★★★★ SWAT'],m4carbine:['M4 carbine + M203','★★★★ SWAT'],m32:['M32 grenade launcher','★★★★ SWAT'],
  m4mil:['M4A1 SOPMOD (laser, ACOG)','★★★★★ Military'],rpg:['RPG-7','★★★★★ Military'],m2:['M2 Browning HMG','★★★★★ Military'],shield:['Riot shield','★★★–★★★★★'],flash:['M84 flashbang','★★★–★★★★★'],frag:['M67 frag grenade','★★★–★★★★★'],thompson:['Thompson M1928 (drum)','Who uses it? You decide']};
})();
