/* ===== Vilnius-style buses & trolleybuses: 12 m bus, 18 m articulated bus, 12 m trolleybus, 18 m articulated trolleybus ===== */
const BUS=(()=>{const OPT={lite:false};
const TX={};function ct(k,w,h,f,rep){if(TX[k])return TX[k];const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=8;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;if(THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;return TX[k]=t;}
const MC={};const m=(k,f)=>MC[k]||(MC[k]=f());const S=(c,r,mt)=>m('s'+c+'_'+r+'_'+mt,()=>new THREE.MeshStandardMaterial({color:c,roughness:r==null?.5:r,metalness:mt||0}));
const RED='#d71f26',DRED='#a8141b',CREAM='#efe6d0',BLK='#0b0e12',SKIRT='#34373c',YEL='#f2c21b';
const Y0=.3,Y1=3.08,HW=1.27,YC=(Y0+Y1)/2,HH=(Y1-Y0)/2;
function profile(n){const p=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,c=Math.cos(a),s=Math.sin(a);const ez=2/7,ey=2/5;let z=HW*Math.sign(c)*Math.pow(Math.abs(c),ez),y=HH*Math.sign(s)*Math.pow(Math.abs(s),s>0?ey:2/9);if(y>HH*.8)z*=1-.08*((y-HH*.8)/(HH*.2));p.push([z,YC+y]);}return p;}
const V=y=>(y-Y0)/(Y1-Y0);
/* side texture: top half = right side (doors), bottom half = left side */
function sideTex(key,L,liv,doors,axles,cab){return ct('side'+key,2048,512,(x,w,h)=>{const mpx=w/L;
  const half=(oy,right)=>{const H=h/2,Yp=v=>oy+H-v*H,X=xx=>right?(xx+L/2)*mpx:(L/2-xx)*mpx;
    x.fillStyle=liv.lower;x.fillRect(0,oy,w,H);x.fillStyle=liv.upper;x.fillRect(0,oy,w,Yp(V(1.18))-oy);
    if(liv.stripe){x.fillStyle=liv.stripe;x.fillRect(0,Yp(V(1.24)),w,Yp(V(1.12))-Yp(V(1.24)));}
    x.fillStyle=SKIRT;x.fillRect(0,Yp(V(.62)),w,oy+H-Yp(V(.62)));
    /* window band */x.fillStyle=BLK;x.fillRect(0,Yp(V(2.78)),w,Yp(V(1.22))-Yp(V(2.78)));for(let k=-L/2+.2;k<L/2;k+=1.45){x.fillStyle='#000';x.fillRect(X(k)-3,Yp(V(2.78)),6,Yp(V(1.22))-Yp(V(2.78)));}
    const sh=x.createLinearGradient(0,Yp(V(2.78)),0,Yp(V(1.22)));sh.addColorStop(0,'rgba(150,170,190,.25)');sh.addColorStop(.4,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(80,100,120,.15)');x.fillStyle=sh;x.fillRect(0,Yp(V(2.78)),w,Yp(V(1.22))-Yp(V(2.78)));
    if(cab&&!right){x.fillStyle=BLK;x.fillRect(X(L/2-.3)-1,Yp(V(2.8)),Math.abs(X(L/2-2.2)-X(L/2-.3)),Yp(V(1.0))-Yp(V(2.8)));}
    /* wheel arches */for(const ax of axles){x.fillStyle='#15171a';x.beginPath();x.arc(X(ax),Yp(V(.5)),.62*mpx,Math.PI,0);x.lineTo(X(ax)+.62*mpx,oy+H);x.lineTo(X(ax)-.62*mpx,oy+H);x.fill();}
    if(right)for(const d of doors){const dw=1.25*mpx,cx=X(d);x.fillStyle='#202429';x.fillRect(cx-dw/2-4,Yp(V(2.82)),dw+8,oy+H-Yp(V(2.82)));x.fillStyle=BLK;for(const s of [-1,1])x.fillRect(cx+s*dw/4-dw/4+4,Yp(V(2.72)),dw/2-8,Yp(V(.5))-Yp(V(2.72)));
      x.fillStyle='#3a3f45';x.fillRect(cx-2,Yp(V(2.82)),4,oy+H-Yp(V(2.82)));x.fillStyle=liv.upper;x.fillRect(cx-dw/2,Yp(V(.48)),dw,6);x.fillStyle='#7ac943';x.fillRect(cx-dw/2-14,Yp(V(2.3)),8,8);}
    /* logos */x.fillStyle='#fff';x.font='bold 30px Arial';x.textAlign='center';x.fillText(liv.logo||'VVT',X(right?-L*.18:L*.18),Yp(V(.95)));
    x.font='bold 22px Arial';x.fillText(liv.fleet||'4562',X(right?L/2-2.6:-L/2+1.2),Yp(V(.78)));};
  half(0,true);half(h/2,false);});}
const AX={};function alphaTex(key,L,doors,cab,win){win=win||'#9a9a9a';return ct('alpha'+key+win,1024,512,(x,w,h)=>{const mpx=w/L;x.fillStyle='#fff';x.fillRect(0,0,w,h);
  const half=(oy,right)=>{const H=h/2,Yp=v=>oy+H-v*H,X=xx=>right?(xx+L/2)*mpx:(L/2-xx)*mpx;x.fillStyle=win;x.fillRect(0,Yp(V(2.74)),w,Yp(V(1.26))-Yp(V(2.74)));x.fillStyle='#fff';for(let k=-L/2+.2;k<L/2;k+=1.45)x.fillRect(X(k)-3,0,6,h);
    if(right)for(const d of doors){const dw=1.25*mpx,cx=X(d);x.fillStyle='#000';x.fillRect(cx-dw/2,Yp(V(2.78)),dw,oy+H-Yp(V(2.78)));}
    for(const ax of (AX[key]||[])){x.fillStyle='#000';x.beginPath();x.arc(X(ax),Yp(V(.52)),.66*mpx,Math.PI,0);x.lineTo(X(ax)+.66*mpx,oy+H);x.lineTo(X(ax)-.66*mpx,oy+H);x.fill();}
    if(cab&&!right){x.fillStyle=win;x.fillRect(X(L/2-.3),Yp(V(2.7)),Math.abs(X(L/2-2.2)-X(L/2-.3)),Yp(V(1.3))-Yp(V(2.7)));}};half(0,true);half(h/2,false);});}
function linerTex(){return ct('liner',256,512,(x,w,h)=>{for(const oy of [0,h/2]){x.fillStyle='#d9dde1';x.fillRect(0,oy,w,h/2);x.fillStyle='#9aa3ab';x.fillRect(0,oy+h/2*(1-V(1.22)),w,h/2*V(1.22));x.fillStyle='#e9ecef';x.fillRect(0,oy,w,h/2*(1-V(2.8)));}});}
/* extruded body with per-side UVs (non-indexed) */
function bodyGeo(L,shrink){const pr=profile(56);const sh=new THREE.Shape();pr.forEach(([z,y],i)=>{z*=shrink||1;y=YC+(y-YC)*(shrink||1);i?sh.lineTo(z,y):sh.moveTo(z,y);});sh.closePath();
  const g=new THREE.ExtrudeGeometry(sh,{depth:L,bevelEnabled:false,steps:1,curveSegments:1});g.rotateY(Math.PI/2);g.translate(-L/2,0,0);
  const P=g.attributes.position,uv=g.attributes.uv;for(let t=0;t<P.count;t+=3){let zc=(P.getZ(t)+P.getZ(t+1)+P.getZ(t+2))/3;const right=zc>=0;for(let k=t;k<t+3;k++){const xx=P.getX(k),yy=P.getY(k);const u=right?(xx+L/2)/L:(L/2-xx)/L;let v=Math.min(1,Math.max(0,V(yy)));uv.setXY(k,u,right?.5+v*.5:v*.5);}}
  g.computeVertexNormals();return g;}
/* front / rear: short rounded loft + textured face */
function frontTex(liv,rear,sign){return ct((rear?'rear':'front')+liv.key+(sign||''),512,512,(x,w,h)=>{const Yp=v=>h-v*h;x.fillStyle=liv.front||liv.upper;x.fillRect(0,0,w,h);x.fillStyle=SKIRT;x.fillRect(0,Yp(V(.6)),w,h);
  if(!rear){x.fillStyle=BLK;x.beginPath();x.moveTo(40,Yp(V(1.05)));x.lineTo(w-40,Yp(V(1.05)));x.lineTo(w-22,Yp(V(3.0)));x.lineTo(22,Yp(V(3.0)));x.closePath();x.fill();
    const g=x.createLinearGradient(0,Yp(V(2.6)),w,Yp(V(1.2)));g.addColorStop(0,'rgba(170,190,210,.35)');g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(120,140,160,.25)');x.fillStyle=g;x.fillRect(40,Yp(V(2.6)),w-80,Yp(V(1.1))-Yp(V(2.6)));
    x.fillStyle='#050505';x.fillRect(60,Yp(V(2.98)),w-120,Yp(V(2.68))-Yp(V(2.98)));x.fillStyle='#ff9a1a';x.font='bold 34px monospace';x.textAlign='center';x.fillText(sign||'3G  ORO UOSTAS',w/2,Yp(V(2.77)));
    x.strokeStyle='#222';x.lineWidth=6;x.beginPath();x.moveTo(w/2,Yp(V(2.65)));x.lineTo(w/2,Yp(V(1.1)));x.stroke();
    for(const s of [0,1]){const lx=s?w-110:40;x.fillStyle='#1a1d21';x.fillRect(lx,Yp(V(.95)),70,40);x.fillStyle='#fffbe8';x.fillRect(lx+6,Yp(V(.93)),58,14);x.fillStyle='#ffb020';x.fillRect(lx+6,Yp(V(.93))+20,58,10);}
    x.fillStyle='#ddd';x.font='bold 24px Arial';x.fillText(liv.badge||'MAN',w/2,Yp(V(.92)));x.fillStyle='#fff';x.fillRect(w/2-60,Yp(V(.72)),120,26);x.fillStyle='#003399';x.fillRect(w/2-60,Yp(V(.72)),16,26);x.fillStyle='#111';x.font='bold 20px Arial';x.fillText(liv.plate||'LMR 670',w/2+8,Yp(V(.72))+20);}
  else{x.fillStyle=BLK;x.fillRect(70,Yp(V(2.7)),w-140,Yp(V(1.9))-Yp(V(2.7)));x.fillStyle='#050505';x.fillRect(150,Yp(V(2.98)),w-300,Yp(V(2.78))-Yp(V(2.98)));x.fillStyle='#ff9a1a';x.font='bold 30px monospace';x.textAlign='center';x.fillText((sign||'3G').split(' ')[0],w/2,Yp(V(2.86)));
    x.fillStyle='#22262b';x.fillRect(90,Yp(V(1.7)),w-180,Yp(V(.95))-Yp(V(1.7)));for(let i=0;i<10;i++){x.fillStyle='#111';x.fillRect(100,Yp(V(1.65))+i*12,w-200,5);}
    for(const s of [0,1]){const lx=s?w-70:20;x.fillStyle='#d4141c';x.fillRect(lx,Yp(V(1.9)),50,90);x.fillStyle='#ffb020';x.fillRect(lx,Yp(V(1.9))+90,50,24);x.fillStyle='#eee';x.fillRect(lx,Yp(V(1.9))+114,50,18);}
    x.fillStyle='#fff';x.fillRect(w/2-60,Yp(V(.75)),120,26);x.fillStyle='#111';x.font='bold 20px Arial';x.fillText(liv.plate||'LMR 670',w/2,Yp(V(.75))+20);}});}
function endGeo(front,depth,lean){const pr=profile(56),R=8,pos=[],uv=[],idx=[];
  for(let j=0;j<=R;j++){const t=j/R;for(const [z0,y0] of pr){const hy=V(y0);const k=Math.sqrt(1-Math.pow(t,2)*.25);const x=depth*t*(1-lean*Math.max(0,hy-.3))*Math.pow(1-Math.pow(Math.abs(z0)/HW,6)*.4,1);pos.push(front*x,YC+(y0-YC)*(1-.03*t),z0*(1-.05*t*t));uv.push(.5+front*z0/(2*HW)*-1*-1,hy);}}
  const n=pr.length;for(let j=0;j<R;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n,c=(j+1)*n+i,d=(j+1)*n+(i+1)%n;if(front>0)idx.push(a,c,b,b,c,d);else idx.push(a,b,c,b,d,c);}
  const loft=new THREE.BufferGeometry();loft.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));loft.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));loft.setIndex(idx);loft.computeVertexNormals();
  /* face polygon at the end ring */const sh=new THREE.Shape();const last=R*n;for(let i=0;i<n;i++){const z=pos[(last+i)*3+2],y=pos[(last+i)*3+1];i?sh.lineTo(z,y):sh.moveTo(z,y);}const face=new THREE.ShapeGeometry(sh,1);
  const P=face.attributes.position,fu=face.attributes.uv;const arr=[];for(let i=0;i<P.count;i++){const z=P.getX(i),y=P.getY(i);const hy=V(y);arr.push([z,y]);P.setXYZ(i,0,y,z);fu.setXY(i,.5-(front>0?1:-1)*z/(2*HW)*.97,hy);}
  /* bend face so top leans back (windscreen rake) */for(let i=0;i<P.count;i++){const y=P.getY(i),hy=V(y);P.setX(i,front*depth*(1-lean*Math.max(0,hy-.3))*(1-Math.pow(Math.abs(P.getZ(i))/HW,6)*.4));}
  if(front<0){const ix=face.index.array;for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+2];ix[i+2]=t;}}else{const ix=face.index.array;for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+2];ix[i+2]=t;}}
  face.computeVertexNormals();if((face.attributes.normal.getX(0)>0)!==(front>0)){const ix=face.index.array;for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+2];ix[i+2]=t;}face.computeVertexNormals();}
  return {loft,face};}
