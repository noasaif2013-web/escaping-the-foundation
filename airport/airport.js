/* ===== Los Liberty International Airport: DXB x JFK x FRA =====
   T1 + T2 (international airlines): Frankfurt-style terminal halls with finger piers
   T3 + T4 (national airline): Dubai-style vaulted concourses
   Central landside core like JFK: loop road, garages, hotel, 450 m control tower. 6 runways. */
const AIRPORT=(()=>{
const TX={};function ct(k,w,h,f,rep){if(TX[k])return TX[k];const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=8;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;if(THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;return TX[k]=t;}
function rt(t,rx,ry){const c=t.clone();c.needsUpdate=true;c.wrapS=c.wrapT=THREE.RepeatWrapping;c.repeat.set(rx,ry);return c;}
const MC={};const M=(k,f)=>MC[k]||(MC[k]=f());const S=(c,r,mt,e)=>M('s'+c+r+mt+e,()=>new THREE.MeshStandardMaterial({color:c,roughness:r==null?.6:r,metalness:mt||0,emissive:e||0}));
const NIGHT=[];/* materials whose emissive glows at night: [mat, dayIntensity, nightIntensity] */
const glowMat=(k,o,d,n)=>M(k,()=>{const m=new THREE.MeshStandardMaterial(o);m.emissiveIntensity=d;NIGHT.push([m,d,n]);return m;});
let SEED=7;const rnd=()=>{SEED=(SEED*16807)%2147483647;return SEED/2147483647;};
function box(g,w,h,d,mat,x,y,z,ry){const e=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);e.position.set(x,y,z);if(ry)e.rotation.y=ry;g.add(e);return e;}
function plane(g,w,d,mat,x,y,z,ry){const p=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat);p.rotation.x=-Math.PI/2;if(ry)p.rotation.z=ry;p.position.set(x,y,z);g.add(p);return p;}
/* ---------- textures ---------- */
const T={
 concrete:()=>ct('apron',256,256,(x,w,h)=>{x.fillStyle='#6d6f71';x.fillRect(0,0,w,h);for(let i=0;i<5000;i++){x.fillStyle='rgba(0,0,0,'+Math.random()*.05+')';x.fillRect(Math.random()*w,Math.random()*h,2,2);}x.fillStyle='rgba(60,60,60,.35)';x.fillRect(0,0,w,2);x.fillRect(0,0,2,h);x.fillRect(0,h/2,w,1);x.fillRect(w/2,0,1,h);},true),
 runway:()=>ct('rwy',256,1024,(x,w,h)=>{x.fillStyle='#3a3c3e';x.fillRect(0,0,w,h);for(let i=0;i<8000;i++){x.fillStyle='rgba(255,255,255,'+Math.random()*.04+')';x.fillRect(Math.random()*w,Math.random()*h,1,2);}
   x.fillStyle='#f2f2f0';x.fillRect(8,0,5,h);x.fillRect(w-13,0,5,h);for(let y=0;y<h;y+=256){x.fillRect(w/2-3,y,6,150);}for(let i=0;i<60;i++){x.fillStyle='rgba(20,20,20,.5)';x.fillRect(w/2-20+Math.random()*40,Math.random()*h,8,40);}},true),
 taxi:()=>ct('taxi',128,512,(x,w,h)=>{x.fillStyle='#4a4c4e';x.fillRect(0,0,w,h);for(let i=0;i<3000;i++){x.fillStyle='rgba(255,255,255,'+Math.random()*.04+')';x.fillRect(Math.random()*w,Math.random()*h,1,1);}x.fillStyle='#f2c21b';x.fillRect(w/2-2,0,4,h);x.fillStyle='#d9d9d9';x.fillRect(4,0,3,h);x.fillRect(w-7,0,3,h);},true),
 tarmac:()=>ct('tarmac',256,256,(x,w,h)=>{x.fillStyle='#46484a';x.fillRect(0,0,w,h);for(let i=0;i<7000;i++){x.fillStyle='rgba(255,255,255,'+Math.random()*.035+')';x.fillRect(Math.random()*w,Math.random()*h,1,2);}for(let i=0;i<10;i++){x.fillStyle='rgba(0,0,0,.12)';x.fillRect(Math.random()*w,Math.random()*h,30+Math.random()*60,20+Math.random()*40);}x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,0,w,1);x.fillRect(0,0,1,h);},true),
 grass:()=>ct('grass',256,256,(x,w,h)=>{x.fillStyle='#6f8a4a';x.fillRect(0,0,w,h);for(let i=0;i<6000;i++){x.fillStyle=Math.random()<.5?'rgba(90,120,60,.5)':'rgba(70,90,40,.4)';x.fillRect(Math.random()*w,Math.random()*h,2,3);}},true),
 asphalt:()=>ct('asph',128,256,(x,w,h)=>{x.fillStyle='#2f3133';x.fillRect(0,0,w,h);x.fillStyle='#e8e8e8';for(let y=0;y<h;y+=64){x.fillRect(w/3-1,y,3,32);x.fillRect(2*w/3-1,y,3,32);}x.fillStyle='#d8c860';x.fillRect(3,0,3,h);x.fillRect(w-6,0,3,h);},true),
 vault:()=>ct('vault',512,256,(x,w,h)=>{/* u = around the vault, v = along it */x.fillStyle='#c9d1d8';x.fillRect(0,0,w,h);const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'#5c8fa6');g.addColorStop(.28,'#cfd6dc');g.addColorStop(.5,'#eef1f3');g.addColorStop(.72,'#cfd6dc');g.addColorStop(1,'#5c8fa6');x.fillStyle=g;x.fillRect(0,0,w,h);
   for(let i=0;i<w;i+=8){x.fillStyle='rgba(255,255,255,.18)';x.fillRect(i,0,2,h);}x.fillStyle='#8c96a0';x.fillRect(0,0,w,10);x.fillRect(0,h/2,w,6);
   for(const side of [0,1]){for(let k=0;k<2;k++){x.fillStyle='rgba(30,70,90,.85)';const xx=side?w*.78+k*30:w*.08+k*30;x.beginPath();x.moveTo(xx,h*.08);x.quadraticCurveTo(xx+12,h*.0,xx+24,h*.08);x.lineTo(xx+24,h*.45);x.lineTo(xx,h*.45);x.fill();x.beginPath();x.moveTo(xx,h*.58);x.quadraticCurveTo(xx+12,h*.5,xx+24,h*.58);x.lineTo(xx+24,h*.95);x.lineTo(xx,h*.95);x.fill();}}},true),
 vaultGlow:()=>ct('vaultG',512,256,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);for(const side of [0,1])for(let k=0;k<2;k++){x.fillStyle='#bfe6ff';const xx=side?w*.78+k*30:w*.08+k*30;x.fillRect(xx,h*.08,24,h*.37);x.fillRect(xx,h*.58,24,h*.37);}for(let i=0;i<w;i+=8){x.fillStyle='rgba(200,230,255,.15)';x.fillRect(i,0,2,h);}},true),
 curtain:(k,a,b)=>ct('cw'+k,256,256,(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);for(let i=0;i<=w;i+=32){x.fillStyle=b;x.fillRect(i,0,3,h);}for(let j=0;j<=h;j+=64){x.fillStyle=b;x.fillRect(0,j,w,4);}const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(1,'rgba(0,0,0,.12)');x.fillStyle=g;x.fillRect(0,0,w,h);},true),
 garage:()=>ct('garage',256,256,(x,w,h)=>{x.fillStyle='#cfcac0';x.fillRect(0,0,w,h);for(let j=0;j<4;j++){x.fillStyle='#2a2c30';x.fillRect(0,j*64+18,w,30);for(let i=0;i<w;i+=40){x.fillStyle=['#c0392b','#ddd','#2a4f8a','#333','#888'][Math.floor(Math.random()*5)];x.fillRect(i+8,j*64+36,22,10);}}},true),
 brick:()=>ct('fbrick',256,256,(x,w,h)=>{x.fillStyle='#a5452f';x.fillRect(0,0,w,h);for(let j=0;j<8;j++){x.fillStyle='#2b2422';x.fillRect(0,j*32+20,w,9);}for(let i=0;i<w;i+=16){x.fillStyle='rgba(0,0,0,.2)';x.fillRect(i,0,2,h);}},true),
 nums:(t)=>ct('rn'+t,256,128,(x,w,h)=>{x.fillStyle='rgba(0,0,0,0)';x.clearRect(0,0,w,h);x.fillStyle='#f4f4f2';x.font='bold 110px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2,h/2+6);}),
};
const MAT={
 apron:()=>M('apron',()=>{const m=new THREE.MeshStandardMaterial({map:rt(T.concrete(),300,200),roughness:.9});GROUND.push(m);return m;}),
 tarmac:()=>M('tarmacM',()=>{const m=new THREE.MeshStandardMaterial({map:rt(T.tarmac(),160,140),roughness:.95});GROUND.push(m);return m;}),
 grass:()=>M('grass',()=>{const m=new THREE.MeshStandardMaterial({map:rt(T.grass(),300,300),roughness:1});GROUND.push(m);return m;}),
 glassT:()=>glowMat('glassT',{map:rt(T.curtain('t','#3f7f86','#bfcbd2'),1,1),roughness:.15,metalness:.5,emissive:0xbfe6ff,emissiveMap:rt(T.curtain('t','#3f7f86','#bfcbd2'),1,1)},0,.6),
 conc:()=>S(0xd8d4cc,.85),white:()=>S(0xf2f2f0,.5),steel:()=>S(0xb9c0c7,.35,.7),dark:()=>S(0x1c1e22,.6),
};
/* ---------- airliner (merged, vertex-coloured, instanced) ---------- */
const LIV={nat:{body:'#f6f6f4',tail:'#c8102e',tail2:'#d4a843',belly:'#d9dde1',eng:'#c8102e',stripe:'#d4a843'},
  blue:{body:'#f4f4f2',tail:'#1d4f9a',tail2:'#1d4f9a',belly:'#1d4f9a',eng:'#e6e6e6',stripe:'#1d4f9a'},green:{body:'#f4f4f2',tail:'#1f7a3a',tail2:'#f2c21b',belly:'#c9ced3',eng:'#e6e6e6',stripe:'#1f7a3a'},
  orange:{body:'#f4f4f2',tail:'#f07d1a',tail2:'#f07d1a',belly:'#f4f4f2',eng:'#f07d1a',stripe:'#f07d1a'},navy:{body:'#e9ecef',tail:'#14243e',tail2:'#d4a843',belly:'#14243e',eng:'#c9ced3',stripe:'#d4a843'},
  teal:{body:'#f4f4f2',tail:'#178a8a',tail2:'#6ad1d1',belly:'#c9ced3',eng:'#178a8a',stripe:'#178a8a'},purple:{body:'#f4f4f2',tail:'#5a2a8a',tail2:'#e23b8a',belly:'#c9ced3',eng:'#5a2a8a',stripe:'#5a2a8a'},
  yellow:{body:'#f4f4f2',tail:'#f2c21b',tail2:'#1a1a1a',belly:'#c9ced3',eng:'#f2c21b',stripe:'#1a1a1a'},red:{body:'#f4f4f2',tail:'#d71f26',tail2:'#d71f26',belly:'#c9ced3',eng:'#e6e6e6',stripe:'#d71f26'}};
const PG={};
function planeGeo(lk,big){const key=lk+(big?'B':'');if(PG[key])return PG[key];const L=LIV[lk],parts=[];
  const add=(g,col,f)=>{g=g.index?g.toNonIndexed():g;if(f)f(g);const c=new THREE.Color(col).convertSRGBToLinear(),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b;}g.setAttribute('color',new THREE.BufferAttribute(a,3));if(!g.attributes.uv)g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(n*2),2));parts.push(g);};
  const R=big?3.6:3,FY=big?6.4:5.6;
  add(new THREE.CylinderGeometry(R,R,52,24,1,true,0,Math.PI),L.body,g=>{g.rotateZ(Math.PI/2);g.translate(0,FY,0);});/* upper half */
  add(new THREE.CylinderGeometry(R,R,52,24,1,true,Math.PI,Math.PI),L.belly,g=>{g.rotateZ(Math.PI/2);g.translate(0,FY,0);});
  add(new THREE.SphereGeometry(R,20,12),L.body,g=>{g.scale(2.4,big?1.05:1,1);g.translate(26,FY-.2,0);});
  add(new THREE.ConeGeometry(R,14,20),L.body,g=>{g.rotateZ(Math.PI/2);g.translate(-33,FY+.9,0);});
  add(new THREE.BoxGeometry(48,.42,.06),'#1a2a3a',g=>g.translate(1,FY+(big?1.7:.9),R+.01));add(new THREE.BoxGeometry(48,.42,.06),'#1a2a3a',g=>g.translate(1,FY+(big?1.7:.9),-R-.01));
  if(big){add(new THREE.BoxGeometry(40,.42,.06),'#1a2a3a',g=>g.translate(3,FY-.4,R+.01));add(new THREE.BoxGeometry(40,.42,.06),'#1a2a3a',g=>g.translate(3,FY-.4,-R-.01));}
  add(new THREE.BoxGeometry(50,.5,.06),L.stripe,g=>g.translate(0,FY-R*.45,R*.89+.02));add(new THREE.BoxGeometry(50,.5,.06),L.stripe,g=>g.translate(0,FY-R*.45,-R*.89-.02));
  add(new THREE.BoxGeometry(1.4,.7,R*1.4),'#101820',g=>g.translate(29.2,FY+R*.55,0));
  const wing=(pts,th,y,col)=>{const sh=new THREE.Shape();pts.forEach(([a,b],i)=>i?sh.lineTo(a,b):sh.moveTo(a,b));sh.closePath();add(new THREE.ExtrudeGeometry(sh,{depth:th,bevelEnabled:false}),col,g=>{g.rotateX(-Math.PI/2);g.translate(0,y,0);});};
  const s=big?1.2:1;wing([[10,-3],[-8*s,-32*s],[-12*s,-32*s],[-5,-3],[-5,3],[-12*s,32*s],[-8*s,32*s],[10,3]],.9,FY-R*.75,'#e4e7ea');
  wing([[-26,-2],[-34,-11],[-37,-11],[-31,-2],[-31,2],[-37,11],[-34,11],[-26,2]],.6,FY+1.5,'#e4e7ea');
  const fin=(pts,col,z0)=>{const sh=new THREE.Shape();pts.forEach(([a,b],i)=>i?sh.lineTo(a,b):sh.moveTo(a,b));sh.closePath();add(new THREE.ExtrudeGeometry(sh,{depth:z0||.8,bevelEnabled:false}),col,g=>g.translate(0,0,-(z0||.8)/2));};
  const fh=big?20:17.5;fin([[-24,FY+2],[-33,fh+FY-6],[-37.5,fh+FY-6],[-36,FY+2]],L.tail);fin([[-30.5,FY+6.5],[-33,fh+FY-6.2],[-37.4,fh+FY-6.2],[-36.4,FY+6.5]],L.tail2,.9);
  const engs=big?[[2,11],[-4,21]]:[[3,10.5]];for(const [ex,ez] of engs)for(const sg of [-1,1]){add(new THREE.CylinderGeometry(1.7,1.5,6.5,18),L.eng,g=>{g.rotateZ(Math.PI/2);g.translate(ex+4,FY-R*.75-1.8,sg*ez);});add(new THREE.CircleGeometry(1.5,18),'#202326',g=>{g.rotateY(Math.PI/2);g.translate(ex+7.27,FY-R*.75-1.8,sg*ez);});
    add(new THREE.BoxGeometry(3,1.2,.4),'#d0d4d8',g=>g.translate(ex+3,FY-R*.75-.6,sg*ez));}
  for(const [gx,gz] of [[22,0],[-2,3.5],[-2,-3.5]]){add(new THREE.CylinderGeometry(.25,.25,FY-R,6),'#3a3d42',g=>g.translate(gx,(FY-R)/2,gz));add(new THREE.CylinderGeometry(.6,.6,.5,12),'#111',g=>{g.rotateX(Math.PI/2);g.translate(gx,.6,gz);});}
  const geo=THREE.BufferGeometryUtils.mergeBufferGeometries(parts);geo.computeBoundingSphere();return PG[key]=geo;}
