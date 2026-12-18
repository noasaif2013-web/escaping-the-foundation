/* ============================================================
   PEOPLE — real rigged humans (Ready Player Me avatar, Mixamo
   motion-capture clips retargeted offline) for every NPC.
   people/rpm.glb  : the body (skinned, 65-bone Mixamo skeleton)
   people/anims.json: idle / walk / run / sneak / sad / agree / headShake
   ============================================================ */
const PEOPLE={ready:false,failed:false,src:null,clips:{},tex:{}};
function peopleLoad(base,cb){
  if(!THREE.GLTFLoader||!THREE.SkeletonUtils){PEOPLE.failed=true;cb&&cb(false);return;}
  let left=2;const done=()=>{if(--left===0){PEOPLE.ready=!PEOPLE.failed;cb&&cb(PEOPLE.ready);}};
  new THREE.GLTFLoader().load(base+'people/rpm.json',g=>{PEOPLE.src=g.scene;prepSource(g.scene);done();},undefined,e=>{console.error(e);PEOPLE.failed=true;done();});
  fetch(base+'people/anims.json').then(r=>r.json()).then(a=>{for(const j of a)PEOPLE.clips[j.name]=THREE.AnimationClip.parse(j);done();}).catch(e=>{console.error(e);PEOPLE.failed=true;done();});
}
/* one-off mesh surgery on the source avatar: cut the tail-coat into a plain
   work-suit top, drop bow tie / rose / buttons, keep the trousers + shoes */
function keepComponents(mesh,keepFn,triFn){
  const g=mesh.geometry,P=g.attributes.position,I=g.index.array,n=P.count;
  const key=i=>Math.round(P.getX(i)*1e4)+','+Math.round(P.getY(i)*1e4)+','+Math.round(P.getZ(i)*1e4);
  const canon={},cid=new Int32Array(n);for(let i=0;i<n;i++){const k=key(i);if(canon[k]==null)canon[k]=i;cid[i]=canon[k];}
  const par=new Int32Array(n).map((_,i)=>i),f=x=>{while(par[x]!==x){par[x]=par[par[x]];x=par[x];}return x;};
  for(let i=0;i<I.length;i+=3){const a=f(cid[I[i]]),b=f(cid[I[i+1]]),c=f(cid[I[i+2]]);par[a]=c;par[b]=c;}
  const cnt={},bb={};for(let i=0;i<n;i++){const r=f(cid[i]);cnt[r]=(cnt[r]||0)+1;const b=bb[r]||(bb[r]={y0:9,y1:-9,x0:9,x1:-9,z0:9,z1:-9});const x=P.getX(i),y=P.getY(i),z=P.getZ(i);
    b.y0=Math.min(b.y0,y);b.y1=Math.max(b.y1,y);b.x0=Math.min(b.x0,x);b.x1=Math.max(b.x1,x);b.z0=Math.min(b.z0,z);b.z1=Math.max(b.z1,z);}
  const ok={};for(const r in cnt)ok[r]=keepFn(cnt[r],bb[r]);
  const out=[];for(let i=0;i<I.length;i+=3){const r=f(cid[I[i]]);if(!ok[r])continue;if(triFn&&!triFn(P,I[i],I[i+1],I[i+2]))continue;out.push(I[i],I[i+1],I[i+2]);}
  const ng=g.clone();ng.setIndex(out);mesh.geometry=ng;
}
function prepSource(sc){
  sc.traverse(o=>{if(!o.isMesh)return;o.frustumCulled=false;const nm=o.material.name;
    if(/Outfit_Top/.test(nm)){o.userData.part='top';
      // tail coat: keep the jacket shell and the shirt collar; cut everything below the belt line
      const full=o.geometry,kp=(n,b)=>n>=200&&b.y0<1.4||(n>100&&b.x1-b.x0<.25&&b.y0<1.1);
      keepComponents(o,kp,(P,a,b,c)=>(P.getY(a)+P.getY(b)+P.getY(c))/3>.955);PEOPLE.topGeo=o.geometry;
      o.geometry=full;keepComponents(o,kp);PEOPLE.coatGeo=o.geometry;o.geometry=PEOPLE.topGeo;}
    else if(/Outfit_Bottom/.test(nm)){o.userData.part='bot';keepComponents(o,(n,b)=>n>500);}
    else if(/Footwear/.test(nm))o.userData.part='shoe';
    else if(/Headwear/.test(nm))o.userData.part='hat';
    else if(/Beard/.test(nm))o.userData.part='mus';
    else if(/Teeth/.test(nm))o.visible=false;
    else if(/Skin|Body/.test(nm))o.userData.part='skin';
    else if(/Head/.test(nm))o.userData.part='skin';});
  // jaw shell for beards / stubble (copy of the face below the cheekbones, pushed out a few mm)
  sc.traverse(o=>{if(o.isMesh&&o.material.name==='Wolf3D_Skin')PEOPLE.head=o;});
  if(PEOPLE.head)PEOPLE.beardGeo=shellGeo(PEOPLE.head.geometry,(x,y,z)=>y<1.665&&z>-.01&&!(y>1.645&&Math.abs(x)<.028&&z>.1),.006);
  const hairM=(x,y,z)=>{const hl=z>.06?1.792:z>.0?1.762:z>-.04?1.71:1.665;if(y<hl)return false;if(Math.abs(x)>.08&&y<1.765&&z>-.045&&z<.05)return false;return true;};
  const ear=(x,y,z)=>Math.abs(x)>.075&&y<1.775&&z>-.05&&z<.06;
  if(PEOPLE.head){PEOPLE.hairLine=(x,z)=>{const cl=v=>v<0?0:v>1?1:v,ax=Math.abs(x);
      let y=1.775+.012*cl((ax-.03)/.05)-.105*cl((.02-z)/.12);                      // forehead 1.775 -> nape 1.67
      const side=cl((ax-.055)/.025);                          // only on the sides
      y=y*(1-side)+side*(z>.05?1.69+.085*cl((z-.065)/.03):z>-.045?1.712:1.69-.03*cl((-.07-z)/.04));
      return y;};
    PEOPLE.hairGeo=fitCap(.004,null,PEOPLE.hairLine,.116);
    PEOPLE.hairLowGeo=fitCap(.004,(x,y,z)=>y>(z>.07?1.772:z>.03?1.752:z>-.03?1.725:1.665)&&y<1.77&&!ear(x,y,z));
    PEOPLE.balaGeo=fitCap(.011,(x,y,z)=>y>1.53);
    PEOPLE.gasGeo=fitCap(.02,(x,y,z)=>z>.025&&y>1.575&&y<1.79&&!(Math.abs(x)>.078&&z<.05));
    PEOPLE.fastGeo=fitCap(.03,(x,y,z)=>{const ax=Math.abs(x);if(z>.075)return y>1.79;if(ax>.072&&z>-.07)return y>1.772;return y>1.70;});
    PEOPLE.halfGeo=fitCap(.018,(x,y,z)=>z>.045&&y>1.585&&y<1.705&&Math.abs(x)<.068);
    PEOPLE.capGeo=fitCap(.016,null,(x,z)=>{const cl=v=>v<0?0:v>1?1:v;let y=z>-.03?1.746+.008*cl((z-.03)/.05):1.746-.046*cl((-.03-z)/.07);y+=.022*cl((Math.abs(x)-.055)/.02)*cl(1-Math.abs(z-.005)/.065);return y;});
    PEOPLE.helmGeo=fitCap(.034,(x,y,z)=>y>(z>.07?1.775:z>-.02?1.70:1.655)&&!(Math.abs(x)>.08&&y<1.74&&z>-.05&&z<.06));}
  {let body=null;sc.traverse(o=>{if(o.isMesh&&o.material.name==='Wolf3D_Body')body=o;});
   if(body){sc.updateMatrixWorld(true);const HP=body.skeleton.bones.filter(b=>/Hand$/.test(b.name)).map(b=>{const v=new THREE.Vector3();b.getWorldPosition(v);return v;});const g=body.geometry,gc=(a,i,k)=>k===0?a.getX(i):k===1?a.getY(i):k===2?a.getZ(i):a.getW(i),SI=g.attributes.skinIndex,SW=g.attributes.skinWeight,bones=body.skeleton.bones,hand=new Uint8Array(g.attributes.position.count);
     for(let i=0;i<hand.length;i++){let bw=0,bi=0;for(let k=0;k<4;k++){const w=gc(SW,i,k);if(w>bw){bw=w;bi=gc(SI,i,k);}}const nm=bones[bi].name;
       hand[i]=/Hand|Thumb|Index|Middle|Ring|Pinky/.test(nm)?1:(/ForeArm/.test(nm)&&(w2(i)||near(i)))?1:0;}
     function near(i){const P0=g.attributes.position,v=new THREE.Vector3(P0.getX(i),P0.getY(i),P0.getZ(i));return HP.some(h=>h.distanceTo(v)<.1);}
     function w2(i){let s=0;for(let k=0;k<4;k++)if(/Hand/.test(bones[gc(SI,i,k)].name))s+=gc(SW,i,k);return s>.12;}
     const ng=g.clone();ng.morphAttributes={};const P=ng.attributes.position,N=ng.attributes.normal,I=ng.index.array,out=[];
     for(let i=0;i<P.count;i++)P.setXYZ(i,P.getX(i)+N.getX(i)*.0025,P.getY(i)+N.getY(i)*.0025,P.getZ(i)+N.getZ(i)*.0025);
     for(let i=0;i<I.length;i+=3)if(hand[I[i]]&&hand[I[i+1]]&&hand[I[i+2]])out.push(I[i],I[i+1],I[i+2]);ng.setIndex(out);PEOPLE.gloveGeo=ng;}}
  if(PEOPLE.topGeo)PEOPLE.vestGeo=shellGeo(PEOPLE.topGeo,(x,y,z)=>y>1.02&&y<1.5&&Math.abs(x)<.2,.03,3);
  if(PEOPLE.head)PEOPLE.stubGeo=shellGeo(PEOPLE.head.geometry,(x,y,z)=>y<1.67&&z>-.01,.0025);
}
/* laplacian smoothing inside a region: irons out lapels, pockets and buttons into a plain work-suit front */
function smoothRegion(g,mask,iters){g=g;const P=g.attributes.position,I=g.index.array,n=P.count;
  const key=i=>Math.round(P.getX(i)*1e4)+','+Math.round(P.getY(i)*1e4)+','+Math.round(P.getZ(i)*1e4);const canon={},cid=new Int32Array(n);for(let i=0;i<n;i++){const k=key(i);if(canon[k]==null)canon[k]=i;cid[i]=canon[k];}
  const nb=new Map();const add=(a,b)=>{if(!nb.has(a))nb.set(a,new Set());nb.get(a).add(b);};
  for(let i=0;i<I.length;i+=3){const a=cid[I[i]],b=cid[I[i+1]],c=cid[I[i+2]];add(a,b);add(a,c);add(b,a);add(b,c);add(c,a);add(c,b);}
  const reps=[...new Set(cid)].filter(v=>mask(P.getX(v),P.getY(v),P.getZ(v)));const pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=P.getX(i);pos[i*3+1]=P.getY(i);pos[i*3+2]=P.getZ(i);}
  for(let it=0;it<iters;it++){const nw=new Map();for(const v of reps){const s=nb.get(v);if(!s||!s.size)continue;let x=0,y=0,z=0;for(const u of s){x+=pos[u*3];y+=pos[u*3+1];z+=pos[u*3+2];}const k=1/s.size,l=.65;
      nw.set(v,[pos[v*3]+(x*k-pos[v*3])*l,pos[v*3+1]+(y*k-pos[v*3+1])*l*.5,pos[v*3+2]+(z*k-pos[v*3+2])*l]);}
    for(const [v,q] of nw){pos[v*3]=q[0];pos[v*3+1]=q[1];pos[v*3+2]=q[2];}}
  for(let i=0;i<n;i++){const c=cid[i];P.setXYZ(i,pos[c*3],pos[c*3+1],pos[c*3+2]);}P.needsUpdate=true;g.computeVertexNormals();}
