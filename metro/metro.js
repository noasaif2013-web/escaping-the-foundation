/* ===== Los Liberty metro + bus stop models (Dubai style) ===== */
const METRO=(()=>{
const TX={};
function ctex(key,w,h,draw,rep){if(TX[key])return TX[key];const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;}if(THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;return TX[key]=t;}
const NAVY='#13306a',CYAN='#35b6e8',ROOF='#cfd5da',GLASS='#0a1219';
/* ---------------- train ---------------- */
const BOT=.95,HGT=3.0,HW=1.42,YC=BOT+HGT/2;
function profile(n){/* rounded-rectangle (superellipse) cross section, points as [z,y] */const p=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,c=Math.cos(a),s=Math.sin(a);const e=2/3.2;
  let z=HW*Math.sign(c)*Math.pow(Math.abs(c),e),y=HGT/2*Math.sign(s)*Math.pow(Math.abs(s),e);if(y>0)z*=1-.05*(y/(HGT/2));if(y<0)z*=1-.07*Math.pow(-y/(HGT/2),3);p.push([z,YC+y]);}return p;}
function sideTex(len,doors){return ctex('mside'+len,2048,256,(x,w,h)=>{const m=w/len,V=v=>h-v*h;
  x.fillStyle=NAVY;x.fillRect(0,0,w,h);x.fillStyle=ROOF;x.fillRect(0,0,w,V(.86));x.fillStyle='#7b848c';x.fillRect(0,V(.1),w,h);
  /* window band */x.fillStyle=GLASS;x.fillRect(0,V(.83),w,V(.56)-V(.83));
  const g=x.createLinearGradient(0,V(.83),0,V(.56));g.addColorStop(0,'rgba(120,150,170,.35)');g.addColorStop(.5,'rgba(20,30,40,0)');g.addColorStop(1,'rgba(60,90,110,.2)');x.fillStyle=g;x.fillRect(0,V(.83),w,V(.56)-V(.83));
  for(let k=0;k<=len;k+=1.9){x.fillStyle='#1a2a3a';x.fillRect(k*m-3,V(.83),6,V(.56)-V(.83));}
  /* cyan swoosh */x.strokeStyle=CYAN;x.lineWidth=7;x.beginPath();x.moveTo(0,V(.47));x.bezierCurveTo(w*.3,V(.52),w*.6,V(.4),w,V(.46));x.stroke();x.strokeStyle='rgba(53,182,232,.5)';x.lineWidth=3;x.beginPath();x.moveTo(0,V(.43));x.bezierCurveTo(w*.3,V(.48),w*.6,V(.36),w,V(.42));x.stroke();
  /* doors */for(const d of doors){const cx=d*m,dw=1.4*m;x.fillStyle='#b9c3cb';x.fillRect(cx-dw/2,V(.88),dw,V(.03)-V(.88));x.fillStyle=GLASS;for(const s of [-1,1])x.fillRect(cx+s*dw*.25-dw*.16,V(.8),dw*.32,V(.42)-V(.8));
    x.fillStyle='#46525d';x.fillRect(cx-2,V(.88),4,V(.03)-V(.88));x.strokeStyle='#59646e';x.lineWidth=3;x.strokeRect(cx-dw/2,V(.88),dw,V(.03)-V(.88));x.fillStyle=CYAN;x.fillRect(cx-dw/2-6,V(.88),4,V(.03)-V(.88));x.fillRect(cx+dw/2+2,V(.88),4,V(.03)-V(.88));}
  x.fillStyle='rgba(255,255,255,.85)';x.font='bold 30px Arial';x.fillText('LOS LIBERTY METRO',w*.36,V(.2));});}
const MATS={};function mat(k,f){return MATS[k]||(MATS[k]=f());}
function bodyGeo(len){const pr=profile(48);const sh=new THREE.Shape();pr.forEach(([z,y],i)=>i?sh.lineTo(z,y):sh.moveTo(z,y));sh.closePath();
  const g=new THREE.ExtrudeGeometry(sh,{depth:len,bevelEnabled:false,curveSegments:1,steps:1});g.rotateY(Math.PI/2);g.translate(-len/2,0,0);
  const P=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<P.count;i++){const z=P.getZ(i);let u=(P.getX(i)+len/2)/len;if(z<0)u=1-u;uv.setXY(i,u,(P.getY(i)-BOT)/HGT);}g.computeVertexNormals();return g;}
function noseGeo(noseL,front){/* bullet nose: rings shrink to a rounded tip; upper half is the wraparound windscreen */const pr=profile(48),R=26,pos=[],col=[],idx=[];
  const cNavy=new THREE.Color(NAVY),cGl=new THREE.Color('#0a131b'),cCy=new THREE.Color(CYAN),cGr=new THREE.Color('#7b848c'),cRoof=new THREE.Color(ROOF),cFr=new THREE.Color('#c9d2d9');[cNavy,cGl,cCy,cGr,cRoof,cFr].forEach(c=>c.convertSRGBToLinear());
  for(let j=0;j<=R;j++){const t=Math.sin(j/R*Math.PI/2),k=Math.sqrt(Math.max(0,1-t*t)),yc=YC-.55*Math.pow(t,1.5);for(const [z0,y0] of pr){const hy=(y0-BOT)/HGT;
    pos.push(front*noseL*t,yc+(y0-YC)*k,z0*Math.pow(k,.75));
    let c=cNavy;if(hy<.1)c=cGr;else if(hy>.93&&t<.35)c=cRoof;else if(t>.16&&hy>.5)c=(Math.abs(hy-.5)<.04||(t<.24))?cFr:cGl;else if(t<=.16&&hy>.56&&hy<.83)c=cGl;else if(Math.abs(hy-.46)<.03)c=cCy;col.push(c.r,c.g,c.b);}}
  const n=pr.length;for(let j=0;j<R;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n,c=(j+1)*n+i,d=(j+1)*n+(i+1)%n;if(front>0)idx.push(a,c,b,b,c,d);else idx.push(a,b,c,b,d,c);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();return g;}
function wheelset(){const g=new THREE.Group();const dk=mat('bogie',()=>new THREE.MeshStandardMaterial({color:0x2a2d31,roughness:.7,metalness:.5}));const fr=new THREE.Mesh(new THREE.BoxGeometry(2.7,.45,2.0),dk);fr.position.y=.55;g.add(fr);
  const wg=new THREE.CylinderGeometry(.42,.42,.14,18);wg.rotateX(Math.PI/2);const wm=mat('wheel',()=>new THREE.MeshStandardMaterial({color:0x444a50,roughness:.4,metalness:.8}));for(const x of [-.95,.95])for(const z of [-.72,.72]){const w=new THREE.Mesh(wg,wm);w.position.set(x,.42,z);g.add(w);}
  const sp=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.25,10),mat('spring',()=>new THREE.MeshStandardMaterial({color:0xb0302a,roughness:.6})));for(const x of [-.6,.6])for(const z of [-.9,.9]){const s=sp.clone();s.position.set(x,.85,z);g.add(s);}return g;}
