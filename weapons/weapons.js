/* ===== Red Theft Cry 7 — weapons (metres, muzzle points +x, origin at the trigger, y up) ===== */
(function(){
const WM={};
function mat(k,f){return WM[k]||(WM[k]=f());}
const M={
  poly:()=>mat('poly',()=>new THREE.MeshStandardMaterial({color:0x17181a,roughness:.72,metalness:.12})),
  metal:()=>mat('metal',()=>new THREE.MeshStandardMaterial({color:0x2a2c30,roughness:.38,metalness:.8})),
  blued:()=>mat('blued',()=>new THREE.MeshStandardMaterial({color:0x1c1e22,roughness:.3,metalness:.85})),
  dark:()=>mat('dark',()=>new THREE.MeshStandardMaterial({color:0x08090a,roughness:.6,metalness:.4})),
  steel:()=>mat('steel',()=>new THREE.MeshStandardMaterial({color:0x8a8e94,roughness:.25,metalness:.95})),
  fde:()=>mat('fde',()=>new THREE.MeshStandardMaterial({color:0x9c8562,roughness:.75,metalness:.1})),
  fdeM:()=>mat('fdeM',()=>new THREE.MeshStandardMaterial({color:0x8c765a,roughness:.5,metalness:.45})),
  olive:()=>mat('olive',()=>new THREE.MeshStandardMaterial({color:0x4b5236,roughness:.8,metalness:.1})),
  canvas:()=>mat('canvas',()=>new THREE.MeshStandardMaterial({color:0x55583e,roughness:1})),
  wood:()=>mat('wood',()=>new THREE.MeshStandardMaterial({color:0x4a2512,roughness:.55,metalness:.05})),
  brass:()=>mat('brass',()=>new THREE.MeshStandardMaterial({color:0xc9a043,roughness:.3,metalness:.9})),
  amber:()=>mat('amber',()=>new THREE.MeshStandardMaterial({color:0xc08a30,roughness:.15,metalness:.1,transparent:true,opacity:.55})),
  glass:()=>mat('glass',()=>new THREE.MeshStandardMaterial({color:0x6aa0c8,roughness:.05,metalness:.6,transparent:true,opacity:.45})),
  red:()=>mat('red',()=>new THREE.MeshBasicMaterial({color:0xff2a1a})),
  green:()=>mat('green',()=>new THREE.MeshBasicMaterial({color:0x40ff60,transparent:true,opacity:.55,depthWrite:false})),
  rubber:()=>mat('rubber',()=>new THREE.MeshStandardMaterial({color:0x101010,roughness:.95}))
};
function kit(g){
  const B=(w,h,d,m,x,y,z,rz)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x||0,y||0,z||0);if(rz)b.rotation.z=rz;g.add(b);return b;};
  const C=(r1,r2,l,m,x,y,z,seg)=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,l,seg||16),m);c.rotation.z=-Math.PI/2;c.position.set(x||0,y||0,z||0);g.add(c);return c;};
  const E=(pts,d,m,x,y,z,holes,bev)=>{const s=new THREE.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));
    for(const h of holes||[]){const p=new THREE.Path();h.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));s.holes.push(p);}
    const b=bev==null?.002:bev;const geo=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:6});geo.translate(0,0,-d/2);
    const e=new THREE.Mesh(geo,m);e.position.set(x||0,y||0,z||0);g.add(e);return e;};
  const S=(r,m,x,y,z)=>{const s=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),m);s.position.set(x,y,z);g.add(s);return s;};
  return {B,C,E,S};
}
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
  for(let i=0;i<6;i++)B(.003,.022,.026,d,-.085+i*.007,.055,0);                                   // rear serrations
  B(.045,.004,.012,d,.02,.072,0);B(.006,.006,.004,s,.086,.074,0);B(.012,.006,.018,s,-.084,.074,0);// port, sights
  C(.0055,.0055,.004,d,.096,.052,0);
  E([[-.085,.04],[.088,.04],[.088,.028],[.02,.028],[-.03,.028],[-.05,.02],[-.085,.022]],.026,p,0,0,0);   // frame
  E([[-.085,.03],[-.04,.03],[-.062,-.07],[-.074,-.078],[-.103,-.074],[-.1,-.05]],.03,p,0,0,0,null,.004);    // grip
  for(let i=0;i<5;i++)B(.002,.09,.031,d,-.07-i*.005,-.02,0,.22);
  trigGuard(E,B,-.01,.03,p,.02);B(.008,.03,.03,d,-.068,-.072,0);                                  // trigger, mag base
  return g;};