const planeMat=()=>M('planeM',()=>new THREE.MeshStandardMaterial({vertexColors:true,roughness:.35,metalness:.15}));
/* parked-plane registry -> instanced meshes */
const PARK={};function park(lk,big,x,z,ry){const k=lk+(big?'B':'');(PARK[k]=PARK[k]||[]).push([x,z,ry]);}
function buildParked(g){const m4=new THREE.Matrix4(),q=new THREE.Quaternion();for(const k in PARK){const arr=PARK[k];const im=new THREE.InstancedMesh(planeGeo(k.replace('B',''),k.endsWith('B')),planeMat(),arr.length);arr.forEach(([x,z,ry],i)=>{q.setFromAxisAngle(new THREE.Vector3(0,1,0),ry);m4.compose(new THREE.Vector3(x,0,z),q,new THREE.Vector3(1,1,1));im.setMatrixAt(i,m4);});g.add(im);}}
/* jet bridge from a terminal face point to the plane's front-left door */
function jetBridge(g,fx,fz,dx,dz){const len=Math.hypot(dx-fx,dz-fz),a=Math.atan2(dz-fz,dx-fx);const b=new THREE.Mesh(new THREE.BoxGeometry(len,3.4,3.4),M('jb',()=>new THREE.MeshStandardMaterial({map:rt(T.curtain('jb','#c9ced3','#8d969e'),4,1),roughness:.5,metalness:.4})));
  b.position.set((fx+dx)/2,5.4,(fz+dz)/2);b.rotation.y=-a;g.add(b);const r=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.2,3.6,16),S(0x9aa3ab,.5,.5));r.position.set(fx,5.4,fz);g.add(r);
  const leg=new THREE.Mesh(new THREE.BoxGeometry(1,4,2.6),S(0x5b626a,.6,.4));leg.position.set(fx+(dx-fx)*.7,2,fz+(dz-fz)*.7);g.add(leg);const cab=new THREE.Mesh(new THREE.BoxGeometry(3,3.6,4.2),S(0x8d969e,.5,.4));cab.position.set(dx,5.4,dz);cab.rotation.y=-a;g.add(cab);}
