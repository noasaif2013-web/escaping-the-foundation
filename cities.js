/* ===== City models: Los Liberty (New York x Dubai) and Saint Valentine (Chicago downtown + Vilnius old town + Gold Lake) ===== */
const CITY=(()=>{
const TC={};
function tex(key,w,h,draw){if(TC[key])return TC[key];const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;if(THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;return TC[key]=t;}
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
/* ---------- textures (one tile = one floor x one bay) ---------- */
function winTile(key,wall,glassOn,glassOff,frame,lit,opt){opt=opt||{};return tex(key,256,256,(x,w,h)=>{const r=rng(key.length*97+7);x.fillStyle=wall;x.fillRect(0,0,w,h);
  for(let i=0;i<400;i++){x.fillStyle='rgba(0,0,0,'+(r()*.06)+')';x.fillRect(r()*w,r()*h,2+r()*3,2+r()*3);}
  const nx=opt.nx||4,ny=opt.ny||4,cw=w/nx,ch=h/ny,mx=cw*(opt.mx||.16),my=ch*(opt.my||.18);
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const L=r()<lit;x.fillStyle=frame;x.fillRect(i*cw+mx-3,j*ch+my-3,cw-2*mx+6,ch-2*my+6);const g=x.createLinearGradient(0,j*ch,0,j*ch+ch);g.addColorStop(0,L?glassOn:glassOff);g.addColorStop(1,L?'#c99a52':glassOff);x.fillStyle=g;x.fillRect(i*cw+mx,j*ch+my,cw-2*mx,ch-2*my);
    if(opt.sill){x.fillStyle=opt.sill;x.fillRect(i*cw+mx-5,j*ch+ch-my+2,cw-2*mx+10,5);}}
  if(opt.band){x.fillStyle=opt.band;x.fillRect(0,0,w,6);}});}
const T={
  glassBlue:()=>tex('gB',256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#5d8fb0');g.addColorStop(.5,'#2a4f6e');g.addColorStop(1,'#7fb0cc');x.fillStyle=g;x.fillRect(0,0,w,h);const r=rng(3);
    for(let j=0;j<8;j++)for(let i=0;i<4;i++){if(r()<.18){x.fillStyle='rgba(255,214,150,.55)';x.fillRect(i*64+3,j*32+3,58,26);}}x.strokeStyle='rgba(20,30,40,.55)';x.lineWidth=2;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(i*64,0);x.lineTo(i*64,h);x.stroke();}for(let j=0;j<=8;j++){x.beginPath();x.moveTo(0,j*32);x.lineTo(w,j*32);x.stroke();}}),
  glassTeal:()=>tex('gT',256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#9ad0d4');g.addColorStop(1,'#3d7f86');x.fillStyle=g;x.fillRect(0,0,w,h);const r=rng(5);for(let j=0;j<8;j++)for(let i=0;i<8;i++)if(r()<.12){x.fillStyle='rgba(255,220,160,.5)';x.fillRect(i*32+2,j*32+2,28,28);}
    x.strokeStyle='rgba(230,240,240,.6)';x.lineWidth=1.5;for(let i=0;i<=8;i++){x.beginPath();x.moveTo(i*32,0);x.lineTo(i*32,h);x.stroke();x.beginPath();x.moveTo(0,i*32);x.lineTo(w,i*32);x.stroke();}}),
  glassSilver:()=>tex('gS',256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'#b8c2ca');g.addColorStop(.5,'#7d8a94');g.addColorStop(1,'#c9d2d8');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='rgba(60,70,80,.5)';for(let i=0;i<=8;i++){x.beginPath();x.moveTo(i*32,0);x.lineTo(i*32,h);x.stroke();}for(let j=0;j<=8;j++){x.fillStyle='rgba(40,50,60,.35)';x.fillRect(0,j*32,w,3);}}),
  blackGlass:()=>tex('gK',256,256,(x,w,h)=>{x.fillStyle='#1a1d22';x.fillRect(0,0,w,h);const r=rng(9);for(let j=0;j<8;j++)for(let i=0;i<6;i++){x.fillStyle=r()<.2?'rgba(255,210,140,.6)':'rgba(70,80,95,.55)';x.fillRect(i*42+4,j*32+4,34,22);}x.fillStyle='#0c0d10';for(let i=0;i<=6;i++)x.fillRect(i*42,0,4,h);}),
  hancock:()=>tex('gX',256,512,(x,w,h)=>{x.fillStyle='#141619';x.fillRect(0,0,w,h);const r=rng(11);for(let j=0;j<32;j++)for(let i=0;i<8;i++){x.fillStyle=r()<.18?'rgba(255,210,140,.55)':'rgba(60,68,80,.6)';x.fillRect(i*32+4,j*16+3,24,10);}
    x.strokeStyle='#2b2f35';x.lineWidth=12;x.beginPath();x.moveTo(0,0);x.lineTo(w,h/2);x.moveTo(w,0);x.lineTo(0,h/2);x.moveTo(0,h/2);x.lineTo(w,h);x.moveTo(w,h/2);x.lineTo(0,h);x.stroke();}),
  whiteTower:()=>winTile('wT','#e8e6e0','#ffd79a','#4a5866','#cfcac0',.15,{nx:6,ny:4,mx:.12,my:.2}),
  deco:()=>winTile('dc','#cbbfa6','#ffd28a','#2a3340','#a89b80',.3,{nx:4,ny:3,mx:.2,my:.18,sill:'#e2d8c2'}),
  decoDark:()=>winTile('dd','#9e8f78','#ffd28a','#252d38','#7e7160',.3,{nx:4,ny:3,mx:.22,my:.2,sill:'#bfb29a'}),
  brick:()=>tex('br',256,256,(x,w,h)=>{x.fillStyle='#8a4a34';x.fillRect(0,0,w,h);for(let y=0;y<h;y+=8){x.fillStyle='rgba(0,0,0,.14)';x.fillRect(0,y,w,1);for(let xx=(y/8)%2*10;xx<w;xx+=20)x.fillRect(xx,y,1,8);}const r=rng(13);
    for(let j=0;j<4;j++)for(let i=0;i<4;i++){const L=r()<.35;x.fillStyle='#e6dccb';x.fillRect(i*64+14,j*64+12,36,44);x.fillStyle=L?'#f0c070':'#26303a';x.fillRect(i*64+17,j*64+15,30,38);x.fillStyle='#e6dccb';x.fillRect(i*64+17,j*64+32,30,3);}}),
  brown:()=>winTile('bs','#6b4a38','#f2c27a','#222a33','#d8cfbf',.35,{nx:3,ny:3,mx:.22,my:.16,sill:'#d8cfbf'}),
  terracotta:()=>winTile('tc','#d8c7a8','#ffd28a','#2c3440','#b9a585',.3,{nx:5,ny:4,mx:.14,my:.2}),
  pastel:(c,i)=>tex('pa'+c+i,256,256,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);const r=rng(i*31+5);for(let k=0;k<300;k++){x.fillStyle='rgba(0,0,0,'+(r()*.05)+')';x.fillRect(r()*w,r()*h,3,3);}
    x.fillStyle='rgba(255,255,255,.35)';x.fillRect(0,h-10,w,6);for(let j=0;j<2;j++)for(let k=0;k<3;k++){const X=k*85+22,Y=j*128+30;x.fillStyle='rgba(255,255,255,.75)';x.fillRect(X-5,Y-6,52,80);x.fillStyle=r()<.3?'#f0c070':'#2b3440';x.fillRect(X,Y,42,68);x.fillStyle='rgba(255,255,255,.85)';x.fillRect(X+19,Y,4,68);x.fillRect(X,Y+30,42,4);
      if(j===0){x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.moveTo(X-8,Y-6);x.lineTo(X+21,Y-22);x.lineTo(X+50,Y-6);x.fill();}}}),
  tile:()=>tex('tl',256,256,(x,w,h)=>{x.fillStyle='#a8452c';x.fillRect(0,0,w,h);for(let y=0;y<h;y+=16){for(let xx=(y/16)%2*12;xx<w;xx+=24){x.fillStyle='rgba(0,0,0,.18)';x.fillRect(xx,y,2,16);x.fillStyle='rgba(255,200,170,.12)';x.fillRect(xx+3,y+2,18,4);}x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,y+14,w,2);}}),
  slate:()=>tex('sl',128,128,(x,w,h)=>{x.fillStyle='#3d4148';x.fillRect(0,0,w,h);for(let y=0;y<h;y+=10){x.fillStyle='rgba(0,0,0,.3)';x.fillRect(0,y,w,1);}}),
  cobble:()=>tex('cb',256,256,(x,w,h)=>{x.fillStyle='#6f6a62';x.fillRect(0,0,w,h);const r=rng(17);for(let j=0;j<16;j++)for(let i=0;i<16;i++){const s=8+r()*4;x.fillStyle=`rgb(${110+r()*40|0},${104+r()*36|0},${96+r()*30|0})`;x.beginPath();x.ellipse(i*16+8+(j%2)*8,j*16+8,s*.6,s*.5,r(),0,6.28);x.fill();}}),
  asphalt:()=>tex('as',256,256,(x,w,h)=>{x.fillStyle='#2e3033';x.fillRect(0,0,w,h);const r=rng(19);for(let i=0;i<3000;i++){x.fillStyle='rgba(255,255,255,'+(r()*.05)+')';x.fillRect(r()*w,r()*h,1,1);}x.fillStyle='#d8c860';x.fillRect(w/2-3,0,2,h);x.fillRect(w/2+1,0,2,h);x.fillStyle='rgba(240,240,240,.85)';for(let y=0;y<h;y+=64){x.fillRect(w*.25-1,y,3,32);x.fillRect(w*.75-1,y,3,32);}}),
  sidewalk:()=>tex('sw',128,128,(x,w,h)=>{x.fillStyle='#a9a49a';x.fillRect(0,0,w,h);x.strokeStyle='rgba(0,0,0,.18)';for(let i=0;i<=4;i++){x.beginPath();x.moveTo(i*32,0);x.lineTo(i*32,h);x.stroke();x.beginPath();x.moveTo(0,i*32);x.lineTo(w,i*32);x.stroke();}}),
  grass:()=>tex('gr',256,256,(x,w,h)=>{x.fillStyle='#4f6e36';x.fillRect(0,0,w,h);const r=rng(23);for(let i=0;i<5000;i++){x.fillStyle=r()<.5?'rgba(80,110,50,.6)':'rgba(40,60,28,.5)';x.fillRect(r()*w,r()*h,1+r()*2,2+r()*3);}}),
  sand:()=>tex('sd',128,128,(x,w,h)=>{x.fillStyle='#e0c690';x.fillRect(0,0,w,h);const r=rng(29);for(let i=0;i<1500;i++){x.fillStyle='rgba(120,90,40,'+r()*.12+')';x.fillRect(r()*w,r()*h,1,1);}}),
};
/* ---------- merging builder ---------- */
function Builder(){this.buckets=new Map();this.extra=[];}
Builder.prototype.mat=function(key,make){if(!this.buckets.has(key))this.buckets.set(key,{m:make(),g:[]});return key;};
Builder.prototype.add=function(geo,key,x,y,z,ry,rx,rz,sx,sy,sz){if(this.coll&&(geo.type==='BoxGeometry'||geo.type==='CylinderGeometry')&&!rx&&!rz){const p=geo.parameters;let w,h,d;if(geo.type==='BoxGeometry'){w=p.width*(sx||1);h=p.height*(sy||1);d=p.depth*(sz||1);}else{w=d=2*Math.max(p.radiusTop,p.radiusBottom)*(sx||1);h=p.height*(sy||1);}
  if(h>1.4&&w>.25&&d>.25&&w<260&&d<260){const bot=y-h/2;this.coll.push(bot<1.6?[x,z,w/2,d/2,ry||0,y+h/2]:[x,z,w/2,d/2,ry||0,y+h/2,bot]);}}
  const m=new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,ry||0,rz||0,'YXZ')),new THREE.Vector3(sx||1,sy||1,sz||1));
  let g=geo.index?geo.toNonIndexed():geo.clone();g.applyMatrix4(m);if(!g.attributes.uv){g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count*2),2));}
  for(const k of Object.keys(g.attributes))if(!['position','normal','uv'].includes(k))g.deleteAttribute(k);this.buckets.get(key).g.push(g);};
Builder.prototype.build=function(){const grp=new THREE.Group();for(const [k,b] of this.buckets){if(!b.g.length)continue;const merged=THREE.BufferGeometryUtils.mergeBufferGeometries(b.g,false);const mesh=new THREE.Mesh(merged,b.m);mesh.name=k;grp.add(mesh);}for(const e of this.extra)grp.add(e);return grp;};
/* box with UVs scaled so window tiles keep their size: tw = metres per tile across, th = metres per tile up */
function boxUV(w,h,d,tw,th){const g=new THREE.BoxGeometry(w,h,d);if(!tw)return g;const uv=g.attributes.uv;const dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++){const [a,b]=dims[f];for(let v=0;v<4;v++){const i=f*4+v;uv.setXY(i,uv.getX(i)*a/tw,uv.getY(i)*b/th);}}
  if(tw){for(const f of [2,3])for(let v=0;v<4;v++){const i=f*4+v;uv.setXY(i,0,0);}}return g;}