/* ---------- interior ---------- */
function fabric(){return m('fab',()=>new THREE.MeshStandardMaterial({map:ct('fabT',128,128,(x,w,h)=>{x.fillStyle='#33404f';x.fillRect(0,0,w,h);for(let i=0;i<120;i++){x.fillStyle=['#d71f26','#f2c21b','#5aa0d8'][i%3];x.fillRect(Math.random()*w,Math.random()*h,6,2);}},true),roughness:.9}));}
function seat(g,x,z,ry){const s=new THREE.Group();const sh=S(0x2a2d31,.5,.3),fb=fabric();const b=new THREE.Mesh(new THREE.BoxGeometry(.44,.1,.44),fb);b.position.set(0,.46,0);s.add(b);const bk=new THREE.Mesh(new THREE.BoxGeometry(.1,.72,.44),fb);bk.position.set(-.22,.86,0);bk.rotation.z=-.08;s.add(bk);
  const sh2=new THREE.Mesh(new THREE.BoxGeometry(.06,.75,.46),sh);sh2.position.set(-.27,.82,0);s.add(sh2);const gh=new THREE.Mesh(new THREE.BoxGeometry(.05,.05,.3),S(0xf2c21b,.4,.3));gh.position.set(-.27,1.22,0);s.add(gh);const leg=new THREE.Mesh(new THREE.BoxGeometry(.3,.4,.06),sh);leg.position.set(0,.22,0);s.add(leg);
  s.position.set(x,FLOOR,z);s.rotation.y=ry||0;g.add(s);}