/* shrink-wrapped head piece: rays from the skull centre hit the real head surface, the piece sits 'off' metres above it */
function headHit(x,y,z,off){const tm=PEOPLE._tm||(PEOPLE._tm=new THREE.Mesh(PEOPLE.head.geometry,new THREE.MeshBasicMaterial({side:THREE.DoubleSide})));tm.updateMatrixWorld(true);
  const C=new THREE.Vector3(0,1.715,.018),d=new THREE.Vector3(x,y,z).sub(C).normalize(),rc=new THREE.Raycaster(C,d),h=rc.intersectObject(tm,false);const r=h.length?h[h.length-1].distance:.1;return {p:C.clone().addScaledVector(d,r+(off||0)),n:d};}
/* head radius per sphere direction: raycast once per sphere size, reuse for every cap/hair (baked table in HEADRAD when present) */
function headRad(sg,tm){const P=sg.attributes.position,key=P.count;PEOPLE._rad=PEOPLE._rad||{};if(PEOPLE._rad[key])return PEOPLE._rad[key];
  if(typeof HEADRAD!=='undefined'&&HEADRAD[key]){const b=atob(HEADRAD[key]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const a=new Float32Array(u.buffer);if(a.length===key)return PEOPLE._rad[key]=a;}
  const C=new THREE.Vector3(0,1.715,.018),rc=new THREE.Raycaster(),d=new THREE.Vector3(),a=new Float32Array(key);
  for(let i=0;i<key;i++){d.set(P.getX(i),P.getY(i),P.getZ(i)).normalize();rc.set(C,d);const h=rc.intersectObject(tm,false);a[i]=h.length?h[h.length-1].distance:.1;}
  return PEOPLE._rad[key]=a;}
function fitCap(off,keep,clampY,rmax){const head=PEOPLE.head,tm=new THREE.Mesh(head.geometry,new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));tm.updateMatrixWorld(true);
  const C=new THREE.Vector3(0,1.715,.018),sg=new THREE.SphereGeometry(1,72,48),P=sg.attributes.position,d=new THREE.Vector3(),RAD=headRad(sg,tm);
  for(let i=0;i<P.count;i++){d.set(P.getX(i),P.getY(i),P.getZ(i)).normalize();let r=RAD[i];r=Math.min(Math.max(r,.06),(rmax&&d.y<.5)?rmax:.14);
    const q0=C.clone().addScaledVector(d,r),o2=typeof off==='function'?off(q0.x,q0.y,q0.z):off,q=q0.addScaledVector(d,o2);P.setXYZ(i,q.x,q.y,q.z);}
  if(clampY){keep=(x,y,z)=>y>clampY(x,z)-.035;}
  const I=sg.index.array,out=[];for(let i=0;i<I.length;i+=3){let ok=true;for(let j=0;j<3;j++){const v=I[i+j];if(!keep(P.getX(v),P.getY(v),P.getZ(v)))ok=false;}if(ok)out.push(I[i],I[i+1],I[i+2]);}
  if(clampY)for(let i=0;i<P.count;i++){const cy=clampY(P.getX(i),P.getZ(i));if(P.getY(i)<cy)P.setY(i,cy);}
  sg.setIndex(out);sg.computeVertexNormals();
  const hb=head.skeleton.bones.findIndex(b=>/Head$/.test(b.name)),n=P.count,si=new Uint16Array(n*4),sw=new Float32Array(n*4);for(let i=0;i<n;i++){si[i*4]=hb;sw[i*4]=1;}
  sg.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));sg.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4));return sg;}