function cylUV(r,rt,h,seg,tw,th){const g=new THREE.CylinderGeometry(rt,r,h,seg,1,false);if(!tw)return g;const uv=g.attributes.uv,circ=Math.PI*2*Math.max(r,rt);for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*circ/tw,uv.getY(i)*h/th);return g;}
const STD=(o)=>()=>new THREE.MeshStandardMaterial(o);
function mats(B){
  const M={};const def=(k,o)=>{M[k]=B.mat(k,STD(o));};
  def('glassBlue',{map:T.glassBlue(),roughness:.15,metalness:.75});def('glassTeal',{map:T.glassTeal(),roughness:.12,metalness:.7});def('glassSilver',{map:T.glassSilver(),roughness:.2,metalness:.8});
  def('blackGlass',{map:T.blackGlass(),roughness:.25,metalness:.6});def('hancock',{map:T.hancock(),roughness:.35,metalness:.5});def('white',{map:T.whiteTower(),roughness:.5});
  def('deco',{map:T.deco(),roughness:.75});def('decoDark',{map:T.decoDark(),roughness:.75});def('brick',{map:T.brick(),roughness:.9});def('brown',{map:T.brown(),roughness:.9});def('terracotta',{map:T.terracotta(),roughness:.8});
  def('tile',{map:T.tile(),roughness:.85});def('slate',{map:T.slate(),roughness:.8});def('cobble',{map:T.cobble(),roughness:1});def('asphalt',{map:T.asphalt(),roughness:.9});def('sidewalk',{map:T.sidewalk(),roughness:.95});
  def('grass',{map:T.grass(),roughness:1});def('sand',{map:T.sand(),roughness:1});
  def('roof',{color:0x3a3d42,roughness:.85});def('roofLight',{color:0x8a8d92,roughness:.85});def('steel',{color:0x9aa1a8,roughness:.35,metalness:.8});def('dark',{color:0x1c1e22,roughness:.6,metalness:.4});
  def('stone',{color:0xd9d2c2,roughness:.85});def('stoneW',{color:0xf1ede4,roughness:.8});def('redBrick',{color:0x8f3a24,roughness:.9});def('copper',{color:0x5f9a84,roughness:.55,metalness:.4});def('gold',{color:0xd4a843,roughness:.35,metalness:.8});
  def('wood',{color:0x6a4a2e,roughness:.9});def('tree',{color:0x2f5a2c,roughness:1});def('trunk',{color:0x4a3322,roughness:1});def('palm',{color:0x3f7a3a,roughness:1});
  def('water',{color:0x2a6f9a,roughness:.08,metalness:.6});def('goldWater',{color:0x2f7f8c,roughness:.05,metalness:.55,emissive:0x2a1c05});def('chrome',{color:0xd8dde2,roughness:.15,metalness:.95});def('sailWhite',{color:0xf5f3ee,roughness:.45,metalness:.1});
  def('rail',{color:0x5a5f66,roughness:.5,metalness:.7});def('train',{color:0xc9ccd0,roughness:.4,metalness:.6});def('glowWarm',{color:0xffd28a,emissive:0xffb85a,emissiveIntensity:.9});
  /* real-world facade scale: the textures were tiled every 4 m, which made floors ~1.3 m tall. Floors are now ~3.6 m, window bays 1.5-2.6 m */
  const RS={glassBlue:[.625,.139],glassTeal:[.333,.139],glassSilver:[.333,.139],blackGlass:[.44,.139],hancock:[.333,.035],white:[.37,.278],deco:[.385,.37],decoDark:[.385,.37],brick:[.385,.286],brown:[.51,.38],terracotta:[.333,.286]};
  for(const k in RS)if(M[k]&&M[k].map)M[k].map.repeat.set(RS[k][0],RS[k][1]);
  return M;}
/* ---------- primitives ---------- */
const G={};
function geoBox(){return G.box||(G.box=new THREE.BoxGeometry(1,1,1));}
function tower(B,M,x,z,w,d,h,mat,tw,th,ry){B.add(boxUV(w,h,d,tw,th),mat,x,h/2,z,ry||0);return h;}
function capRoof(B,M,x,y,z,w,d,ry){B.add(geoBox(),M.roof,x,y+.6,z,ry||0,0,0,w+.8,1.2,d+.8);}
const ROADS=[];function road(B,M,x1,z1,x2,z2,wid,mat,y){ROADS.push({x1,z1,x2,z2,w:wid,y:y||0,side:mat===M.sidewalk});const len=Math.hypot(x2-x1,z2-z1),a=Math.atan2(z2-z1,x2-x1);const g=new THREE.PlaneGeometry(len,wid);g.rotateX(-Math.PI/2);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++){const u=uv.getX(i),v=uv.getY(i);if(mat===M.asphalt)uv.setXY(i,v,u*len/wid);else uv.setXY(i,u*len/8,v*wid/8);}
  B.add(g,mat,(x1+x2)/2,y||.06,(z1+z2)/2,-a);}
function ground(B,mat,x,z,w,d,y,rep){const g=new THREE.PlaneGeometry(w,d);g.rotateX(-Math.PI/2);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/(rep||20),uv.getY(i)*d/(rep||20));B.add(g,mat,x,y||0,z);}
function treeAt(B,M,x,z,s){B.add(G.trk||(G.trk=new THREE.CylinderGeometry(.25,.35,3,6)),M.trunk,x,1.5*s,z,0,0,0,s,s,s);B.add(G.crown||(G.crown=new THREE.SphereGeometry(2.4,8,6)),M.tree,x,4.2*s,z,0,0,0,s,s*1.1,s);}
function palmAt(B,M,x,z,s,r){const h=9*s;B.add(G.ptr||(G.ptr=new THREE.CylinderGeometry(.22,.35,1,6)),M.trunk,x,h/2,z,0,0,.06,s,h,s);for(let i=0;i<7;i++){const a=i/7*Math.PI*2+r;B.add(geoBox(),M.palm,x+Math.cos(a)*1.6*s,h-.3*s,z+Math.sin(a)*1.6*s,-a,0,-.35,3.6*s,.12,.8*s);}}
function waterTower(B,M,x,y,z){for(const [dx,dz] of [[-1,-1],[1,-1],[-1,1],[1,1]])B.add(geoBox(),M.wood,x+dx*1.3,y+1.5,z+dz*1.3,0,0,0,.25,3,.25);B.add(G.wt||(G.wt=new THREE.CylinderGeometry(2,2,3.4,12)),M.wood,x,y+4.7,z);B.add(G.wtr||(G.wtr=new THREE.ConeGeometry(2.2,1.6,12)),M.roof,x,y+7.2,z);}
function gable(B,M,mat,x,y,z,w,rh,d,ry){const k='gab'+w.toFixed(1)+'_'+rh.toFixed(1)+'_'+d.toFixed(1);let g=G[k];if(!g){const sh=new THREE.Shape();sh.moveTo(-w/2,0);sh.lineTo(w/2,0);sh.lineTo(0,rh);sh.closePath();g=G[k]=new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/6,uv.getY(i)/6);}
  B.add(g,mat,x,y,z,ry||0);}
function pyramid(B,mat,x,y,z,w,h,d,ry){B.add(G.pyr||(G.pyr=new THREE.ConeGeometry(.7071,1,4)),mat,x,y+h/2,z,(ry||0)+Math.PI/4,0,0,w,h,d);}
function spire(B,mat,x,y,z,r,h,seg){B.add(new THREE.ConeGeometry(r,h,seg||8),mat,x,y+h/2,z);}
/* =========================== LOS LIBERTY : New York x Dubai =========================== */
const SHOPS=[['BODEGA','#1f6b3a','#f2d14a'],['BARBER','#7a1f1f','#ffffff'],['DELI','#2b4f8a','#ffe08a'],['24/7 MART','#c0392b','#ffffff'],['LAUNDRY','#2c7fb8','#ffffff'],['PIZZA','#b5651d','#fff3c4'],['PHARMACY','#1e8a5a','#ffffff'],['LIQUOR','#3a2a5a','#ffcf6a'],['NAILS','#c04a8a','#ffffff'],['CHECK CASHING','#e0a11b','#1b1b1b'],['TACOS','#d35400','#ffffff'],['PAWN SHOP','#444b55','#f5c542'],['CAFE','#5a3b2a','#f2e2c4'],['TATTOO','#111111','#e23b3b'],['HARDWARE','#8a6d1f','#ffffff'],['DONUTS','#e86a9a','#ffffff']];
function signMat(B,i){const k='sign'+i;B.mat(k,()=>{const [t,bg,fg]=SHOPS[i];const c=document.createElement('canvas');c.width=512;c.height=96;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,512,96);x.strokeStyle=fg;x.lineWidth=5;x.strokeRect(6,6,500,84);x.fillStyle=fg;x.font='bold 54px Arial';x.textAlign='center';x.textBaseline='middle';
  let fs=54;while(x.measureText(t).width>470&&fs>20){fs-=4;x.font='bold '+fs+'px Arial';}x.fillText(t,256,50);const tx=new THREE.CanvasTexture(c);tx.anisotropy=4;if(THREE.sRGBEncoding)tx.encoding=THREE.sRGBEncoding;return new THREE.MeshStandardMaterial({map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.35,roughness:.6});});return k;}
function awnMat(B,i){const k='awn'+i;B.mat(k,()=>{const c=document.createElement('canvas');c.width=64;c.height=8;const x=c.getContext('2d');const col=SHOPS[i][1];for(let j=0;j<8;j++){x.fillStyle=j%2?'#f4f1ea':col;x.fillRect(j*8,0,8,8);}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,1);return new THREE.MeshStandardMaterial({map:t,roughness:.8});});return k;}
function storeFront(B,M,x,z,w,d,face,upper,r){/* face: direction the shop front looks (angle around y; 0 = +z) */
  const i=Math.floor(r()*SHOPS.length),h1=5,ry=face;const fx=Math.sin(ry),fz=Math.cos(ry);
  const body=upper>0?(r()<.5?M.brick:M.brown):(r()<.5?M.brick:M.terracotta);const tot=h1+upper;
  B.add(boxUV(w,tot,d,4,4),body,x,tot/2,z,ry);
  B.add(geoBox(),M.dark,x+fx*(d/2+.02),1.7,z+fz*(d/2+.02),ry,0,0,w*.82,3.2,.12);
  B.add(geoBox(),M.glowWarm,x+fx*(d/2+.06),1.9,z+fz*(d/2+.06),ry,0,0,w*.7,2.2,.06);
  B.add(geoBox(),signMat(B,i),x+fx*(d/2+.25),4.25,z+fz*(d/2+.25),ry,0,0,w*.92,1.2,.3);
  B.add(geoBox(),awnMat(B,i),x+fx*(d/2+.9),3.35,z+fz*(d/2+.9),ry,-.45,0,w*.9,.12,2.0);
  B.add(geoBox(),M.roof,x,tot+.35,z,ry,0,0,w+.3,.7,d+.3);
  if(SHOPS[i][0]==='BARBER'){B.add(G.pole||(G.pole=new THREE.CylinderGeometry(.18,.18,1.6,8)),'pole',x+fx*(d/2+.35)+Math.cos(ry)*(w/2-.5),2.6,z+fz*(d/2+.35)-Math.sin(ry)*(w/2-.5));}
  if(upper>8&&r()<.35)waterTower(B,M,x,tot+.7,z);}