const FLOOR=.36;
function interior(L,doors,axles,cab,front,rear){const g=new THREE.Group();const yel=S(0xf2c21b,.35,.4);
  const fl=new THREE.Mesh(new THREE.BoxGeometry(L-.1,.06,2.35),m('bfl',()=>new THREE.MeshStandardMaterial({map:ct('bflT',128,128,(x,w,h)=>{x.fillStyle='#4b5158';x.fillRect(0,0,w,h);for(let i=0;i<1600;i++){x.fillStyle=Math.random()<.5?'rgba(255,255,255,.1)':'rgba(0,0,0,.15)';x.fillRect(Math.random()*w,Math.random()*h,2,2);}},true),roughness:.85})));fl.position.y=FLOOR;g.add(fl);
  for(const d of doors){const e=new THREE.Mesh(new THREE.BoxGeometry(1.3,.065,.08),yel);e.position.set(d,FLOOR+.01,1.1);g.add(e);}
  const ce=new THREE.Mesh(new THREE.BoxGeometry(L-.1,.05,1.5),S(0xeef0f2,.6));ce.position.y=2.86;g.add(ce);for(const s of [-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(L-.6,.03,.14),m('blite',()=>new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xf2f8ff,emissiveIntensity:1.2})));l.position.set(0,2.83,s*.62);g.add(l);}
  /* wheel housings with seats on top */for(const ax of axles)for(const s of [-1,1]){if(s>0&&doors.some(d=>Math.abs(d-ax)<1.2))continue;const wh=new THREE.Mesh(new THREE.BoxGeometry(1.4,.22,.62),S(0x5b626a,.6));wh.position.set(ax,1.25,s*.9);g.add(wh);const wi=new THREE.Mesh(new THREE.BoxGeometry(1.4,.9,.04),S(0x5b626a,.6));wi.position.set(ax,.81,s*.58);g.add(wi);}
  /* seats: forward facing pairs, skip doors and the wheelchair bay */
  const blocked=(x,s)=>{if(s>0&&doors.some(d=>Math.abs(d-x)<1.0))return true;if(cab&&x>L/2-2.4)return true;if(s<0&&Math.abs(x-(doors[1]!=null?doors[1]:99))<1.3)return true;if(x>L/2-.8||x<-L/2+.5)return true;return false;};
  for(let x=-L/2+.9;x<L/2-.6;x+=.78)for(const s of [-1,1]){if(blocked(x,s))continue;const onW=axles.some(a=>Math.abs(a-x)<.7);for(const zz of [s*.93,s*.5]){seat(g,x,zz,0);if(onW){g.children[g.children.length-1].position.y+=.5;}}}
  /* wheelchair bay opposite the 2nd door */if(doors[1]!=null){const fold=new THREE.Mesh(new THREE.BoxGeometry(.9,.5,.08),S(0x5b626a,.5));fold.position.set(doors[1],FLOOR+.9,-1.12);g.add(fold);const sign=new THREE.Mesh(new THREE.PlaneGeometry(.3,.3),new THREE.MeshBasicMaterial({map:ct('wch',64,64,(x,w,h)=>{x.fillStyle='#1f5fbf';x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.arc(30,40,14,0,6);x.stroke();x.beginPath();x.arc(30,16,5,0,7);x.stroke();})}));sign.position.set(doors[1],FLOOR+1.6,-1.13);g.add(sign);}
  /* yellow stanchions, ceiling rails, stop buttons, validators */
  const pg=new THREE.CylinderGeometry(.02,.02,2.5,8);for(const s of [-1,1]){const r=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,L-1,8),yel);r.rotation.z=Math.PI/2;r.position.set(0,2.4,s*.42);g.add(r);}
  for(let x=-L/2+1.2;x<L/2-1;x+=1.56)for(const s of [-1,1]){if(cab&&x>L/2-2.4&&s<0)continue;const p=new THREE.Mesh(pg,yel);p.position.set(x,FLOOR+1.25,s*.45);g.add(p);const b=new THREE.Mesh(new THREE.BoxGeometry(.06,.1,.06),m('stopb',()=>new THREE.MeshStandardMaterial({color:0xd71f26,emissive:0x400000})));b.position.set(x,FLOOR+1.35,s*.45+(s>0?-.04:.04));g.add(b);}
  for(const d of doors){for(const e of [-1,1]){const p=new THREE.Mesh(pg,yel);p.position.set(d+e*.7,FLOOR+1.25,.95);g.add(p);}const v=new THREE.Mesh(new THREE.BoxGeometry(.12,.22,.1),m('valid',()=>new THREE.MeshStandardMaterial({color:0xdfe3e6,roughness:.4})));v.position.set(d+.72,FLOOR+1.25,.86);g.add(v);const vs=new THREE.Mesh(new THREE.BoxGeometry(.09,.07,.02),m('validS',()=>new THREE.MeshStandardMaterial({color:0x10ff60,emissive:0x10c040,emissiveIntensity:.8})));vs.position.set(d+.72,FLOOR+1.3,.8);g.add(vs);}
  /* passenger info screens */const scr=ct('pis',512,128,(x,w,h)=>{x.fillStyle='#06090d';x.fillRect(0,0,w,h);x.fillStyle='#ff9a1a';x.font='bold 40px Arial';x.fillText('Kita: Katedros a.',16,52);x.fillStyle='#fff';x.font='28px Arial';x.fillText('Next stop · 14:32',16,100);});
  for(let x=L/2-2.6;x>-L/2+1;x-=4.5){const d=new THREE.Mesh(new THREE.BoxGeometry(.05,.3,.9),new THREE.MeshStandardMaterial({map:scr,emissive:0xffffff,emissiveMap:scr,emissiveIntensity:.7}));d.position.set(x,2.6,0);g.add(d);}
  if(cab){/* driver cab at the front left */const c=new THREE.Group();const dash=new THREE.Mesh(new THREE.BoxGeometry(.6,.9,1.1),S(0x24282d,.5));dash.position.set(L/2-.35,FLOOR+.45,-.62);c.add(dash);
    const whg=new THREE.Group();const wh=new THREE.Mesh(new THREE.TorusGeometry(.24,.03,8,24),S(0x15171a,.6));wh.rotation.y=Math.PI/2;whg.add(wh);const sp=new THREE.Mesh(new THREE.BoxGeometry(.02,.46,.04),S(0x15171a,.6));whg.add(sp);whg.position.set(L/2-.75,FLOOR+1.05,-.62);whg.rotation.z=.55;c.add(whg);
    const col=new THREE.Mesh(new THREE.CylinderGeometry(.04,.05,.5,8),S(0x15171a,.6));col.position.set(L/2-.6,FLOOR+.85,-.62);col.rotation.z=.9;c.add(col);
    const ds=new THREE.Mesh(new THREE.BoxGeometry(.5,.12,.5),S(0x2a2d31,.7));ds.position.set(L/2-1.35,FLOOR+.5,-.62);c.add(ds);const dbk=new THREE.Mesh(new THREE.BoxGeometry(.1,.75,.5),S(0x2a2d31,.7));dbk.position.set(L/2-1.6,FLOOR+.95,-.62);dbk.rotation.z=.15;c.add(dbk);
    const scr2=new THREE.Mesh(new THREE.BoxGeometry(.05,.2,.3),m('dscr',()=>new THREE.MeshStandardMaterial({color:0x10203a,emissive:0x3a7bd5,emissiveIntensity:.6})));scr2.position.set(L/2-.42,FLOOR+1.0,-.3);c.add(scr2);
    const pt=new THREE.Mesh(new THREE.BoxGeometry(.05,1.3,1.0),m('cabp',()=>new THREE.MeshStandardMaterial({color:0xcfd6dc,roughness:.1,transparent:true,opacity:.35})));pt.position.set(L/2-1.95,FLOOR+.95,-.62);c.add(pt);
    const tk=new THREE.Mesh(new THREE.BoxGeometry(.3,.15,.25),S(0x5b626a,.5));tk.position.set(L/2-1.0,FLOOR+.95,-.08);c.add(tk);g.add(c);}
  return g;}
