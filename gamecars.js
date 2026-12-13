/* ===== game car models (same as in Red Theft Cry 7), packaged for the model viewers ===== */
const CARS=(()=>{let LOW=false;
const mstd=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.75},o||{}));
function box(w,h,d,mat){return new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);}
const VM={};
function vmat(k,c,o){return VM[k]||(VM[k]=mstd(c,o));}
function profMesh(pts,w,mat,rot){const sh=new THREE.Shape();pts.forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));
  const ge=new THREE.ExtrudeGeometry(sh,{depth:w,bevelEnabled:!LOW,bevelThickness:.03,bevelSize:.03,bevelSegments:2,steps:1,curveSegments:4});ge.translate(0,0,-w/2);
  const m=new THREE.Mesh(ge,mat);if(rot!==false)m.rotation.y=Math.PI/2;return m;}
function arch(cx,r,y0,n){const o=[];n=n||7;for(let i=0;i<=n;i++){const t=i/n*Math.PI;o.push([cx+r*Math.cos(t),y0+r*Math.sin(t)]);}return o;}
function wheelMesh(r,w,rimC){const g=new THREE.Group();if(LOW){const t=new THREE.Mesh(new THREE.CylinderGeometry(r,r,w,10),vmat('tire',0x141414,{roughness:.95}));t.rotation.z=Math.PI/2;g.add(t);const rm=new THREE.Mesh(new THREE.CylinderGeometry(r*.6,r*.6,w+.02,8),vmat('rim'+rimC,rimC,{roughness:.35,metalness:.85}));rm.rotation.z=Math.PI/2;g.add(rm);return g;}
  const tire=new THREE.Mesh(new THREE.CylinderGeometry(r,r,w,20),vmat('tire',0x141414,{roughness:.95}));tire.rotation.z=Math.PI/2;g.add(tire);
  const side=new THREE.Mesh(new THREE.TorusGeometry(r*.82,r*.16,6,18),vmat('tire2',0x1c1c1c,{roughness:.9}));side.rotation.y=Math.PI/2;side.position.x=w/2-.01;g.add(side);const s2=side.clone();s2.position.x=-w/2+.01;g.add(s2);
  const rim=new THREE.Mesh(new THREE.CylinderGeometry(r*.6,r*.6,w+.02,14),vmat('rim'+rimC,rimC,{roughness:.35,metalness:.85}));rim.rotation.z=Math.PI/2;g.add(rim);
  const hub=new THREE.Mesh(new THREE.CylinderGeometry(r*.18,r*.18,w+.05,8),vmat('hub',0x2a2a2a,{metalness:.6}));hub.rotation.z=Math.PI/2;g.add(hub);
  for(let i=0;i<5;i++){const sp=box(w+.03,r*.08,r*.42,vmat('spk'+rimC,rimC,{roughness:.4,metalness:.8}));sp.rotation.x=i*Math.PI*2/5;sp.position.set(0,Math.sin(i*Math.PI*2/5)*r*.22,Math.cos(i*Math.PI*2/5)*r*.22);g.add(sp);}
  return g;}
function vLights(g,w,zf,zr,yh,yt,round){
  const hm=vmat('vhead',0xfff6dd,{emissive:0xfff2cc,emissiveIntensity:1.1,roughness:.2});const tm=vmat('vtail',0x8a0d0d,{emissive:0xff1a1a,emissiveIntensity:.8,roughness:.3});
  for(const s of [-1,1]){const h=round?new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.05,12),hm):box(.42,.12,.05,hm);if(round)h.rotation.x=Math.PI/2;h.position.set(s*(w/2-.3),yh,zf-.01);g.add(h);
    const t=box(.3,.13,.05,tm);t.position.set(s*(w/2-.22),yt,zr+.01);g.add(t);}}
function vBumpers(g,w,zf,zr,y,dk){for(const z of [zf,zr]){const b=box(w+.06,.18,.2,dk);b.position.set(0,y,z);g.add(b);}}
function carBody(o){/* o: len,w,clr,wr,low,green,roof,col,type */
  const g=new THREE.Group(),bm=vmat('car'+o.col,new THREE.Color(o.col).getHex(),{roughness:.32,metalness:.55}),gl=vmat('glass',0x0b1118,{roughness:.06,metalness:.85}),dk=vmat('vdk',0x1a1c1f,{roughness:.6,metalness:.3});
  const L2=o.len/2,ax=o.ax||L2-.95;
  const pts=[[L2,o.clr+.12],[L2-.1,o.clr],[ax+o.wr+.08,o.clr],...arch(ax,o.wr+.08,o.clr),[-ax+o.wr+.08,o.clr],...arch(-ax,o.wr+.08,o.clr),[-L2+.08,o.clr],[-L2,o.clr+.15],...o.top];
  const body=profMesh(pts,o.w,bm);g.add(body);
  const gh=profMesh(o.green,o.w-.14,gl);g.add(gh);
  if(o.roof){const rf=profMesh(o.roof,o.w-.1,bm);g.add(rf);}
  for(const u of (o.pillars||[])){const p=box(o.w-.11,u[2],.11,bm);p.position.set(0,u[1],-u[0]);g.add(p);}
  for(const u of (LOW?[]:(o.seams||[]))){const p=box(o.w+.012,u[2],.012,dk);p.position.set(0,u[1],-u[0]);g.add(p);
    for(const s of [-1,1]){const hd=box(.03,.04,.16,vmat('chrome',0xb9bec4,{metalness:.95,roughness:.2}));hd.position.set(s*(o.w/2+.02),u[1]+u[2]*.25,-u[0]+.2);g.add(hd);}}
  for(const s of [-1,1]){const mi=box(.16,.1,.08,bm);mi.position.set(s*(o.w/2+.07),o.mirY,-o.mirU);g.add(mi);}
  const gr=box(o.w*.45,.16,.04,dk);gr.position.set(0,o.grY,-L2-.06);g.add(gr);
  vBumpers(g,o.w,-L2+.02,L2-.02,o.clr+.12,dk);vLights(g,o.w,-L2-.05,L2+.05,o.hY,o.tY,o.round);
  for(const u of [ax,-ax])for(const s of [-1,1]){const wh=wheelMesh(o.wr,.26,o.rim||0xaab0b6);wh.position.set(s*(o.w/2-.12),o.wr,-u);g.add(wh);}
  const plate=box(.5,.12,.02,vmat('plate',0xe8e8e0));plate.position.set(0,o.clr+.32,L2+.08);g.add(plate);
  return g;}