/* =========================== THE LIBERTY MALL district (Dubai Mall x Burj Khalifa) =========================== */
const MZ={x0:-272,x1:340,z0:-300,z1:116};const inMall=(x,z)=>x>MZ.x0&&x<MZ.x1&&z>MZ.z0&&z<MZ.z1;
function mallDistrict(B,M,r){
  B.mat('mallStone',STD({map:tex('mallStone',256,256,(x,w,h)=>{x.fillStyle='#e6d6b8';x.fillRect(0,0,w,h);for(let j=0;j<8;j++){x.fillStyle='rgba(0,0,0,.08)';x.fillRect(0,j*32,w,2);}for(let i=0;i<8;i++){x.fillStyle='rgba(120,90,50,.12)';x.fillRect(i*32,0,2,h);}x.fillStyle='#3d5a6a';x.fillRect(0,96,w,60);x.fillStyle='rgba(255,230,170,.35)';for(let i=0;i<w;i+=32)x.fillRect(i+4,100,24,52);},true),roughness:.6}));
  B.mat('mallGlass',STD({map:tex('mallGlass',256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8fb8cc');g.addColorStop(1,'#2f5a70');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='rgba(255,226,170,.55)';for(let j=0;j<4;j++)for(let i=0;i<8;i++)if((i+j)%3)x.fillRect(i*32+3,j*64+6,26,50);x.fillStyle='#e8e4da';for(let i=0;i<=8;i++)x.fillRect(i*32,0,3,h);for(let j=0;j<=4;j++)x.fillRect(0,j*64,w,4);},true),roughness:.12,metalness:.5,emissive:0x2a2010}));
  B.mat('mallSign',STD({map:tex('mallSign',1024,128,(x,w,h)=>{x.fillStyle='rgba(0,0,0,0)';x.fillStyle='#1b1b1b';x.fillRect(0,0,w,h);x.fillStyle='#d4a843';x.font='bold 84px Georgia';x.textAlign='center';x.textBaseline='middle';x.fillText('THE LIBERTY MALL',w/2,68);}),emissive:0xd4a843,emissiveIntensity:.5,roughness:.4}));
  B.mat('sandBrick',STD({color:0xd9b98a,roughness:.9}));B.mat('woodDk',STD({color:0x5a3b22,roughness:.8}));
  const cx0=120,cx1=332,cz0=-292,cz1=-40,H=30;
  /* plaza paving over the whole district */ground(B,M.sidewalk,(MZ.x0+MZ.x1)/2,(MZ.z0+MZ.z1)/2,MZ.x1-MZ.x0-14,MZ.z1-MZ.z0-12,.34,6);
  /* ---- the mall: stone base, glass upper bands, huge skylight vault, lit sign ---- */
  B.add(boxUV(cx1-cx0,H,cz1-cz0,8,8),'mallStone',(cx0+cx1)/2,H/2,(cz0+cz1)/2);B.add(geoBox(),M.stoneW,(cx0+cx1)/2,H+.6,(cz0+cz1)/2,0,0,0,cx1-cx0+3,1.2,cz1-cz0+3);
  for(const z of [-230,-165,-100]){const v=new THREE.CylinderGeometry(18,18,cx1-cx0-30,24,1,true,0,Math.PI);v.rotateZ(Math.PI/2);B.add(v,'mallGlass',(cx0+cx1)/2,H+1,z,0,0,0,1,.7,1);}
  const dome=new THREE.SphereGeometry(30,24,12,0,Math.PI*2,0,Math.PI/2);B.add(dome,'mallGlass',(cx0+cx1)/2,H+1,-165,0,0,0,1,.55,1);
  /* lakeside (south) facade: tall glass waterfront with white fins + canopy + sign */
  B.add(boxUV(cx1-cx0-20,H-4,6,6,6),'mallGlass',(cx0+cx1)/2,(H-4)/2,cz1+3);for(let x=cx0+14;x<cx1-10;x+=9)B.add(geoBox(),M.stoneW,x,H/2,cz1+6.5,0,0,0,1,H,2);
  B.add(geoBox(),M.stoneW,(cx0+cx1)/2,9,cz1+12,0,0,0,cx1-cx0-10,.8,14);B.add(geoBox(),'mallSign',(cx0+cx1)/2,H+5,cz1+4,0,0,0,110,13.5,1);
  /* grand entrances: west (toward the Spire) and north */
  for(const [ex,ez,ry] of [[cx0,-170,Math.PI/2],[(cx0+cx1)/2,cz0,0]]){B.add(geoBox(),M.stoneW,ex,15,ez,ry,0,0,48,30,14);const arch=new THREE.TorusGeometry(14,2.4,8,24,Math.PI);B.add(arch,M.gold,ex+(ry?-7:0),16,ez+(ry?0:-7),ry,0,0);B.add(boxUV(26,16,2,4,4),'mallGlass',ex+(ry?-7.5:0),8,ez+(ry?0:-7.5),ry);
    for(const s of [-1,1]){const px=ex+(ry?-16:s*20),pz=ez+(ry?s*20:-16);B.add(new THREE.CylinderGeometry(1.6,1.8,18,16),M.stoneW,px,9,pz);palmAt(B,M,px+(ry?-8:0),pz+(ry?0:-8),1.2,r()*6);}}
  /* waterfront promenade between mall and lake */B.add(geoBox(),M.stone,(cx0+cx1)/2,.8,-22,0,0,0,cx1-cx0+10,1.6,24);
  /* ---- the Liberty Fountain lake: big L-shaped lake wrapping the Spire, the mall front and the souk ---- */const LX=85,LZ=39,RX=150,RZ=58;
  {const O=[[-255,-185],[-60,-195],[105,-188],[112,-60],[112,-4],[200,-4],[292,2],[298,60],[285,82],[120,84],[-80,80],[-250,78],[-262,20],[-262,-120]];
   const sh=new THREE.Shape();new THREE.SplineCurve(O.concat([O[0]]).map(p=>new THREE.Vector2(p[0],-p[1]))).getPoints(160).forEach((v,i)=>i?sh.lineTo(v.x,v.y):sh.moveTo(v.x,v.y));sh.closePath();const lg=new THREE.ShapeGeometry(sh,1);lg.rotateX(-Math.PI/2);B.add(lg,M.water,0,.5,0);
   const pts=new THREE.CatmullRomCurve3(O.map(p=>new THREE.Vector3(p[0],0,p[1])),true).getSpacedPoints(160);for(let i=0;i<pts.length-1;i++){const a2=pts[i],b2=pts[i+1],len=a2.distanceTo(b2);B.add(geoBox(),M.stoneW,(a2.x+b2.x)/2,.75,(a2.z+b2.z)/2,-Math.atan2(b2.z-a2.z,b2.x-a2.x),0,0,len+.3,.9,2.2);if(i%5===0){B.add(new THREE.CylinderGeometry(.12,.15,5,6),M.steel,a2.x,2.7,a2.z);B.add(new THREE.SphereGeometry(.45,8,6),M.glowWarm,a2.x,5.4,a2.z);}}}
  /* ---- Liberty Spire platform: raised round podium + jetty into the lake + promenade deck to the mall ---- */
  {B.add(new THREE.CylinderGeometry(78,80,1.6,64),M.stone,-10,.8,-60);B.add(new THREE.TorusGeometry(78,.35,6,96),M.stoneW,-10,2.2,-60,0,Math.PI/2);
   B.add(geoBox(),M.stone,-10,.8,10,0,0,0,40,1.6,60);for(const sx of [-1,1])B.add(geoBox(),M.stoneW,-10+sx*20,2.1,10,0,0,0,.4,1,60);B.add(geoBox(),M.stoneW,-10,2.1,40,0,0,0,40,1,.4);
   B.add(geoBox(),M.stone,85,.8,-168,0,0,0,80,1.6,40);for(const sz of [-1,1])B.add(geoBox(),M.stoneW,85,2.1,-168+sz*20,0,0,0,80,1,.4);
   for(let i=0;i<16;i++){const a=i/16*Math.PI*2;palmAt(B,M,-10+Math.cos(a)*70,-60+Math.sin(a)*70,1.15,a);}for(let x=55;x<=120;x+=13){palmAt(B,M,x,-180,1,x);palmAt(B,M,x,-156,1,x+1);}
   for(let z=-5;z<=35;z+=10)for(const sx of [-1,1]){B.add(new THREE.CylinderGeometry(.12,.15,4.5,6),M.steel,-10+sx*18,3.4,z);B.add(new THREE.SphereGeometry(.4,8,6),M.glowWarm,-10+sx*18,5.8,z);}
   B.add(new THREE.CylinderGeometry(30,32,1.6,40),M.stone,-205,.8,-150);}
  /* ---- Souk Al Bahar bridge: arched timber footbridge from the souk across the lake to the mall waterfront ---- */
  {const A=new THREE.Vector3(-150,1.6,80),Bp=new THREE.Vector3(110,1.6,-12),mid=A.clone().lerp(Bp,.5);mid.y=9;const cv=new THREE.QuadraticBezierCurve3(A,mid,Bp),P2=cv.getSpacedPoints(48);
   for(let i=0;i<P2.length-1;i++){const p0=P2[i],p1=P2[i+1],len=p0.distanceTo(p1),ang=-Math.atan2(p1.z-p0.z,p1.x-p0.x),pit=Math.atan2(p1.y-p0.y,Math.hypot(p1.x-p0.x,p1.z-p0.z));const g2=new THREE.BoxGeometry(len+.2,.6,8);g2.rotateZ(pit);B.add(g2,'woodDk',(p0.x+p1.x)/2,(p0.y+p1.y)/2,(p0.z+p1.z)/2,ang);
     for(const sd of [-1,1]){const ox=-Math.sin(-ang)*sd*4,oz=-Math.cos(-ang)*sd*4;const r2=new THREE.BoxGeometry(len+.2,.15,.2);r2.rotateZ(pit);B.add(r2,M.gold,(p0.x+p1.x)/2+ox,(p0.y+p1.y)/2+1.2,(p0.z+p1.z)/2+oz,ang);if(i%3===0)B.add(geoBox(),'woodDk',p0.x+ox,p0.y+.6,p0.z+oz,ang,0,0,.25,1.3,.25);if(i%8===4){B.add(new THREE.CylinderGeometry(.1,.12,4,6),M.steel,p0.x+ox,p0.y+2.3,p0.z+oz);B.add(new THREE.SphereGeometry(.4,8,6),M.glowWarm,p0.x+ox,p0.y+4.4,p0.z+oz);}}
     if(i%8===0&&i>0&&i<P2.length-2)B.add(new THREE.CylinderGeometry(.7,.9,p0.y,10),M.stoneW,p0.x,p0.y/2,p0.z);}
   for(const p of [A,Bp])B.add(new THREE.TorusGeometry(5,.5,8,20,Math.PI),'woodDk',p.x,p.y,p.z,-Math.atan2(Bp.z-A.z,Bp.x-A.x)+Math.PI/2);}
  /* ---- souk (Souk Al Bahar style): low sand buildings, arches, wind towers, along the lake's south-west ---- */
  for(let i=0;i<5;i++){const x=-250+i*36,z=96-((i%2)*10);B.add(boxUV(32,11,20,4,4),'sandBrick',x,5.5,z);for(let k=0;k<3;k++)B.add(new THREE.TorusGeometry(3,.6,6,12,Math.PI),'woodDk',x-10+k*10,4,z-10.2);B.add(boxUV(5,8,5,2,2),'sandBrick',x+10,15,z+4);B.add(geoBox(),'woodDk',x+10,19.3,z+4,0,0,0,5.6,.6,5.6);}
  /* ---- Address-style hotel towers on the lake ---- */
  for(const [hx,hz,h] of [[300,92,250],[-205,-150,210]]){tower(B,M,hx,hz,24,18,h,M.glassSilver,4,4,.3);const crown=new THREE.CylinderGeometry(0,20,40,4);B.add(crown,M.glassSilver,hx,h+18,hz,.3+Math.PI/4,0,0,1,1,.7);B.add(new THREE.CylinderGeometry(.5,1,30,6),M.chrome,hx,h+50,hz);B.add(geoBox(),M.stoneW,hx,5,hz,.3,0,0,46,10,36);}
  /* ---- multi-storey car park for the mall ---- */for(let k=0;k<6;k++){B.add(geoBox(),M.stone,-170,k*3.6+.3,-250,0,0,0,150,.6,80);if(k)for(const [x,z,w,d] of [[-170,-210,150,.5],[-170,-290,150,.5],[-245,-250,.5,80],[-95,-250,.5,80]])B.add(geoBox(),M.stoneW,x,k*3.6+.9,z,0,0,0,w,1,d);}
  for(let x=-240;x<=-100;x+=20)for(let z=-280;z<=-220;z+=20)B.add(geoBox(),M.stone,x,9,z,0,0,0,.8,18,.8);B.add(geoBox(),'mallSign',-170,22,-209,0,0,0,60,7,.6);
  B.mat('fbridgeM',STD({color:0x9fd0d8,roughness:.1,metalness:.4,transparent:true,opacity:.7}));/* glass skybridges */B.add(geoBox(),'fbridgeM',-170+75+(cx0-(-95))/2,11,-250,0,0,0,cx0-(-95),5,6);
  B.add(geoBox(),'fbridgeM',300,11,(116+cz1)/2,0,0,0,7,5,116-cz1);B.mat('fbridgeM',STD({color:0x9fd0d8,roughness:.1,metalness:.4,transparent:true,opacity:.7}));
  /* palm boulevard around the district */for(let x=MZ.x0+10;x<MZ.x1;x+=22)for(const z of [MZ.z0+8,MZ.z1-8])if(!(z>0&&x>-270&&x<-60))palmAt(B,M,x,z,1,r()*6);for(let z=MZ.z0+20;z<MZ.z1;z+=22)for(const x of [MZ.x0+8,MZ.x1-8])palmAt(B,M,x,z,1,r()*6);
  return {LX,LZ,RX,RZ};}
const inLot=(x,z)=>false;
function fountain(L){const g=new THREE.Group();const N=48,jets=[];const geo=new THREE.CylinderGeometry(.35,.9,1,8,1,true);geo.translate(0,.5,0);const mat=new THREE.MeshStandardMaterial({color:0xeaf6ff,emissive:0x9fd8ff,emissiveIntensity:.35,transparent:true,opacity:.75,depthWrite:false});
  const mist=new THREE.SphereGeometry(1,10,8);const mm=new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xbfe6ff,emissiveIntensity:.3,transparent:true,opacity:.35,depthWrite:false});
  for(let i=0;i<N;i++){const t=i/(N-1),a=Math.PI*(.15+.7*t);const x=L.LX+Math.cos(a)*L.RX*.55*(i%2?1:.75),z=L.LZ+Math.sin(a)*L.RZ*.3-8+(i%3)*5;const j=new THREE.Mesh(geo,mat);j.position.set(x,.5,z);const m=new THREE.Mesh(mist,mm);m.position.set(x,1,z);g.add(j);g.add(m);jets.push([j,m,t,i]);}
  g.userData.update=tt=>{const show=(tt%40);for(const [j,m,t,i] of jets){let h;if(show<12)h=20+60*Math.max(0,Math.sin(tt*2.2-t*9));else if(show<24)h=10+120*Math.abs(Math.sin(tt*1.3+i*.35));else if(show<34)h=(i%2?140:40)*(.6+.4*Math.sin(tt*3+t*6));else h=4;j.scale.set(1,h,1);m.position.y=h;m.scale.setScalar(2+h*.05);}};
  return g;}

function losLiberty(opt){opt=opt||{};const B=new Builder(),M=mats(B),r=rng(1234);B.coll=[];
  B.mat('pole',()=>{const c=document.createElement('canvas');c.width=32;c.height=64;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,32,64);for(let j=-4;j<8;j++){x.fillStyle=j%2?'#c0392b':'#2a4fa0';x.beginPath();x.moveTo(0,j*10);x.lineTo(32,j*10+14);x.lineTo(32,j*10+19);x.lineTo(0,j*10+5);x.fill();}const t=new THREE.CanvasTexture(c);return new THREE.MeshStandardMaterial({map:t,emissive:0x222222});});
  const X0=-612,X1=612,Z0=-560,ZB=165;
  ground(B,M.grass,0,-230,1600,860,-.05,12);ground(B,M.sand,0,ZB+28,1500,46,.02,10);
  if(opt.water!==false){const wg=new THREE.PlaneGeometry(2400,900);wg.rotateX(-Math.PI/2);B.add(wg,M.water,0,-.1,ZB+490);}
  const AV=[],ST=[];for(let x=X0;x<=X1;x+=68)AV.push(x);for(let z=Z0;z<=ZB-10;z+=52)ST.push(z);
  ground(B,M.sidewalk,0,(Z0-50+ZB-11)/2,X1-X0+100,ZB-11-Z0+60,.05,8);
  for(const x of AV){if(x>MZ.x0&&x<MZ.x1){road(B,M,x,Z0-40,x,MZ.z0,14,M.asphalt,.12);}else road(B,M,x,Z0-40,x,ST[ST.length-1],14,M.asphalt,.12);}for(const z of ST){if(z>MZ.z0&&z<MZ.z1){road(B,M,X0,z,MZ.x0,z,12,M.asphalt,.16);road(B,M,MZ.x1,z,X1,z,12,M.asphalt,.16);}else road(B,M,X0,z,X1,z,12,M.asphalt,.16);}
  road(B,M,X0-60,ZB,X1+60,ZB,22,M.asphalt,.2);road(B,M,X0-40,Z0-40,X1+40,Z0-40,20,M.asphalt,.2);road(B,M,X0-40,Z0-50,X0-40,ZB-11,20,M.asphalt,.24);road(B,M,X1+40,Z0-50,X1+40,ZB-11,20,M.asphalt,.24);
  for(const x of AV)road(B,M,x,ST[ST.length-1],x,ZB-11,14,M.asphalt,.12);const MD=mallDistrict(B,M,r);
  for(const z of ST){road(B,M,X0-40,z,X0-7,z,12,M.asphalt,.18);road(B,M,X1+7,z,X1+40,z,12,M.asphalt,.18);}
  road(B,M,X0-60,ZB-14,X1+60,ZB-14,6,M.sidewalk,.08);
  for(let x=X0-50;x<=X1+50;x+=22)palmAt(B,M,x,ZB+14,.9+r()*.3,r()*6);
  const park={x0:360,x1:540,z0:-500,z1:-380};ground(B,M.grass,(park.x0+park.x1)/2,(park.z0+park.z1)/2,park.x1-park.x0+4,park.z1-park.z0+4,.3,10);for(let i=0;i<120;i++)treeAt(B,M,park.x0+8+r()*(park.x1-park.x0-16),park.z0+8+r()*(park.z1-park.z0-16),.8+r()*.6);
  {const lg=new THREE.CircleGeometry(24,24);lg.rotateX(-Math.PI/2);B.add(lg,M.water,450,.36,-440);}
  const special=[];let busSt=null;
  {const cx=-10,cz=-60;let y=0;const tiers=[[30,42],[27,40],[24,40],[21,36],[18,34],[15,32],[12,30],[9,28],[6,26]];tiers.forEach(([L,h],i)=>{for(let k=0;k<3;k++){const a=k*Math.PI*2/3+Math.PI/2,ln=L*(1-k*.08);B.add(boxUV(ln,h,13-i*.6,4,4),M.glassSilver,cx+Math.cos(a)*ln/2,y+h/2,cz+Math.sin(a)*ln/2,-a);}B.add(cylUV(9-i*.5,8.5-i*.5,h,12,4,4),M.glassSilver,cx,y+h/2,cz);y+=h;});
   B.add(new THREE.CylinderGeometry(3.2,4.5,40,12),M.chrome,cx,y+20,cz);B.add(new THREE.CylinderGeometry(.6,2.6,90,8),M.chrome,cx,y+85,cz);special.push([cx,cz,46]);}
  {const cx=430,cz=-200;for(let i=0;i<48;i++){B.add(boxUV(26,4.4,26,4,4.4),M.glassTeal,cx,i*4.4+2.2,cz,i*.035);}B.add(geoBox(),M.roof,cx,48*4.4+1,cz,48*.035,0,0,24,2,24);special.push([cx,cz,22]);}
  for(const [cx,cz,h] of [[-420,-390,300],[-370,-440,250]]){B.add(cylUV(17,17,h,3,4,4),M.glassBlue,cx,h/2,cz,.4);B.add(new THREE.ConeGeometry(17,30,3),M.glassBlue,cx,h+15,cz,.4);B.add(new THREE.CylinderGeometry(.4,.6,30,6),M.chrome,cx,h+45,cz);special.push([cx,cz,22]);}
  {const sx=250,sz=ZB+150;const isl=new THREE.CylinderGeometry(34,38,4,32);B.add(isl,M.sand,sx,1,sz);road(B,M,sx,ZB+30,sx,sz-30,8,M.asphalt,1.2);
   const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(52,0);sh.quadraticCurveTo(50,140,6,250);sh.lineTo(0,250);sh.closePath();const sg=new THREE.ExtrudeGeometry(sh,{depth:30,bevelEnabled:true,bevelSize:2,bevelThickness:2,curveSegments:16});sg.translate(-20,0,-15);B.add(sg,M.sailWhite,sx,3,sz,-Math.PI/2);
   B.add(new THREE.CylinderGeometry(2.4,3.2,280,10),M.sailWhite,sx,140,sz-22);for(let i=0;i<6;i++){B.add(geoBox(),M.steel,sx,30+i*38,sz-10,0,0,0,32,1.2,1.2);}
   B.add(new THREE.CylinderGeometry(14,14,1.2,24),M.sailWhite,sx-28,200,sz-10);}
  {const cx=-480,cz=-130;let y=0;for(const [w,h] of [[56,90],[44,110],[34,70],[22,40],[12,20]]){y+=h;B.add(boxUV(w,h,w,4,4),M.deco,cx,y-h/2,cz);B.add(geoBox(),M.stone,cx,y+.5,cz,0,0,0,w+1.2,1.2,w+1.2);}
   B.add(new THREE.CylinderGeometry(4,5.5,30,8),M.stone,cx,y+15,cz);B.add(new THREE.CylinderGeometry(.6,2,46,8),M.steel,cx,y+53,cz);special.push([cx,cz,32]);}
  {const cx=-470,cz=40;tower(B,M,cx,cz,34,34,150,M.decoDark,4,4);tower(B,M,cx,cz,26,26,210,M.decoDark,4,4);let y=210;for(let i=0;i<6;i++){const rr=12-i*1.8;B.add(new THREE.CylinderGeometry(rr*.85,rr,12,4,1),M.chrome,cx,y+6+i*.01,cz,Math.PI/4);y+=11;}B.add(new THREE.ConeGeometry(2,46,8),M.chrome,cx,y+23,cz);special.push([cx,cz,20]);}
  {const cx=50,cz=-420;tower(B,M,cx,cz,40,40,100,M.deco,4,4);tower(B,M,cx,cz,30,30,170,M.deco,4,4);tower(B,M,cx,cz,20,20,215,M.deco,4,4);pyramid(B,M.gold,cx,215,cz,20,22,20);special.push([cx,cz,22]);}
  const inSpecial=(x,z,w)=>special.some(([sx,sz,sr])=>Math.abs(x-sx)<sr+w/2+4&&Math.abs(z-sz)<sr+w/2+4);
  /* a row of small street-front buildings filling one side of a block */
  const frontRow=(x0,x1,zf,depth,face,maxUp)=>{let x=x0;while(x<x1-5){let w=8+r()*5;if(x+w>x1)w=x1-x;const up=r()<.35?0:(r()<.6?4+Math.floor(r()*3)*3.2:10+Math.floor(r()*4)*3.2);storeFront(B,M,x+w/2,zf-Math.cos(face)*depth/2,w-.4,depth,face,Math.min(up,maxUp),r);x+=w;}};
  for(let ai=0;ai<AV.length-1;ai++)for(let si=0;si<ST.length-1;si++){const bx0=AV[ai]+9,bx1=AV[ai+1]-9,bz0=ST[si]+8,bz1=ST[si+1]-8;const cx=(bx0+bx1)/2,cz=(bz0+bz1)/2;
    if(cx>park.x0-10&&cx<park.x1+10&&cz>park.z0-10&&cz<park.z1+10)continue;if(inMall(cx,cz))continue;
    if(ai===3&&si===4){busSt=busStation(B,M,r,bx0,bx1,bz0,bz1);continue;}
    const dc=Math.hypot(cx+10,cz+60),core=dc<200,mid=dc<380;
    if(!core&&!mid){/* neighbourhood: shops + walk-ups on both street fronts, brownstones behind */
      frontRow(bx0,bx1,bz0,15,Math.PI,22);frontRow(bx0,bx1,bz1,15,0,22);
      let x=bx0;while(x<bx1-4){const w=6+r()*3,ww=Math.min(w,bx1-x);const h=10+r()*8;B.add(boxUV(ww-.3,h,bz1-bz0-31,4,4),M.brown,x+ww/2,h/2,cz);B.add(geoBox(),M.roof,x+ww/2,h+.3,cz,0,0,0,ww,.6,bz1-bz0-30.6);x+=ww;}
      continue;}
    const lots=core?[[cx,cz,bx1-bx0,bz1-bz0]]:[[(bx0+cx)/2,cz,(bx1-bx0)/2-1,bz1-bz0],[(cx+bx1)/2,cz,(bx1-bx0)/2-1,bz1-bz0]];
    for(const [lx,lz,lw,ld] of lots){if(inSpecial(lx,lz,Math.max(lw,ld))){continue;}
      if(core){const h=110+Math.pow(r(),1.4)*170,w=Math.min(lw,ld)*.8;const kind=r();
        if(kind<.35){B.add(cylUV(w/2,w/2,h,20,4,4),r()<.5?M.glassBlue:M.glassTeal,lx,h/2,lz);B.add(new THREE.CylinderGeometry(w/2-1,w/2,3,20),M.roof,lx,h+1.5,lz);}
        else if(kind<.7){tower(B,M,lx,lz,w,w*.8,h,r()<.5?M.glassBlue:M.glassSilver,4,4);tower(B,M,lx+w*.15,lz,w*.6,w*.5,h+30,M.glassBlue,4,4);capRoof(B,M,lx+w*.15,h+30,lz,w*.6,w*.5);}
        else{tower(B,M,lx,lz,w,w,h,M.glassTeal,4,4);B.add(new THREE.CylinderGeometry(.5,.8,26,6),M.steel,lx,h+13,lz);capRoof(B,M,lx,h,lz,w,w);}
        /* plaza edges: kiosks/cafes along the front */
        const pz=lz+ld/2-3;for(let k=-1;k<=1;k+=2)storeFront(B,M,lx+k*(lw/2-6),pz,9,6,0,0,r);}
      else{const h=55+Math.pow(r(),1.6)*120,ww=lw*.9,dd=ld*.62,mt=r()<.5?M.deco:(r()<.5?M.decoDark:M.terracotta);let y=0,w2=ww,d2=dd;const steps=1+Math.floor(r()*3);
        for(let s2=0;s2<steps;s2++){const hh=(s2===0?h*.6:h*.4/(steps-1||1));tower(B,M,lx,lz-ld*.1,w2,d2,y+hh,mt,4,4);y+=hh;w2*=.78;d2*=.78;}B.add(geoBox(),M.stone,lx,y+.6,lz-ld*.1,0,0,0,w2/.78+1.2,1.2,d2/.78+1.2);if(r()<.4)waterTower(B,M,lx+w2*.2,y+1.2,lz-ld*.1);
        frontRow(lx-lw/2,lx+lw/2,lz+ld/2,ld*.3,0,7);}}}
  /* beachfront strip: cafes and shops facing the ocean */
  {const zl=ST[ST.length-1]+7,zf=ZB-20;for(let ai=0;ai<AV.length-1;ai++){const bx0=AV[ai]+9,bx1=AV[ai+1]-9;if(250>bx0-10&&250<bx1+10){frontRow(bx0,240,zf,zf-zl-2,0,10);frontRow(262,bx1,zf,zf-zl-2,0,10);continue;}frontRow(bx0,bx1,zf,zf-zl-2,0,r()<.5?10:20);}}
  /* strips between the grid and the ring road */
  for(let si=0;si<ST.length-1;si++){const z0=ST[si]+8,z1=ST[si+1]-8;for(const [xa,face] of [[X0-32,Math.PI/2],[X1+32,-Math.PI/2]]){let z=z0;while(z<z1-5){const w=Math.min(8+r()*4,z1-z);const fx=Math.sin(face);storeFront(B,M,xa-fx*7.5,z+w/2,w-.4,15,face,r()<.5?0:7,r);z+=w;}}}
  const upd=llTransit(B,M,r,busSt);const gg=B.build();gg.userData.coll=B.coll;gg.userData.lay={AV,ST,X0,X1,Z0,ZB,MZ,park,busSt};const FT=fountain(MD);gg.add(FT);gg.userData.update=t=>{upd(t);FT.userData.update(t);};return gg;}
/* =========================== SAINT VALENTINE =========================== */
function svDowntown(B,M,r,ox,oz,river){
  const X0=ox-60,X1=ox+330,Z0=oz-260,Z1=oz+230;const AV=[],ST=[];for(let x=X0;x<=X1;x+=60)AV.push(x);for(let z=Z0;z<=Z1;z+=54)ST.push(z);
  ground(B,M.sidewalk,(X0+X1)/2,(Z0+Z1)/2,X1-X0+20,Z1-Z0+20,.05,8);
  const rz=oz+40;
  for(const x of AV){road(B,M,x,Z0,x,rz-12,13,M.asphalt,.12);road(B,M,x,rz+12,x,Z1,13,M.asphalt,.12);B.add(geoBox(),M.steel,x,1.4,rz,0,0,0,14,1.2,26);B.add(geoBox(),M.dark,x,2.1,rz,0,0,0,14.4,.3,26);for(const s of [-7,7])B.add(geoBox(),M.rail,x+s,2.6,rz,0,0,0,.3,1,26);}
  for(const z of ST)if(Math.abs(z-rz)>20)road(B,M,X0,z,X1,z,12,M.asphalt,.16);
  river.push([X0-80,rz,X1+30,rz,22]);
  const rv=new THREE.PlaneGeometry(X1-X0+110,22);rv.rotateX(-Math.PI/2);B.add(rv,M.water,(X0+X1)/2-25,.22,rz);for(const s of [-1,1])B.add(geoBox(),M.stone,(X0+X1)/2-25,.6,rz+s*11.5,0,0,0,X1-X0+110,1.4,1.2);
  const spec=[];
  /* bundled-tube supertall (Willis style) */
  {const cx=ox+90,cz=oz-80,s=21;const hs=[[1,1,1],[1,1,1],[1,1,1]].map(()=>[]);const H=[[130,165,130],[165,225,205],[100,205,100]];for(let i=0;i<3;i++)for(let j=0;j<3;j++)tower(B,M,cx+(i-1)*s,cz+(j-1)*s,s,s,H[i][j],M.blackGlass,4,4);
   for(const dx of [-6,6])B.add(new THREE.CylinderGeometry(.5,1.2,36,6),M.steel,cx+dx,225+18,cz);spec.push([cx,cz,36]);}
  /* tapered X-braced tower (Hancock style) */
  {const cx=ox+250,cz=oz-200;B.add(new THREE.CylinderGeometry(24,36,190,4,1),M.hancock,cx,95,cz,Math.PI/4);for(const dx of [-5,5])B.add(new THREE.CylinderGeometry(.5,1,40,6),M.dark,cx+dx,210,cz);spec.push([cx,cz,30]);}
  /* silver riverfront tower with setbacks */
  {const cx=ox+150,cz=rz+42;tower(B,M,cx,cz,46,30,90,M.glassSilver,4,4);tower(B,M,cx,cz,36,24,140,M.glassSilver,4,4);tower(B,M,cx,cz,26,18,180,M.glassSilver,4,4);B.add(new THREE.CylinderGeometry(.6,2.4,30,8),M.chrome,cx,195,cz);spec.push([cx,cz,30]);}
  /* white marble box tower */
  {const cx=ox+260,cz=oz-40;tower(B,M,cx,cz,38,38,175,M.white,4,4);capRoof(B,M,cx,175,cz,38,38);spec.push([cx,cz,26]);}
  /* corn-cob twin towers by the river */
  for(const cx of [ox+30,ox+56]){const cz=rz+36;B.add(cylUV(11,11,110,20,4,3),M.terracotta,cx,55,cz);for(let y=6;y<110;y+=3.2)B.add(G.cob||(G.cob=new THREE.CylinderGeometry(13,13,.6,20)),M.stoneW,cx,y,cz);spec.push([cx,cz,16]);}
  /* elevated L loop */
  {const lx0=ox+20,lx1=ox+210,lz0=oz-180,lz1=oz-10,ys=9;const seg=(x1,z1,x2,z2)=>{const len=Math.hypot(x2-x1,z2-z1),a=Math.atan2(z2-z1,x2-x1);B.add(geoBox(),M.dark,(x1+x2)/2,ys,(z1+z2)/2,-a,0,0,len,1.2,7);for(const s of [-1.8,1.8]){B.add(geoBox(),M.rail,(x1+x2)/2-Math.sin(a)*s,ys+.8,(z1+z2)/2+Math.cos(a)*s,-a,0,0,len,.25,.25);}
      for(let t=0;t<=len;t+=14){const px=x1+(x2-x1)*t/len,pz=z1+(z2-z1)*t/len;B.add(geoBox(),M.dark,px,ys/2,pz,-a,0,0,.8,ys,.8);B.add(geoBox(),M.dark,px,ys-.8,pz,-a,0,0,1,.8,8);}};
   seg(lx0,lz0,lx1,lz0);seg(lx1,lz0,lx1,lz1);seg(lx1,lz1,lx0,lz1);seg(lx0,lz1,lx0,lz0);for(let i=0;i<6;i++)B.add(geoBox(),M.train,lx0+30+i*15.5,ys+2.3,lz0,0,0,0,14.5,3,3);}
  const inSpec=(x,z,w)=>spec.some(([sx,sz,sr])=>Math.abs(x-sx)<sr+w/2+3&&Math.abs(z-sz)<sr+w/2+3);
  for(let ai=0;ai<AV.length-1;ai++)for(let si=0;si<ST.length-1;si++){const bx0=AV[ai]+8,bx1=AV[ai+1]-8,bz0=ST[si]+7,bz1=ST[si+1]-7;if(bz0<rz+14&&bz1>rz-14)continue;const cx=(bx0+bx1)/2,cz=(bz0+bz1)/2;
    for(const [lx,lw] of [[(bx0+cx)/2,(bx1-bx0)/2-2],[(cx+bx1)/2,(bx1-bx0)/2-2]]){const lz=cz,ld=bz1-bz0;if(inSpec(lx,lz,Math.max(lw,ld)))continue;const d=Math.hypot(lx-ox-140,lz-oz+60),tall=d<170;
      const h=tall?45+Math.pow(r(),1.3)*105:22+r()*45,mt=tall?[M.blackGlass,M.glassBlue,M.glassSilver,M.terracotta,M.white][Math.floor(r()*5)]:[M.brick,M.terracotta,M.decoDark][Math.floor(r()*3)];
      tower(B,M,lx,lz,lw*.9,ld*.9,h,mt,4,4);B.add(geoBox(),M.roof,lx,h+.5,lz,0,0,0,lw*.9+.6,1,ld*.9+.6);if(!tall&&r()<.3)waterTower(B,M,lx,h+1,lz);}}
  return {X0,X1,Z0,Z1,rz};}
function svOldTown(B,M,r,ox,oz){
  const pal=['#e8c870','#e9a8a0','#f1e6cf','#b9d4b0','#e7c3a0','#d8dfe8','#f0d9a8','#c9b6d6'];const facades=pal.map((c,i)=>{const k='pas'+i;B.mat(k,STD({map:T.pastel(c,i),roughness:.85}));return k;});
  ground(B,M.cobble,ox,oz,520,520,.05,6);
  /* winding streets: polylines */
  const streets=[[[ox-250,oz+200],[ox-170,oz+120],[ox-110,oz+70],[ox-40,oz+20],[ox+40,oz-40],[ox+120,oz-110],[ox+230,oz-170]],
    [[ox-240,oz-120],[ox-150,oz-90],[ox-60,oz-60],[ox+20,oz-30],[ox+110,oz+10],[ox+240,oz+60]],
    [[ox-60,oz+240],[ox-40,oz+150],[ox-20,oz+80],[ox,oz],[ox+20,oz-90],[ox+40,oz-230]],
    [[ox+120,oz+220],[ox+110,oz+140],[ox+80,oz+90],[ox+40,oz+60],[ox-30,oz+40],[ox-140,oz+10],[ox-240,oz+30]]];
  const sq={x:ox+5,z:oz+5,r:34};
  const occupied=[];const free=(x,z,s)=>Math.hypot(x-sq.x,z-sq.z)>sq.r+s&&!occupied.some(([ax,az,as])=>Math.abs(x-ax)<(as+s)*.5+.5&&Math.abs(z-az)<(as+s)*.5+.5);
  const house=(x,z,a,w,d)=>{const h=8+r()*7,f=facades[Math.floor(r()*facades.length)];B.add(boxUV(w,h,d,w/Math.max(1,Math.round(w/6.5)),h/Math.max(2,Math.round(h/4.5))),f,x,h/2,z,a);gable(B,M,M.tile,x,h,z,d+1.2,3.5+r()*2,w+.6,a+Math.PI/2);
    if(r()<.25)B.add(geoBox(),M.stoneW,x,h+2.2,z,a,0,0,1,2.6,1);};
  for(const pl of streets){for(let i=0;i<pl.length-1;i++){const [x1,z1]=pl[i],[x2,z2]=pl[i+1],len=Math.hypot(x2-x1,z2-z1),a=Math.atan2(z2-z1,x2-x1);road(B,M,x1,z1,x2,z2,8,M.cobble,.12+i*.01+streets.indexOf(pl)*.04);
      for(let t=6;t<len-6;t+=12){for(const s of [-1,1]){const px=x1+(x2-x1)*t/len-Math.sin(a)*s*13,pz=z1+(z2-z1)*t/len+Math.cos(a)*s*13;if(!free(px,pz,12))continue;occupied.push([px,pz,12]);house(px,pz,-a,11+r()*2,10+r()*3);}}}}
  /* infill courtyards */
  for(let i=0;i<1400;i++){const px=ox-235+r()*470,pz=oz-235+r()*470;if(!free(px,pz,12))continue;if(Math.hypot(px-(ox-150),pz-(oz-170))<62)continue;occupied.push([px,pz,12]);house(px,pz,r()*.4-.2+(r()<.5?0:Math.PI/2),10+r()*4,10+r()*3);}
  /* town hall square */
  {const g=new THREE.CircleGeometry(sq.r,32);g.rotateX(-Math.PI/2);B.add(g,M.cobble,sq.x,.35,sq.z);B.add(boxUV(26,14,16,3,4),facades[2],sq.x,7,sq.z-sq.r+10);for(let i=0;i<6;i++)B.add(new THREE.CylinderGeometry(.8,.8,10,10),M.stoneW,sq.x-10+i*4,5,sq.z-sq.r+19);gable(B,M,M.stoneW,sq.x,10,sq.z-sq.r+19,24,4,1.6,0);
   B.add(geoBox(),M.stoneW,sq.x,19,sq.z-sq.r+10,0,0,0,6,10,6);B.add(new THREE.CylinderGeometry(2.4,3,6,8),M.stoneW,sq.x,27,sq.z-sq.r+10);B.add(new THREE.ConeGeometry(3,7,8),M.copper,sq.x,33.5,sq.z-sq.r+10);gable(B,M,M.tile,sq.x,14,sq.z-sq.r+10,16+1,4,26,Math.PI/2);}
  /* cathedral + bell tower (classical) */
  {const cx=ox-150,cz=oz-110;B.add(geoBox(),M.stoneW,cx,10,cz,0,0,0,56,20,30);for(let i=0;i<6;i++)B.add(new THREE.CylinderGeometry(1.2,1.3,18,12),M.stoneW,cx+30,9,cz-12.5+i*5);B.add(geoBox(),M.stoneW,cx+30,19,cz,0,0,0,6,2,30);gable(B,M,M.stoneW,cx+30,20,cz,30,7,6,Math.PI/2);gable(B,M,M.slate,cx,20,cz,30,6,56,Math.PI/2);
   for(const s of [-1,0,1])B.add(geoBox(),M.stoneW,cx+30,28+(s?-1:1),cz+s*10,0,0,0,1.4,3+(s?0:2),1.4);
   const bx=cx+34,bz=cz-34;B.add(geoBox(),M.stoneW,bx,9,bz,0,0,0,12,18,12);B.add(geoBox(),M.stoneW,bx,24,bz,0,0,0,10,12,10);B.add(new THREE.CylinderGeometry(4,4.6,10,8),M.stoneW,bx,35,bz);B.add(new THREE.CylinderGeometry(3,3.4,6,8),M.stoneW,bx,43,bz);spire(B,M.copper,bx,46,bz,2.6,8,8);B.add(geoBox(),M.gold,bx,55,bz,0,0,0,.3,2.4,.3);}
  /* gothic red-brick church with spires */
  {const cx=ox+70,cz=oz+150;B.add(geoBox(),M.redBrick,cx,9,cz,0,0,0,36,18,16);gable(B,M,M.tile,cx,18,cz,17,8,36,Math.PI/2);for(const [dz,h] of [[-6,34],[0,44],[6,34]])spire(B,M.redBrick,cx+19,18,cz+dz,1.8,h-18,4);for(const dz of [-8,8])spire(B,M.redBrick,cx+19,0,cz+dz,1.6,30,4);spire(B,M.redBrick,cx-15,18,cz,1.4,16,4);}
  /* baroque twin-tower church */
  {const cx=ox+150,cz=oz-60;B.add(geoBox(),M.stoneW,cx,10,cz,0,0,0,42,20,22);gable(B,M,M.tile,cx,20,cz,23,7,42,Math.PI/2);for(const dz of [-9,9]){B.add(geoBox(),M.stoneW,cx+22,16,cz+dz,0,0,0,7,32,7);B.add(new THREE.CylinderGeometry(2.8,3.4,6,8),M.stoneW,cx+22,35,cz+dz);B.add(new THREE.SphereGeometry(3,10,8,0,Math.PI*2,0,Math.PI/2),M.copper,cx+22,38,cz+dz);B.add(new THREE.CylinderGeometry(.8,1,4,8),M.copper,cx+22,42,cz+dz);spire(B,M.copper,cx+22,44,cz+dz,1,4,8);}}
  /* castle hill with octagonal brick tower */
  {const cx=ox-150,cz=oz-170;B.add(new THREE.CylinderGeometry(26,58,42,24),M.grass,cx,21,cz);for(let i=0;i<40;i++){const a=r()*6.28,d=30+r()*24;treeAt(B,M,cx+Math.cos(a)*d,cz+Math.sin(a)*d,.6+r()*.4);}
   B.add(new THREE.CylinderGeometry(7,7.6,20,8),M.redBrick,cx,52,cz);for(let i=0;i<8;i++){const a=i/8*6.283;B.add(geoBox(),M.redBrick,cx+Math.cos(a)*7,63,cz+Math.sin(a)*7,-a,0,0,2,2,2);}B.add(geoBox(),M.steel,cx,70,cz,0,0,0,.25,12,.25);
   B.add(geoBox(),M.mat?M.gold:M.gold,cx+1.6,74.5,cz,0,0,0,3,.9,.05);B.mat('flagG',STD({color:0x1f7a3a,roughness:.9}));B.add(geoBox(),'flagG',cx+1.6,73.6,cz,0,0,0,3,.9,.05);B.mat('flagR',STD({color:0xb32a22,roughness:.9}));B.add(geoBox(),'flagR',cx+1.6,72.7,cz,0,0,0,3,.9,.05);
   for(let k=0;k<12;k++){const a=-1.2+k*.1;B.add(geoBox(),M.cobble,cx+Math.cos(a)*(40-k*1.2),3+k*3.2,cz+Math.sin(a)*(40-k*1.2),-a,0,0,8,.4,3);}}
  /* city gate */
  {const gx=ox-40,gz=oz+250;B.add(geoBox(),M.stoneW,gx,8,gz,0,0,0,22,16,8);B.add(geoBox(),M.dark,gx,4,gz,0,0,0,8,8,8.2);gable(B,M,M.tile,gx,16,gz,9,5,23,Math.PI/2);B.add(geoBox(),M.glowWarm,gx,12,gz-4.2,0,0,0,6,3,.2);}
  /* old wall fragments */
  for(let i=0;i<10;i++){const a=i/10*Math.PI*1.2+2.2,d=268;B.add(geoBox(),M.redBrick,ox+Math.cos(a)*d,4,oz+Math.sin(a)*d,-a+Math.PI/2,0,0,46,8,4);}
}
function saintValentine(opt){opt=opt||{};const B=new Builder(),M=mats(B),r=rng(777);
  /* layout: old town west, downtown centre, Gold Lake east */
  const LX=430;
  ground(B,M.grass,-150,0,1500,1100,-.05,14);
  if(opt.lake!==false){const ls=new THREE.Shape();const lp=[[0,-600],[350,-760],[800,-820],[1200,-650],[1450,-250],[1500,200],[1300,600],[850,800],[400,760],[0,600]];ls.moveTo(lp[0][0],-lp[0][1]);new THREE.SplineCurve(lp.slice(1,-1).map(q=>new THREE.Vector2(q[0],-q[1]))).getPoints(60).forEach(v=>ls.lineTo(v.x,v.y));ls.lineTo(lp[9][0],-lp[9][1]);ls.closePath();const lg=new THREE.ShapeGeometry(ls);lg.rotateX(-Math.PI/2);B.add(lg,M.goldWater,LX+8,.04,0);ground(B,M.sand,LX-8,0,26,1100,.1,10);}
  const river=[];const dt=svDowntown(B,M,r,40,0,river);
  svOldTown(B,M,r,-480,-20);
  /* lakefront drive + park */
  road(B,M,LX-30,-540,LX-30,540,18,M.asphalt,.22);ground(B,M.grass,LX-58,0,36,1100,.1,10);for(let z=-520;z<=520;z+=16)treeAt(B,M,LX-56+(Math.random()-.5)*10,z,.8);
  for(let i=0;i<4;i++){B.add(geoBox(),M.stone,LX+40,1,-300+i*180,0,0,0,80,2,10);}
  /* roads around + between cities */
  road(B,M,-800,-320,LX-30,-320,18,M.asphalt,.26);road(B,M,-800,300,LX-30,300,18,M.asphalt,.26);road(B,M,-800,-329,-800,309,18,M.asphalt,.3);
  road(B,M,-240,-20,-20,-20,16,M.asphalt,.34);road(B,M,-240,-311,-240,291,14,M.asphalt,.3);
  for(const [x1,z1,x2,z2] of [[-800,-320,-1100,-500],[-800,300,-1100,520]])road(B,M,x1,z1,x2,z2,18,M.asphalt,.28);
  /* river continues west between old town and downtown, bridges */
  {const rz=dt.rz;const rv=new THREE.PlaneGeometry(22,rz+600);rv.rotateX(-Math.PI/2);B.add(rv,M.water,-125,.2,(rz-600)/2+11);for(const s of [-1,1])B.add(geoBox(),M.stone,-125+s*11.5,.6,(rz-600)/2+11,0,0,0,1.2,1.4,rz+600);
   for(const z of [-20,-320]){B.add(geoBox(),M.stone,-125,1.4,z,0,0,0,26,1.2,16);for(const s of [-7,7])B.add(geoBox(),M.stone,-125,2.4,z+s,0,0,0,26,1.2,.6);}
   B.add(geoBox(),M.stone,LX-30,1.4,rz,0,0,0,18,1.2,26);}
  const grp=B.build();
  if(opt.label!==false){}
  return grp;}
/* ---------- transit helpers ---------- */
function cornerPath(pts,rad,y,closed){const V=p=>new THREE.Vector3(p[0],y,p[1]);const cp=new THREE.CurvePath();const n=pts.length;
  const corner=i=>{const a=V(pts[(i-1+n)%n]),b=V(pts[i]),c=V(pts[(i+1)%n]);return [b.clone().add(a.clone().sub(b).setLength(rad)),b,b.clone().add(c.clone().sub(b).setLength(rad))];};
  let last;if(closed){const start=V(pts[0]).lerp(V(pts[1]),.5);last=start;for(let k=1;k<=n;k++){const [p1,b,p2]=corner(k%n);cp.add(new THREE.LineCurve3(last,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,b,p2));last=p2;}cp.add(new THREE.LineCurve3(last,start));}
  else{last=V(pts[0]);for(let i=1;i<n-1;i++){const [p1,b,p2]=corner(i);cp.add(new THREE.LineCurve3(last,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,b,p2));last=p2;}cp.add(new THREE.LineCurve3(last,V(pts[n-1])));}
  return cp;}
function samplePath(path,step){const L=path.getLength(),n=Math.max(2,Math.ceil(L/step)),pts=[];for(let i=0;i<=n;i++)pts.push(path.getPointAt(i/n));return {L,pts};}
function nearestS(path,x,z){const L=path.getLength();let best=0,bd=1e18;for(let i=0;i<=3000;i++){const p=path.getPointAt(i/3000),d=(p.x-x)**2+(p.z-z)**2;if(d<bd){bd=d;best=i/3000*L;}}return best;}
function poseAt(path,s,off,closed){const L=path.getLength();let u=s/L;if(closed)u=((u%1)+1)%1;else u=Math.min(1,Math.max(0,u));const p=path.getPointAt(u),t=path.getTangentAt(u);return {x:p.x-t.z*off,y:p.y,z:p.z+t.x*off,a:Math.atan2(t.z,t.x)};}
function sideTex(key,draw){return tex(key,512,128,draw);}
function metroCarMat(){return new THREE.MeshStandardMaterial({map:sideTex('metroSide',(x,w,h)=>{x.fillStyle='#eef3f6';x.fillRect(0,0,w,h);x.fillStyle='#1a4d9c';x.fillRect(0,78,w,50);
  x.fillStyle='#3fb6e6';x.beginPath();x.moveTo(0,86);x.bezierCurveTo(160,70,330,112,512,84);x.lineTo(512,96);x.bezierCurveTo(330,124,160,82,0,98);x.fill();
  x.fillStyle='#0d1824';x.fillRect(0,30,w,40);x.fillStyle='#b8c4cc';for(let i=0;i<=8;i++)x.fillRect(i*64,30,4,40);x.fillStyle='#2a3a48';x.fillRect(120,26,40,84);x.fillRect(350,26,40,84);x.fillStyle='#c9d3da';x.fillRect(139,26,2,84);x.fillRect(369,26,2,84);}),roughness:.35,metalness:.35});}
function trainCarMat(){return new THREE.MeshStandardMaterial({map:sideTex('railSide',(x,w,h)=>{x.fillStyle='#d9dde1';x.fillRect(0,0,w,h);x.fillStyle='#b3221c';x.fillRect(0,100,w,14);x.fillStyle='#14202b';x.fillRect(0,24,w,26);x.fillRect(0,62,w,26);x.fillStyle='#c4c9ce';for(let i=0;i<=10;i++){x.fillRect(i*51,24,3,26);x.fillRect(i*51,62,3,26);}x.fillStyle='#3b4652';x.fillRect(20,20,34,96);x.fillRect(458,20,34,96);}),roughness:.4,metalness:.4});}
function busMat(){return new THREE.MeshStandardMaterial({map:sideTex('busSide',(x,w,h)=>{x.fillStyle='#f3f3f0';x.fillRect(0,0,w,h);x.fillStyle='#c8102e';x.fillRect(0,92,w,20);x.fillStyle='#16202a';x.fillRect(0,28,w,48);x.fillStyle='#e6e6e6';for(let i=0;i<=7;i++)x.fillRect(i*73,28,4,48);x.fillStyle='#2d3742';x.fillRect(60,28,40,90);x.fillStyle='#1a1a1a';x.fillRect(0,118,w,10);}),roughness:.5,metalness:.2});}
function makeCar(mat,len,hgt,wid,lead,noseCol){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(len,hgt,wid),mat);b.position.y=hgt/2+.6;g.add(b);
  const dk=new THREE.MeshStandardMaterial({color:0x222428,roughness:.8});const u=new THREE.Mesh(new THREE.BoxGeometry(len*.9,.6,wid*.8),dk);u.position.y=.3;g.add(u);
  if(lead){const nm=new THREE.MeshStandardMaterial({color:noseCol,roughness:.3,metalness:.4});const n=new THREE.Mesh(new THREE.SphereGeometry(1,16,10,0,Math.PI*2,0,Math.PI/2),nm);n.rotation.z=-Math.PI/2;n.scale.set(hgt*.5,2.4,wid*.5);n.position.set(len/2,hgt/2+.6,0);g.add(n);
    const ws=new THREE.Mesh(new THREE.BoxGeometry(.2,hgt*.45,wid*.8),new THREE.MeshStandardMaterial({color:0x0b1520,roughness:.1,metalness:.6}));ws.position.set(len/2+1.55,hgt*.66+.6,0);ws.rotation.z=-.75;g.add(ws);
    const hl=new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xfff2cc,emissiveIntensity:1});for(const s of [-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(.2,.35,.6),hl);l.position.set(len/2+2.1,1.4,s*wid*.3);g.add(l);}}
  return g;}
