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
function gate(g,fx,fz,nx,nz,lk,big,setback){const sb=setback||8,PL=66;const noseX=fx+nx*sb,noseZ=fz+nz*sb;const cx=noseX+nx*33,cz=noseZ+nz*33;if(rnd()>.42)park(lk,big,cx,cz,Math.atan2(nz,-nx));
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
function road(g,x1,z1,x2,z2,w,y){const len=Math.hypot(x2-x1,z2-z1),a=Math.atan2(z2-z1,x2-x1);const rmat=new THREE.MeshStandardMaterial({map:rt(T.asphalt(),1,len/40),roughness:.9});GROUND.push(rmat);const p=fl(new THREE.Mesh(new THREE.PlaneGeometry(w,len),rmat));p.rotation.x=-Math.PI/2;p.rotation.z=-a+Math.PI/2;p.position.set((x1+x2)/2,y||.2,(z1+z2)/2);g.add(p);return p;}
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
/* ---------- Frankfurt-style finger piers running airside (north, -z) from the entrance ---------- */
function fraPiers(g,xs,z0,len,name,livs){const pm=M('pierM',()=>new THREE.MeshStandardMaterial({map:rt(T.curtain('p','#8094a2','#e8ebee'),20,1),roughness:.3,metalness:.4}));const W=34;
  for(const px of xs){box(g,W,18,len,pm,px,9,z0-len/2);box(g,W+4,1.5,len,MAT.white(),px,18.7,z0-len/2);const hd=new THREE.Mesh(new THREE.CylinderGeometry(34,34,20,32),pm);hd.position.set(px,10,z0-len);g.add(hd);
    for(let i=0;i<5;i++){const z=z0-70-i*(len-90)/4;for(const s of [-1,1])gate(g,px+s*W/2,z,s,0,livs[Math.floor(rnd()*livs.length)],rnd()<.2);}}
  /* connector hall along the entrance */const x0=Math.min(...xs)-30,x1=Math.max(...xs)+30;box(g,x1-x0,22,60,M('cwF',()=>new THREE.MeshStandardMaterial({map:rt(T.curtain('f','#5a7282','#d0d6db'),12,2),roughness:.2,metalness:.5})),(x0+x1)/2,11,z0+10);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(150,22),glowMat('sg'+name,{map:ct('sg'+name,512,80,(x,w,h)=>{x.fillStyle='#ffffff';x.fillRect(0,0,w,h);x.fillStyle='#14243e';x.font='bold 50px Arial';x.textAlign='center';x.fillText(name,w/2,58);}),roughness:.5,emissive:0xffffff},.05,.7));sg.material.emissiveMap=sg.material.map;sg.rotation.x=-Math.PI/2;sg.position.set((x0+x1)/2,22.2,z0+10);g.add(sg);}
/* ---------- landside entrance: DXB T3-style arches over a two-level road ---------- */
function logoTex(t,sub){return ct('logo'+t,1024,512,(x,w,h)=>{x.fillStyle='#f6c21a';x.fillRect(0,0,w,h);const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,255,255,.12)');gr.addColorStop(1,'rgba(0,0,0,.08)');x.fillStyle=gr;x.fillRect(0,0,w,h);
  x.font='bold 220px Arial';x.textBaseline='middle';x.fillStyle='#1d4f9a';x.fillText('LL',70,300);const xw=x.measureText('LL').width+70;const cols=['#d71f26','#2a9d8f','#f07d1a','#1d4f9a','#8338ec'];
  x.save();x.translate(xw+95,300);for(let i=0;i<5;i++){x.save();x.rotate(-.78+i*.06);x.fillStyle=cols[i];x.fillRect(-120,-14+i*0,240,22);x.restore();x.save();x.rotate(.78-i*.06);x.fillStyle=cols[4-i];x.fillRect(-120,-12,240,20);x.restore();}x.restore();
  x.fillStyle='#1d4f9a';x.font='bold 200px Arial';x.textAlign='right';x.fillText(t,w-60,300);x.font='bold 54px Arial';x.fillText(sub,w-60,110);});}
function entrance(g,cx,label,sub){const grp=new THREE.Group();const Z0=150,Z1=300,Hb=34,arcL=300;
  const cw=M('entCW',()=>new THREE.MeshStandardMaterial({map:rt(T.curtain('e','#3f6272','#d5dbe0'),14,2),roughness:.15,metalness:.55}));box(grp,arcL+140,Hb,Z1-Z0,cw,0,Hb/2,(Z0+Z1)/2);box(grp,arcL+146,2.5,Z1-Z0+6,MAT.white(),0,Hb+1.2,(Z0+Z1)/2);
  const ribM=M('ribM',()=>new THREE.MeshStandardMaterial({color:0xcfccc4,roughness:.55,metalness:.1}));const lit=glowMat('ribLit',{color:0xffffff,emissive:0xbfe0ff},0,1.6);
  for(let x=-arcL/2;x<=arcL/2;x+=14){const pts=[];for(let i=0;i<=24;i++){const t=i/24*Math.PI/2;pts.push(new THREE.Vector3(0,40*Math.sin(t)+1,Z1+150*Math.cos(t)));}
    const r=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,1.6,8,false),ribM);r.position.x=x;grp.add(r);const up=new THREE.Mesh(new THREE.BoxGeometry(1.2,.4,3),lit);up.position.set(x,.5,Z1+146);grp.add(up);
    const ft=new THREE.Mesh(new THREE.CylinderGeometry(2.4,3,2,10),ribM);ft.position.set(x,1,Z1+150);grp.add(ft);}
  for(const [y,z] of [[40,Z1+3],[34.5,Z1+75],[20,Z1+128]]){const bm=new THREE.Mesh(new THREE.BoxGeometry(arcL,1.4,1.4),ribM);bm.position.set(0,y,z);grp.add(bm);}
  /* yellow sign wall: stands on its own ground beside the arcade, clear of every road and deck */
  const wall=new THREE.Mesh(new THREE.BoxGeometry(110,42,7),[MAT.white(),MAT.white(),S(0xf6c21a,.6),MAT.white(),glowMat('logoM'+label,{map:logoTex(label,sub),emissive:0xffffff,emissiveMap:logoTex(label,sub),roughness:.5},.0,.8),S(0xf6c21a,.6)]);
  wall.position.set(arcL/2+62,21,Z1+154);grp.add(wall);const ret=new THREE.Mesh(new THREE.BoxGeometry(7,42,16),S(0xf6c21a,.6));ret.position.set(arcL/2+113.5,21,Z1+146);grp.add(ret);
  const base=new THREE.Mesh(new THREE.BoxGeometry(118,.6,26),MAT.conc());base.position.set(arcL/2+62,.3,Z1+150);grp.add(base);
  grp.position.x=cx;g.add(grp);}