/* a gate: plane nose-in towards the building face. face point (fx,fz), outward normal (nx,nz) */
function gate(g,fx,fz,nx,nz,lk,big,setback){const sb=setback||8,PL=66;const noseX=fx+nx*sb,noseZ=fz+nz*sb;const cx=noseX+nx*33,cz=noseZ+nz*33;park(lk,big,cx,cz,Math.atan2(nz,-nx));
  /* door: 12 m behind the nose on the plane's left side */const hx=-nx,hz=-nz;/* heading (towards the building) */const lx=hz,lz=-hx;/* left of heading */const doorX=noseX-hx*12+lx*3.2,doorZ=noseZ-hz*12+lz*3.2;
  jetBridge(g,fx+lx*14+nx*1,fz+lz*14+nz*1,doorX+lx*1.6,doorZ+lz*1.6);
  /* stand markings */const st=new THREE.Mesh(new THREE.PlaneGeometry(1,PL+10),M('lead',()=>new THREE.MeshBasicMaterial({color:0xf2c21b})));st.rotation.x=-Math.PI/2;st.rotation.z=Math.atan2(nx,nz);st.position.set(fx+nx*(PL/2+sb),.08,fz+nz*(PL/2+sb));g.add(st);
  /* a tug + baggage carts */if(rnd()<.6){const tg=new THREE.Mesh(new THREE.BoxGeometry(4,1.6,2.4),S(0xf2c21b,.6));tg.position.set(cx+lx*-9,1,cz+lz*-9);g.add(tg);for(let i=0;i<3;i++){const c=new THREE.Mesh(new THREE.BoxGeometry(3,1.6,2),S(0x8d969e,.6,.3));c.position.set(cx+lx*-9+nx*(5+i*3.6),1,cz+lz*-9+nz*(5+i*3.6));g.add(c);}}}