function trainSet(n,mat,len,hgt,wid,noseCol){const cars=[];for(let i=0;i<n;i++){const c=makeCar(mat,len,hgt,wid,i===0||i===n-1,noseCol);if(i===n-1)c.children.forEach(m=>{if(m.geometry&&m.geometry.type==='SphereGeometry'||m.position.x>len/2){m.position.x*=-1;m.rotation.z*=-1;}});cars.push(c);}return cars;}
/* elevated guideway in the Dubai style */
function viaduct(B,M,path,y,pierEvery){const {L,pts}=samplePath(path,3);for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],len=a.distanceTo(b)+.05,ang=-Math.atan2(b.z-a.z,b.x-a.x),mx=(a.x+b.x)/2,mz=(a.z+b.z)/2;
    B.add(geoBox(),M.stoneW,mx,y-1,mz,ang,0,0,len,2,9);B.add(geoBox(),M.stone,mx,y-2.3,mz,ang,0,0,len,.8,5.5);
    for(const s of [-4.3,4.3])B.add(geoBox(),M.stoneW,mx-Math.sin(-ang)*s*0+(-Math.sin(ang))*0+Math.sin(ang)*s,y+.55,mz+Math.cos(ang)*s,ang,0,0,len,1.1,.4);
    for(const s of [-2.9,-1.5,1.5,2.9])B.add(geoBox(),M.rail,mx+Math.sin(ang)*s,y+.1,mz+Math.cos(ang)*s,ang,0,0,len,.2,.15);}
  for(let s=0;s<L;s+=pierEvery){const p=path.getPointAt(s/L),t=path.getTangentAt(s/L),ang=-Math.atan2(t.z,t.x);B.add(G.pier||(G.pier=new THREE.CylinderGeometry(1.1,1.3,1,12)),M.stoneW,p.x,(y-2.6)/2,p.z,0,0,0,1,y-2.6,1);B.add(geoBox(),M.stoneW,p.x,y-2.9,p.z,ang,0,0,2.4,1.4,8);}}