function car(len,cab){/* cab: 0 none, 1 nose at +x, -1 nose at -x */const g=new THREE.Group();const doors=[len*.2,len*.5,len*.8];
  const bm=mat('mbody'+len,()=>new THREE.MeshStandardMaterial({map:sideTex(len,doors),alphaMap:winAlpha(len,doors),transparent:true,roughness:.32,metalness:.25}));const hid=mat('hidden',()=>new THREE.MeshBasicMaterial({visible:false}));const bgeo=bodyGeo(len);g.add(new THREE.Mesh(bgeo,[hid,bm]));
  const lg=bgeo.clone();lg.translate(0,-YC,0);lg.scale(1,.93,.91);lg.translate(0,YC,0);const lm=mat('liner'+len,()=>new THREE.MeshStandardMaterial({map:linerTex(len,doors),alphaMap:winAlpha(len,doors),alphaTest:.5,side:THREE.BackSide,roughness:.6}));g.add(new THREE.Mesh(lg,[hid,lm]));g.add(trainInterior(len,cab,doors));
  if(cab){const n=new THREE.Mesh(noseGeo(3.1,cab),mat('nose',()=>new THREE.MeshStandardMaterial({vertexColors:true,roughness:.3,metalness:.25})));n.position.x=cab*len/2;g.add(n);
    const hl=mat('hl',()=>new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xfff4d6,emissiveIntensity:1.4}));const tl=mat('tl',()=>new THREE.MeshStandardMaterial({color:0xff3020,emissive:0xff2010,emissiveIntensity:.3}));
    for(const s of [-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(.12,.16,.5),hl);l.position.set(cab*(len/2+2.42),1.5,s*.84);l.rotation.y=-cab*s*.55;g.add(l);const r=new THREE.Mesh(new THREE.BoxGeometry(.1,.1,.22),tl);r.position.set(cab*(len/2+2.2),1.3,s*1.0);r.rotation.y=-cab*s*.55;g.add(r);}
    const cp=new THREE.Mesh(new THREE.BoxGeometry(.6,.35,1.9),mat('coup',()=>new THREE.MeshStandardMaterial({color:0x1b1d20,roughness:.8})));cp.position.set(cab*(len/2+1.9),.95,0);g.add(cp);}
  for(const x of [-len/2+2.6,len/2-2.6]){const b=wheelset();b.position.x=x;g.add(b);}
  const eq=mat('equip',()=>new THREE.MeshStandardMaterial({color:0x3a3f45,roughness:.8,metalness:.3}));for(const [x,w] of [[-len*.18,2.6],[len*.05,3.2],[len*.24,2]]){const e=new THREE.Mesh(new THREE.BoxGeometry(w,.6,1.9),eq);e.position.set(x,BOT-.15,0);g.add(e);}
  const ac=mat('ac',()=>new THREE.MeshStandardMaterial({color:0xb7bec5,roughness:.5,metalness:.4}));for(const x of [-len*.27,len*.27]){const a=new THREE.Mesh(new THREE.BoxGeometry(3.4,.32,1.9),ac);a.position.set(x,BOT+HGT+.08,0);g.add(a);}
  return g;}
function train(n){const cars=[],L=16.8;for(let i=0;i<n;i++){const cab=i===0?1:(i===n-1?-1:0);cars.push(car(L,cab));}
  const gang=mat('gang',()=>new THREE.MeshStandardMaterial({color:0x141518,roughness:.9}));const grp=new THREE.Group();let x=0;cars.forEach((c,i)=>{c.position.x=-x;grp.add(c);if(i<n-1){const gx=-x-L/2-.5;for(const [w,h,d,y,z] of [[1.05,2.6,.08,2.3,1.05],[1.05,2.6,.08,2.3,-1.05],[1.05,.1,2.2,3.62,0],[1.05,.12,1.6,1.06,0]]){const gw=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),gang);gw.position.set(gx,y,z);grp.add(gw);}}x+=L+1;});
  grp.userData.length=x;grp.userData.cars=cars;return grp;}
/* ---------------- guideway ---------------- */
function concrete(){return mat('conc',()=>new THREE.MeshStandardMaterial({map:ctex('concT',256,256,(x,w,h)=>{x.fillStyle='#d8d4cb';x.fillRect(0,0,w,h);for(let i=0;i<4000;i++){x.fillStyle='rgba(0,0,0,'+Math.random()*.05+')';x.fillRect(Math.random()*w,Math.random()*h,2,2);}x.fillStyle='rgba(0,0,0,.08)';x.fillRect(0,0,w,2);},true),roughness:.85}));}
function guideway(len,Y,pierEvery,skip){const g=new THREE.Group(),C=concrete();
  const sh=new THREE.Shape();const pts=[[-4.9,0],[4.9,0],[4.9,1.15],[4.55,1.15],[4.55,.15],[3.4,-.25],[2.6,-2.3],[-2.6,-2.3],[-3.4,-.25],[-4.55,.15],[-4.55,1.15],[-4.9,1.15]];pts.forEach(([z,y],i)=>i?sh.lineTo(z,y):sh.moveTo(z,y));sh.closePath();
  const bg=new THREE.ExtrudeGeometry(sh,{depth:len,bevelEnabled:false});bg.rotateY(Math.PI/2);bg.translate(-len/2,Y-.35,0);const uv=bg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/8,uv.getY(i)/8);g.add(new THREE.Mesh(bg,C));
  const plinth=mat('plinth',()=>new THREE.MeshStandardMaterial({color:0x9a958c,roughness:.9}));const rail=mat('railm',()=>new THREE.MeshStandardMaterial({color:0x8d939a,roughness:.3,metalness:.9}));const tr=mat('third',()=>new THREE.MeshStandardMaterial({color:0xc9b04a,roughness:.6}));
  for(const c of [-2.1,2.1]){const p=new THREE.Mesh(new THREE.BoxGeometry(len,.3,2.4),plinth);p.position.set(0,Y-.2,c);g.add(p);for(const s of [-.72,.72]){const r=new THREE.Mesh(new THREE.BoxGeometry(len,.16,.08),rail);r.position.set(0,Y-.02,c+s);g.add(r);}const t3=new THREE.Mesh(new THREE.BoxGeometry(len,.12,.22),tr);t3.position.set(0,Y,c+Math.sign(c)*1.35);g.add(t3);}
  const pg=new THREE.CylinderGeometry(1.0,1.15,1,20);pg.scale(1,1,1.55);const cap=(()=>{const s=new THREE.Shape();s.moveTo(-1.2,0);s.lineTo(1.2,0);s.lineTo(2.9,1.4);s.lineTo(-2.9,1.4);s.closePath();const e=new THREE.ExtrudeGeometry(s,{depth:2.2,bevelEnabled:true,bevelSize:.15,bevelThickness:.15,bevelSegments:2});e.translate(0,0,-1.1);e.rotateY(Math.PI/2);return e;})();
  for(let x=-len/2+pierEvery/2;x<len/2;x+=pierEvery){if(skip&&skip(x))continue;const ph=Y-2.65-1.4;const p=new THREE.Mesh(pg,C);p.scale.y=ph;p.position.set(x,ph/2,0);g.add(p);const c=new THREE.Mesh(cap,C);c.position.set(x,ph,0);g.add(c);}
  return g;}