/* ---------- one body section ---------- */
function section(o){const {L,liv,doors,axles,cab,front,rear,key,sign}=o;const g=new THREE.Group();
  const hid=m('hid',()=>new THREE.MeshBasicMaterial({visible:false}));
  AX[key]=axles;const body=m('body'+key,()=>new THREE.MeshStandardMaterial({map:sideTex(key,L,liv,doors,axles,cab),alphaMap:alphaTex(key,L,doors,cab,'#a8a8a8'),transparent:true,roughness:.3,metalness:.25}));g.add(new THREE.Mesh(bodyGeo(L),[hid,body]));
  const lm=m('liner'+key,()=>new THREE.MeshStandardMaterial({map:linerTex(),alphaMap:alphaTex(key,L,doors,cab,'#202020'),alphaTest:.5,side:THREE.BackSide,roughness:.7}));if(!OPT.lite){const lg=bodyGeo(L,.94);g.add(new THREE.Mesh(lg,[hid,lm]));
  g.add(interior(L,doors,axles,cab,front,rear));}
  axles.forEach((ax,i)=>{const isFront=front&&i===0;for(const s of [-1,1]){const w=wheel(isFront,s);w.position.set(ax,.52,s*(isFront?1.13:1.08));g.add(w);archTrim(g,ax,s);}});
  g.userData.doors=doors.map((d,i)=>{const ds=doorSet(g,d,liv);ds.first=!!front&&i===0;return ds;});
  if(front){const fm=m('fr'+liv.key+sign,()=>new THREE.MeshStandardMaterial({map:frontTex(liv,false,sign),roughness:.25,metalness:.2}));const lm2=S(new THREE.Color(liv.front||liv.upper).getHex(),.3,.25);const e=endGeo(1,.42,.55);const lo=new THREE.Mesh(e.loft,lm2);lo.position.x=L/2;g.add(lo);const fa=new THREE.Mesh(e.face,fm);fa.position.x=L/2;g.add(fa);
    const tint=m('wsT',()=>new THREE.MeshStandardMaterial({color:0x2a3a48,roughness:.05,metalness:.3,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}));const wsg=new THREE.Mesh(new THREE.PlaneGeometry(2.3,1.75),tint);wsg.position.set(L/2+.22,1.95,0);wsg.rotation.set(0,Math.PI/2,0);wsg.rotateX(0);g.add(wsg);
    const blk=S(0x15171a,.6);for(const z of [-1.17,1.17]){const pl=new THREE.Mesh(new THREE.BoxGeometry(.12,1.9,.12),blk);pl.position.set(L/2+.18,1.95,z);g.add(pl);}const hd=new THREE.Mesh(new THREE.BoxGeometry(.3,.32,2.4),blk);hd.position.set(L/2+.08,2.86,0);g.add(hd);
    const dsh=new THREE.Mesh(new THREE.BoxGeometry(.7,.12,2.3),S(0x24282d,.6));dsh.position.set(L/2-.05,1.02,0);g.add(dsh);for(let i=0;i<3;i++){const gg=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.02,16),m('gauge',()=>new THREE.MeshStandardMaterial({color:0x0a1018,emissive:0x3a7bd5,emissiveIntensity:.5})));gg.rotation.z=Math.PI/2-.6;gg.position.set(L/2-.32,1.12,-.82+i*.2);g.add(gg);}
    const ws=new THREE.Mesh(new THREE.BoxGeometry(.04,.04,2.0),S(0x111111,.5));ws.position.set(L/2+.3,1.6,0);ws.rotation.y=.3;g.add(ws);for(const s of [-1,1]){const mr=new THREE.Group();const arm=new THREE.Mesh(new THREE.BoxGeometry(.5,.04,.04),S(0x111111,.5));arm.position.set(.2,0,0);mr.add(arm);const mh=new THREE.Mesh(new THREE.BoxGeometry(.1,.4,.22),S(0x111111,.5));mh.position.set(.45,-.2,0);mr.add(mh);mr.position.set(L/2+.1,2.6,s*1.28);mr.rotation.y=s*-1.2;g.add(mr);}}
  else{const cap=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.6),S(0x1a1c1f,.9));cap.position.set(L/2+.01,1.7,0);cap.rotation.y=Math.PI/2;g.add(cap);}
  if(rear){const rm=m('re'+liv.key+sign,()=>new THREE.MeshStandardMaterial({map:frontTex(liv,true,sign),roughness:.35,metalness:.2}));const e=endGeo(-1,.22,.1);const lo=new THREE.Mesh(e.loft,S(new THREE.Color(liv.front||liv.upper).getHex(),.3,.25));lo.position.x=-L/2;g.add(lo);const fa=new THREE.Mesh(e.face,rm);fa.position.x=-L/2;g.add(fa);}
  else{const cap=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.6),S(0x1a1c1f,.9));cap.position.set(-L/2-.01,1.7,0);cap.rotation.y=-Math.PI/2;g.add(cap);}
  return g;}