/* ---------- Dubai-style vaulted concourse (T3/T4) ---------- */
function dxbConcourse(g,cx,cz,len,gatesSide,name,dir,coreSide){const W=86,H0=14,R=W/2;const grp=new THREE.Group();
  const base=new THREE.Mesh(new THREE.BoxGeometry(len,H0,W),MAT.glassT());base.material=MAT.glassT();base.position.set(0,H0/2,0);grp.add(base);
  const vt=T.vault(),vg=T.vaultGlow();const vm=glowMat('vault'+len,{map:rt(vt,1,len/26),emissive:0xffffff,emissiveMap:rt(vg,1,len/26),roughness:.3,metalness:.6},0,1.1);
  const v=new THREE.Mesh(new THREE.CylinderGeometry(R,R,len,48,1,true,0,Math.PI),vm);v.rotation.set(0,0,Math.PI/2);v.scale.set(.62,1,1);v.position.y=H0;grp.add(v);
  for(const s of [-1,1]){const cap=new THREE.Mesh(new THREE.SphereGeometry(R,32,16,0,Math.PI,0,Math.PI/2),vm);cap.scale.set(1,.62,.55);cap.rotation.y=s>0?Math.PI/2:-Math.PI/2;cap.position.set(s*len/2,H0,0);grp.add(cap);
    const cb=new THREE.Mesh(new THREE.CylinderGeometry(R,R,H0,32,1,false,s>0?0:Math.PI,Math.PI),MAT.glassT());cb.scale.set(.55,1,1);cb.position.set(s*len/2,H0/2,0);cb.rotation.y=Math.PI/2*0;grp.add(cb);}
  for(let x=-len/2;x<=len/2;x+=26){const rib=new THREE.Mesh(new THREE.TorusGeometry(R,.5,6,32,Math.PI),MAT.steel());rib.scale.set(1,.62,1);rib.rotation.y=Math.PI/2;rib.position.set(x,H0,0);grp.add(rib);}
  /* gate holdrooms (the teal glass cubes) + roof sign */
  const n=gatesSide,sp=len/n;for(let i=0;i<n;i++){const x=-len/2+sp*(i+.5);for(const s of [-1,1]){if(s===coreSide&&Math.abs(x)<130)continue;const hr=new THREE.Mesh(new THREE.BoxGeometry(34,12,14),MAT.glassT());hr.position.set(x,9,s*(R+7));grp.add(hr);box(grp,36,1,16,MAT.white(),x,15.5,s*(R+7));
    const wx=cx+x*dir[0]-s*(R+14)*dir[1],wz=cz+x*dir[1]+s*(R+14)*dir[0];gate(g,wx,wz,-s*dir[1],s*dir[0],'nat',rnd()<.45);}}
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(90,14),glowMat('sg'+name,{map:ct('sg'+name,512,80,(x,w,h)=>{x.fillStyle='#14243e';x.fillRect(0,0,w,h);x.fillStyle='#d4a843';x.font='bold 50px Arial';x.textAlign='center';x.fillText(name,w/2,58);}),emissive:0xffffff,emissiveMap:ct('sg'+name,1,1,()=>{}),roughness:.5},.15,.8));sg.material.emissiveMap=sg.material.map;
  sg.position.set(0,H0+R*.62+2,0);sg.rotation.x=-Math.PI/2;grp.add(sg);
  grp.position.set(cx,0,cz);grp.rotation.y=-Math.atan2(dir[1],dir[0]);g.add(grp);return grp;}
/* ---------- Frankfurt-style terminal hall + finger piers (T1/T2) ---------- */
function fraTerminal(g,cx,s,name,livs){/* s = -1 west, +1 east; hall runs along z, piers stick out along x */const grp=new THREE.Group();
  const hallW=150,hallL=640,hallH=30;const cw=M('cwF',()=>new THREE.MeshStandardMaterial({map:rt(T.curtain('f','#5a7282','#d0d6db'),12,2),roughness:.2,metalness:.5}));
  box(grp,hallW,hallH,hallL,cw,cx,hallH/2,0);box(grp,hallW+6,3,hallL+6,MAT.white(),cx,hallH+1.5,0);for(let k=-2;k<=2;k++)box(grp,20,6,30,S(0x9aa3ab,.6,.3),cx+k*6,hallH+5,k*110);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(160,24),glowMat('sg'+name,{map:ct('sg'+name,512,80,(x,w,h)=>{x.fillStyle='#ffffff';x.fillRect(0,0,w,h);x.fillStyle='#14243e';x.font='bold 50px Arial';x.textAlign='center';x.fillText(name,w/2,58);}),roughness:.5,emissive:0xffffff},.05,.7));sg.material.emissiveMap=sg.material.map;sg.rotation.x=-Math.PI/2;sg.position.set(cx,hallH+3.2,0);grp.add(sg);
  const pm=M('pierM',()=>new THREE.MeshStandardMaterial({map:rt(T.curtain('p','#8094a2','#e8ebee'),20,1),roughness:.3,metalness:.4}));
  const pierLen=620,pierW=34;for(const pz of [-200,200]){const px0=cx+s*hallW/2,pxc=px0+s*pierLen/2;box(grp,pierLen,18,pierW,pm,pxc,9,pz);box(grp,pierLen,1.5,pierW+4,MAT.white(),pxc,18.7,pz);
    /* rounded pier head */const hd=new THREE.Mesh(new THREE.CylinderGeometry(34,34,20,32),pm);hd.position.set(px0+s*pierLen,10,pz);grp.add(hd);
    const nPer=5;for(let i=0;i<nPer;i++){const x=px0+s*(70+i*(pierLen-90)/(nPer-1));for(const side of [-1,1])gate(g,x,pz+side*pierW/2,0,side,livs[Math.floor(rnd()*livs.length)],rnd()<.2);}}
  /* landside curb + departures ramp */const curbX=cx-s*hallW/2;box(grp,20,1.2,hallL,MAT.conc(),curbX-s*14,8,0);for(let z=-hallL/2;z<=hallL/2;z+=40)box(grp,2,8,2,MAT.conc(),curbX-s*14,4,z);
  g.add(grp);return {curbX:curbX-s*14};}