function goldStation(B,M,path,s,len,y){const L=path.getLength(),p=path.getPointAt(s/L),t=path.getTangentAt(s/L),ang=-Math.atan2(t.z,t.x);
  B.mat('goldShell',()=>new THREE.MeshStandardMaterial({map:tex('gshell',256,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#f3d27a');g.addColorStop(.5,'#b8862e');g.addColorStop(1,'#e9c46a');x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<w;i+=16){x.fillStyle='rgba(90,60,10,.45)';x.fillRect(i,0,3,h);x.fillStyle='rgba(255,240,190,.35)';x.fillRect(i+4,0,2,h);}}),roughness:.3,metalness:.85,side:THREE.DoubleSide}));
  B.add(geoBox(),M.stoneW,p.x,y-.6,p.z,ang,0,0,len,1.6,15);B.add(geoBox(),M.stone,p.x,y-3.5,p.z,ang,0,0,len*.6,4.4,13);
  const sh=G.shell||(G.shell=(()=>{const g=new THREE.CylinderGeometry(8,8,1,28,1,true,0,Math.PI);g.rotateZ(Math.PI/2);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*6,uv.getY(i));return g;})());
  B.add(sh,'goldShell',p.x,y+.2,p.z,ang,0,0,len,.85,.95);
  const cap=G.cap||(G.cap=new THREE.SphereGeometry(8,20,10,0,Math.PI*2,0,Math.PI/2));for(const k of [-1,1])B.add(cap,'goldShell',p.x+Math.cos(-ang)*k*len/2,y+.2,p.z+Math.sin(-ang)*k*len/2,ang,0,0,.55,.85,.95);
  for(const k of [-1,1]){const ex=p.x+Math.cos(-ang)*k*(len/2-8),ez=p.z+Math.sin(-ang)*k*(len/2-8);B.add(geoBox(),'goldShell',ex,(y-1.4)/2,ez,ang,0,0,4,y-1.4,4);B.add(geoBox(),M.glowWarm,ex,(y-1.4)/2,ez,ang,0,0,4.1,y-3,1.2);}}
/* ---------- Los Liberty transit: metro, bus station, buses ---------- */
function busStation(B,M,r,bx0,bx1,bz0,bz1){const cx=(bx0+bx1)/2,cz=(bz0+bz1)/2,w=bx1-bx0,d=bz1-bz0;
  ground(B,M.asphalt,cx,cz,w,d,.3,6);B.add(boxUV(w,9,9,4,4),M.glassTeal,cx,4.5,bz0+4.5);B.add(geoBox(),M.stoneW,cx,9.4,bz0+4.5,0,0,0,w+1,.8,10);
  B.add(geoBox(),signMatTxt(B,'LOS LIBERTY BUS STATION','#c8102e','#ffffff'),cx,7.6,bz0+9.1,0,0,0,w*.7,1.6,.3);
  const wav=G.wave||(G.wave=new THREE.CylinderGeometry(6,6,1,20,1,true,Math.PI*.25,Math.PI*.5));for(let i=0;i<4;i++){const z=bz0+13+i*5.6;B.add(wav,M.sailWhite,cx,3.2,z,0,0,Math.PI/2,1,w-4,.5);}
  for(let i=0;i<6;i++){const x=bx0+6+i*(w-12)/5;B.add(geoBox(),M.steel,x,3.3,cz+6,0,0,0,.4,6.6,.4);B.add(geoBox(),M.sidewalk,x,.5,cz+6,0,0,0,2.2,.4,d-16);}
  return {cx,cz,w,d};}
function signMatTxt(B,t,bg,fg){const k='sg_'+t;B.mat(k,()=>{const c=document.createElement('canvas');c.width=1024;c.height=96;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,1024,96);x.fillStyle=fg;x.font='bold 58px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(t,512,50);const tx=new THREE.CanvasTexture(c);if(THREE.sRGBEncoding)tx.encoding=THREE.sRGBEncoding;return new THREE.MeshStandardMaterial({map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.4});});return k;}
function llTransit(B,M,r,bus){const Y=13,movers=[];const grp=new THREE.Group();
  const loop=cornerPath([[-476,-508],[476,-508],[476,116],[-476,116]],6,Y,true);viaduct(B,M,loop,Y,30);
  const coast=cornerPath([[-720,165],[0,165],[720,165]],6,Y,false);viaduct(B,M,coast,Y,30);
  for(const [x,z] of [[0,-508],[476,-200],[0,116],[-476,-200]])goldStation(B,M,loop,nearestS(loop,x,z),70,Y);
  for(const x of [-560,-180,200,560])goldStation(B,M,coast,nearestS(coast,x,165),70,Y);
  const mm=metroCarMat(),bm=busMat();
  const addTrain=(path,closed,n,s0,dir,off,spd,len)=>{const cars=trainSet(n,mm,len,3.3,3,0x1a4d9c);cars.forEach(c=>grp.add(c));movers.push({path,closed,cars,s0,dir,off,spd,len:len+.8});};
  const Ll=loop.getLength();for(let k=0;k<3;k++){addTrain(loop,true,5,k*Ll/3,1,-2.2,16,17);addTrain(loop,true,5,k*Ll/3+Ll/6,-1,2.2,16,17);}
  addTrain(coast,false,5,300,1,-2.2,16,17);addTrain(coast,false,5,1100,-1,2.2,16,17);
  /* buses: circle the blocks around the bus station */
  const broute=cornerPath([[-408,-404],[-136,-404],[-136,-248],[-408,-248]],7,.35,true);const BL=broute.getLength();
  for(let k=0;k<4;k++){const c=makeCar(bm,12,3.1,2.6,false);c.userData.oldBus=1;grp.add(c);movers.push({path:broute,closed:true,cars:[c],s0:k*BL/4,dir:1,off:3,spd:9,len:12});}
  /* parked buses in the bays */
  for(let i=0;i<5;i++){const c=makeCar(bm,12,3.1,2.6,false);c.userData.oldBus=2;c.position.set(bus.cx-bus.w/2+9+i*(bus.w-16)/4,.3,bus.cz+2);c.rotation.y=Math.PI/2+.5;grp.add(c);}
  B.extra.push(grp);
  return function(t){for(const m of movers){const L=m.path.getLength();let s=m.s0+m.dir*m.spd*t;let dir=m.dir;
      if(!m.closed){const span=L-m.len*m.cars.length-20,ph=((s%(2*span))+2*span)%(2*span);dir=ph<span?1:-1;s=dir>0?ph+m.len*m.cars.length+10:2*span-ph+10;}
      m.cars.forEach((c,i)=>{const P=poseAt(m.path,s-dir*i*m.len,m.off,m.closed);c.position.set(P.x,P.y,P.z);c.rotation.y=-P.a+(dir<0?Math.PI:0);});}};}
/* ---------- the island: railway loop through Los Liberty, Colter and Saint Valentine ---------- */
const SV_OFF=[1400,-2600];
const ISLAND=[[-1150,214],[1150,214],[2300,60],[3900,-700],[4200,-2100],[3950,-3700],[2600,-4350],[500,-4300],[-1300,-3950],[-3000,-4200],[-5200,-4650],[-7700,-4300],[-7900,-800],[-7400,2500],[-4800,2800],[-2900,2000],[-2050,420]];
const RAIL=[[0,-700],[900,-700],[1500,-1100],[1700,-1800],[1500,-2220],[1000,-2235],[400,-2200],[-400,-2050],[-1400,-1720],[-2200,-1480],[-2650,-1000],[-2050,-760],[-900,-700]];
function inPoly(x,z,P){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,zi]=P[i],[xj,zj]=P[j];if(((zi>z)!==(zj>z))&&(x<(xj-xi)*(z-zi)/(zj-zi)+xi))c=!c;}return c;}
function colter(B,M,r,ox,oz){B.mat('log',()=>new THREE.MeshStandardMaterial({map:tex('logT',128,128,(x,w,h)=>{x.fillStyle='#6b4a2c';x.fillRect(0,0,w,h);for(let y=0;y<h;y+=16){x.fillStyle='#4a3220';x.fillRect(0,y+13,w,3);x.fillStyle='rgba(255,220,170,.1)';x.fillRect(0,y+2,w,3);}}),roughness:.95}));
  road(B,M,ox-220,oz,ox+220,oz,10,M.cobble,.3);road(B,M,ox,oz-160,ox,oz+170,10,M.cobble,.34);
  for(let i=0;i<46;i++){const along=r()<.6,s=(r()*2-1)*(along?200:150),side=r()<.5?-1:1,x=along?ox+s:ox+side*(16+r()*6),z=along?oz+side*(16+r()*6):oz+s;if(Math.abs(x-ox)<12&&Math.abs(z-oz)<12)continue;
    const w=8+r()*5,d=10+r()*4,h=4+r()*3,face=along?0:Math.PI/2;B.add(boxUV(w,h,d,4,4),'log',x,h/2,z,face);gable(B,M,M.slate,x,h,z,d+1,3,w+.6,face+Math.PI/2);}
  B.add(geoBox(),M.stoneW,ox+60,6,oz-40,0,0,0,12,12,22);gable(B,M,M.slate,ox+60,12,oz-40,13,5,22,Math.PI/2);B.add(geoBox(),M.stoneW,ox+60,16,oz-53,0,0,0,5,10,5);spire(B,M.slate,ox+60,21,oz-53,3.6,10,4);
  waterTower(B,M,ox-60,0,oz-50);for(let i=0;i<60;i++){const a=r()*6.28,d=170+r()*120;treeAt(B,M,ox+Math.cos(a)*d,oz+Math.sin(a)*d,.9+r()*.5);}}
function island(opt){const B=new Builder(),M=mats(B),r=rng(4242);
  const sh=new THREE.Shape();const cpts=new THREE.SplineCurve(ISLAND.map(p=>new THREE.Vector2(p[0],-p[1]))).getPoints(200);sh.setFromPoints(cpts);const ig=new THREE.ShapeGeometry(sh,1);ig.rotateX(-Math.PI/2);
  const uv=ig.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/40,uv.getY(i)/40);B.add(ig,M.grass,0,-.3,0);
  const og=new THREE.PlaneGeometry(40000,40000);og.rotateX(-Math.PI/2);B.add(og,M.water,0,-1,0);
  {const lg=new THREE.CircleGeometry(320,40);lg.rotateX(-Math.PI/2);B.add(lg,M.water,-1000,-.15,-1330);}
  if(!(opt&&opt.noColter))colter(B,M,r,-2200,-1680);
  /* railway */
  const rail=new THREE.CatmullRomCurve3(RAIL.map(p=>new THREE.Vector3(p[0],.45,p[1])),true,'centripetal');const RL=rail.getLength();
  B.mat('track',()=>{const t=tex('trackT',256,128,(x,w,h)=>{x.fillStyle='#7d776e';x.fillRect(0,0,w,h);const q=rng(5);for(let i=0;i<2500;i++){x.fillStyle=`rgba(${q()<.5?40:200},${q()<.5?40:190},${q()<.5?40:170},.25)`;x.fillRect(q()*w,q()*h,2,2);}
      for(const [a,b] of [[16,54],[74,112]]){for(let u=0;u<w;u+=32){x.fillStyle='#4a3a2a';x.fillRect(u+6,a,14,b-a);}x.fillStyle='#b9bec4';x.fillRect(0,a+7,w,3);x.fillRect(0,b-10,w,3);}});return new THREE.MeshStandardMaterial({map:t,roughness:.9});});
  {const N=1600,pos=[],uvs=[],idx=[];let acc=0,prev=null;for(let i=0;i<=N;i++){const u=i/N,p=rail.getPointAt(u%1),t=rail.getTangentAt(u%1);if(prev)acc+=p.distanceTo(prev);prev=p;const nx=-t.z,nz=t.x;
      pos.push(p.x+nx*6,p.y,p.z+nz*6,p.x-nx*6,p.y,p.z-nz*6);uvs.push(acc/8,0,acc/8,1);if(i<N)idx.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));g.setIndex(idx);g.computeVertexNormals();
    if(g.attributes.normal.getY(0)<0){idx.reverse();g.setIndex(idx);g.computeVertexNormals();}B.add(g.toNonIndexed(),'track',0,0,0);}
  const station=(x,z,name,big)=>{const s=nearestS(rail,x,z),u=s/RL,p=rail.getPointAt(u),t=rail.getTangentAt(u),ang=-Math.atan2(t.z,t.x),nx=-t.z,nz=t.x;const L=big?220:110;
    for(const k of [-1,1])B.add(geoBox(),M.sidewalk,p.x+nx*k*9,.9,p.z+nz*k*9,ang,0,0,L,1,5);
    const bx=p.x+nx*20,bz=p.z+nz*20;
    if(big){B.add(boxUV(150,22,26,4,4),M.deco,bx,11,bz,ang);B.add(geoBox(),M.stone,bx,22.6,bz,ang,0,0,152,1.2,28);B.add(G.shed||(G.shed=(()=>{const g=new THREE.CylinderGeometry(20,20,1,24,1,true,0,Math.PI);g.rotateZ(Math.PI/2);return g;})()),(B.mat('shedGlass',()=>new THREE.MeshStandardMaterial({color:0x9fd0d8,roughness:.1,metalness:.3,transparent:true,opacity:.35,side:THREE.DoubleSide,depthWrite:false})),'shedGlass'),p.x,1,p.z,ang,0,0,L,1,1.1);
      for(let q=-L/2;q<=L/2;q+=22)B.add(G.arch||(G.arch=new THREE.TorusGeometry(20,.35,6,24,Math.PI)),M.steel,p.x+Math.cos(-ang)*q,1,p.z+Math.sin(-ang)*q,ang+Math.PI/2);
      B.add(geoBox(),signMatTxt(B,name,'#1d2b3a','#f2d27a'),bx-nx*13.2,17,bz-nz*13.2,ang,0,0,90,4,.4);B.add(new THREE.CylinderGeometry(4,4,.6,24),M.stoneW,bx-nx*13.4,14,bz-nz*13.4,ang,Math.PI/2);}
    else{B.add(boxUV(36,8,12,4,4),big===0?(B.buckets.has('log')?'log':M.wood):M.brick,bx,4,bz,ang);gable(B,M,M.slate,bx,8,bz,13,3.5,37,ang+Math.PI/2);for(const k of [-1,1])B.add(geoBox(),M.wood,p.x+nx*k*9,4.5,p.z+nz*k*9,ang,0,0,40,.4,5.5);
      B.add(geoBox(),signMatTxt(B,name,'#2a3a2a','#ffffff'),bx-nx*6.3,6,bz-nz*6.3,ang,0,0,24,1.8,.3);}
    return s;};
  station(0,-700,'LOS LIBERTY CENTRAL',true);station(1150,-2235,'SAINT VALENTINE',false);station(-2200,-1480,'COLTER',0);
  /* forests */
  const rp=[];for(let i=0;i<500;i++){const p=rail.getPointAt(i/500);rp.push([p.x,p.z]);}
  const ok=(x,z)=>{if(!inPoly(x,z,ISLAND))return false;if(x<-2750&&x>-7100&&z>-3500&&z<1700)return false;{const HP=[[0,-600],[0,-1100],[700,-1700],[1400,-2060],[1400,-2320]];for(let i=0;i<HP.length-1;i++){const [ax,az]=HP[i],[bx,bz]=HP[i+1],vx=bx-ax,vz=bz-az,L2=vx*vx+vz*vz,t=Math.max(0,Math.min(1,((x-ax)*vx+(z-az)*vz)/L2));if(Math.hypot(x-ax-vx*t,z-az-vz*t)<230)return false;}for(const [sx,sz] of [[560,-1150],[300,-1920],[-420,-880]])if(Math.abs(x-sx)<200&&Math.abs(z-sz)<160)return false;}if(x>-760&&x<760&&z>-740&&z<260)return false;if(x>480&&x<3500&&z>-3250&&z<-1950)return false;if(Math.hypot(x+2200,z+1680)<320||Math.hypot(x+1000,z+1330)<360)return false;
    for(const [a,b] of rp)if((a-x)**2+(b-z)**2<900)return false;return true;};
  const trees=[];let tries=0;while(trees.length<3600&&tries<60000){tries++;const cx=-7400+r()*11600,cz=-4300+r()*4500;if(!ok(cx,cz))continue;trees.push([cx,cz,.9+r()*.9]);}
  const tm=new THREE.InstancedMesh(new THREE.ConeGeometry(4,12,7).translate(0,8,0),new THREE.MeshStandardMaterial({color:0x2c4f2a,roughness:1}),trees.length);const m4=new THREE.Matrix4();
  trees.forEach(([x,z,s],i)=>{m4.makeScale(s,s,s);m4.setPosition(x,0,z);tm.setMatrixAt(i,m4);});B.extra.push(tm);
  /* labels */
  const labels=new THREE.Group();labels.name='labels';B.extra.push(labels);
  const lab=(t,x,y,z)=>{const c=document.createElement('canvas');c.width=1024;c.height=200;const g=c.getContext('2d');g.font='bold 96px Arial';g.textAlign='center';g.textBaseline='middle';g.lineWidth=14;g.strokeStyle='rgba(0,0,0,.75)';g.strokeText(t,512,100);g.fillStyle='#fff';g.fillText(t,512,100);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false,transparent:true}));sp.scale.set(900,176,1);sp.position.set(x,y,z);sp.renderOrder=10;labels.add(sp);};
  lab('LOS LIBERTY',0,700,-200);lab('SAINT VALENTINE',SV_OFF[0]-100,600,SV_OFF[1]);lab('GOLD LAKE',SV_OFF[0]+1250,300,SV_OFF[1]);lab('COLTER',-2200,350,-1680);lab('LEMONOYE LAKE',-1000,250,-1330);
  /* intercity trains */
  const tm2=trainCarMat(),grp=new THREE.Group(),movers=[];
  for(const [s0,dir,off] of [[0,1,-2.5],[RL/2,-1,2.5]]){const cars=trainSet(7,tm2,24,4.4,3.2,0xb3221c);cars.forEach(c=>grp.add(c));movers.push({s0,dir,off,cars});}
  B.extra.push(grp);
  const g=B.build();g.userData.update=t=>{for(const m of movers){const s=m.s0+m.dir*40*t;m.cars.forEach((c,i)=>{const P=poseAt(rail,s-m.dir*i*24.8,m.off,true);c.position.set(P.x,.45,P.z);c.rotation.y=-P.a+(m.dir<0?Math.PI:0);});}};
  return g;}