function joint(){const g=new THREE.Group();const t=ct('bellow',64,256,(x,w,h)=>{x.fillStyle='#1a1b1d';x.fillRect(0,0,w,h);for(let i=0;i<w;i+=8){x.fillStyle='#2e3033';x.fillRect(i,0,4,h);}},true);const mat=new THREE.MeshStandardMaterial({map:t,roughness:.9,side:THREE.DoubleSide});
  const pr=profile(40);const sh=new THREE.Shape();pr.forEach(([z,y],i)=>{z*=.97;y=YC+(y-YC)*.97;i?sh.lineTo(z,y):sh.moveTo(z,y);});const gg=new THREE.ExtrudeGeometry(sh,{depth:1.1,bevelEnabled:false});gg.rotateY(Math.PI/2);gg.translate(-.55,0,0);
  const uv=gg.attributes.uv,P=gg.attributes.position;for(let i=0;i<P.count;i++)uv.setXY(i,(P.getX(i)+.55)/1.1*2,P.getY(i)/3);g.add(new THREE.Mesh(gg,[m('hid',()=>null),mat]));
  const tt=new THREE.Mesh(new THREE.CylinderGeometry(1.0,1.0,.06,32),S(0x6a7077,.4,.6));tt.position.y=FLOOR+.01;g.add(tt);return g;}
/* trolley poles + roof gear */
function trolleyGear(g,x0,liv,wireY,poleRaise){const red=S(new THREE.Color(liv.upper).getHex(),.35,.2);const cov=new THREE.Mesh(new THREE.BoxGeometry(4.2,.42,2.1),red);cov.position.set(x0+.6,Y1+.2,0);g.add(cov);const cv2=new THREE.Mesh(new THREE.BoxGeometry(3.8,.1,1.9),S(0x2a2d31,.6));cv2.position.set(x0+.6,Y1+.45,0);g.add(cv2);
  const base=new THREE.Mesh(new THREE.BoxGeometry(.8,.25,1.1),S(0x2a2d31,.5,.4));base.position.set(x0,Y1+.55,0);g.add(base);
  const pivotY=Y1+.7,dy=wireY-pivotY,len=6.2,dx=Math.sqrt(Math.max(.5,len*len-dy*dy));const ang=Math.atan2(dy,dx);
  for(const s of [-.3,.3]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.035,.045,len,8),S(0x1a1b1d,.5,.3));p.rotation.z=Math.PI/2-ang;p.rotation.z=-(Math.PI/2-ang);p.position.set(x0-dx/2,pivotY+dy/2,s);p.rotation.set(0,0,Math.PI/2-ang);g.add(p);
    const sh=new THREE.Mesh(new THREE.BoxGeometry(.25,.08,.08),S(0x3a3d42,.4,.6));sh.position.set(x0-dx,wireY-.05,s);g.add(sh);const rope=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,2.2,4),S(0x222222,.8));rope.position.set(x0-dx*.6,pivotY+dy*.3,s);rope.rotation.z=.7;g.add(rope);}
  const hook=new THREE.Mesh(new THREE.BoxGeometry(.5,.12,1.0),S(0x2a2d31,.5,.4));hook.position.set(x0-2.3,Y1+.12,0);g.add(hook);}
/* liveries */
const LIV={bus:{key:'bus',upper:RED,lower:RED,front:RED,logo:'VVT',badge:'MAN',plate:'LMR 670',fleet:'4562'},
  sol:{key:'sol',upper:RED,lower:DRED,front:RED,logo:'VVT',badge:'SOLARIS',plate:'KJV 214',fleet:'3127'},
  tro:{key:'tro',upper:RED,lower:CREAM,stripe:RED,front:RED,logo:'VILNIUS',badge:'ŠKODA',plate:'TR 1742',fleet:'1742'}};
/* ---------- vehicles (origin = centre of front section, ground y=0, heading +x) ---------- */
function bus12(sign){const g=new THREE.Group();g.add(section({key:'b12',L:12,liv:LIV.bus,doors:[5.1,.5,-4.3],axles:[3.3,-2.6],cab:1,front:1,rear:1,sign:sign||'3G  ORO UOSTAS'}));
  const ac=new THREE.Mesh(new THREE.BoxGeometry(2.6,.32,1.8),S(0xd71f26,.35,.2));ac.position.set(-1,Y1+.12,0);g.add(ac);const eng=new THREE.Mesh(new THREE.BoxGeometry(1.6,.5,1.9),S(0xd71f26,.35,.2));eng.position.set(-5,Y1+.18,0);g.add(eng);g.userData={len:12.4,name:'12 m city bus (MAN Lion\'s City style)'};return g;}