/* ---------- 450 m air traffic control tower ---------- */
function tower(g,x,z){const grp=new THREE.Group();const c=M('twr',()=>new THREE.MeshStandardMaterial({color:0xe9e6df,roughness:.6}));
  const pod=new THREE.Mesh(new THREE.CylinderGeometry(60,70,24,8),MAT.glassT());pod.position.y=12;grp.add(pod);box(grp,140,2,140,MAT.white(),0,24.5,0);
  const sh=new THREE.Mesh(new THREE.CylinderGeometry(9,15,400,24),c);sh.position.y=224;grp.add(sh);
  for(let i=0;i<4;i++){const a=i/4*Math.PI*2;const fin=new THREE.Mesh(new THREE.BoxGeometry(3,390,8),c);fin.position.set(Math.cos(a)*12,220,Math.sin(a)*12);fin.rotation.y=-a;fin.scale.set(1,1,1);grp.add(fin);}
  for(let y=60;y<400;y+=55){const r=new THREE.Mesh(new THREE.TorusGeometry(15-y/400*5,.9,6,32),MAT.steel());r.rotation.x=Math.PI/2;r.position.y=y;grp.add(r);const sl=new THREE.Mesh(new THREE.CylinderGeometry(15.5-y/400*5,15.5-y/400*5,1.2,32,1,true),glowMat('twrL',{color:0xffffff,emissive:0xbfe6ff},.0,1.4));sl.position.y=y+3;grp.add(sl);}
  const flare=new THREE.Mesh(new THREE.CylinderGeometry(24,9,22,32),c);flare.position.y=410;grp.add(flare);
  const cabT=ct('cabT',512,64,(x,w,h)=>{x.fillStyle='#1b2a36';x.fillRect(0,0,w,h);for(let i=0;i<w;i+=32){x.fillStyle='#c9d1d8';x.fillRect(i,0,3,h);}const g2=x.createLinearGradient(0,0,0,h);g2.addColorStop(0,'rgba(150,200,230,.4)');g2.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g2;x.fillRect(0,0,w,h);});
  const cab=new THREE.Mesh(new THREE.CylinderGeometry(26,23,14,32,1,true),glowMat('cab',{map:cabT,emissive:0x9fd8ff,emissiveMap:cabT,roughness:.1,metalness:.6,side:THREE.DoubleSide},.05,1.2));cab.position.y=428;grp.add(cab);
  const roof=new THREE.Mesh(new THREE.CylinderGeometry(20,28,6,32),c);roof.position.y=438;grp.add(roof);const dome=new THREE.Mesh(new THREE.SphereGeometry(8,16,8,0,Math.PI*2,0,Math.PI/2),MAT.white());dome.position.y=441;grp.add(dome);
  const mast=new THREE.Mesh(new THREE.CylinderGeometry(.5,1.2,12,8),MAT.steel());mast.position.y=447;grp.add(mast);const bl=new THREE.Mesh(new THREE.SphereGeometry(.9,8,6),glowMat('obst',{color:0xff2010,emissive:0xff2010},1,2));bl.position.y=453.5;grp.add(bl);grp.userData.beacon=bl;
  const fl=new THREE.Mesh(new THREE.CylinderGeometry(26.5,26.5,1,32),MAT.dark());fl.position.y=421;grp.add(fl);
  grp.position.set(x,0,z);g.add(grp);return grp;}
/* ---------- runways ---------- */
function runway(g,z,len,name1,name2){const w=60;const rm=M('rwyM',()=>{const m=new THREE.MeshStandardMaterial({map:rt(T.runway(),1,len/400),roughness:.85});GROUND.push(m);return m;});const r=new THREE.Mesh(new THREE.PlaneGeometry(w,len),rm);r.rotation.x=-Math.PI/2;r.rotation.z=Math.PI/2;r.position.set(0,.12,z);g.add(r);
  const pk=S(0xf2f2f0,.8);for(const e of [-1,1]){for(let i=0;i<8;i++){const p=new THREE.Mesh(new THREE.PlaneGeometry(30,1.8),pk);p.rotation.x=-Math.PI/2;p.position.set(e*(len/2-25),.14,z-21+i*6);g.add(p);}
    for(let k=1;k<=3;k++)for(const sd of [-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(22,3),pk);p.rotation.x=-Math.PI/2;p.position.set(e*(len/2-150-k*150),.14,z+sd*9);g.add(p);}
    const nm=new THREE.Mesh(new THREE.PlaneGeometry(30,15),new THREE.MeshBasicMaterial({map:T.nums(e<0?name1:name2),transparent:true}));nm.rotation.x=-Math.PI/2;nm.rotation.z=e<0?-Math.PI/2:Math.PI/2;nm.position.set(e*(len/2-75),.15,z);g.add(nm);}
  /* edge lights for the night */const pos=[];for(let x=-len/2;x<=len/2;x+=60)for(const s of [-1,1])pos.push(x,.6,z+s*31);const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  const pts=new THREE.Points(pg,M('rwyLights',()=>new THREE.PointsMaterial({color:0xfff3c4,size:3.5,sizeAttenuation:true,transparent:true,opacity:0})));g.add(pts);LIGHTS.push(pts.material);}
const LIGHTS=[];
function taxiway(g,x1,z1,x2,z2,w){w=w||30;const len=Math.hypot(x2-x1,z2-z1),a=Math.atan2(z2-z1,x2-x1);const tm=M('taxiM'+Math.round(len/50),()=>{const m=new THREE.MeshStandardMaterial({map:rt(T.taxi(),1,len/120),roughness:.85});GROUND.push(m);return m;});const p=new THREE.Mesh(new THREE.PlaneGeometry(w,len),tm);p.rotation.x=-Math.PI/2;p.rotation.z=-a+Math.PI/2;p.position.set((x1+x2)/2,.1,(z1+z2)/2);g.add(p);}
function road(g,x1,z1,x2,z2,w,y){const len=Math.hypot(x2-x1,z2-z1),a=Math.atan2(z2-z1,x2-x1);const rmat=new THREE.MeshStandardMaterial({map:rt(T.asphalt(),1,len/40),roughness:.9});GROUND.push(rmat);const p=new THREE.Mesh(new THREE.PlaneGeometry(w,len),rmat);p.rotation.x=-Math.PI/2;p.rotation.z=-a+Math.PI/2;p.position.set((x1+x2)/2,y||.2,(z1+z2)/2);g.add(p);return p;}
/* ---------- JFK-style landside core ---------- */
function core(g){const grp=new THREE.Group();
  const ring=new THREE.Mesh(new THREE.RingGeometry(250,280,96),M('ringM',()=>{const m=new THREE.MeshStandardMaterial({color:0x34373a,roughness:.9});GROUND.push(m);return m;}));ring.rotation.x=-Math.PI/2;ring.position.y=.25;grp.add(ring);
  const ring2=new THREE.Mesh(new THREE.RingGeometry(300,322,96),M('ringM',()=>null));ring2.rotation.x=-Math.PI/2;ring2.position.y=7.5;grp.add(ring2);for(let i=0;i<48;i++){const a=i/48*Math.PI*2;box(grp,3,7,3,MAT.conc(),Math.cos(a)*311,3.5,Math.sin(a)*311);}
  const ringRail=new THREE.Mesh(new THREE.TorusGeometry(311,.6,4,96),MAT.white());ringRail.rotation.x=Math.PI/2;ringRail.position.y=8.4;grp.add(ringRail);
  const gm=M('garM',()=>new THREE.MeshStandardMaterial({map:rt(T.garage(),6,2),roughness:.85}));for(const [x,z,w,d] of [[-140,-140,150,110],[140,-140,150,110],[-140,140,150,110]]){box(grp,w,26,d,gm,x,13,z);box(grp,w,1,d,S(0x7c7a76,.9),x,26.5,z);}
  /* Frankfurt red-brick oval garage */const ov=new THREE.Mesh(new THREE.CylinderGeometry(1,1,30,48),M('ovM',()=>new THREE.MeshStandardMaterial({map:rt(T.brick(),24,2),roughness:.9})));ov.scale.set(95,1,55);ov.position.set(150,15,150);grp.add(ov);const ovr=new THREE.Mesh(new THREE.CylinderGeometry(1,1,1,48),S(0x6a6a66,.9));ovr.scale.set(96,1,56);ovr.position.set(150,30.5,150);grp.add(ovr);
  /* airport hotel */const ht=M('hotM',()=>new THREE.MeshStandardMaterial({map:rt(T.curtain('h','#2c3e50','#c9d1d8'),6,8),roughness:.2,metalness:.5}));box(grp,70,80,30,ht,-200,40,40);box(grp,72,2,32,MAT.white(),-200,81,40);
  const tw=tower(grp,0,0);/* trees */for(let i=0;i<80;i++){const a=rnd()*6.28,r=180+rnd()*60;const t=new THREE.Mesh(new THREE.SphereGeometry(4,8,6),S(0x3e6a32,.9));t.scale.y=1.3;t.position.set(Math.cos(a)*r,5,Math.sin(a)*r);if(Math.abs(Math.cos(a)*r)>60&&Math.abs(Math.sin(a)*r)>60)grp.add(t);}
  g.add(grp);return tw;}
