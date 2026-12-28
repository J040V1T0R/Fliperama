// Base do visual realista: arquivos, luz, materiais, formas, gente com esqueleto e partículas. Cada jogo monta a sua cena com isto.
const BASE3D=(U,op)=>{
  const{T,R,rand,pick,clamp}=U,H=Math.PI/2,V3=(x,y,z)=>new T.Vector3(x,y,z),lin=c=>new T.Color(c).convertSRGBToLinear();
  if(!R.capabilities.isWebGL2)throw Error('sem WebGL2');
  const S=new T.Scene(),celular=matchMedia('(pointer:coarse)').matches,ON=BASE3D.onde,onde=n=>ON[n.replace(/_n$/,'')]||'real/';let alt=op.alt||(()=>0);
  if(op.nevoa)S.fog=new T.FogExp2(lin(op.nevoa[0]).getHex(),op.nevoa[1]);
  /* ---- arquivos: cada textura é baixada uma vez só, mesmo com várias pistas ---- */
  const fila=[],TL=BASE3D.tl||(BASE3D.tl=new T.TextureLoader()),TX=BASE3D.tx||(BASE3D.tx={});let feitos=0,aviso=()=>{};
  const conta=p=>{fila.push(p.then(v=>{feitos++;aviso(feitos,fila.length);return v}));return p};
  const tx=(n,srgb,rep=true)=>{let q=TX[n];if(!q){q=TX[n]={};q.p=new Promise((ok,no)=>{q.t=TL.load(onde(n)+n+'.webp',()=>{const t=q.t;if(celular&&t.image.width>1024){const c=document.createElement('canvas');c.width=t.image.width/2;c.height=t.image.height/2;c.getContext('2d').drawImage(t.image,0,0,c.width,c.height);t.image=c;t.needsUpdate=true}ok()},undefined,e=>{delete TX[n];no(Error('não carregou '+n))})});const t=q.t;t.encoding=srgb?T.sRGBEncoding:T.LinearEncoding;t.wrapS=t.wrapT=rep?T.RepeatWrapping:T.ClampToEdgeWrapping;t.anisotropy=celular?2:8}conta(q.p);return q.t};

  /* ---- luz ---- */
  const NL=op.nl||6,LZ=[...Array(NL)].map(()=>({p:V3(0,-999,0),c:new T.Color(0,0,0)})),un={lP:{value:LZ.map(l=>l.p)},lC:{value:LZ.map(l=>l.c)},lF:{value:LZ.map(()=>0)},lant:{value:0},lanP:{value:V3(0,0,0)},lanD:{value:V3(0,0,1)},clar:{value:new T.Vector4(0,-99,0,0)},tempo:{value:0},molha:{value:0},ossos:{value:null}};
  const GL_LUZ=`
  {IncidentLight q;q.visible=true;vec3 baixo=(viewMatrix*vec4(0.,-1.,0.,0.)).xyz;
  for(int i=0;i<${NL};i++){vec3 L=(viewMatrix*vec4(lP[i],1.)).xyz+vViewPosition;float d2=dot(L,L);if(d2>${op.alcance||900}.)continue;float d=sqrt(d2);L/=d;float w=1.-d2/${op.alcance||900}.;float a=w*w/(1.+d2*.035);a*=mix(1.,smoothstep(-.15,.55,dot(-L,baixo)),lF[i]);q.color=lC[i]*a;q.direction=L;RE_Direct(q,geometry,material,reflectedLight);}
  if(lant>.0){vec3 L=(viewMatrix*vec4(lanP,1.)).xyz+vViewPosition;float d2=dot(L,L),d=sqrt(d2);L/=d;float k=dot(-L,(viewMatrix*vec4(lanD,0.)).xyz);float a=lant*(smoothstep(.72,.95,k)*.55+smoothstep(.93,.995,k)*1.1)/(1.+d2*.0028);a*=smoothstep(.2,3.,d)*.9+.1;if(a>.003){q.color=vec3(1.,.95,.84)*a*2.3;q.direction=L;RE_Direct(q,geometry,material,reflectedLight);}}
  if(clar.w>.0){vec3 L=(viewMatrix*vec4(clar.xyz,1.)).xyz+vViewPosition;float d2=dot(L,L);q.color=vec3(1.,.66,.3)*clar.w/(1.+d2*.03);q.direction=normalize(L);RE_Direct(q,geometry,material,reflectedLight);}
  }`;
  const GL_UN=`uniform vec3 lP[${NL}];uniform vec3 lC[${NL}];uniform float lF[${NL}];uniform float lant;uniform vec3 lanP,lanD;uniform vec4 clar;uniform float tempo,molha;\n`;
  function ilumina(m,ex){m.onBeforeCompile=s=>{Object.assign(s.uniforms,un,m.un||{});let f=GL_UN+s.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n'+GL_LUZ);
      if(m.normalMap)f=f.replace('#include <roughnessmap_fragment>','vec4 nr=texture2D(normalMap,vUv);float roughnessFactor=roughness*nr.b;').replace('#include <normal_fragment_maps>','vec3 mapN;mapN.xy=(nr.rg*2.-1.)*normalScale;mapN.z=sqrt(max(.05,1.-dot(mapN.xy,mapN.xy)));normal=perturbNormal2Arb(-vViewPosition,normal,mapN,faceDirection);');
      s.fragmentShader=f;ex?.(s)};const c=ex?'b'+NL+(op.alcance||'')+'x'+(BASE3D.chN=(BASE3D.chN||0)+1):'b'+NL+(op.alcance||'')+!!m.normalMap;m.customProgramCacheKey=()=>m.chave||c;return m}
  const mat=(n,o={},ex)=>ilumina(new T.MeshStandardMaterial({vertexColors:true,map:n?tx(n,true):null,normalMap:n?tx(n+'_n'):null,roughness:1,metalness:0,envMapIntensity:1,...o}),ex);
  // materiais só são criados quando alguém usa
  const FM={calcada:()=>mat('calcada'),tijolo:()=>mat('tijolo'),tijolo2:()=>mat('tijolo2'),reboco:()=>mat('reboco'),concreto:()=>mat('concreto'),pintado:()=>mat('pintado',{metalness:.25}),casca:()=>mat('casca'),tabua:()=>mat('tabua'),aco:()=>mat('aco',{metalness:.85}),polimero:()=>mat('polimero'),madeira:()=>mat('madeira',{roughness:.75}),rocha:()=>mat('rocha'),arenito:()=>mat('arenito'),musgo:()=>mat('musgo'),neve:()=>mat('neve'),terra:()=>mat('terra'),areia:()=>mat('areia'),relva:()=>mat('relva'),
    liso:()=>ilumina(new T.MeshStandardMaterial({vertexColors:true,roughness:.55,metalness:.1})),fosco:()=>ilumina(new T.MeshStandardMaterial({vertexColors:true,roughness:.92})),pinta:()=>ilumina(new T.MeshStandardMaterial({vertexColors:true,roughness:.24,metalness:.35,envMapIntensity:1.5})),cromo:()=>ilumina(new T.MeshStandardMaterial({vertexColors:true,roughness:.12,metalness:1,envMapIntensity:1.6})),lata:()=>mat('pintado',{metalness:.55,roughness:.62}),vidro:()=>ilumina(new T.MeshStandardMaterial({vertexColors:true,roughness:.08,metalness:.4,envMapIntensity:2.2})),brilho:()=>new T.MeshBasicMaterial({vertexColors:true})};
  const MT=new Proxy({},{get:(o,k)=>o[k]||(o[k]=FM[k]())});
  const TILE={calcada:8,tijolo:4.6,tijolo2:4.6,reboco:11,concreto:7,pintado:6,casca:3,tabua:4,aco:.9,polimero:.5,madeira:1,lata:7,rocha:12,arenito:14,musgo:7,neve:9,terra:7,areia:9,relva:6,...op.tile};

  /* ---- formas ---- */
  // caixa de quinas chanfradas, com faces retas de verdade
  const cx_=(w,h,d,b=.05)=>{b=Math.min(b,w/2.2,h/2.2,d/2.2);const p=[],n=[],e=[w/2,h/2,d/2],quad=(a,bb,c,dd,N)=>{const u=V3().subVectors(bb,a),v=V3().subVectors(c,a),k=u.cross(v).dot(V3().addVectors(N[0],N[2]))<0,o=k?[0,2,1,0,3,2]:[0,1,2,0,2,3],q=[a,bb,c,dd];for(const i of o){p.push(q[i].x,q[i].y,q[i].z);n.push(N[i].x,N[i].y,N[i].z)}};
    const pt=(i,s,j,sj,k,sk)=>{const v=[0,0,0];v[i]=s*e[i];v[j]=sj*(e[j]-b);v[k]=sk*(e[k]-b);return V3(...v)},nn=(i,s)=>{const v=[0,0,0];v[i]=s;return V3(...v)};
    for(let i=0;i<3;i++){const j=(i+1)%3,k=(i+2)%3;for(const s of[-1,1]){const N=nn(i,s);quad(pt(i,s,j,-1,k,-1),pt(i,s,j,1,k,-1),pt(i,s,j,1,k,1),pt(i,s,j,-1,k,1),[N,N,N,N])}
      for(const s of[-1,1])for(const t of[-1,1]){const N=nn(i,s),M=nn(j,t);quad(pt(i,s,j,t,k,-1),pt(j,t,i,s,k,-1),pt(j,t,i,s,k,1),pt(i,s,j,t,k,1),[N,M,M,N])}}
    for(const a of[-1,1])for(const bb of[-1,1])for(const c of[-1,1]){const P=[pt(0,a,1,bb,2,c),pt(1,bb,0,a,2,c),pt(2,c,0,a,1,bb)],N=[nn(0,a),nn(1,bb),nn(2,c)],o=a*bb*c>0?[0,1,2]:[0,2,1];for(const i of o){p.push(P[i].x,P[i].y,P[i].z);n.push(N[i].x,N[i].y,N[i].z)}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));return g};
  const bx=(w,h,d)=>new T.BoxGeometry(w,h,d),cl=(a,b,h,s=14)=>new T.CylinderGeometry(a,b,h,s),esf=(r,a=14,b=10)=>new T.SphereGeometry(r,a,b),tr=(r,t,a=6,b=16,arc=6.2832)=>new T.TorusGeometry(r,t,a,b,arc),lat=(P,s=24)=>new T.LatheGeometry(P.map(p=>new T.Vector2(...p)),s);
  // perfil lateral [z,y] com espessura em x (o cano aponta para -z)
  const pf=(P,e,b=.012,seg=1)=>{const s=new T.Shape(P.map(([z,y])=>new T.Vector2(z,y))),g=new T.ExtrudeGeometry(s,{depth:Math.max(.001,e-2*b),bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:seg,curveSegments:8});g.translate(0,0,-e/2+b);g.rotateY(-H);return g};
  const cano=(a,b,r,r2=r,s=10)=>{const p=V3(...a),q=V3(...b),d=q.clone().sub(p),l=d.length(),g=cl(r2,r,l,s);g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(V3(0,1,0),d.normalize())));g.translate((p.x+q.x)/2,(p.y+q.y)/2,(p.z+q.z)/2);return g};
  // junta peças de um mesmo material; a textura é projetada pelos eixos, em tamanho real
  function junta(L,tile=1,sombra){const p=[],n=[],c=[],u=[],k=new T.Color(),M=new T.Matrix4(),E=new T.Euler();
    for(const[g,col,x=0,y=0,z=0,rx=0,ry=0,rz=0]of L){const q=g.index?g.toNonIndexed():g.clone();q.computeBoundingBox();const X=q.attributes.position,Nn=q.attributes.normal,lu=[];for(let i=0;i<X.count;i+=3){const a=Math.abs(Nn.getX(i)+Nn.getX(i+1)+Nn.getX(i+2)),b=Math.abs(Nn.getY(i)+Nn.getY(i+1)+Nn.getY(i+2)),d=Math.abs(Nn.getZ(i)+Nn.getZ(i+1)+Nn.getZ(i+2)),e=a>=b&&a>=d?0:b>=d?1:2;for(let j=i;j<i+3;j++)lu.push(e===0?X.getZ(j):X.getX(j),e===1?X.getZ(j):X.getY(j))}
      q.applyMatrix4(M.makeRotationFromEuler(E.set(rx,ry,rz)).setPosition(x,y,z));const a=q.attributes.position.array,b=q.attributes.normal.array,ox=(x*.37+z*.71)%7,oy=(rx||rz)?0:y;if(col&&col.isColor)k.copy(col);else k.set(col).convertSRGBToLinear();
      for(let i=0,j=0;i<a.length;i+=3,j+=2){p.push(a[i],a[i+1],a[i+2]);n.push(b[i],b[i+1],b[i+2]);const s=sombra?.45+.55*Math.min(1,Math.max(0,a[i+1]/sombra)):1;c.push(k.r*s,k.g*s,k.b*s);u.push((lu[j]+ox)/tile,(lu[j+1]+oy)/tile)}}
    const g=new T.BufferGeometry();for(const[s,v,q]of[['position',p,3],['normal',n,3],['color',c,3],['uv',u,2]])g.setAttribute(s,new T.Float32BufferAttribute(v,q));return g}
  // lista {material:[peças]} vira um grupo de malhas
  const monta=(o,som=true,ao,peq=true)=>{const g=new T.Group();for(const k in o){if(!o[k].length)continue;const m=new T.Mesh(junta(o[k],(peq&&{pintado:1.7,lata:1.6,concreto:2}[k])||TILE[k]||1,ao),MT[k]);m.castShadow=som&&k!=='brilho'&&k!=='vidro';m.receiveShadow=som;g.add(m)}return g};
  const luz=(c,f=1)=>{const k=lin(c);return new T.Color(k.r*f,k.g*f,k.b*f)};

  // peças soltas de uma cena grande, reunidas por material
  const lote=()=>{const L={},pe=(m,...a)=>(L[m]||(L[m]=[])).push(a);return{L,pe,fecha(som=true,ao=0,alvo=S){const g=new T.Group();for(const k in L){const m=new T.Mesh(junta(L[k],TILE[k]||1,k==='brilho'||k==='vidro'?0:ao),MT[k]);m.receiveShadow=k!=='brilho';m.castShadow=som&&k!=='vidro'&&k!=='brilho';g.add(m)}alvo.add(g);return g}}};
  // muitas cópias do mesmo objeto: o = {material:[peças]}, l = [[x,z,escala,giro,altura?,y?]]
  function copias(o,l,som=true,ao,peq=true){if(!l.length)return[];const M=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),v=V3(),s=V3(),r=[];for(const k in o){const g=o[k].isBufferGeometry?o[k]:junta(o[k],(peq&&{pintado:1.7,lata:1.6,concreto:2}[k])||TILE[k]||1,ao),m=new T.InstancedMesh(g,o.mat?.[k]||MT[k],l.length);l.forEach((p,i)=>m.setMatrixAt(i,M.compose(v.set(p[0],(p[5]??0)+alt(p[0],p[1]),p[1]),q.setFromEuler(e.set(0,p[3]||0,0)),s.set(p[2]||1,p[4]||p[2]||1,p[2]||1))));m.frustumCulled=false;m.castShadow=som&&k!=='vidro'&&k!=='brilho';m.receiveShadow=k!=='brilho';S.add(m);r.push(m)}return r}

  /* ---- céu, sol e reflexos ---- */
  let ceuT=null;const sol=new T.DirectionalLight(op.sol?.cor??0xffffff,op.sol?.f??1),sd=V3(...(op.sol?.dir||[.5,.7,.4])).normalize(),RS=op.sol?.raio||60;
  if(op.ceu){ceuT=tx(op.ceu,true);const m=new T.Mesh(new T.SphereGeometry(1,40,24),new T.MeshBasicMaterial({map:ceuT,side:T.BackSide,depthWrite:false,fog:false,color:new T.Color(1,1,1).multiplyScalar(op.ceuF||1)}));m.geometry.translate(0,op.ceuY||0,0);m.renderOrder=-9;m.frustumCulled=false;m.material.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>','vec4 mvPosition=viewMatrix*vec4(mat3(modelMatrix)*position,0.);gl_Position=(projectionMatrix*vec4(mvPosition.xyz,1.)).xyww;')};S.add(m)}
  sol.castShadow=true;{const c=sol.shadow.camera;c.left=c.bottom=-RS;c.right=c.top=RS;c.near=10;c.far=op.sol?.longe||320;const q=celular?1024:2048;sol.shadow.mapSize.set(q,q);sol.shadow.bias=-.0006;sol.shadow.normalBias=op.sol?.nb||.12;sol.shadow.radius=2}S.add(sol,sol.target);const hemi=new T.HemisphereLight(op.amb?.c??0x8090a0,op.amb?.b??0x40382e,op.amb?.f??.5);S.add(hemi);
  // a sombra acompanha quem está sendo visto, em passos do tamanho de um ponto dela, para não tremer
  const segue=(x,y,z)=>{const p=RS*2/sol.shadow.mapSize.x*8;x=Math.round(x/p)*p;z=Math.round(z/p)*p;sol.target.position.set(x,y,z);sol.position.copy(sol.target.position).addScaledVector(sd,150);sol.target.updateMatrixWorld()};segue(0,0,0);

  /* ---- gente e zumbis: malha com esqueleto, desenhada em lote; os ossos de todos vão numa textura ---- */
  const NB=18,LG=op.ossos||NB,LIN_=op.linhas||72,OD=new Float32Array(LG*3*LIN_*4),OT=new T.DataTexture(OD,LG*3,LIN_,T.RGBAFormat,T.FloatType);un.ossos.value=OT;
  const PELE_V=`attribute vec4 si,sw;attribute float aF;attribute float aS;attribute vec4 aT;uniform sampler2D ossos;uniform vec3 pmn,pmx;varying vec4 vT;varying float vF;
  mat4 osso(float b){int x=int(b+.5)*3,y=int(aS+.5);vec4 a=texelFetch(ossos,ivec2(x,y),0),c=texelFetch(ossos,ivec2(x+1,y),0),d=texelFetch(ossos,ivec2(x+2,y),0);return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}\n`;
  const pele=(s,m)=>{Object.assign(s.uniforms,un,m.un);s.vertexShader=PELE_V+s.vertexShader.replace('void main() {','void main() {\nmat4 K=osso(si.x)*sw.x+osso(si.y)*sw.y+osso(si.z)*sw.z+osso(si.w)*sw.w;').replace('#include <beginnormal_vertex>','vec3 objectNormal=mat3(K)*normal.xyz;').replace('#include <begin_vertex>','vec3 transformed=(K*vec4(mix(pmn,pmx,position),1.)).xyz;vT=aT;vF=floor(aF*127.+.5);')};
  const MOD={};
  const MODS=BASE3D.mods||(BASE3D.mods={});const modelo=n=>MODS[n]||(MODS[n]=modelo_(n).catch(e=>{delete MODS[n];throw e}));async function modelo_(n){
    const r=await fetch(onde(n)+n+'.bin');if(!r.ok)throw Error(n+' '+r.status);const b=await r.arrayBuffer(),hl=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,hl)));let o=4+hl;const le=(C,k)=>{const a=new C(b,o,k);o+=Math.ceil(a.byteLength/4)*4;return a};
    const p=le(Uint16Array,h.n*4),no=le(Int8Array,h.n*4),uv=le(Uint16Array,h.n*2),si=le(Uint8Array,h.n*4),sw=le(Uint8Array,h.n*4),ix=h.l.map(k=>le(Uint16Array,k));return{h,p,no,uv,si,sw,ix}}
  const geoDe=(q,k,I)=>{const g=I?new T.InstancedBufferGeometry():new T.BufferGeometry(),nb=new T.InterleavedBuffer(q.no,4);g.setAttribute('position',new T.InterleavedBufferAttribute(new T.InterleavedBuffer(q.p,4),3,0,true));g.setAttribute('normal',new T.InterleavedBufferAttribute(nb,3,0,true));g.setAttribute('aF',new T.InterleavedBufferAttribute(nb,1,3,true));g.setAttribute('uv',new T.BufferAttribute(q.uv,2,true));g.setAttribute('si',new T.BufferAttribute(q.si,4,false));g.setAttribute('sw',new T.BufferAttribute(q.sw,4,true));g.setIndex(new T.BufferAttribute(q.ix[k],1));return g};
  async function personagem(n,cap=5,lod=true){
    const c=tx(n,true,false),m=tx(n+'_n',false,false);c.flipY=m.flipY=true;const q=await modelo(n),h=q.h,un2={pmn:{value:V3(...h.mn)},pmx:{value:V3(...h.mx)}};
    const M=ilumina(new T.MeshStandardMaterial({map:c,normalMap:m,alphaTest:.45,roughness:1,side:T.DoubleSide,envMapIntensity:.9}),s=>{pele(s,M);s.fragmentShader='varying vec4 vT;varying float vF;\n'+s.fragmentShader.replace('#include <alphatest_fragment>','if(vF>.5&&vF<1.5)diffuseColor.rgb*=vT.rgb;\n#include <alphatest_fragment>')
      .replace('#include <emissivemap_fragment>',`if(vF>1.5&&vF<2.5)totalEmissiveRadiance+=diffuseColor.rgb*vec3(0.);float bo=1.-max(0.,dot(normalize(vViewPosition),normal));totalEmissiveRadiance+=vec3(.10,.14,.20)*bo*bo*bo*.22+vec3(1.,.32,.05)*max(0.,vT.w)*(.25+.9*bo);`)});M.un=un2;M.chave='pele'+n+NL+(op.alcance||'');
    const Pf=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});Pf.onBeforeCompile=s=>pele(s,{un:un2});Pf.customProgramCacheKey=()=>'pele-sombra';
    const mk=(k,mt)=>{const g=geoDe(q,k,true),aS=new T.InstancedBufferAttribute(new Float32Array(cap),1),aT=new T.InstancedBufferAttribute(new Float32Array(cap*4),4);aS.setUsage(T.DynamicDrawUsage);aT.setUsage(T.DynamicDrawUsage);g.setAttribute('aS',aS);g.setAttribute('aT',aT);g.instanceCount=0;const m=new T.Mesh(g,mt);m.frustumCulled=false;m.visible=false;S.add(m);return{m,g,aS,aT,n:0}};
    const perto=mk(0,M),longe=mk(1,M),som=mk(1,new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}));som.m.material.onBeforeCompile=s=>pele(s,{un:un2});som.m.material.customProgramCacheKey=()=>'pele-nada';som.m.castShadow=true;som.m.customDepthMaterial=Pf;perto.m.receiveShadow=longe.m.receiveShadow=true;MOD[n]={J:h.j.map(j=>V3(...j)),l:[perto,longe,som],M}}

  // pose: cada osso gira em torno da sua junta; braços apontam para direções escolhidas
  const PAI=[-1,0,1,2,3,4,2,6,7,2,9,10,0,12,13,0,15,16],Mt=[...Array(NB)].map(()=>new T.Matrix4()),Qr=[...Array(NB)].map(()=>new T.Quaternion()),q1=new T.Quaternion(),q2=new T.Quaternion(),v1=V3(),v2=V3(),v3=V3(),m1=new T.Matrix4(),eu=new T.Euler(),UM=V3(1,1,1);
  const raiz=(x,y,z,ry,e,rx=0,rz=0)=>{Mt[0].compose(v1.set(x,y,z),Qr[0].setFromEuler(eu.set(rx,ry,rz,'YXZ')),v2.setScalar(e));eu.order='XYZ'};
  const RQ=new T.Quaternion(); // giro acumulado dentro do modelo (sem a raiz)
  const Rm=[...Array(NB)].map(()=>new T.Quaternion());
  function gira(J,b,q){const p=PAI[b];Rm[b].copy(Rm[p]).multiply(q);v1.copy(J[b]);m1.makeRotationFromQuaternion(q);v3.copy(v1).applyQuaternion(q);m1.setPosition(v1.x-v3.x,v1.y-v3.y,v1.z-v3.z);Mt[b].multiplyMatrices(Mt[p],m1)}
  const ge=(J,b,x,y=0,z=0)=>gira(J,b,q1.setFromEuler(eu.set(x,y,z)));
  function base(J,x,y=0,z=0,dy=0,dz=0){const q=q1.setFromEuler(eu.set(x,y,z));Rm[0].copy(q);v1.copy(J[0]);v3.copy(v1).applyQuaternion(q);m1.makeRotationFromQuaternion(q);m1.setPosition(v1.x-v3.x,v1.y-v3.y+dy,v1.z-v3.z+dz);Mt[0].multiply(m1)}
  // aponta o osso b (de b até a junta f) para a direção (x,y,z) do modelo
  function mira(J,b,f,x,y,z,k=1){v1.subVectors(J[f],J[b]).normalize().applyQuaternion(Rm[PAI[b]]);v2.set(x,y,z).normalize();q2.setFromUnitVectors(v1,v2);if(k<1)q2.slerp(RQ.identity(),1-k);RQ.copy(Rm[PAI[b]]).invert();q1.copy(RQ).multiply(q2).multiply(Rm[PAI[b]]);gira(J,b,q1.clone())}
  function grava(l,Ms=Mt){for(let b=0;b<Ms.length;b++){const e=Ms[b].elements,o=(l*LG*3+b*3)*4;OD[o]=e[0];OD[o+1]=e[4];OD[o+2]=e[8];OD[o+3]=e[12];OD[o+4]=e[1];OD[o+5]=e[5];OD[o+6]=e[9];OD[o+7]=e[13];OD[o+8]=e[2];OD[o+9]=e[6];OD[o+10]=e[10];OD[o+11]=e[14]}}
  let linha=0;const cor3=new T.Color(),BR=new T.Color(1,1,1);
  function poe(n,c,fogo,perto,Ms){if(linha>=LIN_-1)return;grava(linha,Ms);for(const n_ of[].concat(n)){const M=MOD[n_];for(const k of perto?[0,2]:[1,2]){const l=M.l[k];if(l.n>=l.aS.count)continue;l.aS.array[l.n]=linha;l.aT.array.set([c.r,c.g,c.b,fogo],l.n*4);l.n++}}linha++}
  function comeca(){linha=0;for(const n in MOD)for(const l of MOD[n].l)l.n=0}
  function fechaLote(){for(const n in MOD)for(const l of MOD[n].l){l.m.visible=l.n>0;l.g.instanceCount=l.n;if(l.n){l.aS.needsUpdate=l.aT.needsUpdate=true}}OT.needsUpdate=true}

  /* ---- partículas: 0 fumaça, 1 fogo, 2 respingo, 3 luz ---- */
  const fxT=tx('fx',true,false);
  const MX=op.mx||900,fg=new T.BufferGeometry(),fP=new Float32Array(MX*3),fC=new Float32Array(MX*4),fZ=new Float32Array(MX*4);fg.setAttribute('position',new T.BufferAttribute(fP,3));fg.setAttribute('k',new T.BufferAttribute(fC,4));fg.setAttribute('z',new T.BufferAttribute(fZ,4));
  {const m=new T.Points(fg,new T.ShaderMaterial({uniforms:{vh:U.vh,fx:{value:fxT}},transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,vertexShader:'attribute vec4 k,z;uniform float vh;varying vec4 c,w;void main(){c=k;w=z;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(z.x*projectionMatrix[1][1]*vh*.5/max(.3,-p.z),vh*.7);w.w=z.w*smoothstep(.4,2.,-p.z);}',
    fragmentShader:'uniform sampler2D fx;varying vec4 c,w;void main(){vec2 p=gl_PointCoord-.5;float s=sin(w.z),o=cos(w.z);p=mat2(o,-s,s,o)*p;if(max(abs(p.x),abs(p.y))>.5)discard;vec4 t=texture2D(fx,vec2((p.x+.5+(w.y>1.5?3.:floor(w.y+.5)))*.25,p.y+.5));float a=t.a*c.a*w.w;bool f=w.y>.5&&w.y<1.5||w.y>2.5;gl_FragColor=vec4(t.rgb*c.rgb*a,f?0.:a);}'}));m.frustumCulled=false;m.renderOrder=5;S.add(m)}
  let ps=[];const pc=new T.Color(),aca=q=>(Math.random()*2-1)*q,novo=o=>{if(ps.length>=MX)ps.shift();ps.push(o)};
  // q: 0 fumaça, 1 fogo, 2 sangue, 3 luz
  function solta(x,y,z,o){const n=o.n||1,v=o.v||[0,0,0],e=o.esp??1,r=o.raio||0;pc.set(o.c).convertSRGBToLinear();const f=o.f||1;for(let i=0;i<n;i++){const l=(o.vida||.5)*(.6+Math.random()*.6),k=.7+Math.random()*.6;novo({x:x+aca(r),y:y+aca(r),z:z+aca(r),vx:v[0]+aca(e),vy:v[1]+aca(e),vz:v[2]+aca(e),t:l,l,s:(o.tam||.5)*k,c:o.cresce||0,g:o.grav||0,q:o.q||0,r:pc.r*f,gg:pc.g*f,b:pc.b*f,al:o.alfa??1,a:Math.random()*6.28,va:aca(o.gira??1),d:o.freio||0,mc:o.marca&&Math.random()<o.marca})}}
  const FX={
    step(dt){for(const p of ps)p.t-=dt;ps=ps.filter(p=>p.t>0);ps.forEach((p,i)=>{p.vy-=p.g*dt;const f=Math.exp(-p.d*dt);p.vx*=f;p.vy*=f;p.vz*=f;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;const h0=p.g>0?alt(p.x,p.z)+.05:0;if(p.g>0&&p.y<h0){p.y=h0;if(p.mc){p.mc=0;marca(p.x,p.z,.25+Math.random()*.5)}if(p.q===2)p.t=0;else{p.vy*=-.35;p.vx*=.6;p.vz*=.6}}p.s+=p.c*dt;p.a+=p.va*dt;const k=p.t/p.l;fP[i*3]=p.x;fP[i*3+1]=p.y;fP[i*3+2]=p.z;fC[i*4]=p.r;fC[i*4+1]=p.gg;fC[i*4+2]=p.b;fC[i*4+3]=p.al*(p.q?Math.min(1,k*2):Math.min(1,k*1.6)*Math.min(1,(1-k)*4+.05));fZ[i*4]=p.s;fZ[i*4+1]=p.q;fZ[i*4+2]=p.a;fZ[i*4+3]=1});
      fg.setDrawRange(0,ps.length);for(const a of['position','k','z'])fg.attributes[a].needsUpdate=true},
    clear(){ps=[];fg.setDrawRange(0,0);for(let i=0;i<MK;i++)mkI.setMatrixAt(i,zero);mkI.instanceMatrix.needsUpdate=true}};
  // manchas no chão
  const MK=70,zero=new T.Matrix4().makeScale(0,0,0),mkG=new T.PlaneGeometry(1,1);mkG.rotateX(-H);{const u=mkG.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,(u.getX(i)+2)*.25)}
  const mkM=ilumina(new T.MeshStandardMaterial({map:fxT,transparent:true,depthWrite:false,roughness:.62,envMapIntensity:.2,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),mkI=new T.InstancedMesh(mkG,mkM,MK);mkI.frustumCulled=false;mkI.receiveShadow=true;mkI.setColorAt(0,BR);S.add(mkI);let mkN=0;for(let i=0;i<MK;i++)mkI.setMatrixAt(i,zero);const mE=new T.Euler();
  const poeMarca=(x,z,s,c)=>{mkI.setMatrixAt(mkN,m1.compose(v1.set(x,alt(x,z)+.02+mkN*.0004,z),q1.setFromEuler(mE.set(0,Math.random()*6.28,0)),v2.set(s*2,1,s*2)));mkI.setColorAt(mkN,pc.set(c).convertSRGBToLinear());mkI.instanceMatrix.needsUpdate=mkI.instanceColor.needsUpdate=true;mkN=(mkN+1)%MK},marca=(x,z,s)=>poeMarca(x,z,s,0x3c0404),queima=(x,z)=>poeMarca(x,z,4.5,0x0b0a09);
  let cT=0,cF=0,cM=1;const clarao=(x,y,z,f,t)=>{if(f>=cF||cT<=0){un.clar.value.set(x,y,z,f);cF=f;cT=cM=t}};

  const halo=(x,y,z,c,s,o=.5,alvo=S)=>{const t=BASE3D.halo||(BASE3D.halo=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(.2,'#ffffff80');q.addColorStop(1,'#fff0');g.fillStyle=q;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})()),m=new T.Sprite(new T.SpriteMaterial({map:t,color:c,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:o,fog:false}));m.position.set(x,y,z);m.scale.setScalar(s);alvo.add(m);return m};
  let ligado=false;
  function liga(on){if(on===ligado&&(!on||BASE3D.dono===S))return;ligado=on;if(on)BASE3D.dono=S;document.body.classList.toggle('real',on);R.outputEncoding=on?T.sRGBEncoding:T.LinearEncoding;R.toneMapping=on?T.ACESFilmicToneMapping:T.NoToneMapping;R.toneMappingExposure=op.exp||1.2;R.shadowMap.enabled=on;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false}
  let nivel=0;const alivia=()=>{nivel++;if(nivel===2)R.shadowMap.enabled=false};
  // f = função extra de carga; devolve a promessa de tudo pronto
  let pronto=null;const carrega=(f,ex)=>{aviso=f||(()=>{});return pronto||(pronto=(async()=>{await ex?.();for(let i=0;i<fila.length;i++)await fila[i];
      const ES=new T.Scene();if(ceuT)ES.add(new T.Mesh(new T.SphereGeometry(50,32,16),new T.MeshBasicMaterial({map:ceuT,side:T.BackSide,color:new T.Color(1,1,1).multiplyScalar(op.envF||1.2)})));op.envX?.(ES);const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(ES,.02).texture;pm.dispose()})().catch(e=>{pronto=null;throw e}))};
  const relogio=(now,dt)=>{un.tempo.value=(now/1000)%600;if(cT>0){cT-=dt;un.clar.value.w=cF*Math.max(0,cT/cM);if(cT<=0)cF=0}else un.clar.value.w=0};
  return{S,V3,lin,H,celular,tx,LZ,un,ilumina,mat,MT,TILE,cx_,bx,cl,esf,tr,lat,pf,cano,junta,monta,luz,lote,copias,sol,sd,hemi,segue,MOD,personagem,modelo,Mt,raiz,ge,base,mira,grava,poe,comeca,fechaLote,PAI,BR,FX,solta,marca,poeMarca,clarao,halo,liga,alivia,get nivel(){return nivel},carrega,conta,relogio,aca,fxT,set alt(f){alt=f}}};
BASE3D.onde={};
for(const n of'ceudia ceufogo ceuneve grama rocha arenito neve musgo areia relva terra lava lava_b pneu folhas torcida piloto'.split(' '))BASE3D.onde[n]='kreal/';
for(const n of'aventureiro ela maoR maoP'.split(' '))BASE3D.onde[n]='dreal/';