function bendy(){const g=new THREE.Group();const L1=11,L2=6.6;g.add(section({key:'a1',L:L1,liv:LIV.sol,doors:[4.6,.3],axles:[2.8,-4.0],cab:1,front:1,rear:0,sign:'10  ŽIRMŪNAI'}));
  const j=joint();j.position.x=-L1/2-.55;g.add(j);const r=section({key:'a2',L:L2,liv:LIV.sol,doors:[1.8,-2.4],axles:[-.7],cab:0,front:0,rear:1,sign:'10  ŽIRMŪNAI'});r.position.x=-L1/2-1.1-L2/2;g.add(r);
  const podB=new THREE.Mesh(new THREE.BoxGeometry(6,.5,2.1),S(0xd71f26,.35,.2));podB.position.set(.5,Y1+.2,0);g.add(podB);const pt=new THREE.Mesh(new THREE.CylinderGeometry(1.05,1.05,6,24,1,false,0,Math.PI),S(0xd71f26,.35,.2));pt.rotation.z=Math.PI/2;pt.scale.set(.3,1,1);pt.position.set(.5,Y1+.42,0);g.add(pt);
  const ac=new THREE.Mesh(new THREE.BoxGeometry(2.4,.32,1.8),S(0xd71f26,.35,.2));ac.position.set(-L1/2-1.1-L2/2+.8,Y1+.12,0);g.add(ac);g.userData={len:19,name:'18 m articulated bus (Solaris Urbino style)'};return g;}
function trolley12(wireY){const g=new THREE.Group();g.add(section({key:'t12',L:12,liv:LIV.tro,doors:[5.1,.5,-4.3],axles:[3.3,-2.6],cab:1,front:1,rear:1,sign:'2  ŠV. STOTIS'}));trolleyGear(g,-1.0,LIV.tro,wireY);g.userData={len:12.4,name:'12 m trolleybus (Škoda / Solaris Trollino style)'};return g;}
function trolley18(wireY){const g=new THREE.Group();const L1=11,L2=6.6;g.add(section({key:'ta1',L:L1,liv:LIV.tro,doors:[4.6,.3],axles:[2.8,-4.0],cab:1,front:1,rear:0,sign:'7  ANTAKALNIS'}));const j=joint();j.position.x=-L1/2-.55;g.add(j);
  const r=section({key:'ta2',L:L2,liv:LIV.tro,doors:[1.8,-2.4],axles:[-.7],cab:0,front:0,rear:1,sign:'7  ANTAKALNIS'});r.position.x=-L1/2-1.1-L2/2;g.add(r);
  const eq=new THREE.Mesh(new THREE.BoxGeometry(4.5,.42,2.1),S(0xd71f26,.35,.2));eq.position.set(.8,Y1+.2,0);g.add(eq);const rg=new THREE.Group();trolleyGear(rg,0,LIV.tro,wireY);rg.position.x=-L1/2-1.1-L2/2+2.4;g.add(rg);g.userData={len:19,name:'18 m articulated trolleybus'};return g;}
/* ---------- street furniture: overhead wires, Vilnius bus stop ---------- */
function wires(x0,x1,z,wireY,poleZ){const g=new THREE.Group();const cu=S(0x6a5a3a,.4,.8);for(const s of [-.3,.3]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,x1-x0,4),cu);w.rotation.z=Math.PI/2;w.position.set((x0+x1)/2,wireY,z+s);g.add(w);}
  for(let x=x0;x<=x1;x+=30){for(const pz of poleZ){const p=new THREE.Mesh(new THREE.CylinderGeometry(.12,.16,wireY+1.2,10),S(0x4a5058,.5,.5));p.position.set(x,(wireY+1.2)/2,pz);g.add(p);}
    const span=new THREE.Mesh(new THREE.CylinderGeometry(.01,.01,Math.abs(poleZ[1]-poleZ[0]),4),S(0x222222,.6));span.rotation.x=Math.PI/2;span.position.set(x,wireY+.5,(poleZ[0]+poleZ[1])/2);g.add(span);for(const s of [-.3,.3]){const h=new THREE.Mesh(new THREE.BoxGeometry(.06,.5,.06),S(0x222222,.6));h.position.set(x,wireY+.25,z+s);g.add(h);}}
  return g;}
function stop(name,ledLines){const g=new THREE.Group();const st=S(0x9aa3ab,.3,.8),gl=m('stg',()=>new THREE.MeshStandardMaterial({color:0xcfe6ee,roughness:.05,transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false}));
  for(const x of [-2.6,2.6])for(const z of [-.7,.7]){const p=new THREE.Mesh(new THREE.BoxGeometry(.08,2.6,.08),st);p.position.set(x,1.3,z);g.add(p);}const r=new THREE.Mesh(new THREE.BoxGeometry(5.6,.12,1.9),S(0x2a2d31,.4,.4));r.position.set(0,2.66,0);g.add(r);
  const bk=new THREE.Mesh(new THREE.BoxGeometry(5.2,2.2,.03),gl);bk.position.set(0,1.4,-.7);g.add(bk);const sd=new THREE.Mesh(new THREE.BoxGeometry(.03,2.2,1.4),gl);sd.position.set(-2.6,1.4,0);g.add(sd);
  const bn=new THREE.Mesh(new THREE.BoxGeometry(2.6,.06,.4),S(0x6b4a30,.7));bn.position.set(-.5,.48,-.45);g.add(bn);
  const sg=ct('ltstop',256,256,(x,w,h)=>{x.fillStyle='#1f5fbf';x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=8;x.strokeRect(10,10,w-20,h-20);x.fillStyle='#fff';x.fillRect(60,70,136,80);x.fillStyle='#1f5fbf';x.fillRect(72,82,50,34);x.fillRect(134,82,50,34);x.fillStyle='#fff';x.beginPath();x.arc(85,160,12,0,7);x.arc(170,160,12,0,7);x.fill();x.font='bold 30px Arial';x.textAlign='center';x.fillText(name,128,222);});
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,3.2,8),st);pole.position.set(3.4,1.6,.9);g.add(pole);const s=new THREE.Mesh(new THREE.BoxGeometry(.7,.7,.04),new THREE.MeshStandardMaterial({map:sg,roughness:.5}));s.position.set(3.4,2.9,.9);g.add(s);
  const tt=new THREE.Mesh(new THREE.BoxGeometry(.5,.7,.03),S(0xf4f4f0,.6));tt.position.set(3.4,2.0,.92);g.add(tt);
  const LL=ledLines||['3G  Oro uostas   2 min','2   Šv. Stotis   6 min'];const led=ct('stopled'+LL[0],512,128,(x,w,h)=>{x.fillStyle='#060606';x.fillRect(0,0,w,h);x.fillStyle='#ff9a1a';x.font='bold 34px monospace';x.fillText(LL[0],12,50);x.fillText(LL[1],12,105);});
  const ld=new THREE.Mesh(new THREE.BoxGeometry(1.4,.36,.06),new THREE.MeshStandardMaterial({map:led,emissive:0xffffff,emissiveMap:led,emissiveIntensity:.7}));ld.position.set(1.2,2.35,-.6);g.add(ld);return g;}