/* ---------------- station ---------------- */
function goldTex(){return ctex('goldT',512,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#f6dc92');g.addColorStop(.5,'#c39138');g.addColorStop(1,'#f0cf7a');x.fillStyle=g;x.fillRect(0,0,w,h);
  for(let i=0;i<h;i+=32){const gg=x.createLinearGradient(0,i,0,i+32);gg.addColorStop(0,'rgba(255,245,210,.55)');gg.addColorStop(.35,'rgba(255,255,255,0)');gg.addColorStop(.85,'rgba(90,60,15,.45)');gg.addColorStop(1,'rgba(60,40,10,.7)');x.fillStyle=gg;x.fillRect(0,i,w,32);}
  for(let i=0;i<w;i+=64){x.fillStyle='rgba(80,55,15,.25)';x.fillRect(i,0,2,h);}},true);}
function nameTex(name){return ctex('nm'+name,1024,160,(x,w,h)=>{x.fillStyle='#ffffff';x.fillRect(0,0,w,h);x.fillStyle='#d32027';x.beginPath();x.arc(80,80,58,0,7);x.fill();x.fillStyle='#fff';x.font='bold 80px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('M',80,84);
  x.fillStyle='#14202c';x.textAlign='left';x.font='bold 64px Arial';x.fillText(name,165,62);x.font='32px Arial';x.fillStyle='#5a6672';x.fillText('LOS LIBERTY METRO  ·  RED LINE',167,118);});}