function sedanMesh(col){return carBody({col,len:4.7,w:1.82,clr:.3,wr:.34,
  top:[[-2.38,.82],[-2.2,.92],[-1.62,.95],[.95,.94],[2.1,.8],[2.36,.68]],
  green:[[.95,.94],[.22,1.42],[-.9,1.44],[-1.62,.97]],roof:[[.26,1.39],[.2,1.45],[-.92,1.47],[-.96,1.41]],
  pillars:[[-.32,1.18,.5]],seams:[[.05,.66,.56],[-1.0,.66,.56]],mirY:1.02,mirU:.78,grY:.58,hY:.7,tY:.8});}
function suvMesh(col){return carBody({col,len:4.85,w:1.94,clr:.4,wr:.4,
  top:[[-2.42,1.05],[-2.3,1.12],[1.15,1.12],[2.15,1.0],[2.42,.85]],
  green:[[1.15,1.12],[.5,1.72],[-2.1,1.76],[-2.3,1.14]],roof:[[.54,1.69],[.5,1.77],[-2.12,1.8],[-2.14,1.73]],
  pillars:[[-.45,1.44,.62],[-1.45,1.45,.62]],seams:[[.2,.82,.6],[-.95,.82,.6]],mirY:1.22,mirU:1.0,grY:.78,hY:.86,tY:1.15});}
function pickupMesh(col){const g=carBody({col,len:5.3,w:1.96,clr:.42,wr:.42,ax:1.75,
  top:[[-2.65,1.12],[-.68,1.12],[1.2,1.12],[2.25,1.0],[2.65,.86]],
  green:[[1.2,1.12],[.55,1.74],[-.55,1.76],[-.66,1.14]],roof:[[.58,1.71],[.54,1.79],[-.57,1.81],[-.6,1.74]],
  pillars:[[-.05,1.44,.62]],seams:[[.25,.84,.6]],mirY:1.24,mirU:1.05,grY:.8,hY:.88,tY:1.0});
  const bed=box(1.7,.03,1.9,vmat('bedin',0x111213,{roughness:.9}));bed.position.set(0,1.175,1.68);g.add(bed);return g;}

/* bake a model into one vertex-coloured geometry: front faces +x, wheels on y=0. Body colour is left white so instances can tint it. */
function bake(group,bodyKey){group.updateMatrixWorld(true);const parts=[];group.traverse(o=>{if(!o.isMesh)return;let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);
    for(const k of Object.keys(g.attributes))if(!['position','normal'].includes(k))g.deleteAttribute(k);const m=o.material;let c=m.color.clone();if(m.emissive&&m.emissiveIntensity>0&&m.emissive.getHex())c=m.emissive.clone().lerp(new THREE.Color(1,1,1),.2);if(bodyKey&&VM[bodyKey]===m)c=new THREE.Color(1,1,1);
    const n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b;}g.setAttribute('color',new THREE.BufferAttribute(a,3));parts.push(g);});
  const geo=THREE.BufferGeometryUtils.mergeBufferGeometries(parts);geo.rotateY(-Math.PI/2);geo.computeBoundingSphere();return geo;}
const BK={};
function geo(kind,low){const key=kind+(low?'L':'');if(BK[key])return BK[key];LOW=!!low;let g;
  if(kind==='sedan')g=bake(sedanMesh('#ffffff'),'car#ffffff');else if(kind==='suv')g=bake(suvMesh('#ffffff'),'car#ffffff');else if(kind==='pickup')g=bake(pickupMesh('#ffffff'),'car#ffffff');
  else if(kind==='taxi'){const m=sedanMesh('#f2c21b');const s=box(.9,.26,.32,mstd(0xffffff,{emissive:0xffe680,emissiveIntensity:.8}));s.position.set(0,1.6,0);m.add(s);g=bake(m);}
  else if(kind==='limo'){const m=sedanMesh('#141414');m.scale.set(1,1,1.45);g=bake(m);}
  LOW=false;return BK[key]=g;}
const MAT=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.32,metalness:.45});
return {geo,MAT,sedanMesh,suvMesh,pickupMesh};
})();