/* ---------- wheels: front = polished aluminium disc with the tyre bulging out, rear = deep "hollow" steel rim ---------- */
const WG={};
function tyreTex(){return ct('tyreT',512,128,(x,w,h)=>{x.fillStyle='#1b1b1c';x.fillRect(0,0,w,h);for(let i=0;i<w;i+=16){x.fillStyle='#0c0c0d';x.fillRect(i,h*.35,8,h*.3);x.fillRect(i+8,h*.3,3,h*.4);}x.fillStyle='#101011';x.fillRect(0,h*.47,w,4);x.fillRect(0,h*.4,w,2);x.fillRect(0,h*.58,w,2);},true);}
function sideDecal(){return ct('tyreSide',512,512,(x,w,h)=>{x.clearRect(0,0,w,h);x.translate(w/2,h/2);x.fillStyle='#c9c9c9';x.font='bold 34px Arial';x.textAlign='center';
  const arc=(t,a0,r)=>{x.save();x.rotate(a0-t.length*.033);for(const c of t){x.save();x.translate(0,-r);x.fillText(c,0,0);x.restore();x.rotate(.066);}x.restore();};arc('URBAN MAX',-.9,205);const arcB=(t,r)=>{const st=.066;t.split('').forEach((c,i)=>{const ph=(i-(t.length-1)/2)*st;x.save();x.rotate(-ph);x.translate(0,r);x.fillText(c,0,0);x.restore();});};arcB('GOODYEAR',190);x.font='18px Arial';arc('275/70 R22.5',1.5,212);x.setTransform(1,0,0,1,0,0);});}
function tyreGeo(){if(WG.tyre)return WG.tyre;const pts=[];const R=.52,r0=.3,hw=.15;const P=[[r0,-hw*.8],[r0+.04,-hw],[R-.07,-hw*1.02],[R-.02,-hw*.85],[R,-hw*.55],[R,hw*.55],[R-.02,hw*.85],[R-.07,hw*1.02],[r0+.04,hw],[r0,hw*.8]];for(const [r,y] of P)pts.push(new THREE.Vector2(r,y));
  const g=new THREE.LatheGeometry(pts,48);g.rotateX(Math.PI/2);return WG.tyre=g;}
function rimTex(front){return ct('rim'+front,512,512,(x,w,h)=>{const c=w/2;const g=x.createRadialGradient(c*.9,c*.8,10,c,c,c);if(front){g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#c9ced3');g.addColorStop(.75,'#f2f4f6');g.addColorStop(1,'#8f969d');}else{g.addColorStop(0,'#8d9398');g.addColorStop(1,'#4c5157');}
  x.fillStyle=g;x.beginPath();x.arc(c,c,c,0,7);x.fill();if(front){for(let i=0;i<40;i++){x.strokeStyle='rgba(255,255,255,'+Math.random()*.25+')';x.beginPath();x.arc(c,c,c*(.3+Math.random()*.7),Math.random()*6,Math.random()*6+.5);x.stroke();}}
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2+.31;x.fillStyle=front?'#141414':'#1a1c1f';x.beginPath();x.ellipse(c+Math.cos(a)*c*.66,c+Math.sin(a)*c*.66,c*.1,c*.16,a,0,7);x.fill();}
  x.strokeStyle=front?'#9aa0a6':'#5e636a';x.lineWidth=6;x.beginPath();x.arc(c,c,c*.4,0,7);x.stroke();});}
function wheel(front,side){const g=new THREE.Group();const rub=m('rub',()=>new THREE.MeshStandardMaterial({map:tyreTex(),roughness:.92,metalness:0}));
  const ty=new THREE.Mesh(tyreGeo(),rub);g.add(ty);const dec=new THREE.Mesh(WG.ring||(WG.ring=new THREE.RingGeometry(.31,.5,64)),m('dec',()=>new THREE.MeshStandardMaterial({map:sideDecal(),transparent:true,roughness:.9,depthWrite:false})));dec.position.z=.158;dec.scale.x=side;g.add(dec);
  const alu=m('alu'+front,()=>new THREE.MeshStandardMaterial({map:rimTex(front),roughness:front?.12:.6,metalness:front?1:.15,envMapIntensity:front?1:.3}));
  if(front){/* flush polished disc, slightly domed, nuts + hub cap proud of the tyre line */const disc=new THREE.Mesh(WG.disc||(WG.disc=new THREE.CircleGeometry(.3,48)),alu);disc.position.z=.1;g.add(disc);
    const lip=new THREE.Mesh(WG.lip||(WG.lip=new THREE.TorusGeometry(.295,.018,8,48)),m('lipM',()=>new THREE.MeshStandardMaterial({color:0xeef1f3,roughness:.08,metalness:1})));lip.position.z=.105;g.add(lip);
    const hub=new THREE.Mesh(WG.hub||(WG.hub=new THREE.CylinderGeometry(.075,.09,.12,20).rotateX(Math.PI/2)),m('hubM',()=>new THREE.MeshStandardMaterial({color:0xd8dde2,roughness:.15,metalness:1})));hub.position.z=.16;g.add(hub);
    const cap=new THREE.Mesh(WG.cap||(WG.cap=new THREE.SphereGeometry(.05,12,8,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2)),m('hubM',()=>null));cap.position.z=.22;g.add(cap);
    for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const n=new THREE.Mesh(WG.nut||(WG.nut=new THREE.CylinderGeometry(.018,.018,.05,6).rotateX(Math.PI/2)),m('nutM',()=>new THREE.MeshStandardMaterial({color:0xb9bec3,roughness:.2,metalness:1})));n.position.set(Math.cos(a)*.125,Math.sin(a)*.125,.13);g.add(n);}}
  else{/* deep dish: barrel, recessed disc, nuts at the bottom of the hollow, inner dual tyre */const bar=new THREE.Mesh(WG.bar||(WG.bar=new THREE.CylinderGeometry(.29,.29,.22,40,1,true).rotateX(Math.PI/2)),m('barM',()=>new THREE.MeshStandardMaterial({color:0x585e64,roughness:.45,metalness:.6,side:THREE.DoubleSide,envMapIntensity:.2})));bar.position.z=.02;bar.scale.z=1.1;g.add(bar);
    const disc=new THREE.Mesh(WG.disc,alu);disc.position.z=-.1;g.add(disc);const lip=new THREE.Mesh(WG.lip||(WG.lip=new THREE.TorusGeometry(.295,.018,8,48)),m('lipR',()=>new THREE.MeshStandardMaterial({color:0x9aa0a6,roughness:.4,metalness:.7})));lip.position.z=.14;g.add(lip);
    const hub=new THREE.Mesh(WG.hubR||(WG.hubR=new THREE.CylinderGeometry(.09,.1,.14,16).rotateX(Math.PI/2)),m('hubR',()=>new THREE.MeshStandardMaterial({color:0x3a3d42,roughness:.5,metalness:.6})));hub.position.z=-.03;g.add(hub);const hc=new THREE.Mesh(WG.hubC||(WG.hubC=new THREE.CylinderGeometry(.05,.065,.08,12).rotateX(Math.PI/2)),m('hubR',()=>null));hc.position.z=.06;g.add(hc);
    for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const n=new THREE.Mesh(WG.nut||(WG.nut=new THREE.CylinderGeometry(.018,.018,.05,6).rotateX(Math.PI/2)),m('nutR',()=>new THREE.MeshStandardMaterial({color:0x6a6f75,roughness:.4,metalness:.8})));n.position.set(Math.cos(a)*.13,Math.sin(a)*.13,-.075);g.add(n);}
    const inner=new THREE.Mesh(tyreGeo(),rub);inner.position.z=-.31;g.add(inner);}
  g.scale.z=side;return g;}