/* ---------- build everything ---------- */
function build(){const g=new THREE.Group();SEED=7;
  {const sh=new THREE.Shape();sh.moveTo(-2450,-2150);sh.lineTo(2450,-2150);sh.lineTo(2450,2150);sh.lineTo(-2450,2150);sh.closePath();for(const sx of [-1,1]){const h=new THREE.Path();const a=Math.min(sx*1520,sx*1900),b=Math.max(sx*1520,sx*1900);h.moveTo(a,40-19);h.lineTo(b,40-19);h.lineTo(b,40+19);h.lineTo(a,40+19);h.closePath();sh.holes.push(h);}
   const tg=new THREE.ShapeGeometry(sh);const uv=tg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/30,uv.getY(i)/30);const tmc=new THREE.Mesh(tg,M('tarmacS',()=>{const m=new THREE.MeshStandardMaterial({map:rt(T.tarmac(),1,1),roughness:.95});GROUND.push(m);return m;}));tmc.rotation.x=-Math.PI/2;tmc.position.y=.02;g.add(tmc);}
  {/* grass outside the airfield, with the same trench holes */const sh=new THREE.Shape();sh.moveTo(-7000,-4500);sh.lineTo(7000,-4500);sh.lineTo(7000,4500);sh.lineTo(-7000,4500);sh.closePath();const h=new THREE.Path();h.moveTo(-2450,-2150);h.lineTo(-2450,2150);h.lineTo(2450,2150);h.lineTo(2450,-2150);h.closePath();sh.holes.push(h);for(const sx of [-1,1]){const t=new THREE.Path();t.moveTo(sx>0?2450:-2460,21);t.lineTo(sx>0?2460:-2450,21);t.lineTo(sx>0?2460:-2450,59);t.lineTo(sx>0?2450:-2460,59);t.closePath();}
   const gg=new THREE.ShapeGeometry(sh);const uv=gg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/40,uv.getY(i)/40);const gm=new THREE.Mesh(gg,M('grassS',()=>{const m=new THREE.MeshStandardMaterial({map:rt(T.grass(),1,1),roughness:1});GROUND.push(m);return m;}));gm.rotation.x=-Math.PI/2;gm.position.y=0;g.add(gm);}
  const ap=new THREE.Mesh(new THREE.PlaneGeometry(3000,1740),MAT.apron());ap.rotation.x=-Math.PI/2;ap.position.y=.05;g.add(ap);
  const yl=M('ylane',()=>{const m=new THREE.MeshStandardMaterial({color:0xf2c21b,roughness:.7});GROUND.push(m);return m;});const lane=(x1,z1,x2,z2)=>{const len=Math.hypot(x2-x1,z2-z1),a=Math.atan2(z2-z1,x2-x1);const p=new THREE.Mesh(new THREE.PlaneGeometry(len,.8),yl);p.rotation.set(-Math.PI/2,0,-a);p.position.set((x1+x2)/2,.09,(z1+z2)/2);g.add(p);};
  for(const s of [-1,1]){lane(-1480,s*805,1480,s*805);lane(-1480,s*400,-650,s*400);lane(650,s*400,1480,s*400);lane(-1480,0,-1250,0);lane(1250,0,1480,0);lane(s*1480,-860,s*1480,860);}
  /* T3 north + T4 south (national airline, Dubai style) */
  const t3=dxbConcourse(g,0,-640,1120,10,'TERMINAL 3',[1,0],1);const t4=dxbConcourse(g,0,640,1120,10,'TERMINAL 4',[1,0],-1);
  /* links from the core to T3/T4 */for(const s of [-1,1]){box(g,120,22,200,MAT.glassT(),0,11,s*450);const lv=new THREE.Mesh(new THREE.CylinderGeometry(60,60,200,32,1,true,-Math.PI/2,Math.PI),M('vault200',()=>new THREE.MeshStandardMaterial({map:rt(T.vault(),1,8),roughness:.3,metalness:.6})));lv.rotation.set(Math.PI/2,0,Math.PI/2);lv.scale.set(.45,1,1);lv.position.set(0,22,s*450);g.add(lv);}
  /* T1 west + T2 east (international airlines, Frankfurt style) */
  const intl=['blue','green','orange','navy','teal','purple','yellow','red'];const t1=fraTerminal(g,-480,-1,'TERMINAL 1',intl);const t2=fraTerminal(g,480,1,'TERMINAL 2',intl);
  const tw=core(g);
  /* landside roads: core ring to each terminal + highway to the city */
  road(g,-280,0,-405,0,26,.22);road(g,280,0,405,0,26,.22);road(g,t1.curbX,-320,t1.curbX,320,22,.21);road(g,t2.curbX,-320,t2.curbX,320,22,.21);road(g,0,280,0,340,26,.22);road(g,0,-280,0,-340,26,.22);
  const UGR=underground(g);
  /* 6 runways: 3 north, 3 south */const L=4200;[-1110,-1470,-1830].forEach((z,i)=>runway(g,z,L,['09L','09C','09R'][i],['27R','27C','27L'][i]));[1110,1470,1830].forEach((z,i)=>runway(g,z,L,['09L','09C','09R'][i].replace('09','08'),['27R','27C','27L'][i].replace('27','26')));
  for(const s of [-1,1]){taxiway(g,-2100,s*930,2100,s*930,32);for(const z of [1290,1650])taxiway(g,-2100,s*z,2100,s*z,28);for(const x of [-2050,-1300,-650,0,650,1300,2050])taxiway(g,x,s*880,x,s*1860,26);}
  /* far ends: approach lights */for(const s of [-1,1])for(const z of [-1830,-1470,-1110,1110,1470,1830])for(let i=1;i<=12;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(2,1,24),glowMat('appL',{color:0xffffff,emissive:0xfff3c4},.1,2));b.position.set(s*(L/2+i*30),1,z);g.add(b);}
  /* a few planes waiting on the taxiways */for(let i=0;i<5;i++){park(i%2?'nat':pick(intl),i===2,-1600+i*700,-930,0);park(i%2?pick(intl):'nat',false,1600-i*700,930,Math.PI);}
  buildParked(g);
  /* moving planes: one landing on 09C (north), one taking off from 26C (south) */
  const movers=[];const mk=(lk,big)=>{const m=new THREE.Mesh(planeGeo(lk,big),planeMat());g.add(m);return m;};movers.push({m:mk('nat',true),kind:'land',z:-1470,t0:0});movers.push({m:mk('blue',false),kind:'off',z:1470,t0:18});movers.push({m:mk('orange',false),kind:'land',z:-1830,t0:30});
  g.userData={tower:tw,movers,UG:UGR.UG,update:t=>{UGR.update(t);tw.userData.beacon.visible=(t%1.5)<.75;for(const mv of movers){const T=60,p=((t+mv.t0)%T)/T;const m=mv.m;
      if(mv.kind==='land'){/* approach from the west, flare, roll out, slow down */const x=-7000+p*9000;let y=0;const td=-1800;if(x<td)y=Math.min(600,(td-x)*.052);let xx=x;if(x>td){const d=x-td;xx=td+d*(1-Math.min(.75,d/4000));}m.position.set(xx,y,mv.z);m.rotation.set(0,0,x<td?.05:0);}
      else{/* take off towards the west */const d=p*8000;const x=2000-Math.min(d,8000);let y=0;if(d>2200)y=(d-2200)*.12;m.position.set(x,y,mv.z);m.rotation.set(0,Math.PI,d>2200?.12:0);}}}};
  return g;}