W.beretta=()=>{const g=new THREE.Group(),{B,C,E}=kit(g),s=M.blued(),st=M.steel(),d=M.dark(),w=M.wood();
  E([[-.105,0],[.1,0],[.1,.016],[.03,.016],[.02,.03],[-.1,.03],[-.108,.022]],.026,s,0,.045,0);    // open slide
  C(.0075,.0075,.08,st,.065,.068,0);B(.04,.002,.027,d,.06,.06,0);
  B(.006,.006,.004,s,.095,.079,0);B(.012,.007,.016,s,-.096,.08,0);B(.01,.018,.01,s,-.11,.072,0,-.4);
  E([[-.1,.046],[.09,.046],[.09,.033],[-.1,.033]],.024,s,0,0,0);
  E([[-.095,.036],[-.045,.036],[-.065,-.075],[-.08,-.084],[-.112,-.08],[-.108,-.05]],.028,s,0,0,0,null,.004);
  for(const z of [-.016,.016])E([[-.09,.03],[-.052,.03],[-.068,-.068],[-.105,-.07]],.004,w,0,0,z,null,.002);
  trigGuard(E,B,-.015,.034,s,.018);return g;};
/* ---------- ★★★ : SMGs ---------- */
W.p90=()=>{const g=new THREE.Group(),{B,C,E}=kit(g),p=M.poly(),d=M.dark(),a=M.amber(),br=M.brass();
  E([[-.255,-.035],[-.255,.055],[-.22,.08],[.05,.08],[.17,.07],[.24,.035],[.255,.0],[.25,-.03],[.16,-.035],[.15,-.1],[.11,-.108],[.06,-.105],[.04,-.04],[-.02,-.04],[-.06,-.11],[-.12,-.11],[-.12,-.05],[-.2,-.05],[-.23,-.06],[-.255,-.05]],
    .062,p,0,0,0,[[[.06,-.04],[.14,-.04],[.135,-.09],[.112,-.095],[.075,-.093]],[[-.105,-.045],[-.07,-.045],[-.08,-.095],[-.1,-.096]]],.008);
  B(.3,.018,.052,a,-.04,.092,0);for(let i=0;i<14;i++){const c=C(.0045,.0035,.022,br,-.17+i*.019,.092,0,8);c.rotation.set(Math.PI/2,0,0);}  // see-through mag + rounds
  B(.06,.028,.03,p,.12,.098,0);C(.013,.013,.05,d,.12,.112,0,16);const ring=new THREE.Mesh(new THREE.TorusGeometry(.012,.002,6,16),M.red());ring.rotation.y=Math.PI/2;ring.position.set(.095,.112,0);g.add(ring);
  C(.009,.009,.03,d,.27,.0,0,10);B(.01,.03,.065,p,-.24,.01,0);return g;};
W.mp5=()=>{const g=new THREE.Group(),{B,C,E,S}=kit(g),m=M.metal(),p=M.poly(),d=M.dark(),st=M.steel();
  C(.022,.022,.34,m,.04,.06,0,18);B(.3,.03,.036,m,.02,.033,0);                                    // receiver
  C(.03,.028,.14,p,.26,.05,0,14);for(let i=0;i<6;i++)C(.0305,.0305,.006,d,.2+i*.022,.05,0,14);       // handguard
  C(.01,.01,.13,m,.21,.093,0,10);C(.011,.011,.06,m,.37,.06,0,10);                                   // cocking tube, barrel
  const hood=new THREE.Mesh(new THREE.TorusGeometry(.013,.004,6,14),m);hood.rotation.y=Math.PI/2;hood.position.set(.33,.1,0);g.add(hood);B(.02,.02,.008,m,.33,.087,0);
  C(.016,.016,.012,m,-.11,.098,0,12);B(.03,.018,.02,m,-.11,.087,0);                                  // drum rear sight
  E([[.04,.02],[.075,.02],[.11,-.07],[.135,-.15],[.105,-.16],[.075,-.08],[.042,-.01]],.022,p,0,0,0,null,.003);  // curved mag
  pistolGrip(E,-.06,.018,p,.28);trigGuard(E,B,-.015,.018,p,.024);
  for(const z of [-.012,.012])C(.0045,.0045,.18,st,-.2,.055,z,8);B(.02,.07,.045,p,-.295,.04,0);B(.012,.075,.05,M.rubber(),-.307,.038,0);   // retractable stock
  return g;};