/* hair that grows out of the scalp: thickness tapers to nothing at the hairline and the colour fades into the skin there */
function hairCap(offFn,lineFn){const head=PEOPLE.head,tm=new THREE.Mesh(head.geometry,new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));tm.updateMatrixWorld(true);
  const C=new THREE.Vector3(0,1.715,.018),sg=new THREE.SphereGeometry(1,96,64),P=sg.attributes.position,d=new THREE.Vector3(),n=P.count,edge=new Float32Array(n),base=new Float32Array(n),RAD=headRad(sg,tm);
  for(let i=0;i<n;i++){d.set(P.getX(i),P.getY(i),P.getZ(i)).normalize();let r=RAD[i];r=Math.min(Math.max(r,.06),d.y<.5?.116:.14);
    const q0=C.clone().addScaledVector(d,r),cy=lineFn(q0.x,q0.z),e=(q0.y-cy)/.011,nz=.35*Math.sin(q0.x*95+q0.z*40)*Math.sin(q0.z*120+q0.x*30)+.15*Math.sin(q0.x*310)*Math.sin(q0.z*290),t=_cl(e+nz),sm=t*t*(3-2*t);
    base[i]=q0.y-cy;edge[i]=sm;const th=Math.max(.0007,offFn(q0.x,q0.y,q0.z)*_cl(e*.45));const q=q0.addScaledVector(d,th);P.setXYZ(i,q.x,q.y,q.z);}
  const I=sg.index.array,out=[];for(let i=0;i<I.length;i+=3){if(Math.max(edge[I[i]],edge[I[i+1]],edge[I[i+2]])>.02)out.push(I[i],I[i+1],I[i+2]);}
  sg.setIndex(out);sg.computeVertexNormals();sg.setAttribute('edge',new THREE.BufferAttribute(edge,1));
  const hb=head.skeleton.bones.findIndex(b=>/Head$/.test(b.name)),si=new Uint16Array(n*4),sw=new Float32Array(n*4);for(let i=0;i<n;i++){si[i*4]=hb;sw[i*4]=1;}
  sg.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));sg.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4));return sg;}
/* hairstyles: thickness profile over the scalp + where the hairline sits */
const HAIR_STYLES={
  crew:{off:(x,y,z)=>.004+.005*_cl((y-1.78)/.05)},
  buzz:{off:.0018,sparse:1},
  fade:{off:(x,y,z)=>.0008+.019*_cl((y-1.785)/.03)},
  sidepart:{off:(x,y,z)=>.005+.026*_cl((y-1.76)/.05)*(x<-.03?1:.78)+.012*_cl((z-.05)/.05)*_cl((y-1.77)/.03),part:1},
  slick:{off:(x,y,z)=>.007+.009*_cl((y-1.77)/.05),gloss:1},
  curly:{off:(x,y,z)=>(.012+.014*_cl((y-1.74)/.08)+.003*_hn(x,y,z))*(.25+.75*_cl((y-1.712)/.04)),curl:1},
  afro:{off:(x,y,z)=>(.03+.026*_cl((y-1.72)/.1)+.004*_hn(x,y,z))*(.2+.8*_cl((y-1.712)/.045)),curl:1,line:-.008},
  mohawk:{off:(x,y,z)=>.0015+.03*_cl(1-Math.abs(x)/.022)*_cl((y-1.76)/.03)},
  long:{off:(x,y,z)=>.008+.006*_cl((y-1.75)/.06),line:-.05}};