function pick(a){return a[Math.floor(rnd()*a.length)];}
function setNight(on){for(const [m,d,n] of NIGHT){m.emissiveIntensity=on?n:d;}for(const l of LIGHTS)l.opacity=on?1:0;}
/* ---------- underground: airport train, road tunnels, metro + rail stations ---------- */
const GROUND=[];const UGLAB=[];
function label(g,txt,x,y,z,w){const c=document.createElement('canvas');c.width=1024;c.height=160;const k=c.getContext('2d');k.fillStyle='rgba(10,14,22,.78)';k.fillRect(0,0,1024,160);k.strokeStyle='#f2c21b';k.lineWidth=6;k.strokeRect(3,3,1018,154);k.fillStyle='#fff';k.font='bold 56px Arial';k.textAlign='center';k.textBaseline='middle';k.fillText(txt,512,84);
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false,transparent:true}));const ww=(w||260)*.55;sp.scale.set(ww,ww*160/1024,1);sp.position.set(x,y,z);sp.renderOrder=20;g.add(sp);return sp;}
function apmCar(lead,tail){const g=new THREE.Group();const tx=ct('apmS',512,128,(x,w,h)=>{x.fillStyle='#f2f4f6';x.fillRect(0,0,w,h);x.fillStyle='#10202e';x.fillRect(0,30,w,46);x.fillStyle='#d8dde2';for(let i=0;i<w;i+=64)x.fillRect(i,30,4,46);x.fillStyle='#1d6fd0';x.fillRect(0,86,w,10);x.fillStyle='#9aa3ab';x.fillRect(200,24,110,96);x.fillStyle='#10202e';x.fillRect(214,34,36,60);x.fillRect(260,34,36,60);});
  const b=new THREE.Mesh(new THREE.BoxGeometry(11,3.1,2.9),M('apmM',()=>new THREE.MeshStandardMaterial({map:tx,roughness:.3,metalness:.3,emissive:0x111111})));b.position.y=2;g.add(b);
  for(const [e,on] of [[1,lead],[-1,tail]])if(on){const n=new THREE.Mesh(new THREE.SphereGeometry(1.5,16,10,0,Math.PI*2,0,Math.PI/2),M('apmN',()=>new THREE.MeshStandardMaterial({color:0xf2f4f6,roughness:.3,metalness:.3})));n.rotation.z=-e*Math.PI/2;n.scale.set(1,1.4,1);n.position.set(e*5.5,2,0);g.add(n);
    const ws=new THREE.Mesh(new THREE.BoxGeometry(.1,1.1,2.2),M('apmW',()=>new THREE.MeshStandardMaterial({color:0x10202e,roughness:.1,metalness:.5})));ws.position.set(e*6.7,2.4,0);g.add(ws);}
  return g;}
function apmLine(UG,ax,az,bx,bz,y,name){/* shuttle line with stations at both ends + hub in the middle */const len=Math.hypot(bx-ax,bz-az),ang=Math.atan2(bz-az,bx-ax);const grp=new THREE.Group();
  const tm=M('tunM',()=>new THREE.MeshStandardMaterial({color:0x2f7fe0,emissive:0x0a2a5a,roughness:.6,transparent:true,opacity:.5,depthWrite:false,side:THREE.DoubleSide}));
  for(const off of [-3.2,3.2]){const t=new THREE.Mesh(new THREE.CylinderGeometry(3.4,3.4,len,20,1,true),tm);t.rotation.z=Math.PI/2;t.position.set(len/2,y+2.5,off);grp.add(t);const r=new THREE.Mesh(new THREE.BoxGeometry(len,.25,2.2),M('apmTrack',()=>new THREE.MeshStandardMaterial({color:0x6a6f75,roughness:.6})));r.position.set(len/2,y+.4,off);grp.add(r);}
  const stM=glowMat('stM',{color:0xdfe6ec,emissive:0xbfe6ff,roughness:.4},.2,1.0);for(const s of [0,len/2,len]){const st=new THREE.Mesh(new THREE.BoxGeometry(70,8,24),stM);st.position.set(s,y+3.6,0);grp.add(st);
    const pl=new THREE.Mesh(new THREE.BoxGeometry(66,.6,6),M('platM',()=>new THREE.MeshStandardMaterial({color:0x3a3f45,roughness:.7})));pl.position.set(s,y+.8,0);grp.add(pl);
    if(s!==len/2){const sh=new THREE.Mesh(new THREE.BoxGeometry(14,-y,10),M('shaftM',()=>new THREE.MeshStandardMaterial({color:0x9fd0d8,roughness:.1,transparent:true,opacity:.55,depthWrite:false})));sh.position.set(s,y/2,9);grp.add(sh);}}
  const trains=[];for(const off of [-3.2,3.2]){const tr=new THREE.Group();for(let i=0;i<3;i++){const c=apmCar(i===0,i===2);c.position.x=-i*11.6;tr.add(c);}tr.position.set(0,y+.5,off);grp.add(tr);trains.push(tr);}
  grp.position.set(ax,0,az);grp.rotation.y=-ang;UG.add(grp);
  /* move: end -> hub (stop) -> end (stop) and back, the two trains opposite */
  const leg=22,dw=8,cyc=4*(leg+dw);const posAt=t=>{t=((t%cyc)+cyc)%cyc;const seg=Math.floor(t/(leg+dw)),u=t-seg*(leg+dw);const k=u<leg?(1-Math.cos(Math.PI*u/leg))/2:1;const pts=[0,.5,1,.5,0];const a=pts[seg],b=pts[seg+1];return {s:(a+(b-a)*k)*len,dir:b>a?1:-1};};
  return t=>{trains.forEach((tr,i)=>{const p=posAt(t+i*cyc/2);tr.position.x=p.s;tr.rotation.y=p.dir>0?0:Math.PI;});};}