W.colt9=()=>{const g=new THREE.Group(),{B,C,E}=kit(g),m=M.metal(),p=M.poly(),d=M.dark();
  E([[-.12,.0],[.11,.0],[.11,.055],[-.12,.055]],.046,m,0,.02,0);                                      // upper
  E([[-.1,.075],[.07,.075],[.07,.11],[.055,.11],[.05,.085],[-.08,.085],[-.085,.11],[-.1,.11]],.012,m,0,0,0,null,.002); // carry handle
  B(.012,.02,.014,m,-.09,.115,0);
  C(.024,.022,.17,p,.2,.045,0,14);for(let i=0;i<7;i++)B(.15,.004,.003,d,.2,.045+Math.sin(i)*.0,(i-3)*.007).position.y=.069;
  C(.008,.008,.12,m,.33,.045,0,10);E([[.29,.05],[.315,.05],[.31,.1],[.3,.1]],.008,m,0,0,0);C(.012,.01,.04,d,.4,.045,0,8); // barrel, front sight, flash hider
  B(.2,.03,.04,m,-.01,.005,0);B(.028,.17,.022,m,.02,-.09,0);B(.03,.01,.026,d,.02,-.18,0);                         // lower + straight 9mm mag
  pistolGrip(E,-.06,-.008,p,.3);trigGuard(E,B,-.02,-.008,m,.024);
  C(.015,.015,.16,m,-.2,.03,0,10);E([[-.29,.06],[-.2,.045],[-.2,.0],[-.29,-.04],[-.3,-.04],[-.3,.06]],.04,p,0,0,0);return g;};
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
  pistolGrip(E,-.065,-.012,p,.3);trigGuard(E,B,-.025,-.012,m,.024);
  C(.015,.015,.17,m,-.2,.035,0,10);E([[-.31,.07],[-.21,.055],[-.21,.0],[-.25,-.012],[-.31,-.045],[-.33,-.045],[-.33,.07]],.044,p,0,0,0,null,.004);B(.012,.12,.05,M.rubber(),-.335,.012,0);
  if(o.holo){B(.07,.04,.04,M.dark(),-.02,.1,0);const w=new THREE.Mesh(new THREE.PlaneGeometry(.032,.026),M.glass());w.rotation.y=Math.PI/2;w.position.set(-.02,.1,0);g.add(w);S(.0025,M.red(),-.03,.1,0);}
  if(o.acog){C(.02,.018,.13,M.dark(),-.02,.115,0,18);C(.024,.024,.03,M.rubber(),-.09,.115,0,18);C(.023,.02,.035,M.dark(),.055,.115,0,18);B(.05,.03,.03,M.dark(),-.02,.088,0);C(.003,.003,.07,M.red(),-.02,.135,0,6);}
  if(o.irons&&!o.holo&&!o.acog){B(.03,.035,.02,m,-.1,.095,0);}
  if(o.peq){B(.07,.035,.03,fd?M.fde():M.poly(),.25,.045,.05);C(.006,.006,.01,M.dark(),.29,.052,.05,8);const beam=C(.0015,.0015,6,M.green(),.29+3,.052,.05,6);beam.userData.nob=1;if(o.light){C(.013,.013,.07,M.dark(),.27,.02,-.05,12);}}
  if(o.grip){B(.025,.07,.025,p,.2,-.02,0);}
  if(o.m203){C(.024,.024,.3,M.metal(),.2,-.012,0,16);B(.26,.012,.04,M.metal(),.2,.008,0);B(.03,.05,.02,M.poly(),.08,-.045,0);trigGuard(E,B,.06,-.032,M.metal(),.02);E([[.21,.075],[.23,.075],[.25,.12],[.235,.12]],.006,M.metal(),0,0,.03);}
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
  pistolGrip(E,-.11,.0,p,.3);trigGuard(E,B,-.06,.0,m,.026);
  E([[.0,-.005],[.15,-.005],[.15,-.15],[.13,-.16],[.0,-.16]],.075,cv,0,0,-.03,null,.006);                       // soft ammo pouch
  for(let i=0;i<6;i++){C(.004,.003,.035,M.brass(),.08,.02-i*.0,-.045+i*.0,8).position.set(.02+i*.016,.035,-.05);}
  for(const z of [-.016,.016])C(.006,.006,.2,st,-.3,.05,z,8);B(.02,.1,.06,p,-.4,.035,0);B(.012,.11,.065,M.rubber(),-.412,.033,0);
  return g;};