/* ---------- landside: two-level frontage road, ramps, stops, waiting islands, car park, metro + rail ---------- */
const PEOPLE=[];function person(g,x,y,z){PEOPLE.push([x,y,z]);}
function buildPeople(g){if(!PEOPLE.length)return;const body=new THREE.CylinderGeometry(.25,.3,1.2,8);body.translate(0,.9,0);const head=new THREE.SphereGeometry(.17,8,6);head.translate(0,1.68,0);
  const cols=[0x2b3240,0xc0392b,0x1d4f9a,0xeeeeee,0x6a994e,0xd4a843,0x5a2a8a];const per=Math.ceil(PEOPLE.length/cols.length);const m4=new THREE.Matrix4();
  cols.forEach((c,ci)=>{const arr=PEOPLE.slice(ci*per,(ci+1)*per);if(!arr.length)return;const b=new THREE.InstancedMesh(body,S(c,.8),arr.length),h=new THREE.InstancedMesh(head,S(0xc68e6a,.7),arr.length);arr.forEach(([x,y,z],i)=>{m4.makeTranslation(x,y,z);b.setMatrixAt(i,m4);h.setMatrixAt(i,m4);});g.add(b);g.add(h);});}
/* real vehicle models: the game's cars (instanced) and the Vilnius buses (merged, outside only) */
const VEH={sedanL:[],suvL:[],pickupL:[],taxiL:[],limoL:[],sedanG:[],suvG:[],pickupG:[]};const FAR=[];const CARCOLS=[0x1c1e22,0xf2f2f0,0x8d969e,0x2a4f8a,0xc0392b,0x5b626a,0xd8dde2,0x3a5a2a,0x6b2e1a];
function carAt(kind,x,y,z,ry,col){VEH[kind].push([x,y,z,ry||0,col==null?CARCOLS[Math.floor(rnd()*CARCOLS.length)]:col]);}
function mergeByMaterial(root){root.updateMatrixWorld(true);const buckets=new Map();
  root.traverse(o=>{if(!o.isMesh||!o.visible)return;const mats=Array.isArray(o.material)?o.material:[o.material];let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry;const groups=Array.isArray(o.material)&&g.groups.length?g.groups:[{start:0,count:g.attributes.position.count,materialIndex:0}];
    for(const gr of groups){const m=mats[gr.materialIndex];if(!m||m.visible===false)continue;const sub=new THREE.BufferGeometry();for(const k of ['position','normal','uv']){const at=g.attributes[k];if(!at){if(k==='uv')sub.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(gr.count*2),2));continue;}
        sub.setAttribute(k,new THREE.BufferAttribute(at.array.slice(gr.start*at.itemSize,(gr.start+gr.count)*at.itemSize),at.itemSize));}if(!sub.attributes.normal)sub.computeVertexNormals();sub.applyMatrix4(o.matrixWorld);flipIfMirrored(sub,o.matrixWorld);
      if(!buckets.has(m.uuid))buckets.set(m.uuid,{m,g:[]});buckets.get(m.uuid).g.push(sub);}});
  const out=[];for(const {m,g} of buckets.values())out.push([THREE.BufferGeometryUtils.mergeBufferGeometries(g),m]);return out;}
const BUSC={};function busModel(kind){if(BUSC[kind])return BUSC[kind];BUS.OPT.lite=true;const b=kind==='coach'?BUS.bendy():BUS.bus12();return BUSC[kind]=mergeByMaterial(b);}
function vehicle(g,kind,x,y,z,ry){if(kind==='bus'||kind==='coach'){const grp=new THREE.Group();for(const [geo,m] of busModel(kind))grp.add(new THREE.Mesh(geo,m));grp.position.set(x,y,z);grp.rotation.y=ry||0;g.add(grp);return grp;}
  if(kind==='car'){const r=rnd();carAt(r<.55?'sedanL':r<.85?'suvL':'pickupL',x,y,z,ry);return;}carAt(kind+'L',x,y,z,ry,0xffffff);}
function buildVehicles(g){const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),c=new THREE.Color(),Y=new THREE.Vector3(0,1,0);for(const k in VEH){const arr=VEH[k];if(!arr.length)continue;const im=new THREE.InstancedMesh(CARS.geo(k.slice(0,-1),true),CARS.MAT,arr.length);
    arr.forEach(([x,y,z,ry,col],i)=>{q.setFromAxisAngle(Y,ry);m4.compose(new THREE.Vector3(x,y,z),q,new THREE.Vector3(1,1,1));im.setMatrixAt(i,m4);im.setColorAt(i,c.set(col));});g.add(im);if(k.endsWith('G'))FAR.push([im,new THREE.Vector3(2370,8,305),700]);}}
function cull(cam){for(const [o,c,d] of FAR){const w=o.parent?o.parent.localToWorld(c.clone()):c;o.visible=cam.position.distanceTo(w)<d;}}
function shelter(g,x,y,z,len,signTxt,col){const st=MAT.steel();for(const dx of [-len/2,len/2])for(const dz of [-.9,.9]){const p=new THREE.Mesh(new THREE.BoxGeometry(.15,3,.15),st);p.position.set(x+dx,y+1.5,z+dz);g.add(p);}
  const rf=new THREE.Mesh(new THREE.BoxGeometry(len+1,.2,2.6),MAT.white());rf.position.set(x,y+3.05,z);g.add(rf);const bn=new THREE.Mesh(new THREE.BoxGeometry(len*.7,.1,.5),S(0x6b4a30,.7));bn.position.set(x,y+.5,z);g.add(bn);
  const sg=new THREE.Mesh(new THREE.BoxGeometry(3.4,.9,.12),glowMat('stop'+signTxt,{map:ct('stop'+signTxt,256,64,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 36px Arial';c.textAlign='center';c.fillText(signTxt,w/2,46);}),emissive:0xffffff,roughness:.5},.2,.9));sg.material.emissiveMap=sg.material.map;sg.position.set(x,y+3.7,z);g.add(sg);
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,3.4,8),st);pole.position.set(x+len/2+1.5,y+1.7,z);g.add(pole);const ps=new THREE.Mesh(new THREE.BoxGeometry(.9,.9,.08),sg.material);ps.position.set(x+len/2+1.5,y+3.2,z);g.add(ps);}
function zebra(g,x,y,z1,z2){const n=Math.floor(Math.abs(z2-z1)/1.2);for(let i=0;i<n;i++){const p=new THREE.Mesh(new THREE.PlaneGeometry(4,.6),M('zebra',()=>{const m=new THREE.MeshStandardMaterial({color:0xf2f2f0,roughness:.8});GROUND.push(m);return m;}));p.rotation.x=-Math.PI/2;p.position.set(x,y+.02,Math.min(z1,z2)+.6+i*1.2);g.add(p);}}
/* ---------- multi-storey car parks (levels, scissor ramps, spiral ramp, cars on every floor) ---------- */
function carInst(x,y,z,ry){const r=rnd();carAt(r<.6?'sedanG':r<.88?'suvG':'pickupG',x,y,z,ry);}
const LVLCOL=['#2a9d5a','#1d6fd0','#e0a11b','#c0392b','#8338ec','#178a8a','#555'];
function levelSign(g,txt,col,x,y,z,ry){const m=glowMat('lv'+txt,{map:ct('lv'+txt,128,128,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 70px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,w/2,h/2+4);}),emissive:0xffffff,roughness:.5},.15,.9);m.emissiveMap=m.map;const p=new THREE.Mesh(new THREE.PlaneGeometry(3.2,3.2),m);p.position.set(x,y,z);p.rotation.y=ry||0;g.add(p);}
function helix(g,cx,cz,r,levels,h,startA){const M2=MAT.conc();const segs=40;for(let k=0;k<levels;k++)for(let i=0;i<segs;i++){const a0=startA+i/segs*Math.PI*2,a1=startA+(i+1)/segs*Math.PI*2;const y0=k*h+i/segs*h,y1=k*h+(i+1)/segs*h;
    const x0=cx+Math.cos(a0)*r,z0=cz+Math.sin(a0)*r,x1=cx+Math.cos(a1)*r,z1=cz+Math.sin(a1)*r;const len=Math.hypot(x1-x0,z1-z0),d=fl(new THREE.Mesh(new THREE.BoxGeometry(len+.3,.45,8),M2));d.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);d.rotation.order='YXZ';d.rotation.y=-Math.atan2(z1-z0,x1-x0);d.rotation.z=Math.atan2(y1-y0,len);g.add(d);
    const w=new THREE.Mesh(new THREE.BoxGeometry(len+.3,1.1,.35),MAT.white());w.position.set(cx+Math.cos((a0+a1)/2)*(r+4),(y0+y1)/2+.6,cz+Math.sin((a0+a1)/2)*(r+4));w.rotation.order='YXZ';w.rotation.y=-Math.atan2(z1-z0,x1-x0);w.rotation.z=Math.atan2(y1-y0,len);g.add(w);}
  const core=new THREE.Mesh(new THREE.CylinderGeometry(r-4.2,r-4.2,levels*h+2,24),M2);core.position.set(cx,(levels*h+2)/2,cz);g.add(core);}