function _cl(v){return v<0?0:v>1?1:v;}
function _hn(x,y,z){const s=Math.sin(x*431.7+y*713.3+z*291.1)*43758.5453;return (s-Math.floor(s))*2-1;}
function strandTex(){if(PEOPLE.tex.st)return PEOPLE.tex.st;const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#8a8a8a';x.fillRect(0,0,256,256);let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<2600;i++){const v=60+r()*120|0;x.strokeStyle=`rgba(${v},${v},${v},.55)`;x.lineWidth=.6+r()*.9;const px=r()*256,py=r()*256,l=10+r()*40;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+(r()-.5)*6,py+l/2,px+(r()-.5)*4,py+l);x.stroke();}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;return PEOPLE.tex.st=t;}
function curlTex(){if(PEOPLE.tex.cu)return PEOPLE.tex.cu;const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#7a7a7a';x.fillRect(0,0,256,256);let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<5000;i++){const v=40+r()*150|0;x.strokeStyle=`rgba(${v},${v},${v},.6)`;x.lineWidth=.7;x.beginPath();x.arc(r()*256,r()*256,1.5+r()*2.5,r()*6,r()*6+4);x.stroke();}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;return PEOPLE.tex.cu=t;}
function hairGeoFor(st){PEOPLE.hairCache=PEOPLE.hairCache||{};if(PEOPLE.hairCache[st])return PEOPLE.hairCache[st];const S=HAIR_STYLES[st]||HAIR_STYLES.crew;
  const hl=S.line?((x,z)=>PEOPLE.hairLine(x,z)+S.line*_cl((.03-z)/.08)):PEOPLE.hairLine;const offF=typeof S.off==='function'?S.off:(()=>S.off);return PEOPLE.hairCache[st]=hairCap(offF,S.top?((x,z)=>Math.max(hl(x,z),S.top)):hl);}
function shellGeo(src,mask,push,need){need=need||3;
  const g=src.clone();g.morphAttributes={};const P=g.attributes.position;if(!g.attributes.normal)g.computeVertexNormals();const N=g.attributes.normal,I=g.index.array,out=[];
  for(let i=0;i<P.count;i++){P.setXYZ(i,P.getX(i)+N.getX(i)*push,P.getY(i)+N.getY(i)*push,P.getZ(i)+N.getZ(i)*push);}
  for(let i=0;i<I.length;i+=3){let k=0;for(let j=0;j<3;j++){const v=I[i+j];if(mask(P.getX(v),P.getY(v),P.getZ(v)))k++;}if(k>=need)out.push(I[i],I[i+1],I[i+2]);}
  g.setIndex(out);return g;}
function noiseTex(key,base,dark,dens,alpha){if(PEOPLE.tex[key])return PEOPLE.tex[key];const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
  x.fillStyle=alpha?(alpha===2?'#5a5a5a':'#d0d0d0'):base;x.fillRect(0,0,256,256);
  let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;i<dens;i++){x.fillStyle=alpha?(r()<.5?'#000':'#fff'):(r()<.5?dark:base);const a=r()*Math.PI*2,l=2+r()*5,px=r()*256,py=r()*256;x.fillRect(px,py,1.2,1.2);x.globalAlpha=.6;x.fillRect(px+Math.cos(a)*l*.3,py+Math.sin(a)*l*.3,1,l*.4);x.globalAlpha=1;}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=alpha?THREE.LinearEncoding:THREE.sRGBEncoding;PEOPLE.tex[key]=t;return t;}
const _lin=h=>new THREE.Color(h).convertSRGBToLinear();
/* build one person. o = the same look object the old figure() took */
function rpmPerson(o){
  const av=THREE.SkeletonUtils.clone(PEOPLE.src);av.updateMatrixWorld(true);
  const B={};av.traverse(b=>{if(b.isBone)B[b.name.replace(/^mixamorig:?/,'')]=b;});
  const skin=_lin(o.skin||'#c9946c'),lum=(skin.r+skin.g+skin.b)/3;
  const suit=o.suit!=null?o.suit:0xe8731c,pants=o.pants!=null?o.pants:suit;
  const parts=[];av.traverse(m=>{if(m.isMesh)parts.push(m);});
  for(const m of parts){const p=m.userData.part;m.frustumCulled=false;m.castShadow=true;
    if(p==='top'||p==='bot'){const mt=m.material.clone();mt.map=null;mt.color=_lin(p==='top'?(o.coat?0xeef0f2:suit):(o.coat&&o.pants==null?0x2b2f36:pants));mt.roughness=.92;mt.metalness=0;mt.normalScale=new THREE.Vector2(1.3,1.3);m.material=mt;
      if(p==='top'&&o.coat)m.geometry=PEOPLE.coatGeo;}
    else if(p==='shoe'){const mt=m.material.clone();mt.map=null;mt.color=_lin(o.boots||0x1a1714);mt.roughness=.55;m.material=mt;}
    else if(p==='hat'){m.visible=o.hat==='cowboy';if(m.visible){const mt=m.material.clone();mt.color=_lin(o.hatCol||0x8a6a4a);m.material=mt;}}
    else if(p==='mus'){m.visible=!!(o.mustache||o.beard);if(m.visible){const mt=m.material.clone();mt.color=_lin(o.brow||o.hair||'#3a2a1a').multiplyScalar(2.2);m.material=mt;}}
    else if(p==='skin'){const mt=m.material.clone();PEOPLE._tint=null;mt.color=new THREE.Color(1,1,1).lerp(skin.clone().multiplyScalar(1/Math.max(.2,lum*1.05)),.85).multiplyScalar(Math.min(1.05,.55+lum*1.4));m.material=mt;PEOPLE._skinLin=_lin('#d6a184').multiply(mt.color);}}
  const anyMesh=parts.find(m=>m.isSkinnedMesh);
  const skinned=(geo,mat)=>{mat.skinning=true;const s=new THREE.SkinnedMesh(geo,mat);s.frustumCulled=false;s.bind(anyMesh.skeleton,anyMesh.bindMatrix);anyMesh.parent.add(s);return s;};
  if(PEOPLE.head){
    if(o.beard&&PEOPLE.beardGeo)skinned(PEOPLE.beardGeo,new THREE.MeshStandardMaterial({color:_lin(o.hair||'#3a2a1a'),roughness:1,map:strandTex(),alphaMap:noiseTex('ba','#fff','#fff',1500,1),transparent:true,alphaTest:.3}));
    else if(o.stubble&&PEOPLE.stubGeo)skinned(PEOPLE.stubGeo,new THREE.MeshStandardMaterial({color:_lin(o.hair||'#2a1c12'),roughness:1,alphaMap:noiseTex('sa','#fff','#fff',9000,2),transparent:true,opacity:.38,depthWrite:false}));}
  if(o.gloves&&PEOPLE.gloveGeo){const gt=noiseTex('gl','#9a9a9a','#7e7e7e',6000);skinned(PEOPLE.gloveGeo,new THREE.MeshStandardMaterial({color:_lin(o.glovesCol||0x141516),roughness:.75,map:gt}));}
  // head accessories are built in avatar space then attached to the head bone (bind pose)
  const H=B.Head,acc=[];const at=(obj)=>{av.add(obj);obj.updateMatrixWorld(true);H.attach(obj);acc.push(obj);return obj;};
  const hairCol=_lin(o.hair||'#2a1c12');
  if(!(o.hat==='cowboy')&&!o.helmet&&!o.bald&&PEOPLE.hairGeo){
    const st=o.hairStyle||'crew',S=HAIR_STYLES[st]||HAIR_STYLES.crew,ht=S.curl?curlTex():strandTex();ht.repeat.set(S.curl?10:6,S.curl?10:3);
    const hm=new THREE.MeshStandardMaterial({color:hairCol.clone().multiplyScalar(1.5),roughness:S.gloss?.62:.9,metalness:0,map:ht});if(S.sparse){hm.alphaMap=noiseTex('sa','#fff','#fff',9000,2);hm.transparent=true;hm.opacity=.92;hm.depthWrite=false;}
    const hg0=hairGeoFor(st),hg=new THREE.BufferGeometry();for(const k in hg0.attributes)hg.setAttribute(k,hg0.attributes[k]);hg.setIndex(hg0.index);
    const E=hg0.attributes.edge.array,col=new Float32Array(E.length*3),skc=PEOPLE._skinLin.clone().multiplyScalar(.78),hc=hairCol.clone().multiplyScalar(.6);
    for(let i=0;i<E.length;i++){const v=.9+.2*(_hn(i*.37,i*.11,i*.73)*.5+.5),k=_cl(E[i]*2.2),c=skc.clone().lerp(hc.clone().multiplyScalar(v),k*k*(3-2*k));col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b;}
    hg.setAttribute('color',new THREE.BufferAttribute(col,3));
    hm.vertexColors=true;hm.color.set(0xffffff);hm.map=null;hm.bumpMap=ht;hm.bumpScale=S.curl?.006:.0025;hm.polygonOffset=true;hm.polygonOffsetFactor=-1;
    skinned(hg,hm);
    if(S.top){const bm=new THREE.MeshStandardMaterial({color:hairCol.clone().multiplyScalar(1.3),roughness:.9,map:strandTex(),alphaMap:noiseTex('sa','#fff','#fff',9000,2),transparent:true,opacity:.9,depthWrite:false});skinned(hairGeoFor('buzz'),bm);}
    if(S.part){const pts=[];for(let k=0;k<8;k++){const h=headHit(-.032,1.79+k*.008,.12-k*.03,.0215);pts.push(h.p);}at(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),16,.0018,4),new THREE.MeshStandardMaterial({color:hairCol.clone().multiplyScalar(.35),roughness:1})));}}
  if(o.cap){// structured police ball cap: fitted six-panel crown, curved stiff brim following the forehead, top button, front patch
    const cc=_lin(o.capCol||0x2f3e55),cm=new THREE.MeshStandardMaterial({color:cc,roughness:.85,map:noiseTex('cp','#bdbdbd','#a4a4a4',7000),side:THREE.DoubleSide});
    // crown: base ring fitted around the head, front panels stand up then roll back to a flatter top
    const N=48,M=14,base=[],cp=[],pos=[],idx=[],apex=new THREE.Vector3(0,1.852,.004);
    for(let i=0;i<N;i++){const ph=i/N*Math.PI*2,fx=Math.sin(ph),fz=Math.cos(ph),front=Math.max(0,fz);
      const by=1.746+.004*front-.052*Math.max(0,-fz)**1.5;      // lower at the back
      const h=headHit(fx*.2,by,.018+fz*.2,.009).p;h.y=by;base.push(h);
      const out=new THREE.Vector3(h.x-apex.x,0,h.z-apex.z).normalize();
      cp.push(h.clone().addScaledVector(out,.012).add(new THREE.Vector3(0,.075+.006*front,0)));}
    for(let j=0;j<=M;j++){const t=j/M;for(let i=0;i<N;i++){const B=base[i],Cc=cp[i],q=new THREE.Vector3();
        q.copy(B).multiplyScalar((1-t)*(1-t)).addScaledVector(Cc,2*t*(1-t)).addScaledVector(apex,t*t);
        // never inside the skull
        const hh=headHit(q.x,q.y,q.z,.009);const C0=new THREE.Vector3(0,1.715,.018);if(q.distanceTo(C0)<hh.p.distanceTo(C0))q.copy(hh.p);
        pos.push(q.x,q.y,q.z);}}
    for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a1=j*N+i,b1=j*N+(i+1)%N,c1=a1+N,d1=b1+N;idx.push(a1,c1,b1,b1,c1,d1);}
    {const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
     const uv=[];for(let j=0;j<=M;j++)for(let i=0;i<N;i++)uv.push(i/N*4,j/M*2);g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));at(new THREE.Mesh(g,cm));}
    // six panel seams + sweatband edge + adjuster opening at the back
    const sm=new THREE.MeshStandardMaterial({color:cc.clone().multiplyScalar(.5),roughness:.9});
    for(let k=0;k<6;k++){const i=Math.round((k/6+1/12)*N)%N,pts=[];for(let j=0;j<=M;j++)pts.push(new THREE.Vector3(pos[(j*N+i)*3],pos[(j*N+i)*3+1],pos[(j*N+i)*3+2]).multiplyScalar(1.0));
      const c0=new THREE.Vector3(0,1.8,0);pts.forEach(p=>p.add(p.clone().sub(c0).normalize().multiplyScalar(.0015)));at(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),20,.0014,4),sm));}
    at(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(base,true),64,.0028,5,true),cm));
    {const bp=base[N/2];const op=new THREE.Mesh(new THREE.CircleGeometry(.018,16,0,Math.PI),new THREE.MeshStandardMaterial({color:_lin(0x111111),side:THREE.DoubleSide}));op.position.copy(bp).add(new THREE.Vector3(0,-.001,-.002));op.rotation.y=Math.PI;at(op);}
    const edgeAt=(x)=>{let best=0,bd=9;for(let i=0;i<N;i++){if(base[i].z<.03)continue;const d=Math.abs(base[i].x-x);if(d<bd){bd=d;best=i;}}return base[best];};
    {const b=new THREE.Mesh(new THREE.SphereGeometry(.0085,12,8),cm);b.scale.y=.6;b.position.copy(apex).add(new THREE.Vector3(0,.003,0));at(b);}
    // brim: columns start on the crown's front edge and run forward, sides curve down
    {const cols=28,rows=6,W=.18,pos=[],idx=[];
     for(let i=0;i<=cols;i++){const u=i/cols-.5,x=u*W,back=edgeAt(x*.97).clone().add(new THREE.Vector3(0,.007,-.01)),L=.088*Math.sqrt(Math.max(0,1-(2*u)**2))+.004;
       for(let j=0;j<=rows;j++){const v=j/rows,d=L*v;pos.push(back.x+x*.03*v,back.y-d*.17-(u*u)*.09*v,back.z+d*.98);}}
     for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const k=i*(rows+1)+j,k2=k+rows+1;idx.push(k,k2,k+1,k+1,k2,k2+1);}
     const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
     const top=new THREE.Mesh(g,cm);at(top);const und=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:cc.clone().multiplyScalar(.45),roughness:.9,side:THREE.BackSide}));und.position.y=-.004;at(und);
     const rim=[];for(let i=0;i<=cols;i++){const k=i*(rows+1)+rows;rim.push(new THREE.Vector3(pos[k*3],pos[k*3+1]-.002,pos[k*3+2]));}at(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rim),40,.0024,5),cm));}
    if(o.capBadge){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
      x.fillStyle='#b8202a';x.beginPath();x.arc(64,64,62,0,7);x.fill();x.fillStyle='#d8b65a';x.beginPath();x.arc(64,64,50,0,7);x.fill();x.fillStyle='#f2f0ea';x.beginPath();x.arc(64,64,42,0,7);x.fill();
      x.fillStyle='#1b2a4a';x.beginPath();for(let k=0;k<10;k++){const r=k%2?16:34,a=k/10*Math.PI*2-Math.PI/2;x.lineTo(64+Math.cos(a)*r,66+Math.sin(a)*r);}x.fill();
      x.fillStyle='#b8202a';x.font='bold 11px Arial';x.textAlign='center';x.fillText('POLICE',64,24);
      const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;const k=(4*N)*3,v=new THREE.Vector3(pos[k],pos[k+1],pos[k+2]);
      const bd=new THREE.Mesh(new THREE.CircleGeometry(.021,28),new THREE.MeshStandardMaterial({map:t,roughness:.8}));bd.position.copy(v).add(new THREE.Vector3(0,0,.0025));bd.lookAt(v.clone().add(new THREE.Vector3(0,.35,1)));at(bd);}
    if(o.capText&&!o.capBadge){const c=document.createElement('canvas');c.width=512;c.height=200;const x=c.getContext('2d');x.font='900 128px Impact,Arial Black,Arial';x.textAlign='center';
      x.fillStyle='#f4f4f0';x.fillText(o.capText,256,150);x.globalCompositeOperation='source-atop';x.strokeStyle='rgba(0,0,0,.22)';x.lineWidth=1.2;for(let k=-200;k<700;k+=5){x.beginPath();x.moveTo(k,0);x.lineTo(k+60,200);x.stroke();}
      const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;const i0=-5,i1=5,j0=1,j1=6,pp=[],uu=[],ii=[],c0=new THREE.Vector3(0,1.8,-.01);
      for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=(j*N+((i+N)%N))*3,v=new THREE.Vector3(pos[k],pos[k+1],pos[k+2]);v.add(v.clone().sub(c0).normalize().multiplyScalar(.0012));pp.push(v.x,v.y,v.z);uu.push((i-i0)/(i1-i0),(j-j0)/(j1-j0));}
      const W2=i1-i0+1;for(let j=0;j<j1-j0;j++)for(let i=0;i<W2-1;i++){const a1=j*W2+i,b1=a1+1,c1=a1+W2,d1=c1+1;ii.push(a1,b1,c1,b1,d1,c1);}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pp,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uu,2));g.setIndex(ii);g.computeVertexNormals();
      at(new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.95,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2})));}
    // eyelets
    for(const i of [Math.round(N*.17),Math.round(N*.83)]){const k=(10*N+i)*3,v=new THREE.Vector3(pos[k],pos[k+1],pos[k+2]),e=new THREE.Mesh(new THREE.TorusGeometry(.0035,.0012,5,12),new THREE.MeshStandardMaterial({color:_lin(0x080808)}));e.position.copy(v);e.lookAt(v.clone().multiplyScalar(2).sub(new THREE.Vector3(0,1.8,0)));at(e);}
  }  if(o.helmet){const hmm=new THREE.MeshStandardMaterial({color:_lin(o.helmetCol||0x1a1b1d),roughness:.6,metalness:.1,side:THREE.DoubleSide,map:noiseTex('hm','#c8c8c8','#a8a8a8',4000)});if(!o.swat2)skinned(PEOPLE.helmGeo,hmm);
    {     const mt=new THREE.Mesh(new THREE.BoxGeometry(.05,.035,.02),new THREE.MeshStandardMaterial({color:_lin(0x151515),roughness:.5}));mt.position.set(0,1.8,.122);mt.rotation.x=-.35;at(mt);
     for(const sx of [-1,1]){const rl=new THREE.Mesh(new THREE.BoxGeometry(.012,.02,.09),hmm);rl.position.set(sx*.118,1.745,.0);at(rl);}}
    if(o.visor){const vs=new THREE.Mesh(new THREE.SphereGeometry(.135,24,10,Math.PI*.14,Math.PI*.72,Math.PI*.34,Math.PI*.22),new THREE.MeshStandardMaterial({color:0x8a9a3c,roughness:.05,metalness:.6,transparent:true,opacity:.7,side:THREE.DoubleSide}));vs.position.set(0,1.715,0);at(vs);}
    if(o.nvg){const nm=new THREE.MeshStandardMaterial({color:0x1a1b1d,metalness:.5,roughness:.4});for(const x of [-.035,.035]){const tb=new THREE.Mesh(new THREE.CylinderGeometry(.02,.022,.08,12),nm);tb.rotation.x=Math.PI/2;tb.position.set(x,1.79,.13);at(tb);}}
    if(o.gasmask){// black balaclava + full-face respirator: rubber shell, two glass eye lenses, twin side filters, voice emitter
      const rub=new THREE.MeshStandardMaterial({color:_lin(0x121314),roughness:.55}),bala=new THREE.MeshStandardMaterial({color:_lin(0x0c0c0d),roughness:1,map:noiseTex('bl','#9a9a9a','#7a7a7a',9000)});
      skinned(PEOPLE.balaGeo,bala);skinned(PEOPLE.gasGeo,Object.assign(rub,{side:THREE.DoubleSide}));
      // M50-style: one wrap-around visor with a nose notch, ribbed voice emitter + drink tube, two cheek-mounted flat filters
      const rimM=new THREE.MeshStandardMaterial({color:_lin(0x161718),roughness:.45}),RV=.118,VC=new THREE.Vector3(0,1.722,.0);
      const vis=(w=.205,hT=.05,hB=-.036)=>{const cols=64,rows=18,pos=[],idx=[];
        const bot=x=>{const ax=Math.abs(x);return hB+(ax<.032?.034*(1-ax/.032)**1.4:0)+.012*(ax/(w/2))**3;},top=x=>hT-.008*(Math.abs(x)/(w/2))**2;
        for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){const x=(i/cols-.5)*w,y=bot(x)+(top(x)-bot(x))*j/rows,th=x/RV;pos.push(VC.x+RV*Math.sin(th),VC.y+y,VC.z+RV*Math.cos(th)*1.0);}
        for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const k=j*(cols+1)+i;idx.push(k,k+1,k+cols+1,k+1,k+cols+2,k+cols+1);}
        const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
        const out=[];for(let i=0;i<=cols;i++){const x=(i/cols-.5)*w;out.push([x,top(x)]);}for(let i=cols;i>=0;i--){const x=(i/cols-.5)*w;out.push([x,bot(x)]);}
        return {g,out:out.map(([x,y])=>{const th=x/RV;return new THREE.Vector3(VC.x+RV*Math.sin(th),VC.y+y,VC.z+RV*Math.cos(th));})};};
      // push the visor ring so it clears the face shell: radius fitted to the forehead
      {const fh=headHit(0,1.722,.2,.028);VC.z=fh.p.z-RV;}
      const V=vis();const lens=new THREE.Mesh(V.g,new THREE.MeshStandardMaterial({color:_lin(0x15191c),roughness:.04,metalness:.85,side:THREE.DoubleSide}));at(lens);
      const frame=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(V.out,true),160,.0055,6,true),rimM);at(frame);
      // facepiece bulk around the visor
      {const sh=new THREE.Mesh(new THREE.TorusGeometry(.12,.012,8,40,Math.PI*.62),rimM);sh.rotation.set(Math.PI/2,0,Math.PI*.69);sh.position.set(0,1.776,VC.z+.004);at(sh);}
      // voice emitter (rounded shield with vertical ribs)
      const mo=headHit(0,1.635,.2,.03);
      {const sp=new THREE.Shape();sp.moveTo(-.026,.018);sp.quadraticCurveTo(0,.034,.026,.018);sp.quadraticCurveTo(.03,-.012,0,-.036);sp.quadraticCurveTo(-.03,-.012,-.026,.018);
       const em=new THREE.Mesh(new THREE.ExtrudeGeometry(sp,{depth:.016,bevelEnabled:true,bevelThickness:.004,bevelSize:.004,bevelSegments:3,curveSegments:16}),new THREE.MeshStandardMaterial({color:_lin(0x0d0e0f),roughness:.6}));em.position.copy(mo.p).add(new THREE.Vector3(0,0,-.006));em.rotation.x=-.25;at(em);
       const rb=new THREE.MeshStandardMaterial({color:_lin(0x0b0b0c),roughness:.7});for(let k=-3;k<=3;k++){const r=new THREE.Mesh(new THREE.BoxGeometry(.0035,.046-Math.abs(k)*.005,.004),rb);r.position.copy(mo.p).add(new THREE.Vector3(k*.0068,-.004,.016));r.rotation.x=-.25;at(r);}
       const tube=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([mo.p.clone().add(new THREE.Vector3(.024,.012,.008)),mo.p.clone().add(new THREE.Vector3(.04,-.01,.012)),mo.p.clone().add(new THREE.Vector3(.03,-.045,.012)),mo.p.clone().add(new THREE.Vector3(.0,-.062,.006))]),24,.0032,6),rb);at(tube);
       const tip=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.014,10),rb);tip.position.copy(mo.p).add(new THREE.Vector3(.0,-.064,.006));tip.rotation.z=1.3;at(tip);}
      // cheek filters: flat rounded-square cans with a round grille, swept back
      for(const sx of [-1,1]){const fp=headHit(sx*.065,1.625,.13,.028),f=new THREE.Group();
        const rr=new THREE.Shape(),w=.036,h=.034,r=.014;rr.moveTo(-w+r,-h);rr.lineTo(w-r,-h);rr.quadraticCurveTo(w,-h,w,-h+r);rr.lineTo(w,h-r);rr.quadraticCurveTo(w,h,w-r,h);rr.lineTo(-w+r,h);rr.quadraticCurveTo(-w,h,-w,h-r);rr.lineTo(-w,-h+r);rr.quadraticCurveTo(-w,-h,-w+r,-h);
        const can=new THREE.Mesh(new THREE.ExtrudeGeometry(rr,{depth:.032,bevelEnabled:true,bevelThickness:.006,bevelSize:.006,bevelSegments:3,curveSegments:10}),new THREE.MeshStandardMaterial({color:_lin(0x1c1d1f),roughness:.5}));can.position.z=-.016;f.add(can);
        const gm=new THREE.MeshStandardMaterial({color:_lin(0x070707),roughness:.8});for(const [rad,t] of [[.021,.0022],[.015,.002],[.009,.002]]){const ring=new THREE.Mesh(new THREE.TorusGeometry(rad,t,6,28),gm);ring.position.z=.023;f.add(ring);}
        const hub=new THREE.Mesh(new THREE.CircleGeometry(.024,28),new THREE.MeshStandardMaterial({color:_lin(0x2a2b2d),roughness:.6}));hub.position.z=.0225;f.add(hub);
        for(let k=0;k<4;k++){const sp=new THREE.Mesh(new THREE.BoxGeometry(.044,.002,.002),gm);sp.rotation.z=k*Math.PI/4;sp.position.z=.0235;f.add(sp);}
        f.position.copy(fp.p).add(new THREE.Vector3(sx*.012,0,-.006));f.lookAt(fp.p.clone().add(new THREE.Vector3(sx*1,-.12,.55)));at(f);}
      // strap buckles on the forehead
      for(const sx of [-1,1]){const bk=new THREE.Mesh(new THREE.BoxGeometry(.016,.01,.02),rimM);const bp=headHit(sx*.035,1.8,.12,.03);bk.position.copy(bp.p);at(bk);}
      }
    if(o.swat2){// high-cut FAST helmet + ear-pro headset + ballistic goggles over a balaclava + half-face respirator
      const blk=new THREE.MeshStandardMaterial({color:_lin(0x17181a),roughness:.7,map:noiseTex('hm','#c8c8c8','#a8a8a8',4000)}),rub=new THREE.MeshStandardMaterial({color:_lin(0x101112),roughness:.55}),bala=new THREE.MeshStandardMaterial({color:_lin(0x0c0c0d),roughness:1,map:noiseTex('bl','#9a9a9a','#7a7a7a',9000)});
      skinned(PEOPLE.balaGeo,bala);skinned(PEOPLE.fastGeo,Object.assign(blk,{side:THREE.DoubleSide}));
      {const nk=new THREE.Mesh(new THREE.CylinderGeometry(.062,.07,.13,20,1,true),bala.clone());nk.material.side=THREE.DoubleSide;nk.position.set(0,1.53,.005);at(nk);}
      // NVG shroud, side ARC rails, top velcro
      {const sh=new THREE.Mesh(new THREE.BoxGeometry(.06,.042,.016),rub);const sp=headHit(0,1.81,.2,.034);sh.position.copy(sp.p);sh.lookAt(sp.p.clone().add(sp.n));at(sh);
       const sc=new THREE.Mesh(new THREE.BoxGeometry(.016,.016,.012),rub);sc.position.copy(sp.p).add(new THREE.Vector3(0,-.012,.012));at(sc);
       const vp=headHit(0,1.85,-.02,.032),vl=new THREE.Mesh(new THREE.BoxGeometry(.07,.004,.05),new THREE.MeshStandardMaterial({color:_lin(0x2a2b2d),roughness:1}));vl.position.copy(vp.p);vl.lookAt(vp.p.clone().add(vp.n));vl.rotateX(Math.PI/2);at(vl);
       for(const sx of [-1,1]){const rp=headHit(sx*.12,1.775,.0,.03),rl=new THREE.Mesh(new THREE.BoxGeometry(.012,.018,.1),rub);rl.position.copy(rp.p);rl.rotation.set(-.18,0,sx*-.12);at(rl);
         for(let k=0;k<5;k++){const t=new THREE.Mesh(new THREE.BoxGeometry(.014,.019,.006),blk);t.position.copy(rp.p).add(new THREE.Vector3(sx*.001,0,-.04+k*.02));at(t);}}}
      // ear-pro headset cups + headband under the helmet + boom mic
      for(const sx of [-1,1]){const ep=headHit(sx*.12,1.695,.005,.008),cup=new THREE.Group();
        const c1=new THREE.Mesh(new THREE.CylinderGeometry(.044,.046,.036,24),rub);c1.rotation.z=Math.PI/2;cup.add(c1);const c2=new THREE.Mesh(new THREE.CylinderGeometry(.036,.036,.008,24),blk);c2.rotation.z=Math.PI/2;c2.position.x=sx*.021;cup.add(c2);
        const kn=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.012,10),blk);kn.rotation.z=Math.PI/2;kn.position.set(sx*.027,.018,.012);cup.add(kn);
        cup.position.copy(ep.p).add(new THREE.Vector3(sx*.016,0,0));at(cup);
        if(sx>0){const mic=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([ep.p.clone().add(new THREE.Vector3(.02,-.02,.03)),ep.p.clone().add(new THREE.Vector3(.0,-.05,.08)),new THREE.Vector3(.04,1.63,.135)]),20,.003,6),rub);at(mic);}}
      // ballistic goggles: wrap lens (you can just make out the eyes), thick foam frame, elastic strap
      const RV=.114,VC=new THREE.Vector3(0,1.722,0);{const fh=headHit(0,1.722,.2,.026);VC.z=fh.p.z-RV;}
      {const w=.19,hT=.03,hB=-.028,cols=56,rows=12,pos=[],idx=[];const bot=x=>{const ax=Math.abs(x);return hB+(ax<.026?.02*(1-ax/.026)**1.3:0)+.006*(ax/(w/2))**2;},top=x=>hT-.004*(Math.abs(x)/(w/2))**2;
        for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){const x=(i/cols-.5)*w,y=bot(x)+(top(x)-bot(x))*j/rows,th=x/RV;pos.push(RV*Math.sin(th),VC.y+y,VC.z+RV*Math.cos(th));}
        for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const k=j*(cols+1)+i;idx.push(k,k+1,k+cols+1,k+1,k+cols+2,k+cols+1);}
        const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
        at(new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:_lin(0x30363a),roughness:.03,metalness:.6,transparent:true,opacity:.62,side:THREE.DoubleSide,depthWrite:false})));
        const out=[];for(let i=0;i<=cols;i+=2){const x=(i/cols-.5)*w;out.push([x,top(x)]);}for(let i=cols;i>=0;i-=2){const x=(i/cols-.5)*w;out.push([x,bot(x)]);}
        const ring=out.map(([x,y])=>{const th=x/RV;return new THREE.Vector3(RV*Math.sin(th),VC.y+y,VC.z+RV*Math.cos(th));});
        at(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ring,true),140,.0075,6,true),rub));
        const ang=w/2/RV;for(const sx of [-1,1]){const p=new THREE.Vector3(sx*RV*Math.sin(ang),VC.y,VC.z+RV*Math.cos(ang)),cl=new THREE.Mesh(new THREE.BoxGeometry(.012,.034,.02),rub);cl.position.copy(p);cl.rotation.y=sx*ang;at(cl);}
        const st=new THREE.Mesh(new THREE.CylinderGeometry(.122,.122,.022,40,1,true,ang,Math.PI*2-ang*2),new THREE.MeshStandardMaterial({color:_lin(0x1a1a1b),roughness:.9,side:THREE.DoubleSide}));st.scale.set(1,1,1.12);st.position.set(0,VC.y,VC.z+.0);at(st);}
      // half-face respirator: moulded cup over nose and mouth, front exhale valve, two low-profile side cartridges
      skinned(PEOPLE.halfGeo,new THREE.MeshStandardMaterial({color:_lin(0x141516),roughness:.5,side:THREE.DoubleSide}));
      {const mo=headHit(0,1.635,.2,.032),v=new THREE.Mesh(new THREE.CylinderGeometry(.018,.022,.022,20),rub);v.rotation.x=Math.PI/2;v.position.copy(mo.p);at(v);
       for(let k=0;k<4;k++){const sl=new THREE.Mesh(new THREE.BoxGeometry(.026-k*.004,.0025,.004),new THREE.MeshStandardMaterial({color:_lin(0x050505)}));sl.position.copy(mo.p).add(new THREE.Vector3(0,-.008+k*.0055,.012));at(sl);}
       for(const sx of [-1,1]){const cp=headHit(sx*.055,1.64,.14,.026),c=new THREE.Mesh(new THREE.CylinderGeometry(.024,.026,.014,22),rub);c.position.copy(cp.p);c.lookAt(cp.p.clone().add(new THREE.Vector3(sx,-.1,.7)));c.rotateX(Math.PI/2);at(c);}}}
    if(o.mask&&!o.gasmask){const mk=new THREE.Mesh(new THREE.SphereGeometry(.105,20,12,Math.PI*.1,Math.PI*.8,Math.PI*.55,Math.PI*.3),new THREE.MeshStandardMaterial({color:0x16171a,roughness:.7}));mk.position.set(0,1.69,.0);at(mk);}}
  if(o.glasses){const gm=new THREE.MeshStandardMaterial({color:0x111111,roughness:.3,metalness:.6});for(const x of [-.033,.033]){const r=new THREE.Mesh(new THREE.TorusGeometry(.018,.0025,6,20),gm);r.position.set(x,1.712,.098);at(r);}const br=new THREE.Mesh(new THREE.BoxGeometry(.03,.003,.003),gm);br.position.set(0,1.714,.1);at(br);}
  // torso kit (vest, label) on the upper spine
  const S2=B.Spine2;const ats=(obj)=>{av.add(obj);obj.updateMatrixWorld(true);S2.attach(obj);return obj;};
  if(o.vest!=null&&PEOPLE.vestGeo){const vm=new THREE.MeshStandardMaterial({color:_lin(o.vest),roughness:.7,side:THREE.DoubleSide});skinned(PEOPLE.vestGeo,vm);
    for(const x of [-.075,0,.075]){const pch=new THREE.Mesh(new THREE.BoxGeometry(.06,.09,.035),vm);pch.position.set(x,1.2,.17);ats(pch);}}
  if(o.label){const c=document.createElement('canvas');c.width=128;c.height=48;const x=c.getContext('2d');x.fillStyle='#f2f2ee';x.fillRect(0,0,128,48);x.fillStyle='#111';x.font='bold 30px Arial';x.textAlign='center';x.fillText(o.label,64,35);
    const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;const pl=new THREE.Mesh(new THREE.PlaneGeometry(.11,.042),new THREE.MeshStandardMaterial({map:t,roughness:.9}));pl.position.set(.09,1.43,.142);pl.rotation.y=.12;ats(pl);}
  // body shape
  if(o.build==='heavy'){B.Spine1.scale.set(1.12,1,1.18);B.Spine.scale.set(1.12,1,1.2);}
  else if(o.build==='broad'){B.Spine2.scale.set(1.08,1,1.05);}
  else if(o.build==='slim'||o.thin){B.Spine1.scale.set(.92,1,.9);}
  // animation
  const mixer=new THREE.AnimationMixer(av),A={};
  for(const k of ['idle','walk','run']){const a=mixer.clipAction(PEOPLE.clips[k]);a.play();a.setEffectiveWeight(k==='idle'?1:0);A[k]=a;}
  A.idle.time=Math.random()*2.5;A.walk.time=Math.random();A.run.time=Math.random()*.7;mixer.update(0);
  return {av,B,mixer,A};
}