W.m32=()=>{const g=new THREE.Group(),{B,C,E}=kit(g),m=M.metal(),p=M.poly(),d=M.dark(),ol=M.olive();
  C(.065,.065,.15,m,.06,.03,0,6);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;C(.02,.02,.152,d,.06,.03+Math.cos(a)*.042,Math.sin(a)*.042,12);}
  C(.026,.026,.3,ol,.29,.06,0,16);C(.028,.028,.02,d,.44,.06,0,16);rail(B,.17,.4,.09,m);B(.04,.035,.03,d,.2,.115,0);
  B(.08,.03,.04,m,-.05,.06,0);pistolGrip(E,-.06,.04,p,.25);trigGuard(E,B,-.02,.04,m,.022);B(.03,.08,.03,p,.25,.0,0);
  C(.014,.014,.15,m,-.17,.07,0,10);E([[-.3,.11],[-.18,.09],[-.18,.04],[-.3,0],[-.32,0],[-.32,.11]],.045,p,0,0,0);return g;};
/* ---------- ★★★★★ : military ---------- */
W.rpg=()=>{const g=new THREE.Group(),{B,C,E,S}=kit(g),m=M.blued(),w=M.wood(),ol=M.olive(),d=M.dark();
  C(.025,.025,.95,m,0,0,0,16);C(.04,.04,.24,w,.05,0,0,18);C(.045,.03,.18,m,-.55,0,0,16);                       // tube, heat guard, venturi
  E([[-.06,-.02],[-.02,-.02],[-.04,-.12],[-.075,-.12]],.03,w,0,0,0);E([[.16,-.02],[.2,-.02],[.18,-.11],[.15,-.11]],.03,w,0,0,0);
  B(.08,.04,.03,d,-.02,.045,-.04);C(.012,.016,.04,M.rubber(),-.08,.05,-.04,10);
  const war=new THREE.Mesh(new THREE.LatheGeometry([[0,.42],[.012,.4],[.03,.33],[.045,.27],[.045,.22],[.03,.19],[.022,.08],[.022,0]].map(p=>new THREE.Vector2(p[0],p[1])),18),ol);war.rotation.z=-Math.PI/2;war.position.set(.47,0,0);g.add(war);
  for(let i=0;i<4;i++){const f=B(.06,.002,.05,ol,.51,0,0);f.rotation.x=i*Math.PI/4;}return g;};
W.m2=()=>{const g=new THREE.Group(),{B,C,E}=kit(g),m=M.metal(),d=M.dark(),ol=M.olive(),st=M.steel();
  B(.42,.13,.12,m,0,.0,0);B(.05,.03,.1,m,.18,.08,0);C(.032,.032,.42,m,.42,.02,0,14);for(let i=0;i<10;i++)C(.033,.033,.01,d,.25+i*.035,.02,0,14);
  C(.019,.019,.55,m,.8,.02,0,12);C(.03,.025,.07,d,1.1,.02,0,12);
  for(const z of [-.04,.04]){B(.03,.09,.02,m,-.24,.0,z);B(.07,.02,.02,M.rubber(),-.28,.0,z);}B(.015,.02,.03,d,-.25,.0,0);
  B(.06,.11,.03,m,.1,.12,0);                                                                                          // sight
  B(.2,.13,.1,ol,.05,-.03,-.16);for(let i=0;i<8;i++)C(.006,.005,.07,M.brass(),.06,0,0,8).position.set(-.02+i*.02,.03,-.1);
  for(const a of [0,2.3,-2.3]){const p0=new THREE.Vector3(0,-.09,0),p1=new THREE.Vector3(Math.cos(a)*.5,-.62,Math.sin(a)*.42),l=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,p0.distanceTo(p1),8),st);l.position.copy(p0).add(p1).multiplyScalar(.5);l.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),p1.clone().sub(p0).normalize());g.add(l);}
  B(.08,.06,.08,m,0,-.08,0);return g;};