function archTrim(g,ax,s){const wl=new THREE.Mesh(WG.well||(WG.well=new THREE.CylinderGeometry(.66,.66,.55,24,1,true,Math.PI/2,Math.PI).rotateX(Math.PI/2)),m('wellM',()=>new THREE.MeshStandardMaterial({color:0x0e0f10,roughness:.9,side:THREE.DoubleSide})));wl.position.set(ax,.52,s*(HW-.28));g.add(wl);const t=new THREE.Mesh(WG.arch||(WG.arch=new THREE.TorusGeometry(.66,.06,6,28,Math.PI)),m('archM',()=>new THREE.MeshStandardMaterial({color:0x141517,roughness:.7})));t.position.set(ax,.5,s*(HW+.01));g.add(t);}
/* ---------- plug-sliding doors ---------- */
function doorSet(g,d,liv){const set={d,p:0,leaves:[]};const frame=m('dframe',()=>new THREE.MeshStandardMaterial({color:0x22262b,roughness:.45,metalness:.4})),gl=m('dglass',()=>new THREE.MeshStandardMaterial({color:0x0c1014,roughness:.05,metalness:.3,transparent:true,opacity:.6,side:THREE.DoubleSide,depthWrite:false})),rubber=m('drub',()=>new THREE.MeshStandardMaterial({color:0x0a0a0a,roughness:.9}));
  const yel=m('dyel',()=>new THREE.MeshStandardMaterial({color:0xf2c21b,roughness:.4,metalness:.3}));
  for(const s of [-1,1]){const L=new THREE.Group();const W=.62,H=2.36;for(const [w,h,x,y] of [[W,.07,0,H/2-.035],[W,.12,0,-H/2+.06],[.06,H,-W/2+.03,0],[.06,H,W/2-.03,0],[W,.05,0,-.15]]){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,.05),frame);b.position.set(x,y,0);L.add(b);}
    const p1=new THREE.Mesh(new THREE.PlaneGeometry(W-.1,H*.55),gl);p1.position.set(0,H*.2,0);L.add(p1);const p2=new THREE.Mesh(new THREE.PlaneGeometry(W-.1,H*.36),gl);p2.position.set(0,-H*.33,0);L.add(p2);
    const ed=new THREE.Mesh(new THREE.BoxGeometry(.04,H,.07),rubber);ed.position.set(-s*(W/2-.0),0,0);L.add(ed);const hb=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,1.0,8),yel);hb.position.set(s*.12,0,-.06);L.add(hb);
    L.userData={s,W};L.position.set(d-s*W/2,.38+H/2,HW-.03);g.add(L);set.leaves.push(L);}
  const hd=new THREE.Mesh(new THREE.BoxGeometry(1.4,.12,.16),frame);hd.position.set(d,2.8,HW-.02);g.add(hd);const led=new THREE.Mesh(new THREE.BoxGeometry(.1,.05,.02),m('dled',()=>new THREE.MeshStandardMaterial({color:0x40ff70,emissive:0x20ff60,emissiveIntensity:1})));led.position.set(d-.72,2.55,HW+.01);g.add(led);
  const st=new THREE.Mesh(new THREE.BoxGeometry(1.3,.04,.25),m('dstep',()=>new THREE.MeshStandardMaterial({color:0x5b626a,roughness:.7})));st.position.set(d,.36,HW-.1);g.add(st);
  return set;}
function setDoor(set,p){set.p=p;const sm=t=>t*t*(3-2*t);const q1=sm(Math.min(1,p/.3)),q2=sm(Math.max(0,(p-.3)/.7));for(const L of set.leaves){const {s,W}=L.userData;if(set.first&&s<0){/* front leaf of the front door swings inward on its front hinge, clear of the mirror */const a=1.45*sm(p),xh=set.d+W,zh=HW-.03;L.rotation.y=-a;L.position.x=xh-W/2*Math.cos(a);L.position.z=zh-W/2*Math.sin(a);continue;}L.position.x=set.d-s*W/2-s*.64*q2;L.position.z=HW-.03+.13*q1;}}

/* door animation: open when the camera is near a door (or when forced), plug out then slide apart */
function update(v,dt,camWorld,force){const lp=v.worldToLocal(camWorld.clone());v.traverse(o=>{if(!o.userData||!o.userData.doors)return;const sec=o;const loc=sec.worldToLocal(camWorld.clone());for(const ds of sec.userData.doors){const near=force||(Math.abs(loc.x-ds.d)<4.5&&Math.abs(loc.z)<7&&loc.y<4);const target=near?1:0;const sp=dt/1.6;const p=ds.p+Math.max(-sp,Math.min(sp,target-ds.p));if(p!==ds.p)setDoor(ds,p);}});}
return {bus12,bendy,trolley12,trolley18,wires,stop,update,OPT};
})();