/* =========================== LIBERTY ROAD: Sheikh Zayed-style highway from Los Liberty to Saint Valentine, with suburbs =========================== */
function sheikhZayed(){const B=new Builder(),M=mats(B),r=rng(9090);const g0=new THREE.Group();
  B.mat('gantry',STD({map:tex('gantryT',256,64,(x,w,h)=>{x.fillStyle='#1e6b3a';x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=3;x.strokeRect(4,4,w-8,h-8);x.fillStyle='#fff';x.font='bold 22px Arial';x.fillText('↑ SAINT VALENTINE',12,28);x.font='18px Arial';x.fillText('Los Liberty · Airport ↓',12,52);}),emissive:0x113a22,roughness:.6}));
  B.mat('fbridge',STD({color:0x9fd0d8,roughness:.1,metalness:.4,transparent:true,opacity:.7}));
  const P=[[0,-600],[0,-1100],[700,-1700],[1400,-2060],[1400,-2320]];
  const inCity=(x,z)=>(z>-720&&Math.abs(x)<720)||(z<-2240&&x>480&&x<2500);
  const segs=[];for(let i=0;i<P.length-1;i++){const [x1,z1]=P[i],[x2,z2]=P[i+1],len=Math.hypot(x2-x1,z2-z1),dx=(x2-x1)/len,dz=(z2-z1)/len;segs.push({x1,z1,x2,z2,len,dx,dz,nx:-dz,nz:dx});}
  const at=(s,t,o)=>[s.x1+s.dx*t+s.nx*o,s.z1+s.dz*t+s.nz*o];
  const band=(s,o,w,mat,y,ext)=>{const e=ext||0;const [a,b]=at(s,-e,o),[c,d]=at(s,s.len+e,o);road(B,M,a,b,c,d,w,mat,y);};
  for(const s of segs){band(s,-16,25,M.asphalt,.3,10);band(s,16,25,M.asphalt,.3,10);band(s,0,7,M.grass,.36,6);for(const o of [-41,41])band(s,o,11,M.asphalt,.28,8);for(const o of [-52,52])band(s,o,8,M.sidewalk,.33,8);
    for(const o of [-3.8,3.8])band(s,o,.6,M.stone,.5,6);for(const o of [-29,29])band(s,o,2.5,M.grass,.34,6);
    /* median palms + twin street lights */for(let t=12;t<s.len;t+=24){const [x,z]=at(s,t,0);palmAt(B,M,x,z,1+r()*.2,r()*6);if(Math.round(t/24)%2===0){B.add(new THREE.CylinderGeometry(.18,.25,14,6),M.steel,x+s.dx*6,7,z+s.dz*6);for(const sd of [-1,1]){const [lx,lz]=at(s,t+6,sd*5);B.add(geoBox(),M.glowWarm,lx,13.6,lz,0,0,0,2.2,.3,.8);B.add(geoBox(),M.steel,(lx+x+s.dx*6)/2,13.9,(lz+z+s.dz*6)/2,-Math.atan2(s.nz,s.nx),0,0,5,.2,.2);}}}
    /* green sign gantries */for(let t=150;t<s.len-60;t+=330){for(const sd of [-1,1]){const [px,pz]=at(s,t,sd*31);B.add(geoBox(),M.steel,px,4.5,pz,0,0,0,.6,9,.6);}const [mx,mz]=at(s,t,0);const ang=-Math.atan2(s.nz,s.nx);B.add(geoBox(),M.steel,mx,9.2,mz,ang,0,0,64,.5,.5);
      for(const sd of [-1,1]){const [sx,sz]=at(s,t,sd*16);B.add(geoBox(),'gantry',sx,7.8,sz,ang,0,0,14,3.2,.3);}}
    /* elevated metro along the west/north side, gold stations */const MO=-62;for(let t=0;t<s.len;t+=30){const [x,z]=at(s,t,MO);if(inCity(x,z))continue;B.add(new THREE.CylinderGeometry(1,1.2,12,8),M.stoneW,x,6,z);}
    {const [a,b]=at(s,0,MO),[c,d]=at(s,s.len,MO);const len=s.len;B.add(geoBox(),M.stoneW,(a+c)/2,13,(b+d)/2,-Math.atan2(s.dz,s.dx),0,0,len+6,1.6,8);}
    for(let t=s.len*.5;t<s.len;t+=900){const [x,z]=at(s,t,MO);if(inCity(x,z))continue;const ang=-Math.atan2(s.dz,s.dx);const sh=new THREE.CylinderGeometry(11,11,70,24,1,true,0,Math.PI);sh.rotateZ(Math.PI/2);B.add(sh,M.gold,x,13.6,z,ang,0,0,1,.8,1);B.add(geoBox(),M.stoneW,x,12.6,z,ang,0,0,72,1,20);
      /* glass footbridge over the highway to the far side */const [fx,fz]=at(s,t,-8);B.add(geoBox(),'fbridge',fx,9,fz,ang+Math.PI/2,0,0,110,4,6);for(const o of [-50,50]){const [tx,tz]=at(s,t,o);B.add(geoBox(),'fbridge',tx,4.5,tz,0,0,0,7,9,7);}}}
  for(let i=1;i<P.length-1;i++){const [x,z]=P[i];const d=new THREE.CircleGeometry(62,40);d.rotateX(-Math.PI/2);B.add(d,M.asphalt,x,.29,z);}
  /* the tower walls on both sides */const used=[];
  for(const s of segs){for(const sd of [-1,1]){let t=40;while(t<s.len-30){const kind=r(),w=26+r()*22,d=24+r()*18;const off=sd*(60+Math.max(w,d)/2+8+(sd<0?16:0));const [x,z]=at(s,t,off);t+=Math.max(w,d)+14+r()*18;
        if(inCity(x,z)||used.some(([ux,uz,ur])=>Math.hypot(ux-x,uz-z)<ur+Math.max(w,d)/2))continue;used.push([x,z,Math.max(w,d)/2]);const ang=-Math.atan2(s.dz,s.dx);
        const office=r()<.3;const h=office?40+r()*50:110+Math.pow(r(),1.4)*230;
        B.add(geoBox(),M.stoneW,x,4,z,ang,0,0,w+8,8,d+8);
        if(office){tower(B,M,x,z,w,d,h,[M.terracotta,M.white,M.glassSilver][Math.floor(r()*3)],4,4,ang);capRoof(B,M,x,h,z,w,d,ang);}
        else if(kind<.25){B.add(cylUV(w/2,w/2,h,20,4,4),[M.glassBlue,M.glassTeal][Math.floor(r()*2)],x,h/2,z);B.add(new THREE.ConeGeometry(w/2,20,20),M.glassBlue,x,h+10,z);}
        else if(kind<.45){for(let i=0;i<Math.floor(h/4.4);i++)B.add(boxUV(w,4.4,w,4,4.4),M.glassTeal,x,i*4.4+2.2,z,ang+i*.03);}
        else if(kind<.7){tower(B,M,x,z,w,d,h*.7,M.glassBlue,4,4,ang);tower(B,M,x,z,w*.7,d*.7,h,M.glassBlue,4,4,ang);B.add(new THREE.CylinderGeometry(.5,1.2,30,6),M.chrome,x,h+15,z);}
        else if(kind<.85){tower(B,M,x,z,w,d,h,M.blackGlass,4,4,ang);B.add(geoBox(),M.gold,x,h+3,z,ang,0,0,w+.5,6,d+.5);}
        else{tower(B,M,x,z,w,d,h,M.glassSilver,4,4,ang);tower(B,M,x,z,w*.5,d*.5,h+40,M.glassSilver,4,4,ang);}}}}
  /* suburbs: villas with yards, streets, trees, each linked to the highway */
  const suburb=(cx,cz,nx,nz,link)=>{ground(B,M.grass,cx,cz,nx*42+20,nz*38+20,.25,12);for(let i=0;i<=nx;i++)road(B,M,cx-nx*21+i*42,cz-nz*19-10,cx-nx*21+i*42,cz+nz*19+10,8,M.asphalt,.32);for(let j=0;j<=nz;j++)road(B,M,cx-nx*21-10,cz-nz*19+j*38,cx+nx*21+10,cz-nz*19+j*38,8,M.asphalt,.34);
    const cols=['#f1e6cf','#e8c870','#d8dfe8','#e9a8a0','#f4f1ea','#cfe0c4'];for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const bx=cx-nx*21+i*42+21,bz=cz-nz*19+j*38+19;for(const [ox,oz] of [[-10,-9],[10,-9],[-10,9],[10,9]]){const hx=bx+ox,hz=bz+oz,ry=oz<0?0:Math.PI;
        const k='vil'+Math.floor(r()*cols.length);B.mat(k,STD({map:T.pastel(cols[+k.slice(3)],+k.slice(3)),roughness:.85}));B.add(boxUV(11,6.5,9,11/2,6.5/2),k,hx,3.25,hz,ry);gable(B,M,r()<.5?M.tile:M.slate,hx,6.5,hz,10,3.2,11.6,ry+Math.PI/2);
        if(r()<.35){const pool=new THREE.PlaneGeometry(5,3);pool.rotateX(-Math.PI/2);B.add(pool,M.water,hx+(ox<0?-3:3),.42,hz+(oz<0?-7:7));}if(r()<.7)treeAt(B,M,hx+(ox<0?-4:4),hz+(oz<0?6:-6),.6+r()*.3);}}
    road(B,M,link[0],link[1],link[2],link[3],14,M.asphalt,.3);};
  suburb(560,-1150,7,6,[0+16,-1100+0,420,-1150]);suburb(300,-1920,8,6,[300,-1800,555,-1640]);suburb(-420,-880,6,5,[-290,-880,-58,-880]);
  const grp=B.build();grp.name='libertyRoad';return grp;}

return {losLiberty,saintValentine,island,sheikhZayed,SV_OFF,Builder,T,ROADS};
})();