function station(o){o=o||{};const Y=o.Y||16,L=o.len||124,P=o.plat||96,W0=12.6,name=o.name||'LIBERTY SQUARE';const g=new THREE.Group();const C=concrete();
  const Wf=x=>{const q=Math.abs(x)/(L/2);return q>=1?0:W0*Math.sqrt(1-Math.pow(q,6));},Hf=x=>{const q=Math.abs(x)/(L/2);return q>=1?0:7.6*Math.pow(1-Math.pow(q,6),.55);};
  const gold=mat('gold',()=>new THREE.MeshStandardMaterial({map:goldTex(),roughness:.32,metalness:.85,side:THREE.DoubleSide,envMapIntensity:1}));
  const glass=mat('sglass',()=>new THREE.MeshStandardMaterial({color:0x9fc4d4,roughness:.05,metalness:.2,transparent:true,opacity:.38,side:THREE.DoubleSide,depthWrite:false}));
  const frame=mat('sframe',()=>new THREE.MeshStandardMaterial({color:0xe9e6df,roughness:.5,metalness:.3}));
  const floorM=mat('sfloor',()=>new THREE.MeshStandardMaterial({map:ctex('tiles',128,128,(x,w,h)=>{x.fillStyle='#d9d5cc';x.fillRect(0,0,w,h);x.strokeStyle='rgba(0,0,0,.12)';x.strokeRect(0,0,w,h);x.fillStyle='#e8c34a';},true),roughness:.6}));
  const BASE=Y+4.8;
  /* shell: lofted arch, ribbed gold */
  {const NX=60,NA=28,pos=[],uv=[],idx=[];for(let i=0;i<=NX;i++){const x=-L/2+L*i/NX,W=Wf(x),H=Hf(x);for(let j=0;j<=NA;j++){const a=Math.PI*j/NA;const ca=Math.cos(a),sa=Math.sin(a);const z=W*Math.sign(ca)*Math.pow(Math.abs(ca),.8),y=BASE+H*Math.pow(sa,.7);pos.push(x,y,z);uv.push(i/NX*4,j/NA*6);}}
   for(let i=0;i<NX;i++)for(let j=0;j<NA;j++){const a=i*(NA+1)+j,b=a+1,c=a+NA+1,d=c+1;idx.push(a,b,c,b,d,c);}const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));sg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));sg.setIndex(idx);sg.computeVertexNormals();g.add(new THREE.Mesh(sg,gold));
   /* layered ribs */for(const a of [.18,.36,.55,.74,1.0,1.26,1.45,1.64,1.82,2.0,2.2,2.4,2.6,2.8,2.96]){const pts=[];for(let i=1;i<NX;i++){const x=-L/2+L*i/NX,W=Wf(x),H=Hf(x),ca=Math.cos(a),sa=Math.sin(a);pts.push(new THREE.Vector3(x,BASE+H*Math.pow(sa,.7)+.12,W*Math.sign(ca)*Math.pow(Math.abs(ca),.8)*1.01));}
     g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),80,.13,6,false),mat('rib',()=>new THREE.MeshStandardMaterial({color:0xe7c56f,roughness:.25,metalness:.95}))));}}
  /* platforms (lens plan, side platforms) */
  for(const s of [-1,1]){const sh=new THREE.Shape();const N=40,pl=[];for(let i=0;i<=N;i++){const x=-P/2+P*i/N;pl.push([x,Math.min(Wf(x),W0)-.2]);}sh.moveTo(-P/2,-s*3.55);pl.forEach(([x,w])=>sh.lineTo(x,-s*w));sh.lineTo(P/2,-s*3.55);sh.closePath();
    const e=new THREE.ExtrudeGeometry(sh,{depth:1.9,bevelEnabled:false});e.rotateX(-Math.PI/2);e.translate(0,Y-.9,0);const uv=e.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/3,uv.getY(i)/3);g.add(new THREE.Mesh(e,granite()));
    const ye=new THREE.Mesh(new THREE.BoxGeometry(P,.02,.35),mat('yel',()=>new THREE.MeshStandardMaterial({color:0xf1c232,roughness:.6})));ye.position.set(0,Y+1.01,s*3.9);g.add(ye);
    /* platform screen doors */for(let x=-P/2+3;x<P/2-2;x+=4.2){const gp=new THREE.Mesh(new THREE.BoxGeometry(2.6,2.2,.06),glass);gp.position.set(x,Y+2.1,s*3.75);g.add(gp);const fp=new THREE.Mesh(new THREE.BoxGeometry(.12,2.4,.16),frame);fp.position.set(x+1.35,Y+2.2,s*3.75);g.add(fp);}
    
    /* glass skirt walls under the shell edge */const NS=40,pos=[],idx=[];for(let i=0;i<=NS;i++){const x=-P/2+P*i/NS,w=Wf(x)*.99;pos.push(x,Y+1,s*w,x,BASE+.1,s*w);if(i<NS){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2);}}
    const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));wg.setIndex(idx);wg.computeVertexNormals();g.add(new THREE.Mesh(wg,glass));
    for(let i=0;i<=NS;i+=2){const x=-P/2+P*i/NS,w=Wf(x)*.99;const m=new THREE.Mesh(new THREE.BoxGeometry(.18,BASE-Y-.9,.18),frame);m.position.set(x,(Y+1+BASE)/2,s*w);g.add(m);}
        for(const x of [-30,30]){const sg=new THREE.Mesh(new THREE.PlaneGeometry(6,.95),new THREE.MeshBasicMaterial({map:nameTex(name)}));sg.position.set(x,Y+3.9,s*(W0-1.6));sg.rotation.y=s>0?Math.PI:0;g.add(sg);}}
  /* lights under shell */const lm=mat('slite',()=>new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xfff5dc,emissiveIntensity:1.2}));for(const s of [-6.5,6.5]){const l=new THREE.Mesh(new THREE.BoxGeometry(P*.9,.1,.3),lm);l.position.set(0,BASE+3.5,s);g.add(l);}
  /* concourse level under the tracks */
  const cL=48,cW=26,cy0=Y-9,cy1=Y-3.3;{const box=new THREE.Mesh(new THREE.BoxGeometry(cL,cy1-cy0,cW),glass);box.position.set(0,(cy0+cy1)/2,0);g.add(box);
    const fl=new THREE.Mesh(new THREE.BoxGeometry(cL+1,.6,cW+1),C);fl.position.set(0,cy0-.3,0);g.add(fl);const rf=new THREE.Mesh(new THREE.BoxGeometry(cL+1,.8,cW+1),C);rf.position.set(0,cy1+.4,0);g.add(rf);
    for(const [bx,bz,bw,bd] of [[0,cW/2+.5,cL+1.2,.3],[0,-cW/2-.5,cL+1.2,.3],[cL/2+.5,0,.3,cW+1.2],[-cL/2-.5,0,.3,cW+1.2]]){const band=new THREE.Mesh(new THREE.BoxGeometry(bw,1.1,bd),gold);band.position.set(bx,cy0-.2,bz);g.add(band);}
    for(const x of [-cL/2,-cL/4,0,cL/4,cL/2])for(const s of [-1,1]){const m=new THREE.Mesh(new THREE.BoxGeometry(.25,cy1-cy0,.25),frame);m.position.set(x,(cy0+cy1)/2,s*cW/2);g.add(m);}
    for(const x of [-cL/2+3,cL/2-3])for(const z of [-cW/2+2,cW/2-2]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,cy0,16),C);c.position.set(x,cy0/2,z);g.add(c);}
}
  stationInterior(g,{Y,P,Wf,Hf,BASE,glass,frame,gold,cL,cW,cy0,cy1,name});
  /* entrances on both sides: gold pods + footbridges + escalators */
  const sw=o.sidewalk||17;for(const s of [-1,1]){const ex=-cL/2+8;
    const br=new THREE.Mesh(new THREE.BoxGeometry(6,4.2,sw-cW/2),glass);br.position.set(ex,cy0+2.4,s*(cW/2+(sw-cW/2)/2));g.add(br);const brf=new THREE.Mesh(new THREE.BoxGeometry(6.4,.6,sw-cW/2),C);brf.position.set(ex,cy0,s*(cW/2+(sw-cW/2)/2));g.add(brf);const brr=new THREE.Mesh(new THREE.BoxGeometry(6.4,.5,sw-cW/2),gold);brr.position.set(ex,cy0+4.7,s*(cW/2+(sw-cW/2)/2));g.add(brr);
    /* pod tower */const pod=new THREE.Mesh(new THREE.CylinderGeometry(4.2,4.6,cy0+5,24,1,false),glass);pod.position.set(ex,(cy0+5)/2,s*(sw+3));g.add(pod);
    const pr=new THREE.Mesh(new THREE.SphereGeometry(4.6,24,12,0,Math.PI*2,0,Math.PI/2),gold);pr.scale.set(1.25,.7,1);pr.position.set(ex,cy0+5,s*(sw+3));g.add(pr);
    for(let k=0;k<12;k++){const a=k/12*Math.PI*2;const mb=new THREE.Mesh(new THREE.BoxGeometry(.22,cy0+5,.22),frame);mb.position.set(ex+Math.cos(a)*4.4,(cy0+5)/2,s*(sw+3)+Math.sin(a)*4.4);g.add(mb);}const pb=new THREE.Mesh(new THREE.CylinderGeometry(4.7,4.7,1,24),gold);pb.position.set(ex,cy0+4.6,s*(sw+3));g.add(pb);
    /* street-level escalator canopy */const esc=new THREE.Mesh(new THREE.BoxGeometry(2.4,.5,9),frame);esc.position.set(ex+7,2.6,s*(sw+3));esc.rotation.x=s*.32;g.add(esc);
    const cn=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.2,10,16,1,true,0,Math.PI),gold);cn.rotation.x=Math.PI/2;cn.rotation.z=0;cn.position.set(ex+7,3.4,s*(sw+3));cn.rotation.set(s*.32+Math.PI/2,0,0);g.add(cn);
    const sign=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,5,8),frame);sign.position.set(ex+12,2.5,s*(sw-1));g.add(sign);const sp=new THREE.Mesh(new THREE.PlaneGeometry(4.5,.7),new THREE.MeshBasicMaterial({map:nameTex(name),side:THREE.DoubleSide}));sp.position.set(ex+12,5.2,s*(sw-1));g.add(sp);
    const m=new THREE.Mesh(new THREE.CircleGeometry(.7,24),new THREE.MeshBasicMaterial({map:ctex('mlogo',128,128,(x,w,h)=>{x.fillStyle='#d32027';x.beginPath();x.arc(64,64,62,0,7);x.fill();x.fillStyle='#fff';x.font='bold 84px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('M',64,70);}),side:THREE.DoubleSide}));m.position.set(ex+12,6.3,s*(sw-1));g.add(m);}
  g.userData={Y,plat:P};return g;}
/* ---------------- bus stop ---------------- */
function busStop(o){o=o||{};const g=new THREE.Group();const steel=mat('bsSteel',()=>new THREE.MeshStandardMaterial({color:0x8c959e,roughness:.35,metalness:.85}));
  const glass=mat('bsGlass',()=>new THREE.MeshStandardMaterial({color:0xbfdbe6,roughness:.05,transparent:true,opacity:.35,side:THREE.DoubleSide,depthWrite:false}));
  const W=5.4,D=1.7,H=2.7;for(const x of [-W/2,W/2])for(const z of [-D/2,D/2]){const p=new THREE.Mesh(new THREE.BoxGeometry(.1,H,.1),steel);p.position.set(x,H/2,z);g.add(p);}
  const roof=new THREE.Mesh(new THREE.BoxGeometry(W+.5,.16,D+.6),mat('bsRoof',()=>new THREE.MeshStandardMaterial({color:0xe9ecef,roughness:.4,metalness:.3})));roof.position.set(0,H+.05,.1);roof.rotation.x=-.05;g.add(roof);
  const rl=new THREE.Mesh(new THREE.BoxGeometry(W,.04,.3),mat('bsLed',()=>new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xfff3d0,emissiveIntensity:1})));rl.position.set(0,H-.05,.2);g.add(rl);
  const back=new THREE.Mesh(new THREE.BoxGeometry(W,H-.35,.03),glass);back.position.set(0,(H-.35)/2+.25,-D/2);g.add(back);
  const side=new THREE.Mesh(new THREE.BoxGeometry(.03,H-.35,D),glass);side.position.set(-W/2,(H-.35)/2+.25,0);g.add(side);
  /* lit advert panel */const ad=new THREE.Mesh(new THREE.BoxGeometry(.16,1.9,1.25),new THREE.MeshStandardMaterial({map:ctex('ad',128,192,(x,w,h)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#ff5f3a');gr.addColorStop(1,'#7a1fd1');x.fillStyle=gr;x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='bold 22px Arial';x.textAlign='center';x.fillText('RED THEFT',64,70);x.fillText('CRY 7',64,98);x.font='13px Arial';x.fillText('IN STORES NOW',64,150);}),emissive:0xffffff,emissiveMap:ctex('ad',1,1,()=>{}),emissiveIntensity:.5}));
  ad.material.emissiveMap=ad.material.map;ad.position.set(W/2,1.25,0);g.add(ad);
  const bench=new THREE.Mesh(new THREE.BoxGeometry(3.2,.08,.45),mat('bsWood',()=>new THREE.MeshStandardMaterial({color:0x8a5a34,roughness:.8})));bench.position.set(-.6,.48,-D/2+.35);g.add(bench);for(const x of [-2,.8]){const l=new THREE.Mesh(new THREE.BoxGeometry(.06,.45,.4),steel);l.position.set(x,.24,-D/2+.35);g.add(l);}
  /* route info screen */const scr=new THREE.Mesh(new THREE.BoxGeometry(1,.35,.06),new THREE.MeshStandardMaterial({map:ctex('scr',256,96,(x,w,h)=>{x.fillStyle='#0b0f14';x.fillRect(0,0,w,h);x.fillStyle='#ffb020';x.font='bold 26px monospace';x.fillText('12  CENTRAL  2min',8,38);x.fillText('7   BEACH    9min',8,78);}),emissive:0xffffff,emissiveIntensity:.6}));scr.material.emissiveMap=scr.material.map;scr.position.set(-.6,2.35,-D/2+.06);g.add(scr);
  /* pole + bus sign */const pole=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,3.3,10),steel);pole.position.set(-W/2-1.1,1.65,D/2+.3);g.add(pole);
  const sg=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,.05,28),new THREE.MeshStandardMaterial({map:ctex('bsign',128,128,(x,w,h)=>{x.fillStyle='#c8102e';x.beginPath();x.arc(64,64,63,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(64,64,50,0,7);x.fill();x.fillStyle='#c8102e';x.font='bold 40px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('BUS',64,66);}),roughness:.5}));
  sg.rotation.set(Math.PI/2,0,0);sg.position.set(-W/2-1.1,3.05,D/2+.3);g.add(sg);
  const tt=new THREE.Mesh(new THREE.BoxGeometry(.35,.5,.04),new THREE.MeshStandardMaterial({color:0xf5f5f0}));tt.position.set(-W/2-1.1,2.4,D/2+.33);g.add(tt);
  return g;}
/* ---------------- city bus (for the stop) ---------------- */
function bus(){const g=new THREE.Group();const L=12,H=3.1,Wd=2.55;const tx=ctex('busS',1024,256,(x,w,h)=>{x.fillStyle='#f4f4f1';x.fillRect(0,0,w,h);x.fillStyle='#c8102e';x.fillRect(0,175,w,34);x.fillStyle='#0d151d';x.fillRect(40,46,w-60,98);x.fillStyle='#e8e8e8';for(let i=0;i<8;i++)x.fillRect(40+i*(w-60)/8,46,5,98);
  x.fillStyle='#24303c';x.fillRect(150,40,70,200);x.fillRect(620,40,70,200);x.fillStyle='#222';x.fillRect(0,230,w,26);x.fillStyle='#ffb020';x.font='bold 26px monospace';x.fillText('12 CENTRAL',w-260,32);});
  const m=new THREE.MeshStandardMaterial({map:tx,roughness:.45,metalness:.2});const b=new THREE.Mesh(new THREE.BoxGeometry(L,H,Wd),m);b.position.y=H/2+.35;g.add(b);
  const fr=new THREE.Mesh(new THREE.BoxGeometry(.08,H*.6,Wd*.9),new THREE.MeshStandardMaterial({color:0x0d151d,roughness:.1,metalness:.6}));fr.position.set(L/2+.02,H*.62+.35,0);g.add(fr);
  const wg=new THREE.CylinderGeometry(.5,.5,.3,16);wg.rotateX(Math.PI/2);const wm=new THREE.MeshStandardMaterial({color:0x1a1a1a,roughness:.9});for(const x of [-L/2+2.6,L/2-2.4])for(const z of [-Wd/2+.12,Wd/2-.12]){const w=new THREE.Mesh(wg,wm);w.position.set(x,.5,z);g.add(w);}
  return g;}
/* ---------------- interiors ---------------- */
function winAlpha(len,doors){return ctex('walpha'+len,2048,256,(x,w,h)=>{const m=w/len,V=v=>h-v*h;x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#3a3a3a';x.fillRect(0,V(.82),w,V(.57)-V(.82));
  x.fillStyle='#fff';for(let k=0;k<=len;k+=1.9)x.fillRect(k*m-5,V(.83),10,V(.56)-V(.83));
  for(const d of doors){const cx=d*m,dw=1.4*m;x.fillStyle='#fff';x.fillRect(cx-dw/2-8,0,dw+16,h);x.fillStyle='#3a3a3a';for(const s of [-1,1])x.fillRect(cx+s*dw*.25-dw*.15,V(.79),dw*.3,V(.43)-V(.79));}});}
function linerTex(len,doors){return ctex('liner'+len,2048,256,(x,w,h)=>{const m=w/len,V=v=>h-v*h;x.fillStyle='#e4e7ea';x.fillRect(0,0,w,h);x.fillStyle='#c3cad1';x.fillRect(0,V(.5),w,h);x.fillStyle='#9aa4ad';x.fillRect(0,V(.52),w,4);
  x.fillStyle='#2a3440';x.fillRect(0,V(.83),w,6);for(const d of doors){const cx=d*m,dw=1.4*m;x.fillStyle='#aeb7bf';x.fillRect(cx-dw/2,V(.9),dw,V(.05)-V(.9));x.fillStyle='#e8c33a';x.fillRect(cx-dw/2,V(.05),dw,6);x.fillStyle='#59646e';x.fillRect(cx-2,V(.9),4,V(.05)-V(.9));}});}
function fabricTex(){return ctex('fabric',128,128,(x,w,h)=>{x.fillStyle='#1d4f9a';x.fillRect(0,0,w,h);for(let i=0;i<w;i+=8){x.fillStyle='rgba(53,182,232,.35)';x.fillRect(i,0,2,h);}for(let i=0;i<700;i++){x.fillStyle='rgba(255,255,255,'+Math.random()*.08+')';x.fillRect(Math.random()*w,Math.random()*h,2,2);}},true);}
function screenTex(key,lines,bg,fg){return ctex(key,512,128,(x,w,h)=>{x.fillStyle=bg||'#06090d';x.fillRect(0,0,w,h);x.fillStyle=fg||'#ffae1a';x.font='bold 40px monospace';lines.forEach((l,i)=>x.fillText(l,16,50+i*48));});}
function trainInterior(len,cab,doors){const g=new THREE.Group();const st=mat('steel',()=>new THREE.MeshStandardMaterial({color:0xd5dbe0,roughness:.2,metalness:.95}));
  const fl=mat('tfloor',()=>new THREE.MeshStandardMaterial({map:ctex('tfl',128,128,(x,w,h)=>{x.fillStyle='#5d6266';x.fillRect(0,0,w,h);for(let i=0;i<1500;i++){x.fillStyle=Math.random()<.5?'rgba(255,255,255,.12)':'rgba(0,0,0,.15)';x.fillRect(Math.random()*w,Math.random()*h,2,2);}},true),roughness:.8}));
  const f=new THREE.Mesh(new THREE.BoxGeometry(len-.1,.12,2.55),fl);f.position.y=1.06;g.add(f);
  const ce=new THREE.Mesh(new THREE.BoxGeometry(len-.1,.06,1.9),mat('ceil',()=>new THREE.MeshStandardMaterial({color:0xf1f3f4,roughness:.6})));ce.position.y=3.62;g.add(ce);
  const lt=mat('tlight',()=>new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xf4fbff,emissiveIntensity:1.3}));for(const s of [-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(len-1,.04,.2),lt);l.position.set(0,3.58,s*.62);g.add(l);}
  const gr=new THREE.Mesh(new THREE.BoxGeometry(len-2,.03,.45),mat('grille',()=>new THREE.MeshStandardMaterial({color:0xb8c0c7,roughness:.5,metalness:.5})));gr.position.y=3.6;g.add(gr);
  const ft=mat('fabricM',()=>new THREE.MeshStandardMaterial({map:fabricTex(),roughness:.9})),dk=mat('seatBase',()=>new THREE.MeshStandardMaterial({color:0x3b4249,roughness:.6,metalness:.4}));
  const X=d=>-len/2+d,segs=[];const ds=doors.map(X);let a=-len/2+.3+(cab===-1?1.6:0);for(const d of ds){segs.push([a,d-1.0]);a=d+1.0;}segs.push([a,len/2-.3-(cab===1?1.6:0)]);
  for(const [x0,x1] of segs){if(x1-x0<.8)continue;const cx=(x0+x1)/2,w=x1-x0;for(const s of [-1,1]){
    const b=new THREE.Mesh(new THREE.BoxGeometry(w,.42,.5),dk);b.position.set(cx,1.33,s*1.08);g.add(b);
    const c=new THREE.Mesh(new THREE.BoxGeometry(w-.05,.13,.52),ft);c.position.set(cx,1.6,s*1.06);g.add(c);
    const bk=new THREE.Mesh(new THREE.BoxGeometry(w-.05,.62,.12),ft);bk.position.set(cx,2.0,s*1.3);bk.rotation.x=s*.1;g.add(bk);
    for(let k=1;k<Math.round(w/.55);k++){const sep=new THREE.Mesh(new THREE.BoxGeometry(.03,.14,.5),dk);sep.position.set(x0+k*w/Math.round(w/.55),1.61,s*1.06);g.add(sep);}
    const ad=new THREE.Mesh(new THREE.BoxGeometry(w-.2,.3,.02),new THREE.MeshStandardMaterial({map:screenTex('cad'+(Math.round(cx)&3),['LOS LIBERTY · VISIT THE SPIRE','  RED THEFT CRY 7'],'#f4f1ea','#c8102e'),roughness:.6}));ad.position.set(cx,3.32,s*1.2);ad.rotation.x=s*-.5;g.add(ad);
    for(let k=0;k<Math.floor(w/.6);k++){const sx=x0+.3+k*.6;const ring=new THREE.Mesh(G2('strapR',()=>new THREE.TorusGeometry(.07,.012,6,14)),mat('strap',()=>new THREE.MeshStandardMaterial({color:0xf2f2f0,roughness:.5})));ring.position.set(sx,2.55,s*.72);g.add(ring);
      const sb=new THREE.Mesh(G2('strapB',()=>new THREE.BoxGeometry(.035,.3,.012)),mat('strapBand',()=>new THREE.MeshStandardMaterial({color:0x1d4f9a,roughness:.8})));sb.position.set(sx,2.78,s*.72);g.add(sb);}}}
  for(const s of [-1,1]){const r=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,len-.6,8),st);r.rotation.z=Math.PI/2;r.position.set(0,2.95,s*.72);g.add(r);}
  const pole=G2('pole',()=>new THREE.CylinderGeometry(.022,.022,2.5,8));
  for(const d of ds){for(const s of [-1,1]){for(const e of [-1,1]){const p=new THREE.Mesh(pole,st);p.position.set(d+e*1.0,2.35,s*.85);g.add(p);}}const cp=new THREE.Mesh(pole,st);cp.position.set(d,2.35,0);g.add(cp);
    for(const s of [-1,1]){const disp=new THREE.Mesh(new THREE.BoxGeometry(1.1,.2,.04),new THREE.MeshStandardMaterial({map:screenTex('nxt',['NEXT: BEACH ROAD  ⟶']),emissive:0xffffff,emissiveMap:screenTex('nxt',['NEXT: BEACH ROAD  ⟶']),emissiveIntensity:.7}));disp.position.set(d,3.35,s*1.22);disp.rotation.x=s*-.4;g.add(disp);
      const map=new THREE.Mesh(new THREE.BoxGeometry(1.2,.16,.02),new THREE.MeshStandardMaterial({map:routeTex(),roughness:.5}));map.position.set(d,3.12,s*1.27);g.add(map);}}
  if(cab){const pw=new THREE.Mesh(new THREE.BoxGeometry(.08,2.55,2.6),mat('cabWall',()=>new THREE.MeshStandardMaterial({color:0xcfd5da,roughness:.5})));pw.position.set(cab*(len/2-.3),2.35,0);g.add(pw);
    const dw=new THREE.Mesh(new THREE.BoxGeometry(.1,1.9,.75),mat('cabDoor',()=>new THREE.MeshStandardMaterial({color:0x8e98a2,roughness:.4,metalness:.4})));dw.position.set(cab*(len/2-.35),2.1,0);g.add(dw);
    const dwin=new THREE.Mesh(new THREE.BoxGeometry(.12,.5,.45),mat('cabWin',()=>new THREE.MeshStandardMaterial({color:0x0a131b,roughness:.1,metalness:.6})));dwin.position.set(cab*(len/2-.35),2.6,0);g.add(dwin);}
  return g;}
const GC={};function G2(k,f){return GC[k]||(GC[k]=f());}
function routeTex(){return ctex('route',512,64,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#d32027';x.fillRect(20,30,w-40,6);const n=['CENTRAL','LIBERTY SQ','SPIRE','BEACH RD','MARINA','SAIL'];n.forEach((s,i)=>{const px=20+i*(w-40)/5;x.fillStyle='#fff';x.beginPath();x.arc(px,33,7,0,7);x.fill();x.strokeStyle='#d32027';x.lineWidth=3;x.stroke();x.fillStyle='#14202c';x.font='bold 11px Arial';x.textAlign='center';x.fillText(s,px,58);});x.textAlign='left';x.font='bold 12px Arial';x.fillStyle='#d32027';x.fillText('RED LINE',6,14);});}
function granite(){return mat('granite',()=>new THREE.MeshStandardMaterial({map:ctex('gran',256,256,(x,w,h)=>{x.fillStyle='#d6d1c7';x.fillRect(0,0,w,h);for(let i=0;i<6000;i++){const c=Math.random();x.fillStyle=c<.4?'rgba(60,55,50,.25)':c<.7?'rgba(255,255,255,.35)':'rgba(150,120,90,.2)';x.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1+Math.random()*2);}
  x.fillStyle='#8f8a80';x.fillRect(0,0,w,2);x.fillRect(0,0,2,h);x.fillRect(0,h/2,w,1);x.fillRect(w/2,0,1,h);},true),roughness:.25,metalness:.05}));}
function bench(){const g=new THREE.Group();const st=mat('steel',()=>null),wd=mat('benchWood',()=>new THREE.MeshStandardMaterial({color:0xa87a4c,roughness:.6}));
  for(let i=0;i<5;i++){const sl=new THREE.Mesh(new THREE.BoxGeometry(2.6,.04,.08),wd);sl.position.set(0,.46,-.18+i*.09);g.add(sl);}for(let i=0;i<3;i++){const sl=new THREE.Mesh(new THREE.BoxGeometry(2.6,.08,.04),wd);sl.position.set(0,.65+i*.12,-.24);sl.rotation.x=-.12;g.add(sl);}
  for(const x of [-1.1,0,1.1]){const l=new THREE.Mesh(new THREE.BoxGeometry(.06,.45,.5),st);l.position.set(x,.23,0);g.add(l);const a=new THREE.Mesh(new THREE.BoxGeometry(.05,.5,.05),st);a.position.set(x,.7,-.26);g.add(a);}return g;}
function stationInterior(g,o){const {Y,P,Wf,Hf,BASE,glass,frame,gold,cL,cW,cy0,cy1,name}=o;const st=mat('steel',()=>new THREE.MeshStandardMaterial({color:0xd5dbe0,roughness:.2,metalness:.95}));
  const shellY=x=>BASE+Hf(x)*.93;
  /* screen-door headers with LED strip + door lights */
  for(const s of [-1,1]){const hd=new THREE.Mesh(new THREE.BoxGeometry(P-4,.5,.35),mat('psdHead',()=>new THREE.MeshStandardMaterial({color:0x2a2f35,roughness:.4,metalness:.5})));hd.position.set(0,Y+3.55,s*3.75);g.add(hd);
    const led=new THREE.Mesh(new THREE.BoxGeometry(P-5,.06,.37),mat('psdLed',()=>new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xbfe6ff,emissiveIntensity:1})));led.position.set(0,Y+3.32,s*3.75);g.add(led);
    for(let x=-P/2+5.1;x<P/2-2;x+=4.2){const dl=new THREE.Mesh(new THREE.BoxGeometry(.25,.12,.38),mat('doorLt',()=>new THREE.MeshStandardMaterial({color:0x30ff80,emissive:0x20ff70,emissiveIntensity:1})));dl.position.set(x-.75,Y+3.55,s*3.75);g.add(dl);}
  /* escalator + stairs down to the ticket hall */
    const ez=s*7.3,x0=3,x1=20,drop=Y+1-cy0;const op=new THREE.Mesh(new THREE.BoxGeometry(x1-x0,.04,4.6),mat('pit',()=>new THREE.MeshStandardMaterial({color:0x101215,roughness:1})));op.position.set((x0+x1)/2,Y+1.02,ez);g.add(op);
    const run=Math.hypot(x1-x0,drop),ang=Math.atan2(drop,x1-x0);
    const stepT=ctex('steps',64,64,(x,w,h)=>{x.fillStyle='#4d5257';x.fillRect(0,0,w,h);for(let i=0;i<w;i+=4){x.fillStyle='#2a2d31';x.fillRect(i,0,2,h);}x.fillStyle='#e8c33a';x.fillRect(0,0,w,3);},true);
    for(const [dz,wid,kind] of [[-1.15,1.3,'esc'],[1.15,1.9,'stair']]){const t=stepT.clone();t.needsUpdate=true;t.repeat.set(run/.4,1);const e=new THREE.Mesh(new THREE.BoxGeometry(run,.3,wid),new THREE.MeshStandardMaterial({map:t,roughness:.6,metalness:.4}));e.position.set((x0+x1)/2,Y+1-drop/2-.2,ez+dz);e.rotation.z=-ang;g.add(e);
      for(const sd of [-1,1]){const sk=new THREE.Mesh(new THREE.BoxGeometry(run,1.0,.05),kind==='esc'?st:glass);sk.position.set((x0+x1)/2,Y+1-drop/2+.35,ez+dz+sd*wid/2);sk.rotation.z=-ang;g.add(sk);
        const hr=new THREE.Mesh(new THREE.BoxGeometry(run,.08,.1),mat('handrail',()=>new THREE.MeshStandardMaterial({color:0x111111,roughness:.5})));hr.position.set((x0+x1)/2,Y+1-drop/2+.9,ez+dz+sd*wid/2);hr.rotation.z=-ang;g.add(hr);}}
    for(const [px,pz,lx,lz] of [[(x0+x1)/2,ez-2.32,x1-x0,.04],[(x0+x1)/2,ez+2.32,x1-x0,.04],[x0,ez,.04,4.6]]){const b=new THREE.Mesh(new THREE.BoxGeometry(lx,1.1,lz),glass);b.position.set(px,Y+1.55,pz);g.add(b);const tr=new THREE.Mesh(new THREE.BoxGeometry(Math.max(lx,.08),.07,Math.max(lz,.08)),st);tr.position.set(px,Y+2.12,pz);g.add(tr);}
  /* benches facing the tracks, bins */
    for(const x of [-8,-24,-38,32]){const b=bench();b.position.set(x,Y+1,s*9.6);b.rotation.y=s>0?Math.PI:0;g.add(b);const bin=new THREE.Mesh(new THREE.CylinderGeometry(.22,.2,.8,12),st);bin.position.set(x+1.8,Y+1.4,s*9.8);g.add(bin);}
  /* hanging next-train boards + exit signs */
    for(const [x,lines] of [[-20,['1  BEACH ROAD    2 min','2  SAIL         7 min']],[24,['1  BEACH ROAD    2 min','2  SAIL         7 min']]]){const tx=screenTex('pis'+s,s>0?['1  CENTRAL       3 min','2  LIBERTY SQ    8 min']:lines);
      const bd=new THREE.Mesh(new THREE.BoxGeometry(3.4,.75,.14),new THREE.MeshStandardMaterial({map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.8}));bd.position.set(x,Y+4.5,s*6.2);g.add(bd);
      const frm=new THREE.Mesh(new THREE.BoxGeometry(3.6,.9,.12),mat('psdHead',()=>null));frm.position.set(x,Y+4.5,s*6.2);frm.scale.z=.9;g.add(frm);
      for(const e of [-1.4,1.4]){const rl=shellY(x)-(Y+4.9);const rod=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,rl,6),st);rod.position.set(x+e,Y+4.9+rl/2,s*6.2);g.add(rod);}}
    {const tx=ctex('exitS',512,96,(x,w,h)=>{x.fillStyle='#24292f';x.fillRect(0,0,w,h);x.fillStyle='#ffd21f';x.font='bold 44px Arial';x.fillText('⬇ EXIT',18,62);x.fillStyle='#fff';x.font='bold 34px Arial';x.fillText('Ticket Hall · Street',190,60);});
      const es=new THREE.Mesh(new THREE.BoxGeometry(5,.6,.1),new THREE.MeshStandardMaterial({map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.6}));es.position.set(11,Y+4.3,s*7.3);g.add(es);
      const rl=shellY(11)-(Y+4.6);for(const e of [-2,2]){const rod=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,rl,6),st);rod.position.set(11+e,Y+4.6+rl/2,s*7.3);g.add(rod);}}
  /* pendant lights */
    for(let x=-P/2+6;x<P/2-4;x+=7){const z=s*9.2,top=shellY(x)-.2,ln=top-(Y+5.6);const rod=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,ln,4),st);rod.position.set(x,Y+5.6+ln/2,z);g.add(rod);
      const sh=new THREE.Mesh(G2('shade',()=>new THREE.CylinderGeometry(.18,.55,.45,20,1,true)),gold);sh.position.set(x,Y+5.4,z);g.add(sh);const bl=new THREE.Mesh(G2('bulb',()=>new THREE.CircleGeometry(.5,20)),mat('bulbM',()=>new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xfff0cc,emissiveIntensity:1.6,side:THREE.DoubleSide})));bl.rotation.x=Math.PI/2;bl.position.set(x,Y+5.2,z);g.add(bl);}
  /* lightbox ads + route maps on the glass walls */
    let k=0;for(let x=-P/2+8;x<P/2-6;x+=9){const w=Wf(x)-.7;if(w<6)continue;const isMap=(k++%3===1);const tx=isMap?routeTex():ctex('ad'+(k%3),256,160,(c,W,H)=>{const gr=c.createLinearGradient(0,0,W,H);gr.addColorStop(0,['#ff6a3d','#1a9e8f','#6b2fd1'][k%3]);gr.addColorStop(1,['#7a1fd1','#103f7a','#e8a33a'][k%3]);c.fillStyle=gr;c.fillRect(0,0,W,H);c.fillStyle='#fff';c.font='bold 26px Arial';c.textAlign='center';c.fillText(['RED THEFT CRY 7','SAIL HOTEL','LIBERTY MALL'][k%3],W/2,H/2);c.font='14px Arial';c.fillText(['IN STORES NOW','EXPERIENCE LUXURY','OPEN 24/7'][k%3],W/2,H/2+30);});
      const ad=new THREE.Mesh(new THREE.BoxGeometry(isMap?3.4:2.2,isMap?.5:1.4,.12),new THREE.MeshStandardMaterial({map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.55}));ad.position.set(x,Y+2.3,s*w);g.add(ad);
      const leg=new THREE.Mesh(new THREE.BoxGeometry(.08,1.2,.08),st);leg.position.set(x,Y+1.6,s*w);if(!isMap)g.add(leg);}}
  /* platform floor: polished granite overlay */
  /* ticket hall interior */
  {const fl=granite().clone();fl.map=fl.map.clone();fl.map.needsUpdate=true;fl.map.repeat.set(cL/3,cW/3);const f=new THREE.Mesh(new THREE.BoxGeometry(cL-.4,.05,cW-.4),fl);f.position.set(0,cy0+.03,0);g.add(f);
   const ce=new THREE.Mesh(new THREE.BoxGeometry(cL-.4,.05,cW-.4),mat('cceil',()=>new THREE.MeshStandardMaterial({color:0xf5f2ea,roughness:.7})));ce.position.set(0,cy1-.05,0);g.add(ce);
   for(let x=-cL/2+4;x<cL/2-2;x+=6)for(const z of [-7,0,7]){const l=new THREE.Mesh(G2('cl',()=>new THREE.BoxGeometry(2.4,.04,.5)),mat('tlight',()=>new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xf4fbff,emissiveIntensity:1.3})));l.position.set(x,cy1-.1,z);g.add(l);}
   /* fare gates across the hall */
   const gt=mat('gate',()=>new THREE.MeshStandardMaterial({color:0xcfd5da,roughness:.3,metalness:.7}));for(let z=-10;z<=10.01;z+=1.25){const c=new THREE.Mesh(new THREE.BoxGeometry(1.7,1.0,.24),gt);c.position.set(0,cy0+.5,z);g.add(c);
     const tp=new THREE.Mesh(new THREE.BoxGeometry(1.7,.04,.26),mat('gateTop',()=>new THREE.MeshStandardMaterial({color:0x1c2126,roughness:.3})));tp.position.set(0,cy0+1.02,z);g.add(tp);
     const rd=new THREE.Mesh(new THREE.BoxGeometry(.25,.03,.2),mat('reader',()=>new THREE.MeshStandardMaterial({color:0x20ff70,emissive:0x10c050,emissiveIntensity:.8})));rd.position.set(-.55,cy0+1.05,z);g.add(rd);
     if(z<10){const fp=new THREE.Mesh(new THREE.BoxGeometry(.04,.7,.45),glass);fp.position.set(.1,cy0+.85,z+.62);g.add(fp);}}
   for(const z of [-12,12]){const rail=new THREE.Mesh(new THREE.BoxGeometry(.06,1.0,1.4),glass);rail.position.set(0,cy0+.5,z*.95);g.add(rail);}
   /* ticket machines on the free side */
   for(let i=0;i<5;i++){const z=-6+i*3;const tm=new THREE.Mesh(new THREE.BoxGeometry(.7,1.9,1.0),mat('tvm',()=>new THREE.MeshStandardMaterial({color:0x2a3a4c,roughness:.4,metalness:.4})));tm.position.set(-cL/2+1,cy0+.95,z);g.add(tm);
     const sc=new THREE.Mesh(new THREE.BoxGeometry(.05,.55,.7),new THREE.MeshStandardMaterial({map:screenTex('tvmS',['BUY TICKET','NOL CARD'],'#0e5aa7','#ffffff'),emissive:0xffffff,emissiveMap:screenTex('tvmS',['BUY TICKET','NOL CARD'],'#0e5aa7','#ffffff'),emissiveIntensity:.6}));sc.position.set(-cL/2+1.38,cy0+1.35,z);g.add(sc);
     const tp=new THREE.Mesh(new THREE.BoxGeometry(.72,.12,1.02),mat('tvmTop',()=>new THREE.MeshStandardMaterial({color:0xd32027,roughness:.5})));tp.position.set(-cL/2+1,cy0+1.95,z);g.add(tp);}
   /* customer service booth */
   const bo=new THREE.Mesh(new THREE.BoxGeometry(4,2.4,3),glass);bo.position.set(-11,cy0+1.2,0);g.add(bo);const bc=new THREE.Mesh(new THREE.BoxGeometry(4.1,1.1,3.1),mat('booth',()=>new THREE.MeshStandardMaterial({color:0xe9e3d6,roughness:.5})));bc.position.set(-11,cy0+.55,0);g.add(bc);
   const btx=ctex('cs',512,96,(x,w,h)=>{x.fillStyle='#d32027';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='bold 40px Arial';x.textAlign='center';x.fillText('CUSTOMER SERVICE',w/2,60);});
   const bs=new THREE.Mesh(new THREE.BoxGeometry(4.1,.5,3.1),new THREE.MeshStandardMaterial({map:btx,emissive:0xffffff,emissiveMap:btx,emissiveIntensity:.4}));bs.position.set(-11,cy0+2.65,0);g.add(bs);
   const ptx=ctex('toPl',768,96,(x,w,h)=>{x.fillStyle='#24292f';x.fillRect(0,0,w,h);x.fillStyle='#ffd21f';x.font='bold 40px Arial';x.fillText('⬆ PLATFORMS',20,62);x.fillStyle='#fff';x.font='32px Arial';x.fillText('1 Beach Road · 2 Central',300,60);});
   const ps=new THREE.Mesh(new THREE.BoxGeometry(.08,.6,6),new THREE.MeshStandardMaterial({map:ptx,emissive:0xffffff,emissiveMap:ptx,emissiveIntensity:.5}));ps.position.set(2.5,cy1-.7,0);g.add(ps);
   const mp=new THREE.Mesh(new THREE.BoxGeometry(.08,1.2,4.5),new THREE.MeshStandardMaterial({map:routeTex()}));mp.position.set(-cL/2+.6,cy0+2.6,10);g.add(mp);}}

return {train,car,guideway,station,busStop,bus};
})();