function roadTunnel(g,UG,s,z){/* highway from the city at grade -> ramp down outside the apron -> tunnel under apron/terminal -> rises at the core ring */const y=-11,W=36;
  const rampOut=[s*1900,s*1520],rampIn=[s*620,s*330];
  /* outer ramp, retaining walls and portal (visible) */const rl=Math.abs(rampOut[0]-rampOut[1]),ra=Math.atan2(-y,rl);const rp=new THREE.Mesh(new THREE.PlaneGeometry(rl/Math.cos(ra),W),new THREE.MeshStandardMaterial({map:rt(T.asphalt(),1,1),roughness:.9}));rp.material.map.repeat.set(1,rl/40);
  const rg=new THREE.Group();rg.add(rp);rp.rotation.set(-Math.PI/2,0,0);rg.position.set((rampOut[0]+rampOut[1])/2,y/2,z);rg.rotation.set(0,0,s>0?ra:-ra);g.add(rg);
  for(const w of [-1,1]){const wall=new THREE.Mesh(new THREE.BoxGeometry(rl,12,1.5),MAT.conc());wall.position.set((rampOut[0]+rampOut[1])/2,-5,z+w*(W/2+1));g.add(wall);}
  const portal=new THREE.Mesh(new THREE.BoxGeometry(6,3.5,W+6),MAT.conc());portal.position.set(rampOut[1],-.6,z);g.add(portal);const sg=new THREE.Mesh(new THREE.PlaneGeometry(W,3),glowMat('tsg',{map:ct('tsg',512,64,(x,w,h)=>{x.fillStyle='#1f6b3a';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='bold 40px Arial';x.textAlign='center';x.fillText('✈ AIRPORT · ALL TERMINALS',w/2,46);}),emissive:0xffffff,roughness:.5},.1,.8));sg.material.emissiveMap=sg.material.map;sg.position.set(rampOut[1]+s*3.1,-.6,z);sg.rotation.y=s>0?Math.PI/2:-Math.PI/2;g.add(sg);
  /* tunnel (underground) */const tl=Math.abs(rampOut[1]-rampIn[0]);const tb=new THREE.Mesh(new THREE.BoxGeometry(tl,9,W+2),M('rtun',()=>new THREE.MeshStandardMaterial({color:0xf0a030,emissive:0x3a2000,roughness:.7,transparent:true,opacity:.45,depthWrite:false,side:THREE.DoubleSide})));tb.position.set((rampOut[1]+rampIn[0])/2,y+4.5,z);UG.add(tb);
  const trd=new THREE.Mesh(new THREE.PlaneGeometry(tl,W),M('rtunRoad',()=>new THREE.MeshStandardMaterial({map:rt(T.asphalt(),1,40),roughness:.9})));trd.rotation.set(-Math.PI/2,0,0);trd.position.set((rampOut[1]+rampIn[0])/2,y+.05,z);UG.add(trd);
  for(let x=Math.min(rampOut[1],rampIn[0]);x<Math.max(rampOut[1],rampIn[0]);x+=40){const l=new THREE.Mesh(new THREE.BoxGeometry(6,.3,.6),glowMat('tlite',{color:0xfff3c4,emissive:0xffd27a},1,1.5));l.position.set(x,y+8.8,z);UG.add(l);}
  /* inner ramp up into the core */const il=Math.abs(rampIn[0]-rampIn[1]),ia=Math.atan2(-y,il);const ir=new THREE.Mesh(new THREE.PlaneGeometry(il/Math.cos(ia),W),M('rtunRoad',()=>null));const ig=new THREE.Group();ir.rotation.set(-Math.PI/2,0,0);ig.add(ir);ig.position.set((rampIn[0]+rampIn[1])/2,y/2,z);ig.rotation.set(0,0,s>0?-ia:ia);UG.add(ig);
  const ip=new THREE.Mesh(new THREE.BoxGeometry(4,5,W+6),MAT.conc());ip.position.set(rampIn[1]+s*4,2.5,z);g.add(ip);
  /* at-grade highway to the city */road(g,s*1900,z,s*3600,z,W,.24);}
function underground(g){const UG=new THREE.Group();UG.visible=false;const upd=[];
  upd.push(apmLine(UG,-480,0,480,0,-18,'A'));upd.push(apmLine(UG,0,-640,0,640,-30,'B'));
  /* landside hub: big glowing interchange box under the core */const hub=new THREE.Mesh(new THREE.BoxGeometry(140,40,140),glowMat('hubM',{color:0xe9e3d6,emissive:0xbfe6ff,roughness:.5,transparent:true,opacity:.35,depthWrite:false},.1,.6));hub.position.set(0,-22,0);UG.add(hub);
  /* metro line from Los Liberty + intercity rail station */for(const [z,y,col,name] of [[90,-44,0xd4a843,'metro'],[-90,-44,0xd71f26,'rail']]){const t=new THREE.Mesh(new THREE.CylinderGeometry(6,6,3400,20,1,true),M('mt'+name,()=>new THREE.MeshStandardMaterial({color:col,roughness:.6,transparent:true,opacity:.5,depthWrite:false,side:THREE.DoubleSide})));t.rotation.z=Math.PI/2;t.position.set(1700,y,z);UG.add(t);
    const st=new THREE.Mesh(new THREE.BoxGeometry(220,12,40),glowMat('st'+name,{color:col,emissive:col,roughness:.5},.15,.7));st.position.set(0,y,z);UG.add(st);const sh=new THREE.Mesh(new THREE.BoxGeometry(20,-y-20,20),M('shaftM',()=>null));sh.position.set(0,(y+(-20))/2,z*.6);UG.add(sh);}
  roadTunnel(g,UG,1,-40);roadTunnel(g,UG,-1,-40);
  label(UG,'AIRPORT TRAIN LINE A · T1 ↔ HUB ↔ T2',-240,30,-30,320);label(UG,'AIRPORT TRAIN LINE B · T3 ↔ HUB ↔ T4',40,30,-330,320);label(UG,'LANDSIDE HUB (cars · metro · trains)',0,60,0,300);
  label(UG,'METRO FROM LOS LIBERTY CITY',900,-10,110,300);label(UG,'INTERCITY RAIL STATION',900,-10,-120,260);label(UG,'HIGHWAY TUNNEL → CITY',1100,25,-40,260);label(UG,'HIGHWAY TUNNEL → CITY',-1100,25,-40,260);
  g.add(UG);return {UG,update:t=>upd.forEach(f=>f(t))};}
function setXray(on,UG){UG.visible=on;for(const m of GROUND){m.transparent=on;m.opacity=on?.06:1;m.depthWrite=!on;m.needsUpdate=true;}}

return {build,setNight,setXray};
})();