W.shield=()=>{const g=new THREE.Group(),sh=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,1.1,24,1,true,-.5,1),new THREE.MeshStandardMaterial({color:0x101114,roughness:.45,metalness:.4,side:THREE.DoubleSide}));sh.rotation.y=Math.PI/2;sh.position.x=-.55;g.add(sh);
  const cv=document.createElement('canvas');cv.width=256;cv.height=64;const x=cv.getContext('2d');x.fillStyle='#101114';x.fillRect(0,0,256,64);x.fillStyle='#f2f2f2';x.font='800 46px Arial';x.textAlign='center';x.fillText('POLICE',128,50);
  const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;const lb=new THREE.Mesh(new THREE.PlaneGeometry(.4,.1),new THREE.MeshBasicMaterial({map:t}));lb.rotation.y=Math.PI/2;lb.position.set(.005,-.08,0);g.add(lb);
  const vp=new THREE.Mesh(new THREE.PlaneGeometry(.28,.1),M.glass());vp.rotation.y=Math.PI/2;vp.position.set(.006,.33,0);g.add(vp);
  const fr=new THREE.Mesh(new THREE.TorusGeometry(.12,.01,4,4),M.dark());fr.rotation.set(0,Math.PI/2,Math.PI/4);fr.scale.set(1.4,.6,1);fr.position.set(.004,.33,0);g.add(fr);return g;};
W.flash=()=>{const g=new THREE.Group(),{B,C}=kit(g);const b=C(.022,.022,.11,M.metal(),0,0,0,16);b.rotation.set(0,0,0);b.position.set(0,0,0);
  for(let i=0;i<4;i++)for(let j=0;j<6;j++){const h=new THREE.Mesh(new THREE.CircleGeometry(.004,8),M.dark());const a=j/6*Math.PI*2;h.position.set(Math.cos(a)*.0225,-.035+i*.023,Math.sin(a)*.0225);h.lookAt(Math.cos(a),h.position.y,Math.sin(a));g.add(h);}
  const tp=new THREE.Mesh(new THREE.CylinderGeometry(.015,.02,.025,12),M.steel());tp.position.y=.067;g.add(tp);const sp=new THREE.Mesh(new THREE.BoxGeometry(.012,.1,.004),M.steel());sp.position.set(.025,.03,0);sp.rotation.z=.12;g.add(sp);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.014,.002,6,16),M.steel());ring.position.set(-.015,.085,0);g.add(ring);return g;};
W.frag=()=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(.032,20,14),M.olive());b.scale.y=1.12;g.add(b);
  const tp=new THREE.Mesh(new THREE.CylinderGeometry(.012,.015,.022,12),M.steel());tp.position.y=.042;g.add(tp);const sp=new THREE.Mesh(new THREE.BoxGeometry(.012,.07,.004),M.steel());sp.position.set(.03,.02,0);sp.rotation.z=.25;g.add(sp);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.012,.0018,6,16),M.steel());ring.position.set(-.014,.056,0);g.add(ring);return g;};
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
  const key=B(.03,.005,.004,M.steel(),.05,-.09,.027);B(.04,.03,.04,m,.05,-.01,0);
  E([[-.13,.06],[-.13,-.005],[-.2,-.03],[-.38,-.06],[-.39,-.055],[-.39,.055],[-.35,.06],[-.2,.06]],.04,w,0,0,0,null,.008);  // walnut stock
  B(.008,.12,.042,M.blued(),-.392,.0,0);return g;};
window.WEAPONS=W;
window.WEAPON_INFO={glock:['Glock 17','★ ★★ Patrol cops'],beretta:['M9 pistol','★ ★★ Patrol cops'],p90:['FN P90','★★★ Armed police'],mp5:['HK MP5','★★★ Armed police'],colt9:['Colt 9mm SMG','★★★ Armed police'],
  m4a1:['M4A1','★★★★ SWAT'],m249:['M249 Para LMG','★★★★ SWAT'],m4carbine:['M4 carbine + M203','★★★★ SWAT'],m32:['M32 grenade launcher','★★★★ SWAT'],
  m4mil:['M4A1 SOPMOD (laser, ACOG)','★★★★★ Military'],rpg:['RPG-7','★★★★★ Military'],m2:['M2 Browning HMG','★★★★★ Military'],shield:['Riot shield','★★★–★★★★★'],flash:['M84 flashbang','★★★–★★★★★'],frag:['M67 frag grenade','★★★–★★★★★'],thompson:['Thompson M1928 (drum)','Who uses it? You decide']};
})();