function garage(g,x0,x1,z0,z1,levels,name,entryZ){const H=3.4,W=x1-x0,D=z1-z0;const slab=M('gSlab',()=>new THREE.MeshStandardMaterial({map:rt(ct('bays',256,256,(x,w,h)=>{x.fillStyle='#8f8c86';x.fillRect(0,0,w,h);x.fillStyle='#f2f2ee';for(let i=0;i<w;i+=21){x.fillRect(i,0,2,70);x.fillRect(i,186,2,70);}x.fillStyle='#6d6a64';x.fillRect(0,92,w,72);x.fillStyle='#f2f2ee';for(let i=0;i<w;i+=40)x.fillRect(i,126,20,3);},true),W/25,D/16),roughness:.85}));
  const conc=MAT.conc();const band=[z1-24,z1-6];/* scissor ramp band along the far side */const rx0=x0+26,rx1=x0+26+86;
  for(let k=0;k<=levels;k++){const y=k*H;
    if(k>0){/* slab with an opening where the ramps pass */const main=fl(new THREE.Mesh(new THREE.BoxGeometry(W,.45,band[0]-z0),slab));main.position.set((x0+x1)/2,y-.22,(z0+band[0])/2);g.add(main);
      const edge=fl(new THREE.Mesh(new THREE.BoxGeometry(W,.45,z1-band[1]),conc));edge.position.set((x0+x1)/2,y-.22,(band[1]+z1)/2);g.add(edge);
      for(const [a,b] of [[x0,rx0],[rx1,x1]]){const l=fl(new THREE.Mesh(new THREE.BoxGeometry(b-a,.45,band[1]-band[0]),conc));l.position.set((a+b)/2,y-.22,(band[0]+band[1])/2);g.add(l);}}
    else{const gfl=new THREE.Mesh(new THREE.PlaneGeometry(W,D),slab);gfl.rotation.x=-Math.PI/2;gfl.position.set((x0+x1)/2,.08,(z0+z1)/2);g.add(gfl);}
    /* low parapet walls: open-sided floors */if(k>0)for(const [px,pz,pw,pd] of [[(x0+x1)/2,z0,W,.4],[(x0+x1)/2,z1,W,.4],[x0,(z0+z1)/2,.4,D],[x1,(z0+z1)/2,.4,D]]){const p=new THREE.Mesh(new THREE.BoxGeometry(pw,1.1,pd),conc);p.position.set(px,y+.55,pz);g.add(p);const st=new THREE.Mesh(new THREE.BoxGeometry(pw+(pw>1?0:.05),.35,pd+(pd>1?0:.05)),S(new THREE.Color(LVLCOL[k%7]).getHex(),.5));st.position.set(px,y+1.2,pz);g.add(st);}
    /* parked cars in double rows */const fill=k===levels?.15:.33;for(let rz=z0+6;rz<band[0]-12;rz+=16)for(let cx=x0+4;cx<x1-3;cx+=2.6){for(const dz of [2.3,13.7]){if(rnd()>fill)continue;carInst(cx,y+.02,rz+dz,Math.PI/2);}}
    if(k<levels){/* level signs on the facade, every level */levelSign(g,'P'+(k+1),LVLCOL[k%7],x0-.3,y+2.2,z0+20,-Math.PI/2);levelSign(g,'P'+(k+1),LVLCOL[k%7],(x0+x1)/2,y+2.2,z0-.3,Math.PI);}
    if(k<levels){/* scissor ramp up to the next level */const up=k%2===0;const len=rx1-rx0,a=Math.atan2(H,len);const r=fl(new THREE.Mesh(new THREE.BoxGeometry(len/Math.cos(a),.45,band[1]-band[0]-1),conc));r.position.set((rx0+rx1)/2,y+H/2-.1,(band[0]+band[1])/2);r.rotation.z=up?a:-a;g.add(r);}}
  for(let x=x0+8;x<x1;x+=16)for(let z=z0+8;z<z1;z+=16){if(z>band[0]-2&&z<band[1]+2&&x>rx0-2&&x<rx1+2)continue;const c=new THREE.Mesh(new THREE.BoxGeometry(.7,levels*H,.7),conc);c.position.set(x,levels*H/2,z);g.add(c);}
  /* stair + lift towers */for(const [sx,sz] of [[x0-5,z0+5],[x1+5,z1-5]]){const t=new THREE.Mesh(new THREE.BoxGeometry(9,levels*H+5,9),MAT.glassT());t.position.set(sx,(levels*H+5)/2,sz);g.add(t);const tc=new THREE.Mesh(new THREE.BoxGeometry(9.4,1,9.4),MAT.white());tc.position.set(sx,levels*H+5.5,sz);g.add(tc);}
  /* spiral exit ramp on the outer corner */helix(g,x1+22,z0+22,15,levels,H,Math.PI);
  /* rooftop lights */for(let x=x0+20;x<x1;x+=50)for(let z=z0+20;z<band[0];z+=50){const p=new THREE.Mesh(new THREE.CylinderGeometry(.12,.15,8,6),MAT.steel());p.position.set(x,levels*H+4,z);g.add(p);const l=new THREE.Mesh(new THREE.BoxGeometry(1.6,.3,.5),glowMat('lotL',{color:0xffffff,emissive:0xfff3c4},.1,1.8));l.position.set(x,levels*H+8,z);g.add(l);}
  /* entry/exit barriers + ticket booth */const ex=(x0+x1)/2;for(const dx of [-8,8]){const bar=new THREE.Mesh(new THREE.BoxGeometry(5,.15,.15),M('barrier',()=>new THREE.MeshStandardMaterial({map:ct('barT',64,8,(c,w,h)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#fff':'#d71f26';c.fillRect(i*8,0,8,h);}})})));bar.position.set(ex+dx,1.1,entryZ);g.add(bar);
    const bx=new THREE.Mesh(new THREE.BoxGeometry(.6,1.2,.6),S(0xf2c21b,.5));bx.position.set(ex+dx-2.8,.6,entryZ);g.add(bx);}const bt=new THREE.Mesh(new THREE.BoxGeometry(3,3,3),MAT.glassT());bt.position.set(ex,1.5,entryZ);g.add(bt);
  const sg=new THREE.Mesh(new THREE.BoxGeometry(46,6,.6),glowMat('gs'+name,{map:ct('gs'+name,512,64,(c,w,h)=>{c.fillStyle='#1d4f9a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 36px Arial';c.textAlign='center';c.fillText('P  '+name,w/2,44);}),emissive:0xffffff,roughness:.5},.15,.9));sg.material.emissiveMap=sg.material.map;sg.position.set(ex,levels*H+3,entryZ<(z0+z1)/2?z0-1:z1+1);g.add(sg);}
function ovalGarage(g,cx,cz,rx,rz,levels,name){const H=3.4;const ring=new THREE.Shape();ring.absellipse(0,0,rx,rz,0,Math.PI*2,false,0);const hole=new THREE.Path();hole.absellipse(0,0,rx*.55,rz*.42,0,Math.PI*2,true,0);ring.holes.push(hole);
  const sg=new THREE.ExtrudeGeometry(ring,{depth:.45,bevelEnabled:false,curveSegments:48});sg.rotateX(-Math.PI/2);const uv=sg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/25,uv.getY(i)/16);
  const slab=M('gSlab',()=>null),brick=M('ovM2',()=>new THREE.MeshStandardMaterial({map:rt(T.brick(),30,.4),roughness:.9}));
  for(let k=0;k<=levels;k++){const y=k*H;if(k>0){const s=new THREE.Mesh(sg,slab);s.position.set(cx,y-.45,cz);g.add(s);}
    if(k>0){const w=new THREE.Mesh(new THREE.CylinderGeometry(1,1,1.2,64,1,true),brick);w.scale.set(rx,1,rz);w.position.set(cx,y+.6,cz);w.material.side=THREE.DoubleSide;g.add(w);}
    const fill=k===levels?.3:.6;for(const rr of [.93,.66])for(let i=0;i<Math.floor(2*Math.PI*rx*rr/2.8);i++){if(rnd()>fill)continue;const a=i/Math.floor(2*Math.PI*rx*rr/2.8)*Math.PI*2;carInst(cx+Math.cos(a)*rx*rr,y+.02,cz+Math.sin(a)*rz*(rr+.02),-a);}
    if(k<levels)levelSign(g,'P'+(k+1),LVLCOL[k%7],cx,y+2.2,cz+rz+.4,0);}
  for(let i=0;i<36;i++){const a=i/36*Math.PI*2;for(const rr of [.97,.6]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.45,.45,levels*H,8),MAT.conc());c.position.set(cx+Math.cos(a)*rx*rr,levels*H/2,cz+Math.sin(a)*rz*rr);g.add(c);}}
  helix(g,cx,cz,Math.min(rx*.5,rz*.38)-4,levels,H,0);const sgn=new THREE.Mesh(new THREE.BoxGeometry(40,6,.6),glowMat('gs'+name,{map:ct('gs'+name,512,64,(c,w,h)=>{c.fillStyle='#1d4f9a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 36px Arial';c.textAlign='center';c.fillText('P  '+name,w/2,44);}),emissive:0xffffff,roughness:.5},.15,.9));sgn.material.emissiveMap=sgn.material.map;sgn.position.set(cx,levels*H+3,cz-rz-1);sgn.rotation.y=Math.PI;g.add(sgn);}

function walkway(g,x,za,zb,ya,yb){/* covered pedestrian bridge: deck, glass sides, white roof, pillars, stairs at the ends */const len=zb-za,grp=new THREE.Group();const a=Math.atan2(yb-ya,len);const L2=Math.hypot(len,yb-ya);
  const deck=fl(new THREE.Mesh(new THREE.BoxGeometry(6,.5,L2),MAT.conc()));grp.add(deck);for(const s of [-1,1]){const gl=new THREE.Mesh(new THREE.BoxGeometry(.15,2.6,L2),M('wwG',()=>new THREE.MeshStandardMaterial({color:0xcfe6ee,roughness:.05,transparent:true,opacity:.35,depthWrite:false})));gl.position.set(s*3,1.5,0);grp.add(gl);const rl=new THREE.Mesh(new THREE.BoxGeometry(.25,.25,L2),MAT.steel());rl.position.set(s*3,1.1,0);grp.add(rl);}
  const rf=new THREE.Mesh(new THREE.BoxGeometry(7.4,.35,L2),MAT.white());rf.position.y=3;grp.add(rf);for(let t=-L2/2;t<=L2/2;t+=10){for(const s of [-1,1]){const f=new THREE.Mesh(new THREE.BoxGeometry(.2,2.8,.2),MAT.white());f.position.set(s*3.5,1.6,t);grp.add(f);}}
  grp.position.set(x,(ya+yb)/2+.25,(za+zb)/2);grp.rotation.x=-a;g.add(grp);for(let z=za+20;z<zb-10;z+=30){if(z>478&&z<522)continue;if(x===0&&Math.abs(z-640)>40&&Math.abs(z-640)<80)continue;const yy=ya+(yb-ya)*(z-za)/len;const p=new THREE.Mesh(new THREE.CylinderGeometry(.8,.9,yy,10),MAT.conc());p.position.set(x,yy/2,z);g.add(p);}}
function landside(g,entr){const X0=-1640,X1=1600,Z1=300,DY=9.75;
  /* lower level = DEPARTURES (ground) */road(g,X0,Z1+52,X1,Z1+52,52,.25);road(g,X0,Z1+52,-2150,Z1+52,52,.25);road(g,X1,Z1+52,2150,Z1+52,52,.25);
  box(g,X1-X0,.35,22,M('curbM',()=>new THREE.MeshStandardMaterial({map:rt(T.concrete(),60,2),roughness:.8})),(X0+X1)/2,.18,Z1+11);
  /* upper deck = ARRIVALS, with an outer lane that leads to the ramps */const deck=fl(new THREE.Mesh(new THREE.BoxGeometry(X1-X0,1.4,120),MAT.conc()));deck.position.set((X0+X1)/2,DY-.75,Z1+60);g.add(deck);
  for(let x=X0+10;x<=X1;x+=32)for(const z of [Z1+14,Z1+76,Z1+112]){const c=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.1,DY-1.4,10),MAT.conc());c.position.set(x,(DY-1.4)/2,z);g.add(c);}
  const up=road(g,X0,Z1+52,X1,Z1+52,52,DY);const up2=road(g,X0,Z1+102,X1,Z1+102,36,DY);box(g,X1-X0,.35,22,M('curbM',()=>null),(X0+X1)/2,DY+.18,Z1+11);
  const rail=new THREE.Mesh(new THREE.BoxGeometry(X1-X0,1.1,.4),MAT.white());rail.position.set((X0+X1)/2,DY+.6,Z1+120);g.add(rail);
  /* the road hills: ramps at both ends of the arrivals deck, down to the perimeter road */
  for(const s of [-1,1]){const xe=s<0?X0:X1,xg=xe+s*330,len=330,a=Math.atan2(DY,len);const grp=new THREE.Group();const rp=new THREE.Mesh(new THREE.PlaneGeometry(36,len/Math.cos(a)),new THREE.MeshStandardMaterial({map:rt(T.asphalt(),1,1),roughness:.9}));rp.material.map.repeat.set(1,len/40);
    rp.rotation.set(-Math.PI/2,0,Math.PI/2);rp.position.y=.02;grp.add(rp);const slab=fl(new THREE.Mesh(new THREE.BoxGeometry(len/Math.cos(a),1.2,37),MAT.conc()));slab.position.y=-.7;grp.add(slab);for(const w of [-19,19]){const pw=new THREE.Mesh(new THREE.BoxGeometry(len/Math.cos(a),1.1,.5),MAT.white());pw.position.set(0,.55,w);grp.add(pw);}
    grp.position.set((xe+xg)/2,DY/2,Z1+102);grp.rotation.z=s<0?a:-a;g.add(grp);for(let k=1;k<6;k++){const xx=xe+s*k*55,h=DY*(1-k*55/len);const c=new THREE.Mesh(new THREE.BoxGeometry(2,h,30),MAT.conc());c.position.set(xx,h/2-.6,Z1+102);if(h>1)g.add(c);}
    road(g,xg,Z1+102,s*2150,Z1+102,36,.24);const sg=new THREE.Mesh(new THREE.PlaneGeometry(30,3.4),glowMat('lvlA2',{map:ct('lvlA2',512,64,(c,w,h)=>{c.fillStyle='#1f6b3a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 40px Arial';c.textAlign='center';c.fillText('↗  ARRIVALS  ·  PICK-UP',w/2,46);}),emissive:0xffffff,roughness:.5},.15,.9));sg.material.emissiveMap=sg.material.map;sg.position.set(xg-s*10,6.5,Z1+102);sg.rotation.y=s<0?-Math.PI/2:Math.PI/2;g.add(sg);
    const gp=new THREE.Mesh(new THREE.BoxGeometry(1,8,.4),MAT.steel());gp.position.set(xg-s*10,3,Z1+86);g.add(gp);const gp2=gp.clone();gp2.position.z=Z1+118;g.add(gp2);}
  /* level signs + islands with stops and people, for every entrance */
  for(const cx of entr){for(const [y,lbl] of [[.25,'D'],[DY,'A']]){
      for(const x of [cx-90,cx+90]){const sg=new THREE.Mesh(new THREE.PlaneGeometry(26,3.2),glowMat('lvl'+lbl,{map:ct('lvl'+lbl,512,64,(c,w,h)=>{c.fillStyle=lbl==='D'?'#14243e':'#1f6b3a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 42px Arial';c.textAlign='center';c.fillText(lbl==='D'?'✈  DEPARTURES  ↗':'✈  ARRIVALS  ↘',w/2,48);}),emissive:0xffffff,roughness:.5},.15,.9));sg.material.emissiveMap=sg.material.map;sg.position.set(x,y+(lbl==='D'?6.6:6),Z1+24);g.add(sg);}
      /* waiting island in the middle of the road */const isl=new THREE.Mesh(new THREE.BoxGeometry(240,.35,7),M('islM',()=>new THREE.MeshStandardMaterial({map:rt(T.concrete(),30,1),roughness:.8,color:0xe0dcd4})));isl.position.set(cx,y+.18,Z1+46);g.add(fl(isl));
      const kerb=new THREE.Mesh(new THREE.BoxGeometry(240,.36,.3),S(0xf2c21b,.6));kerb.position.set(cx,y+.18,Z1+42.4);g.add(kerb);
      if(lbl==='A'){shelter(g,cx-80,y+.35,Z1+46,14,'TAXI','#f2c21b');shelter(g,cx-20,y+.35,Z1+46,18,'BUS','#d71f26');shelter(g,cx+40,y+.35,Z1+46,14,'HOTEL SHUTTLE','#1d4f9a');shelter(g,cx+95,y+.35,Z1+46,12,'LIMO','#111111');
        for(let i=0;i<7;i++)vehicle(g,'taxi',cx-110+i*6.5,y,Z1+52.5,0);vehicle(g,'bus',cx-14,y,Z1+52.5,Math.PI);vehicle(g,'coach',cx+46,y,Z1+52.5,Math.PI);vehicle(g,'limo',cx+95,y,Z1+52.5,0);for(let i=0;i<5;i++)vehicle(g,'car',cx-100+i*45,y,Z1+66+(i%2)*4,0);}
      else{shelter(g,cx-60,y+.35,Z1+46,16,'BUS','#d71f26');shelter(g,cx+30,y+.35,Z1+46,14,'TAXI DROP','#f2c21b');for(let i=0;i<8;i++)vehicle(g,i%3?'car':'taxi',cx-110+i*28,y,Z1+29+(i%2)*3.2,0);vehicle(g,'bus',cx-54,y,Z1+52.5,Math.PI);}
      for(const zx of [cx-118,cx+118])zebra(g,zx,y+.27,Z1+22,Z1+42.4);
      for(let i=0;i<26;i++)person(g,cx-110+rnd()*220,y+.36,i<14?Z1+4+rnd()*15:Z1+44+rnd()*3.4);}}
  /* perimeter road with sidewalks, roundabout, highway to the city */road(g,0,640,0,OPTS.highway||4200,40,.24);const rb=new THREE.Mesh(new THREE.RingGeometry(45,75,48),M('ringM',()=>{const m=new THREE.MeshStandardMaterial({color:0x34373a,roughness:.9});GROUND.push(m);return m;}));rb.rotation.x=-Math.PI/2;rb.position.set(0,.26,640);g.add(rb);
  road(g,-2150,500,2150,500,30,.22);road(g,0,500,0,565,30,.23);for(const s of [-1,1])road(g,s*2150,326,s*2150,515,30,.23);
  const swM=M('swM',()=>{const m=new THREE.MeshStandardMaterial({map:rt(T.concrete(),300,1),roughness:.85,color:0xd8d2c6});GROUND.push(m);return m;});for(const z of [481,519]){const sw=new THREE.Mesh(new THREE.BoxGeometry(4300,.3,8),swM);sw.position.set(0,.15,z);g.add(sw);}
  for(const x of [-1250,-600,600,1250]){shelter(g,x,.3,525,12,'BUS','#d71f26');vehicle(g,'bus',x-6,.2,507,0);for(let i=0;i<5;i++)person(g,x-5+rnd()*10,.3,523+rnd()*3);}
  for(const x of [-900,900]){shelter(g,x,.3,525,10,'TAXI','#f2c21b');for(let i=0;i<4;i++)vehicle(g,'taxi',x+8+i*6,.2,493,0);}
  /* multi-storey car parks, off to the east side (not in front of the roads) */
  road(g,2150,500,2700,500,30,.22);garage(g,2290,2450,240,370,4,'MULTI-STOREY',370);road(g,2370,370,2370,500,14,.23);
  for(let i=0;i<8;i++)vehicle(g,'car',2190+i*55,.2,493+(i%2)*14,0);
  const ht=M('hotM',()=>new THREE.MeshStandardMaterial({map:rt(T.curtain('h','#2c3e50','#c9d1d8'),6,8),roughness:.2,metalness:.5}));box(g,90,90,36,ht,380,45,640);box(g,92,2,38,MAT.white(),380,91,640);
  /* metro: elevated line with gold stations + footbridges to arrivals; intercity rail station behind it */
  const gd=M('gdM',()=>new THREE.MeshStandardMaterial({color:0xd4a843,roughness:.3,metalness:.85,side:THREE.DoubleSide}));const via=new THREE.Mesh(new THREE.BoxGeometry(4800,2,10),MAT.conc());via.position.set(0,14,790);g.add(via);for(let x=-2400;x<=2400;x+=40){const p=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.4,13,10),MAT.conc());p.position.set(x,6.5,790);g.add(p);}
  for(const x of [-1250,0,1250]){const sh=new THREE.Mesh(new THREE.CylinderGeometry(12,12,110,28,1,true,0,Math.PI),gd);sh.rotation.set(0,0,Math.PI/2);sh.scale.set(.8,1,1);sh.position.set(x,15,790);g.add(sh);const pl=fl(new THREE.Mesh(new THREE.BoxGeometry(100,1,22),MAT.conc()));pl.position.set(x,14.6,790);g.add(pl);
    walkway(g,x,Z1+120,778,DY,14.6);
    const ms=new THREE.Mesh(new THREE.CircleGeometry(2.4,24),new THREE.MeshBasicMaterial({map:ct('mlogoA',128,128,(c,w,h)=>{c.fillStyle='#d32027';c.beginPath();c.arc(64,64,62,0,7);c.fill();c.fillStyle='#fff';c.font='bold 84px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('M',64,70);}),side:THREE.DoubleSide}));ms.position.set(x+58,24,790);g.add(ms);}
  const rv=new THREE.Mesh(new THREE.BoxGeometry(4800,2,14),MAT.conc());rv.position.set(0,14,880);g.add(rv);for(let x=-2400;x<=2400;x+=40){const p=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.6,13,10),MAT.conc());p.position.set(x,6.5,880);g.add(p);}
  const rs=fl(new THREE.Mesh(new THREE.BoxGeometry(260,2,36),MAT.conc()));rs.position.set(0,14.5,880);g.add(rs);const rc=new THREE.Mesh(new THREE.BoxGeometry(260,1,40),S(0xd71f26,.5));rc.position.set(0,24,880);g.add(rc);for(let x=-120;x<=120;x+=30)for(const z of [866,894]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,9,8),MAT.steel());c.position.set(x,19.5,z);g.add(c);}
  const rsg=new THREE.Mesh(new THREE.BoxGeometry(90,6,.6),glowMat('rsg',{map:ct('rsg',512,64,(c,w,h)=>{c.fillStyle='#d71f26';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 38px Arial';c.textAlign='center';c.fillText('LLX AIRPORT · INTERCITY RAIL',w/2,45);}),emissive:0xffffff,roughness:.5},.15,.9));rsg.material.emissiveMap=rsg.material.map;rsg.position.set(0,28,900);rsg.rotation.y=Math.PI;g.add(rsg);
  for(let i=0;i<7;i++){const c=new THREE.Mesh(new THREE.BoxGeometry(24,4.2,3.2),M('icT',()=>new THREE.MeshStandardMaterial({color:0xd9dde1,roughness:.4,metalness:.4})));c.position.set(-80+i*25,17.6,876);g.add(c);const s=new THREE.Mesh(new THREE.BoxGeometry(24,.5,3.25),S(0xb3221c,.5));s.position.set(-80+i*25,16.3,876);g.add(s);}
  walkway(g,0,802,862,14.6,14.6);
  for(let i=0;i<40;i++)person(g,-100+rnd()*200,15.1,884+rnd()*8);for(const x of [-1250,0,1250])for(let i=0;i<15;i++)person(g,x-45+rnd()*90,15.1,783+rnd()*14);
  buildVehicles(g);buildPeople(g);}

/* ---------- performance: merge everything that never moves into a few big meshes per material, in 700 m chunks ---------- */
function flipIfMirrored(g,m4){if(m4.determinant()>=0)return;for(const k of Object.keys(g.attributes)){const a=g.attributes[k],n=a.itemSize,arr=a.array;for(let t=0;t<a.count;t+=3)for(let c=0;c<n;c++){const i1=(t+1)*n+c,i2=(t+2)*n+c,tmp=arr[i1];arr[i1]=arr[i2];arr[i2]=tmp;}}}
function mergeStatic(root,keep){const CH=700,buckets=new Map(),dead=[];const KEEP=new Set(keep);FLOORS.forEach(f=>KEEP.add(f));root.updateMatrixWorld(true);const tmp=new THREE.Vector3();
  const visit=o=>{if(KEEP.has(o))return;if(o.isMesh&&!o.isInstancedMesh&&o.visible&&o.geometry&&o.geometry.attributes.position){const mats=Array.isArray(o.material)?o.material:[o.material];let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry;
      const groups=Array.isArray(o.material)&&g.groups.length?g.groups:[{start:0,count:g.attributes.position.count,materialIndex:0}];if(!g.boundingSphere)g.computeBoundingSphere();tmp.copy(g.boundingSphere.center).applyMatrix4(o.matrixWorld);const ck=Math.floor(tmp.x/CH)+'_'+Math.floor(tmp.z/CH);
      for(const gr of groups){const m=mats[gr.materialIndex];if(!m||m.visible===false)continue;const sub=new THREE.BufferGeometry();for(const k of ['position','normal','uv']){const at=g.attributes[k];if(!at){if(k==='uv')sub.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(gr.count*2),2));continue;}sub.setAttribute(k,new THREE.BufferAttribute(at.array.slice(gr.start*at.itemSize,(gr.start+gr.count)*at.itemSize),at.itemSize));}
        if(!sub.attributes.normal)sub.computeVertexNormals();sub.applyMatrix4(o.matrixWorld);flipIfMirrored(sub,o.matrixWorld);const key=m.uuid+'|'+ck;if(!buckets.has(key))buckets.set(key,{m,g:[]});buckets.get(key).g.push(sub);}dead.push(o);}
    for(const c of o.children.slice())visit(c);};visit(root);
  for(const o of dead)o.parent&&o.parent.remove(o);let n=0;for(const {m,g} of buckets.values()){const mg=THREE.BufferGeometryUtils.mergeBufferGeometries(g);if(!mg)continue;mg.computeBoundingSphere();root.add(new THREE.Mesh(mg,m));n++;}
  root.userData.merged={from:dead.length,to:n};}
/* ---------- build everything ---------- */
let OPTS={};function build(opt){OPTS=opt||{};const g=new THREE.Group();SEED=7;
  {/* grass everywhere, tarmac airside */if(OPTS.grass!==false){const gr=new THREE.Mesh(new THREE.PlaneGeometry(16000,12000),M('grassS',()=>{const m=new THREE.MeshStandardMaterial({map:rt(T.grass(),400,300),roughness:1});GROUND.push(m);return m;}));gr.rotation.x=-Math.PI/2;gr.position.set(0,0,-600);g.add(fl(gr));}
   const tm=new THREE.Mesh(new THREE.PlaneGeometry(5900,2900),M('tarmacS',()=>{const m=new THREE.MeshStandardMaterial({map:rt(T.tarmac(),197,120),roughness:.95});GROUND.push(m);return m;}));tm.rotation.x=-Math.PI/2;tm.position.set(-50,.02,-1250);g.add(fl(tm));
   const ap=new THREE.Mesh(new THREE.PlaneGeometry(3800,1080),MAT.apron());ap.rotation.x=-Math.PI/2;ap.position.set(-100,.05,-370);g.add(fl(ap));
   const ls=new THREE.Mesh(new THREE.PlaneGeometry(4600,700),M('landM',()=>{const m=new THREE.MeshStandardMaterial({map:rt(T.concrete(),150,25),roughness:.9,color:0xd8d4cc});GROUND.push(m);return m;}));ls.rotation.x=-Math.PI/2;ls.position.set(-50,.03,520);g.add(fl(ls));}
  const yl=M('ylane',()=>{const m=new THREE.MeshStandardMaterial({color:0xf2c21b,roughness:.7});GROUND.push(m);return m;});const lane=(x1,z1,x2,z2)=>{const len=Math.hypot(x2-x1,z2-z1),a=Math.atan2(z2-z1,x2-x1);const p=new THREE.Mesh(new THREE.PlaneGeometry(len,.8),yl);p.rotation.set(-Math.PI/2,0,-a);p.position.set((x1+x2)/2,.09,(z1+z2)/2);g.add(p);};
  lane(-1980,-860,1780,-860);for(const x of [-1900,-1400,-950,-25,895,1700])lane(x,120,x,-860);
  /* terminals behind the entrance: T1 + T2 international (Frankfurt piers), T3 + T4 national airline (Dubai concourses) */
  const intl=['blue','green','orange','navy','teal','purple','yellow','red'];
  fraPiers(g,[-1650,-1150],150,680,'TERMINAL 1',intl);fraPiers(g,[-700,-200],150,680,'TERMINAL 2',intl);
  dxbConcourse(g,450,-330,880,9,'TERMINAL 3',[0,-1],0);dxbConcourse(g,1350,-330,880,9,'TERMINAL 4',[0,-1],0);
  /* the landside entrance building with arches, one per terminal */entrance(g,-1400,'T1','TERMINAL 1');entrance(g,-450,'T2','TERMINAL 2');entrance(g,450,'T3','TERMINAL 3');entrance(g,1350,'T4','TERMINAL 4');
  /* link between the entrance buildings */box(g,3700,20,120,M('cwF',()=>null),-25,10,180);
  const tw=tower(g,0,-420);
  landside(g,[-1400,-450,450,1350]);
  /* 6 runways, all on the far (north) side so the city side stays open */const L=4200,RZ=[-1150,-1500,-1850,-2200];RZ.forEach((z,i)=>runway(g,z,L,['09L','09R','08L','08R'][i],['27R','27L','26R','26L'][i]));
  g.children.forEach(o=>{});for(const z of [-980,-1325,-1675,-2025,-2375])taxiway(g,-2150,z,2050,z,28);for(const x of [-2100,-1300,-500,300,1100,1950])taxiway(g,x,-900,x,-2400,26);
  for(const s of [-1,1])for(const z of RZ)for(let i=1;i<=12;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(2,1,24),glowMat('appL',{color:0xffffff,emissive:0xfff3c4},.1,2));b.position.set(s*(L/2+i*30),1,z);g.add(b);}
  for(let i=0;i<2;i++){park(i%2?'nat':pick(intl),false,-1200+i*1600,-980,0);}
  buildParked(g);
  /* the national airline uses big 4-engine jets too; moving traffic */
  const movers=[];const mk=(lk,big)=>{const m=new THREE.Mesh(planeGeo(lk,big),planeMat());g.add(m);return m;};movers.push({m:mk('nat',true),kind:'land',z:-1500,t0:0});movers.push({m:mk('blue',false),kind:'off',z:-2200,t0:18});
  const UGR=underground(g);mergeStatic(g,[UGR.UG,tw.userData.beacon,...movers.map(m=>m.m)]);
  g.userData={tower:tw,movers,UG:UGR.UG,update:t=>{UGR.update(t);tw.userData.beacon.visible=(t%1.5)<.75;for(const mv of movers){const T=60,p=((t+mv.t0)%T)/T;const m=mv.m;
      if(mv.kind==='land'){const x=-7000+p*9000;let y=0;const td=-1800;if(x<td)y=Math.min(600,(td-x)*.052);let xx=x;if(x>td){const d=x-td;xx=td+d*(1-Math.min(.75,d/4000));}m.position.set(xx,y,mv.z);m.rotation.set(0,0,x<td?.05:0);}
      else{const d=p*8000;const x=2000-Math.min(d,8000);let y=0;if(d>2200)y=(d-2200)*.12;m.position.set(x,y,mv.z);m.rotation.set(0,Math.PI,d>2200?.12:0);}}}};
  return g;}
function pick(a){return a[Math.floor(rnd()*a.length)];}
function setNight(on){for(const [m,d,n] of NIGHT){m.emissiveIntensity=on?n:d;}for(const l of LIGHTS)l.opacity=on?1:0;}
/* ---------- underground: airport train, road tunnels, metro + rail stations ---------- */
const GROUND=[];const FLOORS=[];const fl=o=>{FLOORS.push(o);return o;};const UGLAB=[];
function label(g,txt,x,y,z,w){const c=document.createElement('canvas');c.width=1024;c.height=160;const k=c.getContext('2d');k.fillStyle='rgba(10,14,22,.78)';k.fillRect(0,0,1024,160);k.strokeStyle='#f2c21b';k.lineWidth=6;k.strokeRect(3,3,1018,154);k.fillStyle='#fff';k.font='bold 56px Arial';k.textAlign='center';k.textBaseline='middle';k.fillText(txt,512,84);
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false,transparent:true}));const ww=(w||260)*.55;sp.scale.set(ww,ww*160/1024,1);sp.position.set(x,y,z);sp.renderOrder=20;g.add(sp);return sp;}
function apmCar(lead,tail){const g=new THREE.Group();const tx=ct('apmS',512,128,(x,w,h)=>{x.fillStyle='#f2f4f6';x.fillRect(0,0,w,h);x.fillStyle='#10202e';x.fillRect(0,30,w,46);x.fillStyle='#d8dde2';for(let i=0;i<w;i+=64)x.fillRect(i,30,4,46);x.fillStyle='#1d6fd0';x.fillRect(0,86,w,10);x.fillStyle='#9aa3ab';x.fillRect(200,24,110,96);x.fillStyle='#10202e';x.fillRect(214,34,36,60);x.fillRect(260,34,36,60);});
  const b=new THREE.Mesh(new THREE.BoxGeometry(11,3.1,2.9),M('apmM',()=>new THREE.MeshStandardMaterial({map:tx,roughness:.3,metalness:.3,emissive:0x111111})));b.position.y=2;g.add(b);
  for(const [e,on] of [[1,lead],[-1,tail]])if(on){const n=new THREE.Mesh(new THREE.SphereGeometry(1.5,16,10,0,Math.PI*2,0,Math.PI/2),M('apmN',()=>new THREE.MeshStandardMaterial({color:0xf2f4f6,roughness:.3,metalness:.3})));n.rotation.z=-e*Math.PI/2;n.scale.set(1,1.4,1);n.position.set(e*5.5,2,0);g.add(n);
    const ws=new THREE.Mesh(new THREE.BoxGeometry(.1,1.1,2.2),M('apmW',()=>new THREE.MeshStandardMaterial({color:0x10202e,roughness:.1,metalness:.5})));ws.position.set(e*6.7,2.4,0);g.add(ws);}
  return g;}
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
function apmLine(UG,xs,z,y){/* shuttle along x under the entrance building, stopping at every terminal */const x0=xs[0],len=xs[xs.length-1]-x0;const grp=new THREE.Group();
  const tm=M('tunM',()=>new THREE.MeshStandardMaterial({color:0x2f7fe0,emissive:0x0a2a5a,roughness:.6,transparent:true,opacity:.5,depthWrite:false,side:THREE.DoubleSide}));
  for(const off of [-3.2,3.2]){const t=new THREE.Mesh(new THREE.CylinderGeometry(3.4,3.4,len,20,1,true),tm);t.rotation.z=Math.PI/2;t.position.set(len/2,y+2.5,off);grp.add(t);const r=new THREE.Mesh(new THREE.BoxGeometry(len,.25,2.2),M('apmTrack',()=>new THREE.MeshStandardMaterial({color:0x6a6f75,roughness:.6})));r.position.set(len/2,y+.4,off);grp.add(r);}
  const stM=glowMat('stM',{color:0xdfe6ec,emissive:0xbfe6ff,roughness:.4},.2,1.0);for(const sx of xs){const s=sx-x0;const st=new THREE.Mesh(new THREE.BoxGeometry(70,8,24),stM);st.position.set(s,y+3.6,0);grp.add(st);
    const sh=new THREE.Mesh(new THREE.BoxGeometry(14,-y,10),M('shaftM',()=>new THREE.MeshStandardMaterial({color:0x9fd0d8,roughness:.1,transparent:true,opacity:.55,depthWrite:false})));sh.position.set(s,y/2,9);grp.add(sh);}
  const trains=[];for(const off of [-3.2,3.2]){const tr=new THREE.Group();for(let i=0;i<3;i++){const c=apmCar(i===0,i===2);c.position.x=-i*11.6;tr.add(c);}tr.position.set(0,y+.5,off);grp.add(tr);trains.push(tr);}
  grp.position.set(x0,0,z);UG.add(grp);const stops=xs.map(x=>x-x0),seq=stops.concat(stops.slice(1,-1).reverse());const leg=20,dw=7,cyc=seq.length*(leg+dw);
  const posAt=t=>{t=((t%cyc)+cyc)%cyc;const i=Math.floor(t/(leg+dw)),u=t-i*(leg+dw);const a=seq[i],b=seq[(i+1)%seq.length];const k=u<leg?(1-Math.cos(Math.PI*u/leg))/2:1;return {s:a+(b-a)*k,dir:b>a?1:-1};};
  return t=>{trains.forEach((tr,i)=>{const p=posAt(t+i*cyc/2);tr.position.x=p.s;tr.rotation.y=p.dir>0?0:Math.PI;});};}
function underground(g){const UG=new THREE.Group();UG.visible=false;const upd=[];
  upd.push(apmLine(UG,[-1400,-450,450,1350],230,-18));
  /* tunnels from the entrance stations out under each terminal (people movers to the far gates) */for(const [x,len] of [[-1650,680],[-1150,680],[-700,680],[-200,680],[450,880],[1350,880]]){const t=new THREE.Mesh(new THREE.CylinderGeometry(3,3,len,16,1,true),M('tunM',()=>null));t.rotation.x=Math.PI/2;t.position.set(x,-14,150-len/2);UG.add(t);}
  label(UG,'AIRPORT TRAIN · T1 ↔ T2 ↔ T3 ↔ T4',0,30,230,360);label(UG,'TUNNELS OUT TO THE GATES',900,30,-300,260);
  g.add(UG);return {UG,update:t=>upd.forEach(f=>f(t))};}
function setXray(on,UG){UG.visible=on;for(const m of GROUND){m.transparent=on;m.opacity=on?.06:1;m.depthWrite=!on;m.needsUpdate=true;}}

return {build,setNight,setXray,FLOORS,cull};
})();
