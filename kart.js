// Kart: três pistas, rampas, moedas e itens. U = recursos do fliperama
GAMES.kart=U=>{ // cada pista é montada só quando é usada
  const ME=U.CAT.find(g=>g.id==='kart'),feitas=[],pega=i=>feitas[i]||(feitas[i]=PISTA(U,i,{get copa(){return copa}}));let a=pega(ME.on||0),quer='desenho',copa=null,aviso=null,vez=0;
  const ETAPAS=[0,1,2,4,5];
  // visual realista: carrega o da pista atual; a troca pode acontecer até no meio da corrida
  async function poeReal(av){const p=a,n=++vez;if(quer==='desenho')return;if(!p.temReal)await p.carregaReal(av||aviso||(()=>{}));aviso?.(0,0);if(quer!=='desenho'&&p===a)p.usaReal(true)}
  // o visual ultra tem pistas só dele: Neon e Neve
  const ULTRA=6,qual=i=>quer==='ultra'?ULTRA+(ME.onU||0):i>=ULTRA?0:i;
  const troca=i=>{const p=pega(qual(i));if(p!==a){a.stop();a=p}if(quer!=='desenho')poeReal().catch(e=>console.error(e))};
  return{async visual(n,av,qr='real'){const muda=()=>{const p=pega(qual(ME.on||0));if(p!==a&&U.state!=='race'&&U.state!=='count'){a.stop();a=p;a.layout()}};if(n==='pre'){quer=qr;muda();await poeReal(av);return}quer=n;muda();if(n==='desenho')for(const p of feitas)p?.usaReal(false);else await poeReal(av)},set aviso(f){aviso=f},get real(){return a.real},
    begin(p){a.stop();const c=ME.on2===2&&!U.noite&&quer!=='ultra';if(!c)copa=null;else if(!copa||copa.fim||U.state==='lobby')copa={i:0,n:ETAPAS.length,p:{}};troca(copa?ETAPAS[copa.i]:ME.on||0);a.begin(p)},step:d=>a.step(d),draw:(n,d)=>a.draw(n,d),layout:()=>a.layout(),press:(p,i)=>a.press(p,i),stop:()=>a.stop(),info:p=>a.info(p),option(i){if(U.state==='lobby'||U.state==='end'){troca(i);a.layout()}},get karts(){return a.karts},get trilha(){return a.trilha},get tensao(){return a.tensao},get rep(){return a.rep},get pista(){return a}}};
const PISTA=(U,TK0,PAI)=>{const NE=TK0===6,NV=TK0===7,DU=TK0===8,VU=TK0===9,MA=TK0===10,UL=TK0>=6,TK=NE?2:NV?4:DU?1:VU?5:MA?0:TK0,BT=TK===3,RA=78; // BT: arena de batalha
  let LAPS=3;const ME=U.CAT.find(g=>g.id==='kart');const{$,T,R,VM,flat,mg,box,rb,ball,cyl,egg,limb,glow,out,sky,tex,spots,parts,clamp,rand,pick,sfx,COL,ITEMS,icon,nameOf}=U,{leve}=U,TOTAL=6,H=Math.PI/2;
  let karts=[],humans=[];
  let KS=null;const engine=()=>{if(!U.AC)return;KS||(KS=KARTSOM(U,BT?'arena':NE?'neon':NV?'neve':DU?'duna':VU?'lava':MA?'mata':['mata','duna','neon','arena','neve','lava'][TK],at));KS.quadro({st:U.state,humans:rep?[]:humans,karts,clima,W})};

  const S=new T.Scene(),FXD=parts(S,500);let real=null,RL=null;const FX={emit:(...a)=>real?real.emite(...a):FXD.emit(...a),step:d=>real?real.FX.step(d):FXD.step(d)};
  const DEF=MA?{pts:[[0,0],[0,84],[-16,122],[2,158],[46,166],[84,142],[90,102],[122,78],[160,56],[168,8],[146,-34],[108,-44],[92,-84],[56,-112],[16,-102],[2,-60]],ceu:{dir:[60,60,-40],nuvem:1.3},fog:[0xcdeefc,170,560],chao:['#7ed159',['#8bdc63','#74c850','#96e36d']],beira:0xe8cf94,rua:['#6b7080','#747a8b'],zeb:[0xffffff,0xff5a4a],ramp:[36,240],atalho:null}:VU?{pts:[[0,0],[0,95],[20,138],[62,154],[108,144],[130,108],[108,74],[68,58],[62,20],[98,2],[146,-8],[168,-46],[152,-94],[106,-114],[66,-90],[34,-104],[6,-72]],ceu:{a:0x2a1030,b:0xff7a3a,sol:0xffd090,dir:[50,14,-80],nuvem:1.3,nc:0x5a3a48,nb:0x3a2434,luz:.6,amb:.62,chao:0x8a4a3a},fog:[0xb85a40,150,520],chao:['#4a3a3e',['#54434a','#403238','#5c4a50']],beira:0x6a4a44,rua:['#4a464e','#545058'],zeb:[glow(0xff7a20),0x2a2428],ramp:[52,222],atalho:null}:DU?{pts:[[0,0],[0,90],[-12,128],[-50,146],[-92,132],[-104,92],[-84,58],[-96,24],[-140,6],[-168,-28],[-160,-78],[-118,-104],[-78,-92],[-44,-112],[-10,-78]],ceu:{a:0x4aa6e8,b:0xffe2b0,dir:[-60,45,60],nuvem:.4,chao:0xc98a5a},fog:[0xffe2b0,170,560],chao:['#f2c67e',['#f6d08e','#ecba6e','#f9d99c']],beira:0xd99a5a,rua:['#8d7468','#987f72'],zeb:[0xfff3da,0xe8823a],ramp:[36,156],atalho:null}:NV?{pts:[[0,0],[0,85],[-16,122],[-56,138],[-92,118],[-96,78],[-120,48],[-156,30],[-170,-8],[-170,-52],[-168,-92],[-146,-124],[-100,-130],[-66,-112],[-34,-112],[-6,-66]],ceu:{a:0x7ab4e0,b:0xeaf4fc,dir:[60,30,-45],nuvem:1.2,chao:0xb8c8dc},fog:[0xeaf4fc,150,520],chao:['#eef4fa',['#ffffff','#dfe9f4','#f6faff']],beira:0xd6e2ee,rua:['#7a8294','#848ca0'],zeb:[0xffffff,0x3a7ae0],ramp:[44,318],atalho:null}:NE?{pts:[[0,0],[0,112],[18,142],[58,150],[96,142],[116,114],[114,62],[128,30],[160,12],[172,-24],[156,-60],[112,-68],[76,-84],[58,-114],[22,-124],[2,-92]],ceu:{a:0x15153e,b:0x4a3060,sol:0,nuvem:0,estrela:0,chao:0x3a2a48},fog:[0x2a1c38,120,480],chao:['#1c1a28',['#201e2e','#181622']],beira:0x34323f,rua:['#23232c','#282833'],zeb:[glow(0x4fe0ff),glow(0xff4fa3)],ramp:[58,240],atalho:null}:[
    {pts:[[0,0],[0,90],[35,140],[95,130],[105,75],[70,35],[95,-15],[150,-40],[135,-100],[70,-110],[35,-75],[5,-60]],ceu:{dir:[60,60,-40],nuvem:1.3},fog:[0xcdeefc,170,560],chao:['#7ed159',['#8bdc63','#74c850','#96e36d']],beira:0xe8cf94,rua:['#6b7080','#747a8b'],zeb:[0xffffff,0xff5a4a],ramp:[30,255],atalho:[215,280]},
    {pts:[[0,0],[0,80],[-30,130],[-90,140],[-122,100],[-85,55],[-110,10],[-155,-35],[-125,-95],[-60,-105],[-12,-65]],ceu:{a:0x4aa6e8,b:0xffe2b0,dir:[-60,45,60],nuvem:.4,chao:0xc98a5a},fog:[0xffe2b0,170,560],chao:['#f2c67e',['#f6d08e','#ecba6e','#f9d99c']],beira:0xd99a5a,rua:['#8d7468','#987f72'],zeb:[0xfff3da,0xe8823a],ramp:[25,130],atalho:[145,245]},
    {pts:[[0,0],[0,100],[15,125],[45,130],[110,130],[130,110],[130,60],[110,40],[70,35],[55,15],[60,-15],[85,-30],[125,-40],[135,-70],[115,-100],[30,-105],[5,-80]],ceu:{a:0x15153e,b:0x6a48a0,sol:0xfdf6d8,dir:[-50,45,50],nuvem:.5,nc:0x4a3f7e,nb:0x3a3168,estrela:350,luz:.55,amb:.75,chao:0x6a5aa8,cor:0xd8dcff},fog:[0x4a3a80,150,520],chao:['#3a3f6a',['#40466f','#353a63','#444a78']],beira:0x565c8c,rua:['#3c4058','#444963'],zeb:[glow(0x4fe0ff),glow(0xff4fa3)],ramp:[130,310],atalho:[15,105]},
    {pts:[...Array(12)].map((_,i)=>[Math.cos(i/12*6.283)*-34,Math.sin(i/12*6.283)*34]),ceu:{a:0x2a1a60,b:0xff9a7a,sol:0xffe0a0,dir:[-60,24,-50],nuvem:1,nc:0xd07a9a,nb:0x9a5a90,estrela:90,luz:.55,amb:.72,chao:0x9a7ab8},fog:[0xe08a8a,190,520],chao:['#5a4a8a',['#625294','#524280']],beira:0x7a5ac0,rua:['#4a4668','#524e74'],zeb:[glow(0xffd23a),glow(0xff4fa3)],ramp:[50,150,250,350],atalho:null},
    {pts:[[0,0],[0,85],[-20,120],[-60,135],[-95,110],[-80,70],[-105,40],[-150,30],[-160,-20],[-120,-55],[-125,-100],[-80,-125],[-30,-105],[-5,-60]],ceu:{a:0x7ab4e0,b:0xeaf4fc,dir:[60,30,-45],nuvem:1.2,chao:0xb8c8dc},fog:[0xeaf4fc,150,520],chao:['#eef4fa',['#ffffff','#dfe9f4','#f6faff']],beira:0xd6e2ee,rua:['#7a8294','#848ca0'],zeb:[0xffffff,0x3a7ae0],ramp:[40,250],atalho:[110,215]},
    {pts:[[0,0],[0,95],[30,135],[85,140],[120,105],[100,65],[60,50],[65,15],[110,5],[150,-30],[140,-85],[90,-110],[55,-75],[20,-95],[-5,-55]],ceu:{a:0x2a1030,b:0xff7a3a,sol:0xffd090,dir:[50,14,-80],nuvem:1.3,nc:0x5a3a48,nb:0x3a2434,luz:.6,amb:.62,chao:0x8a4a3a},fog:[0xb85a40,150,520],chao:['#4a3a3e',['#54434a','#403238','#5c4a50']],beira:0x6a4a44,rua:['#4a464e','#545058'],zeb:[glow(0xff7a20),0x2a2428],ramp:[45,190],atalho:[72,168]}][TK];
  const claro=c=>c?.glow??c;S.fog=new T.Fog(...DEF.fog);const ceu=sky(S,DEF.ceu);
  const gnd=new T.Mesh(new T.PlaneGeometry(1800,1800),new T.MeshBasicMaterial({map:tex(256,spots(DEF.chao[0],DEF.chao[1],70,14),45,45)}));gnd.rotation.x=-H;S.add(gnd);
  // pista
  const N=400,W=NV?8.8:DU?9.4:VU?9.6:MA?8.8:11,E=1.5,curve=new T.CatmullRomCurve3(DEF.pts.map(p=>new T.Vector3(p[0]*E,0,p[1]*E)),true);
  curve.arcLengthDivisions=1200;
  const P=curve.getSpacedPoints(N).slice(0,N),D=P.map((p,i)=>P[(i+1)%N].clone().sub(P[(i+N-1)%N]).normalize());
  const at=(i,l)=>{i=((Math.round(i)%N)+N)%N;return[P[i].x+D[i].z*l,P[i].z-D[i].x*l,Math.atan2(D[i].x,D[i].z)]}; // l>0 = esquerda
  const ribbon=(a,b,y,col)=>{const v=[],c=[],ix=[],k=new T.Color();for(let i=0;i<=N;i++){const p=P[i%N],d=D[i%N];for(const o of[a,b])v.push(p.x+d.z*o,y,p.z-d.x*o);k.set(typeof col==='function'?col(i):col);c.push(k.r,k.g,k.b,k.r,k.g,k.b);if(i<N){const q=i*2;ix.push(q,q+2,q+1,q+1,q+2,q+3)}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);S.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})))};
  ribbon(-W-5,W+5,.04,DEF.beira);
  { // asfalto com faixa no meio
    const v=[],u=[],ix=[];for(let i=0;i<=N;i++){const p=P[i%N],d=D[i%N];for(const[o,q]of[[-W,0],[W,1]]){v.push(p.x+d.z*o,.1,p.z-d.x*o);u.push(q,i/4)}if(i<N){const q=i*2;ix.push(q,q+2,q+1,q+1,q+2,q+3)}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);
    S.add(new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide,map:tex(256,(x,n)=>{spots(DEF.rua[0],[DEF.rua[1]],26,12)(x,n);x.fillStyle='#ffffffd0';x.fillRect(n*.49,0,n*.02,n*.5);x.fillStyle='#ffffff90';x.fillRect(n*.03,0,n*.012,n);x.fillRect(n*.958,0,n*.012,n)})})))}
  const zeb=i=>claro(DEF.zeb[(i>>1)%2]);ribbon(-W-1.3,-W,.16,zeb);ribbon(W,W+1.3,.16,zeb);
  // atalho: caminho de terra estreito, escondido atrás de arbustos
  let ATQ=[];if(DEF.atalho){const[a,b]=DEF.atalho,A=P[a],B=P[b],d=A.distanceTo(B)*.36,cv=new T.CubicBezierCurve3(A,A.clone().addScaledVector(D[a],d),B.clone().addScaledVector(D[b],-d),B);ATQ=cv.getSpacedPoints(60);
    const v=[],ix=[],u=[];ATQ.forEach((p,i)=>{const q=ATQ[Math.min(60,i+1)].clone().sub(ATQ[Math.max(0,i-1)]).normalize();for(const o of[-5,5])v.push(p.x+q.z*o,.07,p.z-q.x*o);u.push(0,i/5,1,i/5);if(i<60){const n=i*2;ix.push(n,n+2,n+1,n+1,n+2,n+3)}});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);
    const c=[['#c08a54','#b07a46','#cc9a64'],['#b8764a','#a8683e','#c88a5c'],['#5a5f98','#4f548a','#666ca8'],0,['#a8c8e0','#96bad6','#bcd6ea'],['#6a4a40','#5c3e36','#7a564a']][TK];S.add(new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide,map:tex(256,(x,n)=>{spots(c[0],[c[1],c[2]],50,10)(x,n);x.fillStyle=c[1];x.fillRect(n*.24,0,n*.1,n);x.fillRect(n*.66,0,n*.1,n)})})));
    const L=[],fo=[0x4fb848,0xc9a04a,0x4fe0ff,0,0xe8f2fc,0x6a5a5e][TK];const fo2=ATQ.map(p=>Math.sqrt(Math.min(...P.map(q=>(q.x-p.x)**2+(q.z-p.z)**2)))>W+5),i0=fo2.indexOf(true),i1=fo2.lastIndexOf(true);for(const[i,s]of[[i0+1,1],[i1-1,-1]]){const p=ATQ[i];if(s>0){const h=Math.atan2(ATQ[i+1].x-p.x,ATQ[i+1].z-p.z),X=p.x+Math.cos(h)*7.5,Z=p.z-Math.sin(h)*7.5;L.push([cyl(.25,.3,4),0x8a5a34,X,2,Z],[rb(3.4,2.4,.4,.3),0xd9a05a,X,4.6,Z,0,h,0],[new T.TorusGeometry(.5,.16,6,14,4.4),glow(0xffd23a),X-Math.sin(h)*.3,5,Z-Math.cos(h)*.3,0,h+Math.PI,-.9],[ball(.18),glow(0xffd23a),X-Math.sin(h)*.3,3.9,Z-Math.cos(h)*.3])}if(TK===2)L.push([rb(12,1.2,.6,.3),glow(0xff4fa3),p.x,6.5,p.z,0,Math.atan2(ATQ[i+1].x-p.x,ATQ[i+1].z-p.z),0]);for(let k=0;k<6;k++)L.push([egg(1.5,1.3,1.4,9,7),TK===2?0x4a4f8a:fo,p.x+Math.sin(k*2.1)*3.6,.7,p.z+Math.cos(k*2.1)*3.6])}
    S.add(new T.Mesh(mg(L),VM))}
  const nearA=(x,z)=>{let m=1e9,j=0;ATQ.forEach((p,i)=>{const q=(p.x-x)**2+(p.z-z)**2;if(q<m){m=q;j=i}});return[Math.sqrt(m),j]};
  const near=(x,z)=>{const e=ATQ.length?nearA(x,z)[0]+5:1e9;let m=1e9;for(const p of P){const q=(p.x-x)**2+(p.z-z)**2;if(q<m)m=q}return Math.min(e,Math.sqrt(m))};
  {const L=[];for(let r=0;r<2;r++)for(let i=0;i<11;i++)L.push([box(2,.05,1.6),(i+r)%2?0xffffff:0x222222,-10+i*2,.16,r*1.6]);
   L.push([cyl(.6,.7,10),0xffffff,-W-2,5,0],[cyl(.6,.7,10),0xffffff,W+2,5,0],[rb(W*2+6,3,1.2,.5),0xff5a4a,0,10.4,0],...[...Array(7)].map((_,i)=>[ball(.5),glow(i%2?0xffffff:0xffd23a),-9+i*3,10.4,-.6]),[ball(1),0xffd23a,-W-2,10.8,0],[ball(1),0xffd23a,W+2,10.8,0]);
   const m=new T.Mesh(mg(L),VM);m.position.set(P[0].x,0,P[0].z);m.rotation.y=Math.atan2(D[0].x,D[0].z);if(!BT)S.add(m)}
  // trem
  const comTrem=TK===0&&!MA;
  const TZ=60*E,TX0=-215,TX1=74,X=P.reduce((b,p,i)=>p.z>0&&p.x<30&&Math.abs(p.z-TZ)<Math.abs(P[b].z-TZ)?i:b,10),CX=P[X].x;
  {const L=[[box(TX1-TX0,.05,.35),0xaab4c4,(TX0+TX1)/2,.2,TZ-1.3],[box(TX1-TX0,.05,.35),0xaab4c4,(TX0+TX1)/2,.2,TZ+1.3]];for(let x=TX0;x<TX1;x+=4)if(Math.abs(x-CX)>W+1)L.push([box(1,.06,4.4),0x5a3a24,x,.13,TZ]);
   if(TK===0)for(const x of[TX0-8,TX1+10])L.push([new T.ConeGeometry(30,34,7),0xb98a5a,x,16,TZ]);
   for(const s of[-1,1])L.push([box(.5,5,.5),0xffffff,CX+s*(W+3),2.5,TZ-6*s],[box(3,.5,.3),0xd8341f,CX+s*(W+3),4.4,TZ-6*s,0,0,.6],[box(3,.5,.3),0xffffff,CX+s*(W+3),4.4,TZ-6*s,0,0,-.6]);if(comTrem)S.add(new T.Mesh(mg(L),VM))}
  const lamps=[-1,1].map(s=>{const m=new T.Mesh(new T.IcosahedronGeometry(.8,0),flat(0xff2a1a));m.position.set(CX+s*(W+3),5.8,TZ-6*s);m.visible=false;if(comTrem)S.add(m);return m});
  const rod=[-3,3].flatMap(x=>[-1.7,1.7].map(z=>[cyl(.8,.8,.4),0x2b2f3a,x,.8,z,H,0,0]));
  const wag=mg([[rb(9,3,3.6,.5),0x5aa0e8,0,2.6,0],[rb(8.2,1.4,2.8,.6),0xffd98a,0,4.2,0],...rod]),loc=mg([[rb(9.5,3,3.6,.6),0xe8453a,0,2.8,0],[cyl(1.5,1.5,5.5),0xe8453a,2,3.6,0,0,0,H],[rb(3.4,3,3.4,.4),0xffc531,-2.8,4.6,0],[cyl(.5,.8,2),0x2b2f3a,3.2,5.8,0],[ball(.6),glow(0xfff0a0),4.9,3.8,0],...rod]);
  const train=[...Array(8)].map((_,i)=>{const m=new T.Mesh(i?wag:loc,VM);if(comTrem)S.add(m);return m});let tt=4;const PER=17,TS=34;
  const crossing=(a,b)=>comTrem&&train.some((w,i)=>{const x=TX0+tt*TS-i*10.500;return x>CX-a&&x<CX+b&&i>=0});
  // cenário
  let festa=0;const torc=[],OBS=BT?[[0,0,10],[30,30,4.5],[-30,30,4.5],[30,-30,4.5],[-30,-30,4.5],[62,0,3.6],[-62,0,3.6],[0,62,3.6],[0,-62,3.6]]:[];
  let sd=7+TK;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
  const inst=(g,l)=>{if(!l.length)return;const m=new T.InstancedMesh(g,VM,l.length),o=new T.Object3D();l.forEach((q,i)=>{o.position.set(q[0],0,q[1]);o.rotation.y=q[3]||0;o.scale.set(q[2],q[4]||q[2],q[2]);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.frustumCulled=false;S.add(m)};
  const used=[],ok=(x,z,r)=>near(x,z)>W+r&&!(comTrem&&Math.abs(z-TZ)<r+5&&x<TX1+38)&&!used.some(u=>Math.hypot(u[0]-x,u[1]-z)<r+u[2]);
  const mx=P.reduce((a,p)=>a+p.x,0)/N,mz=P.reduce((a,p)=>a+p.z,0)/N,solto=(n,r,f,k=0)=>{const l=[];for(let g=0;l.length<n&&g<n*20;g++){const x=mx+(rnd()-.5)*560,z=mz+(rnd()-.5)*620;if(ok(x,z,r)){l.push([x,z,f(),rnd()*6]);if(k)used.push([x,z,k])}}return l};
  const aro=(n,g,r0,f)=>{const l=[];for(let i=0;i<n;i++){const a=i/n*6.283,r=r0+rnd()*70;l.push([mx+Math.cos(a)*r,mz+Math.sin(a)*r,f(),rnd()*6,f()])}inst(g,l)};
  const beira=(passo,d,r,f)=>{const l=[];for(let i=6;i<N;i+=passo)for(const s of[-1,1]){const[x,z,h]=at(i,s*(W+d));if(ok(x,z,r)){l.push([x,z,f(),h+(s>0?H:-H)+Math.PI]);used.push([x,z,r])}}return l};
  const um=()=>1,tufo=c=>mg([[new T.ConeGeometry(.18,1.1,5),c,0,.4,0],[new T.ConeGeometry(.16,.9,5),c,.3,.3,.1,0,0,-.4],[new T.ConeGeometry(.16,.9,5),c,-.3,.3,0,0,0,.4]]);
  if(TK===0){
    const casa=(c,t)=>mg([[rb(8,5.5,7,.4),c,0,2.7,0],[new T.CylinderGeometry(.3,6.4,3.6,4,1),t,0,7,0,0,Math.PI/4,0],[rb(1.7,3,.4,.2),0x9a5a2e,0,1.5,3.5],[ball(.13,8,6),0xffd23a,.5,1.5,3.8],...[-2.6,2.6].flatMap(x=>[[rb(1.7,1.7,.3,.15),0xffffff,x,3,3.5],[rb(1.3,1.3,.3,.1),0x7fd0f5,x,3,3.6]]),[rb(1,2.4,1,.2),0xc9503e,2.2,8,-1]]);
    const l=beira(11,15,8,um);[[0xfff0d2,0xe8583f],[0xd2ecff,0x4a80d8],[0xffe08a,0x8a5ac0],[0xffd0dc,0x3fa06a]].forEach(([a,b],i)=>inst(casa(a,b),l.filter((_,n)=>n%4===i)));
    const arv=(c,d)=>mg([[cyl(.45,.75,5,9),0x9a6238,0,2.4,0],[ball(3.1),c,0,7.2,0],[ball(2.2),d,-2,6,.7],[ball(2.3),c,2,6.2,.3],[ball(1.9),d,.3,8.6,.8]]);inst(arv(0x4fb848,0x64cc58),solto(110,8,()=>.9+rnd()*.7));inst(arv(0x7ccb3f,0x94dc52),solto(60,8,()=>.8+rnd()*.6));
    inst(mg([[cyl(.4,.6,2,8),0x9a6238,0,1,0],[new T.ConeGeometry(2.8,4,10),0x2f9a5a,0,3.6,0],[new T.ConeGeometry(2.2,3.4,10),0x38ab66,0,5.8,0],[new T.ConeGeometry(1.5,2.8,10),0x46bd74,0,7.8,0]]),solto(60,7,()=>1+rnd()*.7));
    inst(mg([[cyl(.05,.05,.9,5),0x3a9a3a,0,.45,0],...[0,1,2,3,4].map(i=>[ball(.17,6,5),0xffffff,Math.cos(i*1.257)*.2,.95,Math.sin(i*1.257)*.2]),[ball(.14,6,5),0xffc531,0,1.02,0]]),solto(170,3,()=>1.2+rnd()*.6));inst(tufo(0x5cba42),solto(400,2,()=>1.2+rnd()));
    aro(26,mg([[egg(62,44,62,18,10),0x8fd66a,0,-6,0]]),390,()=>.8+rnd()*.6);aro(12,mg([[new T.ConeGeometry(60,110,9),0x8aa6c8,0,45,0],[new T.ConeGeometry(23,42,9),0xffffff,0,80,0]]),500,()=>.8+rnd()*.5);
  }else if(TK===1){
    inst(mg([[limb(.9,.9,5),0x4fae5a,0,5.5,0],[limb(.55,.55,1.6),0x4fae5a,-2,5.4,0],[limb(.5,.5,1.4),0x4fae5a,-.6,3.7,0,0,0,-H],[limb(.55,.55,2),0x5cc068,2,6.4,0],[limb(.5,.5,1.4),0x5cc068,.6,4.3,0,0,0,H],[ball(.45),0xff6f9a,0,6.5,0]]),solto(100,6,()=>.8+rnd()*.7));
    inst(mg([[egg(2.4,1.5,1.9,9,7),0xc97a4a,0,.7,0],[egg(1.4,1,1.2,9,7),0xb96a3e,2.2,.4,.8]]),solto(90,5,()=>.6+rnd()*1.4));inst(tufo(0xd0a04a),solto(260,2,()=>1.3+rnd()));
    const mesa=mg([[cyl(15,19,13,11),0xc9683e,0,6,0],[cyl(14,15,7,11),0xe08a52,0,16,0],[cyl(13.4,14,8,11),0xc9683e,0,23,0],[cyl(13.6,13.6,2,11),0xf0a868,0,28,0]]);inst(mesa,solto(12,30,()=>.7+rnd()*.7,20));aro(26,mesa,400,()=>2+rnd()*1.6);
    for(const i of[95,205,330]){const[x,z,h]=at(i,0),m=new T.Mesh(mg([[egg(4,13,5,10,8),0xc9683e,-W-5,9,0],[egg(4,13,5,10,8),0xc9683e,W+5,9,0],[egg(18,4.5,5,14,8),0xe08a52,0,20,0]]),VM);m.position.set(x,0,z);m.rotation.y=h;S.add(m)}
    inst(mg([[rb(7,4,6,.4),0xf6dcb0,0,2,0],[rb(7.6,.6,6.6,.3),0xc97a4a,0,4.2,0],[rb(1.5,2.6,.3,.2),0x7a4a2a,0,1.3,3],[rb(1.2,1,.3,.1),0x7fd0f5,2.2,2.3,3],[rb(1.2,1,.3,.1),0x7fd0f5,-2.2,2.3,3]]),beira(23,17,9,um));
  }else if(TK===4){
    const pin=mg([[cyl(.4,.6,2,8),0x7a5238,0,1,0],[new T.ConeGeometry(2.8,4,10),0x2f7a5a,0,3.6,0],[new T.ConeGeometry(2.3,1.6,10),0xffffff,0,4.9,0],[new T.ConeGeometry(2.1,3.4,10),0x38886a,0,6,0],[new T.ConeGeometry(1.6,1.5,10),0xffffff,0,7.3,0],[new T.ConeGeometry(1.2,2.6,10),0xffffff,0,8.6,0]]);inst(pin,solto(190,7,()=>.9+rnd()));
    inst(mg([[egg(2.6,1.4,2.1,9,7),0xffffff,0,.5,0],[egg(1.5,1,1.3,9,7),0xb8c8dc,1.6,.4,1]]),solto(80,5,()=>.7+rnd()));
    const l=beira(17,16,8,um);inst(mg([[rb(8,5,7,.3),0x9a5a34,0,2.4,0],[new T.CylinderGeometry(.3,6.6,4,4,1),0xffffff,0,7,0,0,Math.PI/4,0],[rb(1.7,3,.4,.2),0x5a3420,0,1.5,3.5],[rb(1.5,1.5,.3,.1),glow(0xffd98a),2.5,2.8,3.5],[rb(1.5,1.5,.3,.1),glow(0xffd98a),-2.5,2.8,3.5],[rb(1,3,1,.2),0x8a8a96,2.2,8,-1]]),l);
    aro(18,mg([[new T.ConeGeometry(60,110,9),0x8aa6c8,0,45,0],[new T.ConeGeometry(34,62,9),0xffffff,0,70,0]]),400,()=>.8+rnd()*.7);
  }else if(TK===5){
    const roc=mg([[new T.IcosahedronGeometry(2.6,0),0x3a2e34,0,1,0],[new T.IcosahedronGeometry(1.5,0),0x4a3a40,2.2,.6,.8],[new T.ConeGeometry(1,3,5),0x2e2428,-1.8,1.6,.6]]);inst(roc,solto(150,6,()=>.7+rnd()*1.7));
    inst(mg([[cyl(3.6,4,.3,14),glow(0xff6a1a),0,.12,0],[cyl(2.4,2.4,.34,12),glow(0xffc040),0,.14,0]]),solto(46,7,()=>.6+rnd()*1.1,5));inst(mg([[cyl(.3,.5,5,6),0x2a2226,0,2.4,0],[limb(.2,.1,2.4),0x2a2226,0,4,0,0,0,2.2],[limb(.2,.1,2),0x2a2226,0,4.4,0,0,0,-2.3]]),solto(60,6,()=>.8+rnd()*.6));
    aro(16,mg([[new T.ConeGeometry(60,100,8),0x3a2a34,0,40,0]]),420,()=>.7+rnd()*.7);const v=new T.Mesh(mg([[cyl(26,120,120,14),0x4a3238,0,60,0],[cyl(24,24,4,14),glow(0xff7a20),0,119,0],[cyl(5,9,90,6),glow(0xff5a1a),40,70,42,.6,0,-.6]]),VM);v.position.set(mx+80,-4,mz+330);S.add(v);
  }else if(NE){
  }else if(BT){
    const L=[],cc=[0xe8584a,0x4a90e8,0xffc531,0x5fc86a,0xb06af0,0xff8ac0],ac=(n,r,y,f)=>{for(let i=0;i<n;i++){const a=i/n*6.283;f(Math.cos(a)*r,y,Math.sin(a)*r,-a+H,i)}};
    ac(44,RA+2,0,(x,y,z,a,i)=>{L.push([rb(11.6,3.4,2.2,.7),i%2?0xffffff:0xff5a8a,x,1.4,z,0,a,0]);if(i%4===0)L.push([cyl(.35,.45,13),0x3a2a6a,x*1.04,6,z*1.04],[ball(1.1),glow([0xffd23a,0x4fe0ff,0xff4fa3][i/4%3]),x*1.04,13,z*1.04])});
    for(let f=0;f<5;f++)ac(40+f*3,RA+9+f*6,0,(x,y,z,a)=>L.push([box(13.5,3.2+f*3.2,6.2),f%2?0x4a3a7a:0x5a488e,x,(3.2+f*3.2)/2-1,z,0,a,0]));
    const tor=[];for(let f=0;f<5;f++)ac(66+f*5,RA+8.5+f*6,0,(x,y,z,a)=>{if(rnd()<.86)tor.push([x,2.2+f*3.2,z,a])});cc.forEach((c,k)=>{const l=tor.filter((_,n)=>n%6===k),m=new T.InstancedMesh(mg([[egg(1.05,1.35,.8,8,6),c,0,1.1,0],[ball(.72,8,6),[0xf0b48a,0xb87748,0x8d5a3b][k%3],0,2.9,0],[egg(.78,.4,.78,8,5),[0x3a2418,0xffd23a,0x1c1410][k%3],0,3.3,-.05]]),VM,l.length),o=new T.Object3D();m.frustumCulled=false;m.pu=dt=>{const p=performance.now()/1000,f=festa>0?1:.18;l.forEach((q,i)=>{o.position.set(q[0],q[1]+Math.abs(Math.sin(p*(festa>0?9:3)+i*1.7))*1.3*f,q[2]);o.rotation.y=q[3]+Math.PI;o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.instanceMatrix.needsUpdate=true};m.pu();torc.push(m);S.add(m)});
    OBS.forEach(([x,z,q],i)=>{if(!i)L.push([cyl(9,10,3,28),0x6a4ab0,0,1.4,0],[cyl(9.2,9.2,.5,28),glow(0x4fe0ff),0,2.9,0],[cyl(3,4,12,18),0x8a5ae0,0,8,0],[ball(4.4),0xffc531,0,17,0],[new T.TorusGeometry(6.4,.5,8,30),glow(0xff4fa3),0,17,0,1.2,0,0]);else L.push([rb(q*1.7,5,q*1.7,.8),cc[i%6],x,2.4,z,0,i,0],[rb(q*1.8,.8,q*1.8,.3),0xffffff,x,4.9,z,0,i,0],[ball(.9),glow(0xffd23a),x,6,z])});
    S.add(new T.Mesh(mg(L),VM));const c=new T.Mesh(new T.CircleGeometry(RA+3,64),new T.MeshBasicMaterial({map:tex(256,(x,n)=>{x.fillStyle='#5d5488';x.fillRect(0,0,n,n);x.fillStyle='#665c94';x.fillRect(0,0,n/2,n/2);x.fillRect(n/2,n/2,n/2,n/2)},9,9)}));c.rotation.x=-H;c.position.y=.02;S.add(c);
  }else{
    const pr=(w,h,c,j,t)=>{const L=[[rb(w,h,w,.6),c,0,h/2,0],[rb(w+.8,1,w+.8,.3),t,0,h,0]];for(let y=3;y<h-2;y+=3.4)for(let k=0;k<4;k++)for(let i=-1;i<2;i++)if((i*3+y*2+k*5|0)%4)L.push([box(k%2?.2:w*.18,1.6,k%2?w*.18:.2),glow(j),k===1?w/2:k===3?-w/2:i*w*.29,y,k===0?w/2:k===2?-w/2:i*w*.29]);return mg(L)};
    const tp=[[13,26,0x4a5596,0xffe08a,0xff4fa3],[14,40,0x5a4590,0x8fe6ff,0x4fe0ff],[12,19,0x7a4a8a,0xffc060,0xffc531],[15,54,0x3a5a92,0xffe9b0,0xb07fff]],l=[...beira(9,20,10,um),...solto(60,22,()=>.9+rnd()*.5,13)];tp.forEach((q,i)=>inst(pr(...q),l.filter((_,n)=>n%4===i)));
    inst(mg([[cyl(.2,.3,8,8),0x2b3056,0,4,0],[limb(.16,.16,2.2),0x2b3056,0,8,0,H,0,0],[egg(.7,.35,.9),glow(0xfff0b0),0,7.8,2.4]]),beira(13,3,1.5,um).map(q=>(q[3]+=0,q)));
    aro(46,pr(20,60,0x3a3a78,0xffd890,0x5a4a98),380,()=>.8+rnd()*.8);
    for(const i of[120,215]){const[x,z,h]=at(i,0),L=[[cyl(.6,.8,11),0x2b3056,-W-3,5.5,0],[cyl(.6,.8,11),0x2b3056,W+3,5.5,0],[rb(W*2+8,3.4,1,.5),0x1c1f45,0,11.5,0]];for(let k=0;k<6;k++)L.push([rb(2.4,.7,.3,.2),glow(k%2?0xff4fa3:0x4fe0ff),-8+k*3.2,11.5,-.6,0,0,.6],[rb(2.4,.7,.3,.2),glow(k%2?0xff4fa3:0x4fe0ff),-8+k*3.2+.0,11.5,.6,0,0,.6]);const m=new T.Mesh(mg(L),VM);m.position.set(x,0,z);m.rotation.y=h;S.add(m)}
  }
  // perigos que cruzam a pista: pedras no deserto, táxis na cidade
  const movG=TK===4?mg([[ball(2.3),0xffffff],[ball(.8),0xdfe9f4,1.5,.8,.9],[ball(.7),0xdfe9f4,-1.2,-1,1.3]]):TK===5?mg([[new T.IcosahedronGeometry(2.3,1),0x3a2a2e],[ball(.9),glow(0xff7a20),1.4,.8,.9],[ball(.8),glow(0xffa030),-1.2,-1,1.2],[ball(.7),glow(0xff7a20),.3,1.6,-1.2]]):TK===1?mg([[new T.IcosahedronGeometry(2.3,1),0xb9683e],[ball(.7),0x9a5230,1.6,.8,.9],[ball(.6),0x9a5230,-1.2,-1,1.3]]):mg([[rb(2.6,1.2,5.4,.4),0xffc531,0,1.2,0],[rb(2.3,1.2,2.8,.4),0xffd96a,0,2.2,-.2],[rb(2.36,.7,2.3,.2),0x2b3056,0,2.25,-.2],[rb(1,.4,.6,.15),glow(0xffffff),0,3,-.2],...[-.8,.8].flatMap(x=>[[ball(.28),glow(0xfff6c0),x,1.2,2.7],[ball(.24),glow(0xff4a3a),x,1.2,-2.7]]),...[-1.3,1.3].flatMap(x=>[-1.6,1.6].map(z=>[cyl(.6,.6,.4),0x20232c,x,.6,z,0,0,H]))]);
  const mov=!BT&&(TK||MA)?(NV?[96,160,285]:MA?[88,186,300]:[110,195,285]).map((i,n)=>{const m=new T.Mesh(movG,VM);S.add(m);return{m,i,f:n*2,x:0,z:0}}):[];
  // turbo, caixas, moedas e rampas
  const pads=(BT?[[0,0],[100,0],[200,0],[300,0]]:[[95,-5],[205,5],[300,0]]).map(([i,l])=>{const[x,z,h]=at(i,l),m=new T.Mesh(mg([[rb(6,.12,7,.05),0x2b3056,0,.14,0],...[0,1,2].flatMap(j=>[[rb(3.2,.14,.9,.06),glow(0xffd23a),-1.2,.24,j*2-2,0,.65,0],[rb(3.2,.14,.9,.06),glow(0xffd23a),1.2,.24,j*2-2,0,-.65,0]])]),VM);m.position.set(x,0,z);m.rotation.y=h;S.add(m);return{x,z}});
  const bg=mg([[rb(2.4,2.4,2.4,.4),0x8a6bff],[rb(2.6,.55,2.6,.2),0xffd23a],[rb(.55,2.6,2.6,.2),0xffd23a],...[0,1,2,3].map(k=>[ball(.34),0xffffff,Math.sin(k*H)*1.32,0,Math.cos(k*H)*1.32])]),boxes=[];
  for(const[i,l]of BT?[25,75,125,175,225,275,325,375].flatMap(i=>[[i,-3],[i,3],[i,-31]]):[45,130,235,335].flatMap(i=>[-7.5,-2.5,2.5,7.5].map(l=>[i,l]))){const[x,z]=at(i,l),m=out(new T.Mesh(bg,VM));m.position.set(x,2,z);S.add(m);boxes.push({x,z,m,t:0})}
  const coG=mg([[cyl(.95,.95,.25,18),0xffc531,0,0,0,H,0,0],[cyl(.62,.62,.32,18),0xffe27a,0,0,0,H,0,0]]),coins=[];for(const[i,l]of BT?[]:[[20,-5],[75,4],[108,0],[160,-6],[185,5],[225,0],[270,-4],[318,5],[365,-3]])for(let k=0;k<4;k++){const[x,z]=at(i+k*2,l*(1-k*.25)),m=new T.Mesh(coG,VM);m.position.set(x,1.2,z);S.add(m);coins.push({x,z,m,t:0})}
  const ramps=DEF.ramp.map(i=>{const g=new T.BufferGeometry(),w=5,h=2.4,l=5,v=[[-w,0,-l],[w,0,-l],[w,h,l],[-w,h,l],[-w,0,l],[w,0,l]],f=[0,3,2,0,2,1,3,4,5,3,5,2,0,4,3,1,2,5],a=[],n=[],c=[];const k=new T.Color();for(let t=0;t<f.length;t+=3){const q=[v[f[t]],v[f[t+1]],v[f[t+2]]].map(p=>new T.Vector3(...p)),N0=q[1].clone().sub(q[0]).cross(q[2].clone().sub(q[0])).normalize();k.set(t<6?0x5aa0ff:0x3468c0);for(const p of q){a.push(p.x,p.y,p.z);n.push(N0.x,N0.y,N0.z);c.push(k.r,k.g,k.b)}}
    for(const[s,q]of[['position',a],['normal',n],['color',c]])g.setAttribute(s,new T.Float32BufferAttribute(q,3));const[x,z,hh]=at(i,0),o=new T.Group();o.add(new T.Mesh(g,VM),new T.Mesh(mg([-1,0,1].flatMap(j=>[[rb(3,.15,.8,.07),glow(0xffffff),-1.1,1.35+j*.62,j*2.6,-.235,.6,0],[rb(3,.15,.8,.07),glow(0xffffff),1.1,1.35+j*.62,j*2.6,-.235,-.6,0]])),VM));o.position.set(x,0,z);o.rotation.y=hh;S.add(o);return{x,z,h:hh}});

  // coisas soltas na beira da pista: bateu, voou
  const QG={cone:mg([[new T.ConeGeometry(.55,1.5,12),0xff7a2a,0,.85,0],[cyl(.36,.44,.3,12),0xffffff,0,.85,0],[rb(1.3,.14,1.3,.05),0xff7a2a,0,.1,0]]),caixa:mg([[rb(1.7,1.7,1.7,.12),0xc98a4b,0,.85,0],[rb(1.8,.25,1.8,.06),0x9a6232,0,.3,0],[rb(1.8,.25,1.8,.06),0x9a6232,0,1.4,0]]),barril:mg([[cyl(.75,.75,1.9,16),0xd8402e,0,.95,0],[cyl(.8,.8,.14,16),0xffffff,0,.6,0],[cyl(.8,.8,.14,16),0xffffff,0,1.3,0]]),neve:mg([[ball(.95),0xffffff,0,.8,0],[ball(.68),0xffffff,0,2,0],[ball(.48),0xffffff,0,2.9,0],[new T.ConeGeometry(.09,.5,8),0xff8a2a,0,2.9,.6,H,0,0],[ball(.07),0x20232c,.17,3.05,.43],[ball(.07),0x20232c,-.17,3.05,.43],[cyl(.42,.42,.5),0x2b2f3a,0,3.5,0],[cyl(.65,.65,.08),0x2b2f3a,0,3.28,0]])},QT=[['cone','caixa'],['barril','caixa'],['cone','barril'],['barril','caixa'],['neve','cone'],['barril','cone']][TK],quebra=[];
  {const L=[];if(BT)for(let k=0;k<14;k++){const a=k/14*6.283+.2,q=k%2?48:66;L.push([Math.cos(a)*q,Math.sin(a)*q,k%2])}else for(let i=16,k=0;i<N-8;i+=15,k++){if(DEF.ramp.some(q=>Math.abs(q-i)<9))continue;const s=k%2?1:-1,t=k%3===2?1:0;for(let j=0;j<(t?2:4);j++){const[x,z]=at(i+j*(t?1:1.7),s*(W-1.6-j*(t?0:.35)));L.push([x,z,t])}}
   for(const[x,z,t]of L){const m=out(new T.Mesh(QG[QT[t]],VM));m.position.set(x,.1,z);m.rotation.y=Math.random()*6;S.add(m);quebra.push({t:QT[t],m,x0:x,z0:z,x,y:.1,z,vx:0,vy:0,vz:0,rx:0,rz:0,ry:m.rotation.y,solto:0})}}
  function bateSolto(k,q){q.solto=13;const a=Math.random()*1.2-.6,s=Math.sin(k.h+a),c=Math.cos(k.h+a),f=Math.abs(k.v)*(.7+Math.random()*.5)+5;q.vx=s*f;q.vz=c*f;q.vy=7+Math.random()*8;q.wx=Math.random()*14-7;q.wz=Math.random()*14-7;nitro(k,.05);k.v*=.965;FX.emit(q.x,1.2,q.z,{n:7,cor:q.t==='neve'?0xffffff:q.t==='caixa'?0xc98a4b:0xffa050,esp:6,vida:.5,tam:.6,grav:16});if(k.p){U.hiss(.12,.16,900);sfx(220,90,.12,'square',.06)}}
  function soltos(dt){for(const q of quebra)if(q.solto>0){q.solto-=dt;if(q.solto<=0){Object.assign(q,{x:q.x0,y:.1,z:q.z0,rx:0,rz:0,solto:0})}else{q.vy-=26*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;q.rx+=(q.wx||0)*dt;q.rz+=(q.wz||0)*dt;if(q.y<.4){q.y=.4;q.vy=Math.abs(q.vy)>3?-q.vy*.4:0;const f=Math.exp(-(q.vy?1:5)*dt);q.vx*=f;q.vz*=f;q.wx*=f;q.wz*=f}}if(!real){q.m.position.set(q.x,q.y,q.z);q.m.rotation.set(q.rx,q.ry,q.rz)}}}
  const gelo=TK===4?[62,150,240,335].map((i,n)=>{const[x,z,h]=at(i,n%2?4:-4),m=new T.Mesh(new T.CircleGeometry(1,28),new T.MeshBasicMaterial({color:0x9fdcff,transparent:true,opacity:.75}));m.rotation.x=-H;m.position.set(x,.14,z);m.scale.set(6,8,1);S.add(m);return{x,z,h,r:6.5}}):[];
  const metR=TK===5?[new T.RingGeometry(3.4,4.4,30),flat(0xff3a1a,{transparent:true,opacity:.85,side:T.DoubleSide}),mg([[new T.IcosahedronGeometry(1.6,0),0x3a2a2e],[ball(1.2),glow(0xff7a20),0,.7,0]])]:0;let met=[],metT=0;
  /* clima: na segunda volta a pista muda */
  const CLI=[['Começou a chover!','Pista molhada: o drift enche mais rápido'],['Tempestade de areia!','O vento empurra o kart'],['Temporal na cidade!','Pista molhada: cuidado nas curvas'],0,['Nevasca!','Olhe o gelo na pista'],['O vulcão acordou!','Fuja dos círculos vermelhos']][TK];let clima=0,climaOn=false;
  const agua=()=>TK===0||TK===2?clima:TK===4?.35+clima*.3:0;
  function nitro(k,q){const a=k.nt;k.nt=Math.min(1,k.nt+q);if(a<1&&k.nt>=1&&k.p){tell(k,'Nitro cheio!');buzz(k);sfx(600,1500,.3,'triangle')}}
  function soltaNitro(k){if(k.nt<1||k.spin>0||k.done||k.fora)return;k.nt=0;k.sn=2.4;k.turbo=2.4;FX.emit(k.x,1.2,k.z,{n:22,cor:0x5bd0ff,esp:10,vida:.5,tam:1.2});if(k.p){tell(k,'NITRO!');U.narra('kart.nitro',k);buzz(k);sfx(120,1200,.9,'sawtooth',.12);U.hiss(1.1,.2,2600)}}
  function temporal(dt){
    if(CLI&&!climaOn&&karts.some(k=>k.lap>=2)&&!U.regra){climaOn=true;U.fala(CLI[0],false);for(const q of humans){tell(q,CLI[0]);q.mt=2.6}sfx(90,40,1.2,'sawtooth',.14);U.hiss(1.6,.2,700)}
    if(climaOn)clima=Math.min(1,clima+dt/5);
    if(TK===5&&clima>.3){metT-=dt;if(metT<0){metT=rand(.7,1.5);const a=pick(karts.filter(k=>!k.done&&!k.fora));if(a){const[x,z]=at(a.i+rand(7,30),rand(-8,8)),g=new T.Group(),q=new T.Mesh(metR[0],metR[1]),p=out(new T.Mesh(metR[2],VM));q.rotation.x=-H;q.position.y=.25;g.add(q,p);g.position.set(x,0,z);S.add(g);met.push({x,z,t:1.6,g,q,p})}}
      for(const m of met){m.t-=dt;m.p.position.y=Math.max(0,m.t)*46;m.p.rotation.x+=dt*6;m.q.scale.setScalar(.8+.2*Math.sin(m.t*16));if(m.t<=0){S.remove(m.g);sfx(130,30,.6,'sawtooth',.1);FX.emit(m.x,2,m.z,{n:26,cor:0xffa52e,esp:12,vida:.5,tam:2.6});for(const k of karts)if(!k.fora&&(k.x-m.x)**2+(k.z-m.z)**2<20)hit(k,'Meteoro!')}}met=met.filter(m=>m.t>0)}
    if(ELI){eliT-=dt;const v=karts.filter(k=>!k.fora);if(eliT<=0&&v.length>1){eliT=15;const k=[...v].sort((a,b)=>b.rank-a.rank)[0];k.fora=clock;k.item=null;k.roll=0;marca(k);FX.emit(k.x,2,k.z,{n:34,cor:0xffa52e,esp:14,vida:.7,tam:2.4});sfx(170,30,.8,'sawtooth',.22);U.torcida(.6,1.6);if(k.p){tell(k,'Eliminado!');k.mt=4;buzz(k)}U.fala(k.name+(v.length>2?' foi eliminado! Restam '+(v.length-1):' foi eliminado!'),false)}
      if(!endAt&&(karts.filter(k=>!k.fora).length<2||humans.every(k=>k.fora)))endAt=clock+2.4}
  }
  let ELI=false,eliT=0;

  /* ---- karts ---- */
  const ROSTO=[[0xf0b48a,0x3a2418],[0xb87748,0x2b1712],[0xf2c39a,0xd97a2a],[0x8d5a3b,0x1c1410],[0xf0b48a,0xf2d25a],[0xd99a6c,0x5a2f1c]];
  const cone=(r,h,q=8)=>new T.ConeGeometry(r,h,q),anel=(r,t,a=6.283)=>new T.TorusGeometry(r,t,leve.on?5:8,leve.on?14:18,a),luv=0x7a5230,cz=0x7a8496,esc=0x2b2f3a;
  // tubo entre dois pontos
  const tubo=(a,b,r1,r2)=>{const A=new T.Vector3(...a),d=new T.Vector3(...b).sub(A),l=d.length(),q=limb(r1,r2,l,8);q.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,-1,0),d.normalize())));q.translate(...a);return q};
  // rodas de cada kart: geometria, raio, bitola e entre-eixos
  const roda=(R0,w,aroC,cravo)=>mg([[cyl(R0,R0,w,18),0x262a35,0,0,0,0,0,H],[cyl(R0*.6,R0*.6,w+.05,14),aroC,0,0,0,0,0,H],[cyl(R0*.42,R0*.42,w+.09,12),esc,0,0,0,0,0,H],[cyl(R0*.2,R0*.2,w+.14,8),aroC,0,0,0,0,0,H],...(cravo?[...Array(12)].map((_,i)=>[rb(w*1.02,.2,.24,.05),0x1a1d26,0,Math.cos(i*.5236)*R0,Math.sin(i*.5236)*R0,i*.5236,0,0]):[])]);
  leve.on=true;const RODA=[{g:roda(.62,.62,0xffc531),r:.62,f:[1.35,1.75],t:[1.4,-1.35]},{g:roda(.6,.66,cz),r:.6,f:[1.45,1.6],t:[1.5,-1.6]},{g:roda(.72,.7,0xd9a02a,1),r:.72,f:[1.45,1.5],t:[1.5,-1.4]},{g:roda(.95,.85,0x9aa3b2,1),r:.95,f:[1.6,1.7],t:[1.6,-1.5]}];leve.on=false;
  // piloto: tronco, braços ao volante, mãos com luva; y = altura do banco
  const corpo=(blusa,pele,y=0,forte)=>[[rb(forte?1.45:1.05,1,forte?.9:.75,.3),blusa,0,1.85+y,-.45],...[-1,1].flatMap(d=>{const x=d*(forte?.78:.52);return[[tubo([x,2.12+y,-.35],[d*.62,1.75+y,.1],forte?.27:.18,forte?.22:.15),forte?pele:blusa],[tubo([d*.62,1.75+y,.1],[d*.34,1.8+y,.6],forte?.22:.15,.13),forte?pele:blusa],[ball(.18),luv,d*.32,1.8+y,.66],[cyl(.16,.16,.12),0x4a3322,d*.4,1.78+y,.48,H,0,0]]}),[anel(.36,.07),esc,0,1.75+y,.78,-.5,0,0],[rb(.6,.07,.07,.03),cz,0,1.75+y,.78,-.5,0,0]];
  const rosto=(pele,cab,y=0)=>[[egg(.6,.6,.58),pele,0,2.85+y,-.35],...[-1,1].flatMap(d=>[[egg(.14,.18,.07),0xffffff,d*.21,2.86+y,.17],[ball(.075,8,6),0x20232c,d*.2,2.85+y,.24],[rb(.25,.07,.08,.03),cab,d*.22,3.08+y,.2]]),[egg(.08,.08,.08),pele,0,2.75+y,.26],[rb(.24,.05,.05,.02),0x7a2f2a,0,2.58+y,.18]];
  const casco=(c,y=0,a=1.65)=>[new T.SphereGeometry(.72,16,9,0,6.283,0,a),c,0,2.95+y,-.4],chama=(x,y,z,t=1)=>[[cone(.2*t,.9*t),glow(0xff8a20),x,y,z-.35*t,-H,0,0],[cone(.11*t,.6*t),glow(0xffe27a),x,y,z-.22*t,-H,0,0]];
  const FIGK=['Normal','Veloz','Demolidor','Bruto'];
  const kartGeo=(c,i,f,av)=>{leve.on=true;const[p,cb]=ROSTO[i],L=[],dono=(...x)=>{if(!av)return x;const y=f===3?.45:0,o=U.meu({av},{blusa:new T.Color(c).getHex()},{costas:false});return[...corpo(o.blusa,o.pele,y),...rosto(o.pele,o.sobr,y),...[-1,1].map(d=>[egg(.1,.16,.11),o.pele,d*.6,2.83+y,-.37]),...AVA.leva(o.hd,1.13,0,2.42+y,-.35)]};
    if(f===0)L.push( // kart clássico, com para-choque redondo e número
      [rb(2,.35,3.6,.16),esc,0,.55,0],[rb(3,.5,.85,.25),c,0,.62,2.75],[rb(1.5,.55,1.5,.27),c,0,1.05,2.2,.28,0,0],[cyl(.42,.42,.08,20),0xffffff,0,1.3,2.72,H+.32,0,0],[rb(.12,.5,.05,.02),0x16181f,0,1.34,2.77,.32,0,0],[rb(.2,.09,.05,.02),0x16181f,-.06,1.52,2.72,.32,0,0],
      [rb(.62,.55,2.1,.24),c,-1.2,.8,.1],[rb(.62,.55,2.1,.24),c,1.2,.8,.1],[rb(1.35,1.3,.4,.2),esc,0,1.55,-1.05],[rb(1.5,.5,1,.18),cz,0,.95,-1.75],[cyl(.32,.32,.5),0x9aa3b2,0,1.35,-1.75],...[0,1,2].map(q=>[cyl(.38,.38,.05),esc,0,1.2+q*.16,-1.75]),[rb(2.6,.35,.35,.16),c,0,.7,-2.4],
      ...[-1,1].flatMap(d=>[[cyl(.24,.2,1.1),cz,d*.95,1.75,-1.75,-.9,0,-d*.15],[cyl(.17,.17,.06),0x15171f,d*1.03,2.1,-2.19,-.9,0,0],[tubo([d*.3,1.3,.1],[d*.4,1.15,1.5],.21,.17),0x2f66c0],[ball(.14),glow(0xfff3b0),d*1.05,.78,3.1]]),
      ...dono(...corpo(0xffffff,p),...rosto(p,cb),casco(c),[rb(.2,.1,1.2,.05),0xffffff,0,3.64,-.42],[anel(.69,.07,3.6),esc,0,2.93,-.36,H,0,-.23]));
    if(f===1){const a=c===COL[2]?0x2f66d8:0xe03a2e; // carro de fórmula, bico fino e asas
      L.push([rb(1.7,.6,2.8,.28),c,0,.8,-.6],[rb(1.05,.55,2.4,.26),c,0,.88,1.5,.06,0,0],[cone(.5,2,16),a,0,.72,3.2,H+.02,0,0],[ball(.13),0xffffff,0,.7,4.15],[rb(3.4,.12,.75,.05),a,0,.42,3.5],[rb(.1,.42,.85,.04),c,-1.7,.55,3.5],[rb(.1,.42,.85,.04),c,1.7,.55,3.5],[rb(.75,.6,2,.28),a,-1.05,.82,-.35],[rb(.75,.6,2,.28),a,1.05,.82,-.35],[rb(.8,.36,.06,.03),0x15171f,-1.05,.85,.68],[rb(.8,.36,.06,.03),0x15171f,1.05,.85,.68],
      [rb(.16,.55,.05,.02),0xffd23a,.05,1.22,1.55,H+.1,0,.5],[rb(.16,.55,.05,.02),0xffd23a,-.06,1.21,1.85,H+.1,0,.5],[rb(.9,1,1.4,.35),c,0,1.35,-1.5],[rb(.32,.55,1.5,.14),a,0,1.85,-1.65,-.12,0,0],[rb(3,.14,.8,.06),a,0,2.35,-2.55,.15,0,0],[rb(3,.1,.4,.04),0xffffff,0,2.62,-2.8,.4,0,0],...[-1,1].flatMap(d=>[[rb(.12,.95,1,.05),c,d*1.5,2.2,-2.55],[rb(.12,1,.3,.04),esc,d*.45,1.8,-2.5],[cyl(.17,.2,.7),cz,d*.45,1,-2.35,H,0,0],[cyl(.045,.045,1.1),esc,d*.95,.8,1.6,0,0,H]]),[rb(.25,.2,.08,.03),glow(0xff4a3a),0,.95,-2.4],
      ...dono(...corpo(0xffffff,p),[rb(.3,.9,.05,.02),a,0,1.9,-.06],[ball(.74,20,14),0xffffff,0,2.92,-.38],...[-.24,.24].map(x=>[anel(.72,.07,Math.PI),a,x,2.94,-.38,0,H,0]),[egg(.56,.3,.4),0x1a1f30,0,2.92,.06],[egg(.14,.07,.03),0x9fc4e8,-.2,3.02,.42],[rb(.7,.2,.3,.1),a,0,2.42,.12]))}
    if(f===2)L.push( // demolição: espinhos, barris e fogo no escapamento
      [rb(2.1,.65,3.6,.25),c,0,.85,0],[rb(1.5,.7,1.4,.25),c,0,1.15,2],[rb(3,.42,.45,.12),0xd9a02a,0,.62,2.95],...[-1.2,-.6,0,.6,1.2].map(x=>[cone(.2,.75),0xd4d9e2,x,.66,3.45,H,0,0]),[rb(1,.5,.12,.05),esc,0,1.15,2.7],...[-.3,-.1,.1,.3].map(x=>[rb(.08,.4,.08,.03),0xd9a02a,x,1.15,2.78]),
      ...[-1,1].flatMap(d=>[[cyl(.42,.42,1.3),0xc9402e,d*1.25,.95,-.1,H,0,0],[cyl(.44,.44,.1),esc,d*1.25,.95,.3,H,0,0],[cyl(.44,.44,.1),esc,d*1.25,.95,-.45,H,0,0],[ball(.24),glow(0xffd23a),d*.55,1.55,2.35],[cyl(.3,.2,1.5),cz,d*.95,1.75,-1.8,-1.05,0,0],[cyl(.33,.33,.12),0xd9a02a,d*.95,2.1,-2.42,-1.05,0,0],[cone(.24,.9),glow(0xff8a20),d*.95,2.42,-2.92,-1.05,0,0],[cone(.13,.6),glow(0xffe27a),d*.95,2.35,-2.8,-1.05,0,0]]),[rb(1.4,1.35,.4,.18),0x5a3a2a,0,1.6,-1.1],[rb(1.7,.8,.9,.2),0xc9402e,0,1.15,-1.9],[rb(1.72,.12,.92,.04),0xd9a02a,0,1.15,-1.9],...[-.7,0,.7].map(x=>[cone(.16,.6),0xd4d9e2,x,.8,-2.6,-H,0,0]),
      ...dono(...corpo(0x5a3a2a,p),...rosto(p,cb),[rb(.62,.2,.1,.05),0xf6f2e0,0,2.6,.2],...[-.18,-.06,.06,.18].map(x=>[rb(.02,.2,.04,.01),esc,x,2.6,.25]),...[-1,1].map(d=>[rb(.36,.1,.12,.04),esc,d*.2,3.05,.24,0,0,d*.45]),casco(0x23262f,0,1.5),[anel(.7,.06,3.4),c,0,2.99,-.36,H,0,-.13],[cyl(.19,.22,.2),cz,0,3.7,-.4],[tubo([0,3.75,-.4],[.18,4.05,-.4],.05,.05),0xd8c49a],[ball(.15),glow(0xffb02e),.2,4.15,-.4],[cone(.12,.35,6),glow(0xffe27a),.2,4.32,-.4]));
    if(f===3){const y=.45; // jipe pesado
      L.push([rb(2.3,.8,4.2,.22),c,0,1.15,0],[rb(1.9,.75,1.7,.22),c,0,1.7,1.7],[rb(1.7,.85,.14,.06),0x9aa3b2,0,1.5,2.6],...[-3,-2,-1,0,1,2,3].map(q=>[rb(.11,.6,.1,.03),esc,q*.17,1.5,2.66]),[rb(2.8,.36,.4,.12),0x5a6270,0,.95,2.85],...[-1,1].flatMap(d=>[[cyl(.3,.3,.2),0x9aa3b2,d*1.02,1.6,2.55,H,0,0],[cyl(.23,.23,.24),glow(0xfff3b0),d*1.02,1.6,2.56,H,0,0],[rb(1,.2,1.9,.1),c,d*1.55,1.85,1.7],[rb(1,.2,1.9,.1),c,d*1.55,1.85,-1.5],[cyl(.09,.09,1.7),cz,d*.95,2.4,-1.5],[cyl(.2,.17,1.7),0x5a6270,d*.75,2.3,-1.9,-.75,0,0],[cyl(.23,.23,.14),0x9aa3b2,d*.75,2.95,-2.5,-.75,0,0],[ball(.17),glow(0xff4a3a),d*.8,1.3,-2.15],[cone(.15,.5),0xd4d9e2,d*1.1,.95,3.2,H,0,0]]),[cyl(.09,.09,1.95),cz,0,3.2,-1.5,0,0,H],[rb(1.7,1.3,.4,.18),esc,0,2,-1.1],[rb(2,.12,.12,.05),esc,0,2.25,.95],[cyl(.62,.62,.4,18),0x262a35,0,1.75,-2.3,H,0,0],[cyl(.32,.32,.46,14),0x9aa3b2,0,1.75,-2.3,H,0,0],
      ...dono(...corpo(0x5a4a34,p,y,1),...rosto(p,cb,y),...[-1,1].flatMap(d=>[[cyl(.23,.23,.14,16),0x9aa3b2,d*.23,2.95+y,.2,H,0,0],[cyl(.17,.17,.18,16),glow(0x5fb8ff),d*.23,2.95+y,.21,H,0,0],[cone(.11,.4),0xd4d9e2,d*.55,3.45+y,-.4,0,0,-d*.8]]),[rb(.1,.08,.1,.03),esc,0,2.95+y,.22],[egg(.44,.22,.2),cb,0,2.45+y,.1],casco(0x6b5236,y,1.45),[cone(.14,.55),0xd4d9e2,0,3.85+y,-.4],[anel(.7,.05),0x4a3826,0,3.02+y,-.38,H,0,0]))}
    leve.on=false;return mg(L)};
  const gk={},kg=(c,f,av)=>gk[c+'-'+f+(av||'')]||(gk[c+'-'+f+(av||'')]=kartGeo(COL[c],c,f,av));
  const shG=new T.CircleGeometry(2.4,20),shM=flat(0,{transparent:true,opacity:.26,depthWrite:false}),bubG=ball(3.2,20,14),bubM=flat(0x9fe6ff,{transparent:true,opacity:.3,depthWrite:false}),estM=flat(0xffe27a,{transparent:true,opacity:.35,depthWrite:false});
  const balG=BT?COL.map(c=>mg([[egg(.95,1.15,.95),c,0,3.6,0],[new T.ConeGeometry(.2,.3,8),c,0,2.35,0],[cyl(.03,.03,2.4,5),0xffffff,0,1.2,0],[egg(.2,.3,.1),0xffffff,.35,4,.75]])):[];
  const pool=COL.map((_,c)=>{const g=new T.Group(),b=new T.Group();const cp=out(new T.Mesh(kg(c,0),VM));b.add(cp);const wh=[0,1,2,3].map(()=>{const m=new T.Group(),r=out(new T.Mesh(RODA[0].g,VM));m.add(r);m.r=r;b.add(m);return m});
    const sh=new T.Mesh(shG,shM);sh.rotation.x=-H;sh.position.y=.19;sh.scale.y=1.35;const bub=new T.Mesh(bubG,bubM);bub.position.y=1.6;g.add(b,sh,bub);const bal=BT?[0,1,2].map(i=>{const m=new T.Group(),q=out(new T.Mesh(balG[c],VM));m.add(q);m.position.set((i-1)*1.1,2.6,-1.7);m.rotation.z=(1-i)*.32;g.add(m);return m}):[];g.visible=false;S.add(g);
    const veste=(f,av)=>{cp.geometry=cp.out.geometry=kg(c,f,av);const q=RODA[f];wh.forEach((m,i)=>{const[x,z]=i<2?q.f:q.t;m.position.set(i%2?x:-x,q.r,z);m.r.geometry=m.r.out.geometry=q.g;m.r.raio=q.r});bal.forEach(m=>m.position.y=f===3?3.1:2.6)};veste(0);return{g,b,wh,sh,bub,bal,veste}});
  // diferenças de cada kart: velocidade, arrancada, curva e quanto roda ao bater
  const TIPO=[{v:1,a:1,c:1,b:1},{v:1.025,a:.85,c:1.03,b:1.12},{v:.995,a:1.05,c:1,b:1},{v:.985,a:.95,c:.97,b:.6}];
  const BOT=['Rafa','Duda','Nina','Caio','Leo','Bia'];
  const mk=(c,name,p)=>({c,name,p,f:p?p.f%4:Math.floor(rand(0,4)),m:pool[c],in:{s:0,b:0,d:0},x:0,z:0,h:0,v:0,st:0,i:0,lat:0,lap:0,rank:1,dr:0,ch:0,turbo:0,spin:0,safe:0,small:0,shield:0,item:null,roll:0,use:false,done:0,tl:rand(-5,5),tn:0,ui:0,sk:rand(-.02,.02),msg:'',mt:0,cx:0,cz:0,pd:0,y:0,vy:0,mo:0,vac:0,est:0,man:0,mt2:0,n:0,giro:0,ant:0,vid:3,fora:0,pts:0,nt:0,sn:0,lama:0,gan:null,atj:false,quer:false,atl:0});

  /* ---- objetos em jogo ---- */
  leve.on=true;const BAN=[...[0,1,2,3].flatMap(i=>{const a=i*H+.4,s1=Math.sin(a),c1=Math.cos(a);return[[tubo([s1*.15,1.15,c1*.15],[s1*.75,.8,c1*.75],.3,.27),0xffd23a],[tubo([s1*.75,.8,c1*.75],[s1*1.45,.2,c1*1.45],.27,.12),0xffd23a],[ball(.13,8,6),0x6b4a22,s1*1.5,.17,c1*1.5],[tubo([s1*.3,.8,c1*.3],[s1*1.1,.32,c1*1.1],.2,.12),0xfff3c0]]}),[limb(.34,.3,.7),0xffd23a,0,1.85,0],[tubo([0,1.9,0],[.12,2.45,0],.14,.1),0xe0b02a],[ball(.12,8,6),0x6b4a22,.13,2.5,0]];
  const MIS=[[limb(.5,.55,1.5),0xf4f6fa,0,0,-.75,-H,0,0],[cone(.58,1.3,16),0xe23b2e,0,0,1.55,H,0,0],[cyl(.585,.585,.2),0xe23b2e,0,0,.35,H,0,0],[cyl(.36,.46,.4),0x5a6270,0,0,-1.45,H,0,0],[ball(.17),0x5fb8ff,0,.5,.05],...[0,1,2,3].map(i=>[rb(.13,.95,.9,.05),0xe23b2e,Math.sin(i*H+.78)*.7,Math.cos(i*H+.78)*.7,-.95,0,0,-i*H-.78]),...chama(0,0,-1.75,1.5)];
  const BOM=[[ball(1,20,14),0x2b2f3a],[egg(.25,.16,.1),0x6a7284,-.4,.55,.65,0,-.4,.5],[cyl(.3,.32,.32),0x7a8496,0,1,0],[tubo([0,1.1,0],[.25,1.5,0],.08,.07),0xd8c49a],[tubo([.25,1.5,0],[.55,1.6,0],.07,.07),0xd8c49a],[ball(.22),glow(0xffb03a),.62,1.65,0],...[0,1,2,3,4].map(i=>[cone(.07,.35,5),glow(0xffe27a),.62+Math.cos(i*1.257)*.3,1.65+Math.sin(i*1.257)*.3,0,0,0,i*1.257-H])];
  const chG=(leve.on=false,mg(BAN)),roG=mg(MIS),boG=mg(BOM);
  // o que aparece na mão, na visão do volante
  const MAO={rojao:roG,trio:mg([-.62,0,.62].flatMap(x=>MIS.map(([g,c,a=0,b=0,d=0,...q])=>[g,c,a+x*1.6,b+(x?0:.9),d,...q]))),bomba:boG,queijo:chG,cafe:mg([[cyl(.5,.5,1.7,18),0x2f8fe8,0,0,0],[ball(.5),0x2f8fe8,0,.85,0],[cyl(.52,.52,.35,18),0xffffff,0,.1,0],[cyl(.18,.18,.5),cz,0,1.4,0],[rb(.6,.14,.2,.06),0xe23b2e,0,1.7,0],[cone(.3,.8),glow(0x5bd0ff),0,2.2,0]]),panela:mg([[egg(.95,1.15,.2),0x5bd0ff],[egg(.7,.88,.26),0xdff4ff],[egg(.45,.6,.3),0x2f8fe8]]),estrela:mg([[ball(.55),glow(0xffd23a)],...[0,1,2,3,4].map(i=>[cone(.42,1,4),glow(0xffd23a),Math.sin(i*1.257)*.75,Math.cos(i*1.257)*.75,0,0,0,-i*1.257])]),raio:mg([[rb(.45,1.2,.25,.06),glow(0xffd23a),.2,.6,0,0,0,-.35],[rb(1,.3,.25,.06),glow(0xffd23a),0,0,0,0,0,.2],[rb(.4,1.2,.25,.06),glow(0xffd23a),-.15,-.6,0,0,0,-.35]])};
  let obj=[],clock=0,cd=0,endAt=0,flash=0;
  const spawn=(t,g,o)=>{const m=out(new T.Mesh(g,VM));m.position.set(o.x,t==='rojao'?1.4:0,o.z);S.add(m);obj.push({t,m,age:0,...o})};
  const kill=o=>{o.dead=true;S.remove(o.m)};
  const tell=(k,t)=>{k.msg=t;k.mt=1.5},buzz=k=>{if(k.p){k.p.bz++;k.bat=.45}};
  function hit(k,t,src){
    if(k.safe>0||k.spin>0||k.est>0||k.fora)return;if(k.shield>0){k.shield=0;k.safe=1;if(k.p)sfx(500,250,.2,'triangle');return}
    k.mo=Math.max(0,k.mo-3);FX.emit(k.x,1.5,k.z,{n:12,cor:0xffd23a,esp:9,vida:.6,tam:.7,grav:18});if(k.p||src?.p)U.narra(BT&&k.vid>1?'kart.balao':/anana/.test(t)?'kart.banana':/íssil/.test(t)?'kart.missil':/omba/.test(t)?'kart.bomba':/trem/.test(t)?'kart.trem':'kart.bate',k);k.spin=1.1*TIPO[k.f].b;k.safe=2.6;k.v*=.25;k.turbo=0;k.dr=0;k.ch=0;buzz(k);if(t)tell(k,t);if(k.p)sfx(400,60,.6,'sawtooth');
    if(BT){k.vid--;festa=1.2;FX.emit(k.x,6,k.z,{n:16,cor:COL[k.c],esp:9,vida:.6,tam:.7,grav:8});if(src&&src!==k){src.pts++;if(src.p){tell(src,'Acertou '+k.name+'!');U.torcida(.35,1.1)}}
      if(k.vid<=0){k.fora=clock;k.item=null;k.roll=0;FX.emit(k.x,2,k.z,{n:34,cor:0xffa52e,esp:14,vida:.7,tam:2.4});sfx(170,30,.8,'sawtooth',.22);U.torcida(.8,2);marca(k);const v=karts.filter(q=>!q.fora);if(k.p){tell(k,'Você saiu!');k.mt=4}if(v.length>1)U.fala(k.name+' está fora! Restam '+v.length,false)}
      else if(k.vid===1&&k.p)tell(k,'Último balão!')}
  }
  function roulette(k){if(BT)return pick(['rojao','rojao','rojao','bomba','bomba','queijo','cafe','cafe','panela','trio','estrela','lama','choque','choque']);const f=karts.length>1?(k.rank-1)/(karts.length-1):.5;return pick(f<.25?['queijo','queijo','panela','cafe','bomba','choque','lama']:f<.7?['rojao','rojao','cafe','panela','queijo','bomba','trio','gancho','gancho','lama','choque']:['trio','cafe','estrela','raio','estrela','bomba','gancho','gancho','lama'])}
  function useItem(k){
    const t=k.item;if(!t||k.roll>0||k.spin>0||k.done)return;if(t==='trio'){k.n=k.n||3;if(--k.n<=0)k.item=null}else k.item=null;const sn=Math.sin(k.h),cs=Math.cos(k.h);
    if(t==='cafe'){k.turbo=1.7;sfx(200,900,.4,'sawtooth',.08)}
    if(t==='panela'){k.shield=9;sfx(300,600,.25,'triangle')}
    if(t==='queijo'){spawn(t,chG,{x:k.x-sn*4.5,z:k.z-cs*4.5,own:k});sfx(300,150,.15)}
    if(t==='estrela'){k.est=6;sfx(500,1500,.6,'triangle')}
    if(t==='bomba'){const f=30+Math.abs(k.v)*.9;spawn(t,boG,{x:k.x+sn*3,z:k.z+cs*3,y:3,vy:11,vx:sn*f,vz:cs*f,own:k});sfx(300,600,.2,'triangle')}
    if(t==='rojao'||t==='trio'){let tg=karts.find(q=>q.rank===k.rank-1&&!q.done);if(BT){let m=1e9;tg=null;for(const q of karts)if(q!==k&&!q.fora){const dx=q.x-k.x,dz=q.z-k.z,l=Math.hypot(dx,dz),f=(dx*sn+dz*cs)/l;if(f>.2&&l*(2-f)<m){m=l*(2-f);tg=q}}}spawn('rojao',roG,{x:k.x+sn*4,z:k.z+cs*4,h:k.h,i:k.i,own:k,tg});if(tg){tell(tg,'Míssil atrás de você!');buzz(tg)}sfx(900,200,.5,'sawtooth',.08)}
    if(t==='lama'){let l=karts.filter(q=>q!==k&&!q.fora&&!q.done&&(BT||q.rank<k.rank));if(!l.length)l=karts.filter(q=>q!==k&&!q.fora&&!q.done);for(const q of l){if(q.shield>0){q.shield=0;continue}q.lama=5.5;tell(q,'Lama! Sacuda para limpar');buzz(q)}sfx(180,60,.5,'sawtooth',.14);U.hiss(.4,.25,600);if(k.p)tell(k,'Lama em todo mundo!')}
    if(t==='choque'){sfx(1400,90,.6,'square',.1);k.cho=.5;FX.emit(k.x,1.5,k.z,{n:40,cor:0x5be6ff,esp:22,vida:.45,tam:.9});for(const q of karts)if(q!==k&&!q.fora&&(q.x-k.x)**2+(q.z-k.z)**2<380)hit(q,'Choque!',k)}
    if(t==='gancho'){const q=karts.filter(q=>q!==k&&!q.fora&&!q.done&&q.rank<k.rank&&Math.hypot(q.x-k.x,q.z-k.z)<95).sort((a,b)=>b.rank-a.rank)[0];if(q){k.gan={q,t:2.2};tell(q,'Você foi fisgado!');buzz(q);sfx(300,1600,.3,'triangle')}else{k.turbo=1.4;sfx(200,900,.4,'sawtooth',.08)}}
    if(t==='raio'){flash=1;for(const q of karts)if(q!==k&&!q.done&&!q.est){if(q.shield>0)q.shield=0;else{q.small=3.5;q.turbo=0;tell(q,'Raio!');buzz(q)}}sfx(1200,80,.7)}
  }
  // gancho: puxa o kart até quem está na frente, e rouba o item dele
  function puxa(k,dt){const{q}=k.gan,l=Math.hypot(q.x-k.x,q.z-k.z);k.gan.t-=dt;if(k.gan.t<=0||q.fora||q.done||k.spin>0){k.gan=null;return}k.turbo=Math.max(k.turbo,.25);k.v=Math.min(74,k.v+70*dt);q.v*=Math.exp(-.35*dt);if(l<6){k.gan=null;k.turbo=1.1;if(q.item&&!k.item){k.item=q.item;k.n=q.n;q.item=null;if(k.p)tell(k,'Roubou o item!');if(q.p)tell(q,'Roubaram seu item!')}else if(k.p)tell(k,'Passou voando!')}}
  function ai(k,dt){
    if(BT){k.tn-=dt;if(k.tn<0||!k.alvo||k.alvo.fora||k.alvo.t>0){k.tn=rand(1,2.4);const viv=karts.filter(q=>q!==k&&!q.fora),perto=l=>l.sort((a,b)=>Math.hypot(a.x-k.x,a.z-k.z)-Math.hypot(b.x-k.x,b.z-k.z));k.alvo=k.item||k.est>0?(perto(viv)[Math.random()<.7?0:1]||viv[0]):perto(boxes.filter(b=>b.t<=0))[Math.floor(rand(0,3))]||viv[0]}
      const a=k.alvo||{x:0,z:0};let dx=a.x-k.x,dz=a.z-k.z,l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;for(const[x,z,q]of OBS){const ox=k.x-x,oz=k.z-z,e=Math.hypot(ox,oz)||1,w=Math.max(0,1-(e-q-2)/11);dx+=ox/e*w*1.8+oz/e*w*.9;dz+=oz/e*w*1.8-ox/e*w*.9}const R0=Math.hypot(k.x,k.z),w=Math.max(0,(R0-RA+14)/11);dx-=k.x/R0*w*2;dz-=k.z/R0*w*2;
      let d=Math.atan2(dx,dz)-k.h;d=Math.atan2(Math.sin(d),Math.cos(d));k.in={s:clamp(-d*2.2,-1,1),b:Math.abs(d)>2.3&&k.v>16,d:false};if(k.item){k.ui-=dt;if(k.ui<0&&(k.item==='queijo'||k.item==='panela'||k.item==='estrela'||k.item==='cafe'||Math.abs(d)<.35&&l<46)){k.ui=rand(.7,2.2)/[.7,1,1.4][U.level];k.use=true}}return}
    k.tn-=dt;if(k.tn<0){k.tn=rand(1.5,4);k.tl=rand(-7.500,7.500)}
    let[tx,tz]=at(k.i+7+Math.abs(k.v)*.06,k.tl);if(DEF.atalho){const[a,b]=DEF.atalho,o=k.i-a;if(o<-12||k.i>b)k.sorte=undefined;else if(k.sorte===undefined)k.sorte=Math.random()<[.1,.25,.45][U.level];if(k.atj||k.sorte&&o>-9){const[l,j]=k.atj?[0,k.atl]:nearA(k.x,k.z),p=ATQ[Math.min(60,j+6)];if(j<55&&l<9){tx=p.x;tz=p.z}}}let d=Math.atan2(tx-k.x,tz-k.z)-k.h;d=Math.atan2(Math.sin(d),Math.cos(d));
    const to=(X-k.i+N)%N;
    k.in={s:clamp(-d*2.4,-1,1),b:to<11&&to>1&&crossing(38,8)&&k.v>0,d:false};if(k.in.b&&k.v<2){k.v=0}
    if(k.item&&!k.done){k.ui-=dt;if(k.ui<0){k.ui=rand(1,5);k.use=true}}
  }
  function place(k,i,l){[k.x,k.z,k.h]=at(i,l);k.i=((i%N)+N)%N;k.v=0}
  function drive(k,dt){
    const bot=!k.p||k.done||(k.p.id!=='kb'&&!k.p.conn);if(bot)ai(k,dt);else k.in={s:k.p.inp.s,b:k.p.inp.h[0],d:k.p.inp.h[2]};
    if(k.use){k.use=false;if(k.y>.6){if(!k.man){k.man=1;k.giro=1;if(k.p)sfx(500,1100,.25,'triangle')}}else useItem(k)}
    if(bot&&k.y>1&&!k.man&&Math.random()<dt*2){k.man=1;k.giro=1}k.giro=Math.max(0,k.giro-dt*1.8);k.est=Math.max(0,k.est-dt);
    for(const t of['turbo','safe','small','shield','mt','pd','sn','lama'])k[t]=Math.max(0,k[t]-dt);
    if(k.roll>0){k.roll-=dt;if(k.roll<=0){k.item=roulette(k);k.n=0;if(k.p)sfx(700,1000,.12)}}
    const{s,b,d}=k.in;
    if(k.spin>0){k.spin-=dt;k.v*=1-1.5*dt}
    else{
      const ag=k.y>0?0:gelo.some(q=>(q.x-k.x)**2+(q.z-k.z)**2<q.r*q.r)?1.7:agua();k.st+=(s-k.st)*(1-Math.exp(-dt*(k.p?.id==='kb'?9:28)/(1+ag*1.6)));
      if(!k.dr&&d&&k.y<=0&&Math.abs(k.st)>.22&&k.v>22){k.dr=Math.sign(k.st);k.ch=0}
      if(k.dr){if(!d||k.v<16||b){if(k.v>=16&&!b&&k.ch>.7){k.turbo=Math.max(k.turbo,k.ch>1.7?1.3:.65);if(k.p)sfx(250,700,.25,'sawtooth',.07)}k.dr=0;k.ch=0}else{k.ch+=dt*(.7+.5*Math.max(0,k.st*k.dr))*(1+ag*.35);nitro(k,dt*.15*(1+ag*.4))}}
      const grass=!BT&&Math.abs(k.lat)>W+1.5;let max=b?-9:k.sn>0?70:k.turbo>0?60:grass&&!k.est?17:(k.est>0?52:41)*(1+k.mo*.008)*TIPO[k.f].v;
      if(k.small>0)max*=.62;
      if(bot&&!b&&!k.done&&!BT){const best=Math.max(...humans.map(q=>q.lap*N+q.i)),g=k.lap*N+k.i-best;max*=[.86,.945,.995][U.level]+k.sk-clamp(g/900,-.07,.08)}
      if(k.done)max*=.7;if(BT&&max>0&&k.turbo<=0)max*=.86;
      k.v+=clamp(max-k.v,-(b?65:grass?45:25)*dt,(k.turbo>0?80:19*TIPO[k.f].a)*dt);
      const tr=k.y>0?k.st*.35:k.dr?k.dr*1.05+k.st*.75:k.st*1.4;k.h-=tr*(1-Math.min(.45,ag*.2))*TIPO[k.f].c*clamp(k.v/18,-1,1)*dt;
    }
    const mv=k.h+(k.dr?k.dr*.16:0);k.x+=Math.sin(mv)*k.v*dt;k.z+=Math.cos(mv)*k.v*dt;if(TK===1&&clima>0&&!BT){const w=Math.sin(clock*.6)*clima*3.4*dt;k.x+=D[k.i].z*w;k.z-=D[k.i].x*w}if(bot&&k.nt>=1&&Math.abs(k.st)<.3&&Math.random()<dt*.6)soltaNitro(k);if(k.gan)puxa(k,dt);if(k.y<1.6)for(const q of quebra)if(!q.solto&&(q.x-k.x)**2+(q.z-k.z)**2<4.6)bateSolto(k,q);
    // pulo nas rampas, vácuo e moedas
    if(k.y<=0&&k.v>14)for(const q of ramps){const dx=k.x-q.x,dz=k.z-q.z,f=dx*Math.sin(q.h)+dz*Math.cos(q.h),l=dx*Math.cos(q.h)-dz*Math.sin(q.h);if(Math.abs(l)<5.4&&f>-4&&f<6&&Math.cos(k.h-q.h)>.3){k.y=.7;k.vy=8+k.v*.17;k.man=0;k.dr=0;k.ch=0;if(k.p)sfx(200,700,.3,'triangle')}}
    if(k.y>0){k.vy-=(U.regra==='lua'?10:26)*dt;k.y+=k.vy*dt;if(k.y<=0){k.y=0;FX.emit(k.x,.4,k.z,{n:10,cor:0xf0e6d0,esp:5,vida:.5,tam:1.4,cresce:2});if(k.man&&k.giro<=0){k.turbo=Math.max(k.turbo,1);nitro(k,.3);if(k.p){tell(k,'Boa manobra!');U.torcida(.25,.9);sfx(300,900,.3,'sawtooth',.07)}}k.man=0}}
    {let v=false;if(k.v>26&&k.turbo<=0&&k.y<=0)for(const q of karts)if(q!==k){const dx=q.x-k.x,dz=q.z-k.z,d=Math.hypot(dx,dz);if(d>4&&d<17&&(dx*Math.sin(k.h)+dz*Math.cos(k.h))/d>.975){v=true;break}}k.vac=v?k.vac+dt:0;if(k.vac>1.1){k.vac=0;k.turbo=.8;nitro(k,.18);if(k.p){tell(k,'Vácuo!');sfx(300,800,.25,'sawtooth',.06)}}}
    if(k.y<2)for(const q of coins)if(q.t<=0&&(q.x-k.x)**2+(q.z-k.z)**2<6){q.t=8;nitro(k,.05);if(k.mo<10)k.mo++;if(k.p)sfx(900,1400,.1,'triangle',.1)}
    for(const q of mov)if(k.y<2&&(q.x-k.x)**2+(q.z-k.z)**2<12)hit(k,{1:'Pedra!',2:'Olha o táxi!',4:'Bola de neve!',5:'Rocha quente!',0:'Olha a tora!'}[TK]);
    if(BT){for(const[x,z,q]of OBS){const dx=k.x-x,dz=k.z-z,l=Math.hypot(dx,dz)||1,m=q+1.8;if(l<m){k.x=x+dx/l*m;k.z=z+dz/l*m;const f=(Math.sin(k.h)*dx+Math.cos(k.h)*dz)/l;if(f<-.3&&k.v>0)k.v*=Math.exp(f*7*dt)}}
      const l=Math.hypot(k.x,k.z);if(l>RA-2){k.x*=(RA-2)/l;k.z*=(RA-2)/l;const f=(Math.sin(k.h)*k.x+Math.cos(k.h)*k.z)/l;if(f>.3)k.v*=Math.exp(-f*6*dt);let d=Math.atan2(-k.x,-k.z)-k.h;d=Math.atan2(Math.sin(d),Math.cos(d));k.h+=clamp(d,-1.6*dt,1.6*dt)}k.lat=0;k.i=0;
      for(const q of pads)if(k.pd<=0&&k.y<=0&&Math.hypot(q.x-k.x,q.z-k.z)<4){k.turbo=Math.max(k.turbo,.9);k.pd=1;if(k.p)sfx(300,800,.25,'sawtooth',.07)}
      for(const q of boxes)if(q.t<=0&&(q.x-k.x)**2+(q.z-k.z)**2<9){q.t=5;if(!k.item&&k.roll<=0){k.roll=.8;k.ui=rand(.6,1.6);if(k.p)sfx(400,800,.15)}}return}
    // atalho: dentro dele o progresso anda junto
    if(DEF.atalho){const[a,b]=DEF.atalho,[l,j]=nearA(k.x,k.z);if(!k.atj&&l<5.5&&j>4&&j<20&&k.i>a-12&&k.i<b&&Math.abs(k.lat)>W-1){k.atj=true;if(k.p){tell(k,'Atalho secreto!');U.narra('kart.atalho',k);sfx(600,1500,.4,'triangle')}}
      if(k.atj){if(l>13||j>=57||j<2){k.atj=false}else{k.atl=j;k.i=Math.round(a+(b-a)*j/60);k.lat=l<6?0:W+3;return resto(k)}}}
    // posição na pista: só procura perto, então cortar caminho não conta
    let m=1e9,j=k.i;for(let o=-9;o<10;o++){const n=(k.i+o+N)%N,q=(P[n].x-k.x)**2+(P[n].z-k.z)**2;if(q<m){m=q;j=n}}
    if(j-k.i<-N/2){k.lap++;if(k.lap>1&&k.lap<=LAPS&&k.p){tell(k,k.lap===LAPS?'Última volta!':'Volta '+k.lap);if(k.lap===LAPS)U.fala('Última volta!',false);sfx(600,900,.2)}}else if(j-k.i>N/2)k.lap--;
    k.i=j;k.lat=(k.x-P[j].x)*D[j].z-(k.z-P[j].z)*D[j].x;
    if(m>38*38){place(k,j,0);k.safe=2}
    const LL=W+(NE?7:NV?6.5:DU||VU?4.6:MA?4.2:0);if(UL&&Math.abs(k.lat)>LL){const f=k.lat-Math.sign(k.lat)*LL;k.x-=D[j].z*f;k.z+=D[j].x*f;k.lat-=f;const a=Math.atan2(D[j].x,D[j].z)-k.h;k.h+=clamp(Math.atan2(Math.sin(a),Math.cos(a)),-2.4*dt,2.4*dt);k.v*=Math.exp(-1.6*dt)}
    if((NV||DU)&&Math.abs(k.lat)>W+6-(DU?1.2:0)){const f=k.lat-Math.sign(k.lat)*(W+6);k.x-=D[j].z*f;k.z+=D[j].x*f;k.lat-=f;const a=Math.atan2(D[j].x,D[j].z)-k.h;k.h+=clamp(Math.atan2(Math.sin(a),Math.cos(a)),-2.4*dt,2.4*dt);k.v*=Math.exp(-1.6*dt)}
    resto(k)}
  function resto(k){
    if(k.lap>LAPS&&!k.done){k.done=clock;k.item=null;k.roll=0;if(k.p&&!clip)marca(k);if(k.p){U.torcida(k.rank===1?1:.6,2.4);U.fala(k.name+' chegou em '+k.rank+'º lugar!');tell(k,k.rank+'º lugar!');k.mt=4;buzz(k);sfx(500,1200,.6,'triangle')}}
    for(const q of pads)if(k.pd<=0&&k.y<=0&&Math.hypot(q.x-k.x,q.z-k.z)<4){k.turbo=Math.max(k.turbo,.9);k.pd=1;if(k.p)sfx(300,800,.25,'sawtooth',.07)}
    for(const q of boxes)if(q.t<=0&&(q.x-k.x)**2+(q.z-k.z)**2<9){q.t=4;if(!k.item&&k.roll<=0&&!k.done){k.roll=1;k.ui=rand(1.5,4);if(k.p)sfx(400,800,.15)}}
    if(Math.abs(k.z-TZ)<3.8&&k.x<TX1&&comTrem&&k.y<3&&train.some(w=>w.visible&&Math.abs(w.position.x-k.x)<6)){hit(k,'O trem passou!');k.z=TZ+(k.z<TZ?-5:5);k.v=0}
  }
  function step(dt){
    tt+=dt;if(tt>PER)tt=0;train.forEach((w,i)=>{const x=TX0+tt*TS-i*10.500;w.position.set(x,0,TZ);w.visible=x>TX0&&x<TX1+4});
    const warn=crossing(75,12);lamps.forEach((l,i)=>l.visible=warn&&(Math.floor(tt*4)+i)%2===0);
    mov.forEach(q=>{q.f+=dt;const c=q.f%6,l=Math.floor(q.f/6)%2?-1:1,s=l*(-20+c/6*40),[x,z,h]=at(q.i,s);q.x=x;q.z=z;q.m.position.set(x,TK!==2?2.2:0,z);if(TK!==2)q.m.rotation.set(0,h,-l*q.f*3);else q.m.rotation.y=h+l*H});
    for(const q of coins){q.t-=dt;q.m.visible=q.t<=0;q.m.rotation.y+=dt*3}
    FX.step(dt);soltos(dt);for(const b of boxes){b.t-=dt;b.m.visible=b.t<=0;b.m.rotation.y+=dt*1.5}
    if(U.state==='count'){const o=Math.ceil(cd);cd-=dt;const n=Math.ceil(cd);if(n!==o)n>0?sfx(440,430,.2):sfx(880,870,.5);U.big(cd>0?n:'Vai!');if(cd<=0){U.state='race';for(const k of karts){const p=k.p?performance.now()-k.ant<450:Math.random()<.25+U.level*.2;if(p){k.turbo=1.1;if(k.p){tell(k,'Largada perfeita!');setTimeout(()=>U.narra('kart.perfeita',k),1500)}}}setTimeout(()=>U.big(''),700)}return}
    if(U.state!=='race')return;if(rep)return;clock+=dt;festa=Math.max(0,festa-dt);
    for(const k of karts){if(k.cho>0)k.cho-=dt;if(!k.fora)drive(k,dt)}temporal(dt);grava();
    for(let a=0;a<karts.length;a++)for(let b=a+1;b<karts.length;b++){const p=karts[a],q=karts[b];if(p.fora||q.fora)continue;const dx=q.x-p.x,dz=q.z-p.z,l_=Math.hypot(dx,dz)||.01,d=UL?l_/(1+.85*((dx*Math.sin(p.h)+dz*Math.cos(p.h))/l_)**2):l_;if(d<2.9&&Math.abs(p.y-q.y)<2){if(p.est>0&&!q.est)hit(q,'Atropelado!',p);if(q.est>0&&!p.est)hit(p,'Atropelado!',q);if(BT){const f=(p.x===q.x)?0:1;if(p.turbo>.1&&q.turbo<=0&&p.v>44&&f)hit(q,'Trombada!',p);else if(q.turbo>.1&&p.turbo<=0&&q.v>44&&f)hit(p,'Trombada!',q)}const o=(2.9-d)/d,w=p.f===q.f?.5:p.f===3?.2:q.f===3?.8:.5;p.x-=dx*o*w;p.z-=dz*o*w;q.x+=dx*o*(1-w);q.z+=dz*o*(1-w);const f=Math.sin(p.h)*dx+Math.cos(p.h)*dz>0?1:-1;p.v-=f*6*dt;q.v+=f*6*dt}}
    for(const o of obj){
      o.age+=dt;
      if(o.t==='rojao'){
        const g=o.tg,close=g&&Math.hypot(g.x-o.x,g.z-o.z)<24;let tx,tz;if(close||BT&&g){tx=g.x;tz=g.z}else if(BT){tx=o.x+Math.sin(o.h)*9;tz=o.z+Math.cos(o.h)*9}else[tx,tz]=at(o.i+6,0);
        {let d=Math.atan2(tx-o.x,tz-o.z)-o.h;d=Math.atan2(Math.sin(d),Math.cos(d));o.h+=BT?clamp(d,-2.4*dt,2.4*dt):d}if(BT&&(Math.hypot(o.x,o.z)>RA||OBS.some(([x,z,q])=>Math.hypot(o.x-x,o.z-z)<q)||o.age>3.5)){FX.emit(o.x,1.5,o.z,{n:12,cor:0xffa52e,esp:8,vida:.4,tam:1.4});kill(o);continue}o.x+=Math.sin(o.h)*78*dt;o.z+=Math.cos(o.h)*78*dt;
        let m=1e9,j=o.i;for(let e=-3;e<12;e++){const n=(o.i+e+N)%N,q=(P[n].x-o.x)**2+(P[n].z-o.z)**2;if(q<m){m=q;j=n}}o.i=j;o.m.position.set(o.x,1.4,o.z);o.m.rotation.y=o.h;if(o.age>8)kill(o)}
      if(o.t==='bomba'){o.vy-=26*dt;o.y+=o.vy*dt;o.x+=o.vx*dt;o.z+=o.vz*dt;o.m.position.set(o.x,o.y,o.z);o.m.rotation.x+=dt*7;if(o.y<.9||o.age>.15&&karts.some(k=>k!==o.own&&(k.x-o.x)**2+(k.z-o.z)**2<8&&Math.abs(k.y+1-o.y)<3)){kill(o);sfx(160,30,.7,'sawtooth',.2);FX.emit(o.x,2,o.z,{n:26,cor:0xffa52e,esp:14,vida:.5,tam:3});FX.emit(o.x,2,o.z,{n:14,cor:0x5a5560,esp:7,vida:.9,tam:3,cresce:2});for(const k of karts)if((k.x-o.x)**2+(k.z-o.z)**2<(o.own?.f===2?150:90))hit(k,'Bomba!',o.own)}continue}
      if(o.t==='rojao'&&Math.random()<dt*40)FX.emit(o.x-Math.sin(o.h)*2,1.4,o.z-Math.cos(o.h)*2,{cor:0xf2f2f2,esp:1,vida:.5,tam:1,cresce:1.5,alfa:.8});
      if(o.dead)continue;
      for(const k of karts)if(!k.fora&&(k!==o.own||(o.t==='queijo'&&o.age>1))&&k.y<1.8&&(k.x-o.x)**2+(k.z-o.z)**2<7){hit(k,o.t==='rojao'?'Míssil!':'Escorregou na banana!',o.own);kill(o);break}
    }
    obj=obj.filter(o=>!o.dead);
    if(BT){[...karts].sort((a,b)=>(a.fora?a.fora:1e9)<(b.fora?b.fora:1e9)?1:(a.fora||1e9)>(b.fora||1e9)?-1:b.vid-a.vid||b.pts-a.pts).forEach((k,i)=>k.rank=i+1);const v=karts.filter(k=>!k.fora);if(!endAt&&(v.length<2||clock>150||humans.every(k=>k.fora)&&!BTsolo()))endAt=clock+2;if(endAt&&clock>=endAt)fecha();return}
    [...karts].sort((a,b)=>(b.fora||1e9)-(a.fora||1e9)||(a.done||1e9)-(b.done||1e9)||(b.lap*N+b.i)-(a.lap*N+a.i)).forEach((k,i)=>{k.rank=i+1;if(i===0&&!k.done&&clock>7&&lid!==k){lid!==null&&k.p&&U.narra('kart.lider',k);lid=k}});{const a=karts.find(k=>k.rank===1),b=karts.find(k=>k.rank===2);if(a&&b&&(a.p||b.p)&&!a.done&&a.lap===LAPS&&Math.hypot(a.x-b.x,a.z-b.z)<9)U.narra('kart.colado')}
    if(ELI){if(endAt&&clock>=endAt)fecha();return}if(!endAt&&humans.every(k=>k.done))endAt=clock+3.5;
    if(!endAt&&humans.some(k=>k.done))endAt=clock+45;
    if(endAt&&humans.every(k=>k.done))endAt=Math.min(endAt,clock+3.5);
    if(endAt&&clock>=endAt)fecha();
  }
  let lid=null;const BTsolo=()=>false;

  /* ---- replay: guarda os últimos segundos e repete em câmera lenta ---- */
  let fita=[],clip=null,rep=null,gT=0;
  function grava(){if(clock-gT<.03)return;gT=clock;fita.push({t:clock,k:karts.map(k=>[k.x,k.y,k.z,k.h-(k.dr?k.dr*.42:0)+(k.spin>0?k.spin*11.4:0)+(k.giro>0?(1-k.giro)*6.283:0),k.st,k.turbo>0?1:0,k.fora?0:1,k.v,k.vid])});const v=clip&&!clip.ok?clip.t-2.6:clock-3.2;while(fita.length&&fita[0].t<v)fita.shift();if(clip&&!clip.ok&&clock>clip.t+1.3){clip.ok=true;clip.f=fita.slice()}}
  function marca(k){if(BT||!clip)clip={k,t:clock,ok:false}}
  function fecha(){if(rep)return;if(clip&&!clip.ok){clip.ok=true;clip.f=fita.slice()}if(!clip||clip.f.length<20)return finish();rep={t:0,d:clip.f[clip.f.length-1].t-clip.f[0].t};$('hud').replaceChildren();U.big('');$('map').hidden=true;document.body.classList.add('replay');obj.forEach(kill);obj=[];U.fala(BT?'Olha o lance de novo!':'Olha essa chegada de novo!')}
  function fimRep(){rep=null;clip=null;document.body.classList.remove('replay');finish()}
  function passaRep(dt){
    const f=clip.f,ti=clip.t-f[0].t,q=rep.t-ti;rep.t+=dt*(Math.abs(q)<.55?.28:.75);if(rep.t>=rep.d)return fimRep();
    let i=f.findIndex(o=>o.t-f[0].t>rep.t);if(i<1)i=i<0?f.length-1:1;const a=f[i-1],b=f[i],u=clamp((rep.t-(a.t-f[0].t))/(b.t-a.t||1),0,1);
    karts.forEach((k,n)=>{const A=a.k[n],B=b.k[n];let d=B[3]-A[3];d=Math.atan2(Math.sin(d),Math.cos(d));k.x=A[0]+(B[0]-A[0])*u;k.y=A[1]+(B[1]-A[1])*u;k.z=A[2]+(B[2]-A[2])*u;k.h=A[3]+d*u;k.dr=k.spin=k.giro=0;k.st=B[4];k.turbo=B[5]*.1;k.v=B[7];k.m.g.visible=!!A[6];k.vid=A[8]});
  }

  /* ---- começo e fim ---- */
  const V=n=>n<2?[[0,0,1,1]]:n===2?[[0,0,.5,1],[.5,0,.5,1]]:[[0,0,.5,.5],[.5,0,.5,.5],[0,.5,.5,.5],[.5,.5,.5,.5]].slice(0,n);
  function begin(players){ELI=!BT&&!U.noite&&ME.on2===1;eliT=22;LAPS=ELI?99:U.noite?2:3;clima=0;climaOn=false;met.forEach(m=>S.remove(m.g));met=[];quebra.forEach(q=>{Object.assign(q,{x:q.x0,y:.1,z:q.z0,rx:0,rz:0,solto:0});q.m.position.set(q.x,.1,q.z);q.m.rotation.set(0,q.ry,0)});rep=clip=null;fita=[];gT=0;festa=0;document.body.classList.remove('replay');
    obj.forEach(kill);obj=[];pool.forEach(m=>m.g.visible=false);
    const hu=players.map(p=>p.k=mk(p.c,nameOf(p),p)),fr=COL.map((_,i)=>i).filter(i=>!players.some(p=>p.c===i));
    karts=[...fr.slice(0,TOTAL-hu.length).map((c,i)=>mk(c,BOT[c],null)),...hu];humans=hu;
    karts.forEach((k,i)=>{if(BT){place(k,i*N/TOTAL+25,0);k.h=Math.atan2(-k.x,-k.z)+.9;k.i=0}else place(k,N-3-(i>>1)*3,i%2?4.5:-4.5);k.rank=i+1;k.m.veste(k.f,k.p?.av);k.m.g.visible=true;k.cx=k.x-Math.sin(k.h)*10;k.cz=k.z-Math.cos(k.h)*10});
    boxes.forEach(b=>b.t=0);clock=0;endAt=0;cd=3.6;tt=2;U.state='count';
    $('hud').replaceChildren(...hu.map((k,i)=>{const[x,y,w,h]=V(hu.length)[i],e=document.createElement('div');e.className='v'+(hu.length>1?' m':'');e.style.cssText=`left:${x*100}%;top:${y*100}%;width:${w*100}%;height:${h*100}%`;
      e.innerHTML='<div class="pos"></div><div class="who"><i></i><span></span></div><div class="it"></div><div class="inf"><b></b><span></span></div><div class="say"></div><div class="moe"></div><div class="nit"><i></i><b>NITRO</b></div><div class="lam"></div>';e.querySelector('i').style.background=COL[k.c];e.querySelector('.who span').textContent=k.name;
      k.el=['.pos','.it','.inf b','.inf span','.say','.moe','.nit','.lam'].map(s=>e.querySelector(s));return e}));
    layout();
  }
  const fmt=t=>`${Math.floor(t/60)}:${(t%60).toFixed(1).padStart(4,'0').replace('.',',')}`;
  const manchas=()=>{let t='';for(let c=0;c<7;c++){const X=Math.random()*100,Y=Math.random()*90;for(let i=0;i<9;i++){const x=X+(Math.random()-.5)*(i<3?10:34),y=Y+(Math.random()-.5)*(i<3?12:40),q=i<3?9+Math.random()*9:1+Math.random()*3.5;t+=`<i style="left:${x-q/2}%;top:${y-q/2}%;width:${q}%;height:${q*1.3}%;border-radius:${[0,0,0,0].map(()=>30+Math.random()*50+'%').join(' ')}"></i>`}}return t};
  function finish(){
    const cp=PAI.copa;if(cp){const pt=[10,8,6,4,3,2],l=[...karts].sort((a,b)=>a.rank-b.rank);l.forEach((k,i)=>{const q=cp.p[k.c]||(cp.p[k.c]={t:0});q.g=pt[i]||0;q.t+=q.g;q.name=k.name;q.me=!!k.p});cp.i++;cp.fim=cp.i>=cp.n;const t=Object.entries(cp.p).map(([c,q])=>({c:+c,...q})).sort((a,b)=>b.t-a.t);
      U.finish(cp.fim?t[0].name+' é o campeão da Copa!':l[0].name+` venceu a etapa ${cp.i} de ${cp.n}`,t.map(q=>({c:q.c,name:q.name,val:`+${q.g} · ${q.t} pontos`,me:q.me})));$('again').textContent=cp.fim?'Nova copa':'Próxima corrida';return}$('again').textContent='Jogar de novo';
    const o=[...karts].sort((a,b)=>a.rank-b.rank);
    U.finish(o[0].name+' venceu!',o.map(k=>({c:k.c,name:k.name,val:BT?(k.fora?'fora aos '+fmt(k.fora):k.vid+(k.vid===1?' balão':' balões'))+' · '+k.pts+(k.pts===1?' acerto':' acertos'):ELI?(k.fora?'saiu aos '+fmt(k.fora):'sobreviveu!'):k.done?fmt(k.done):'–',me:!!k.p})));
  }

  /* ---- desenho ---- */
  const cam=new T.PerspectiveCamera(65,1,.5,900),mc=$('map').getContext('2d');
  const CK=[0,1,2,3].map(()=>{const g=new T.Group(),q=(m)=>out(new T.Mesh(m||roG,VM),U.FINA),capo=q(),pn=[-1,1].map(d=>{const a=new T.Group(),b=q(RODA[0].g);a.add(b);g.add(a);return{a,b,d}});
    const vol=new T.Group();vol.add(q(mg([[anel(.36,.05),esc],[rb(.62,.07,.05,.02),cz,0,.02,0],[rb(.07,.34,.05,.02),cz,0,-.17,0],[cyl(.12,.12,.07,16),0xc9402e,0,.02,.02,H,0,0]])));vol.position.set(0,-.5,-.98);vol.rotation.x=-.35;
    const mao=d=>mg([[rb(.17,.19,.17,.08),luv,0,0,.02],...[0,1,2,3].map(i=>[limb(.036,.034,.08,8),luv,d*-.05,.075-i*.05,.09,H*.9,0,0]),[tubo([d*.03,-.03,.07],[d*.06,-.08,.14],.088,.1),0x5a3a22],[tubo([d*.07,-.1,.17],[d*.42,-.62,.95],.1,.16),0xf4f6fa]]);
    const me=q(mao(-1)),md=q(mao(1)),it=new T.Group(),im=q();it.add(im);me.position.set(-.36,.03,.03);vol.add(me);g.add(capo,vol,md,it);g.scale.setScalar(2.4);g.visible=false;cam.add(g);return{g,capo,pn,vol,me,md,it,im,id:'',i:null}});S.add(cam);
  const capoG={},capo=(c,f)=>capoG[c+'-'+f]||(capoG[c+'-'+f]=mg([
    [[rb(1.15,.3,1.1,.14),COL[c],0,-1.02,-1.75,.12,0,0],[rb(1.9,.26,.5,.12),COL[c],0,-1.12,-2.35],[cyl(.2,.2,.04,18),0xffffff,0,-.86,-1.95,.12,0,0],[rb(.05,.02,.24,.01),0x16181f,0,-.835,-1.95,.12,0,0]],
    [[rb(.8,.3,1.4,.14),COL[c],0,-1.02,-1.8,.08,0,0],[cone(.26,1.1,14),c===2?0x2f66d8:0xe03a2e,0,-1.05,-2.9,-H,0,0],[rb(2.1,.06,.4,.03),c===2?0x2f66d8:0xe03a2e,0,-1.22,-3]],
    [[rb(1.2,.4,1.1,.12),COL[c],0,-1.05,-1.75,.1,0,0],[rb(1.9,.2,.25,.06),0xd9a02a,0,-1.1,-2.35],...[-.8,-.4,0,.4,.8].map(x=>[cone(.1,.4),0xd4d9e2,x,-1.05,-2.6,-H,0,0])],
    [[rb(1.5,.45,1.2,.12),COL[c],0,-.98,-1.75],[rb(1.7,.07,.07,.03),esc,0,-.72,-1.2],[rb(1.9,.2,.25,.06),0x5a6270,0,-1.1,-2.45],...[-1,1].map(d=>[cyl(.12,.12,.12),0x9aa3b2,d*.72,-.8,-2.3,H,0,0])]][f].concat([[rb(1.5,.22,.34,.1),esc,0,-.86,-1.12]])));
  function cabine(k,i,now){const q=CK[i],id=k.c+'-'+k.f;if(q.id!==id){q.id=id;q.capo.geometry=q.capo.out.geometry=capo(k.c,k.f);for(const p of q.pn){p.b.geometry=p.b.out.geometry=RODA[k.f].g;p.b.scale.setScalar(.42);p.a.position.set(p.d*(k.f===3?1.12:1.02),-1.05,-2.1)}}
    for(const p of q.pn){p.a.rotation.y=-k.st*.5;p.b.rotation.x=-k.v*now/900%6.283}
    const t=k.roll>0?null:k.item,tem=!!t,nt=k.turbo>0;q.vol.rotation.z=-k.st*1.1;q.it.visible=tem;
    if(tem){if(q.i!==t){q.i=t;q.im.geometry=q.im.out.geometry=MAO[t]}const m=t==='rojao'||t==='trio';q.im.scale.setScalar(t==='trio'?.13:m?.2:.17);q.im.rotation.set(m?.12:t==='queijo'?.25:0,m?Math.PI+.22:t==='queijo'?.5:0,0);q.it.position.set(.62,-.3+Math.sin(now/260)*.012,-1.08);q.md.position.set(.66,t==='queijo'?-.36:-.47,-1.02);q.md.rotation.set(0,0,0)}
    else{const a=-k.st*1.1;q.md.position.set(Math.cos(a)*.36,-.47+Math.sin(a)*.36,-.95);q.md.rotation.set(0,0,a)}
    q.g.position.set(nt?rand(-.02,.02):0,Math.sin(now/45)*.006+(nt?rand(-.02,.02):0),0);return q}
  const xs=BT?[-RA,RA]:P.map(p=>p.x),zs=BT?[-RA,RA]:P.map(p=>p.z),x0=Math.min(...xs),z0=Math.min(...zs),ms=300/Math.max(Math.max(...xs)-x0,Math.max(...zs)-z0),MX=x=>340-(20+(x-x0)*ms),MZ=z=>340-(20+(z-z0)*ms);
  const path=new Path2D();P.forEach((p,i)=>i?path.lineTo(MX(p.x),MZ(p.z)):path.moveTo(MX(p.x),MZ(p.z)));path.closePath();if(BT){path.moveTo(MX(RA),MZ(0));for(let i=1;i<=40;i++)path.lineTo(MX(Math.cos(i*.157)*RA),MZ(Math.sin(i*.157)*RA))}
  function layout(){
    const n=humans.length,m=$('map').style,s=Math.round(Math.min(innerWidth,innerHeight)*(n===3?.4:n>1?.22:.26));m.width=m.height=s+'px';
    [m.left,m.top]=n===3?[innerWidth*.75-s/2+'px',innerHeight*.75-s/2+'px']:n===4||n===2?[innerWidth/2-s/2+'px',innerHeight-s-8+'px']:['14px',innerHeight-s-14+'px'];
  }
  layout();
  function view(x,y,w,h){const Wd=innerWidth,Ht=innerHeight,a=[x*Wd,(1-y-h)*Ht,w*Wd,h*Ht];R.setViewport(...a);R.setScissor(...a);cam.aspect=a[2]/a[3]}
  let last=performance.now(),slow=0,hud=0;const tgt=new T.Vector3(),olha=(x,y,z)=>{tgt.set(x,y,z);cam.lookAt(x,y,z)},rend=(m,k)=>real?real.ver(cam,tgt,m,k,DT):R.render(S,cam);let DT=.016;
  // corda do gancho e onda do choque, no visual de desenho
  const cordas=COL.map(()=>{const m=new T.Mesh(cyl(.09,.09,1,6),flat(0x2b2f3a));m.visible=false;S.add(m);return m}),ondas=COL.map(()=>{const m=new T.Mesh(new T.RingGeometry(.8,1,40),flat(0x5be6ff,{transparent:true,opacity:.7,side:T.DoubleSide}));m.rotation.x=-H;m.visible=false;S.add(m);return m});
  function draw(now,dt){
    DT=dt;if(rep)passaRep(dt);if(real)real.liga(true);else torc.forEach(m=>m.pu());
    if(!real){karts.forEach((k,i)=>{const c=cordas[i],o=ondas[i],q=k.gan?.q;c.visible=!!q;if(q){const a=new T.Vector3(k.x,1.4+k.y,k.z),b=new T.Vector3(q.x,1.4+q.y,q.z),l=a.distanceTo(b);c.position.copy(a).add(b).multiplyScalar(.5);c.scale.set(1,l,1);c.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize())}o.visible=k.cho>0;if(o.visible){o.position.set(k.x,.6,k.z);o.scale.setScalar((.5-k.cho)*40+1)}});
      if(clima>.1&&U.state==='race'&&!rep)for(const k of humans)for(let i=0;i<4;i++){const a=rand(0,6.28),l=rand(6,30),X=k.x+Math.sin(k.h)*14+Math.cos(a)*l,Z=k.z+Math.cos(k.h)*14+Math.sin(a)*l;if(TK===0||TK===2)FX.emit(X,16,Z,{cor:0xa8d0ff,v:[0,-44,0],esp:1,vida:.36,tam:.3,alfa:.8});else if(TK===4)FX.emit(X,14,Z,{cor:0xffffff,v:[8,-9,0],esp:3,vida:1.3,tam:.55});else if(TK===1)FX.emit(X-14,rand(1,8),Z,{cor:0xe8b878,v:[30,0,0],esp:3,vida:.8,tam:2.4,cresce:2,alfa:.4});else FX.emit(X,15,Z,{cor:0x5a4a4e,v:[1,-6,0],esp:2,vida:2,tam:.4})}}
    for(const k of karts){const m=k.m,g=m.g,s=(k.small>0?.5:k.est>0?1.18:1)*(U.regra==='gigante'?1.45:1),sn=Math.sin(k.h),cs=Math.cos(k.h);g.position.set(k.x,k.y,k.z);g.rotation.y=k.h-(k.dr?k.dr*.42:0)+(k.spin>0?k.spin*11.4:0)+(k.giro>0?(1-k.giro)*6.283:0);g.scale.setScalar(g.scale.x+(s-g.scale.x)*Math.min(1,dt*8));
      m.b.rotation.z=k.st*.12*clamp(k.v/30,0,1);m.b.rotation.x=k.y>0?-clamp(k.vy*.025,-.3,.3):k.turbo>0?-.07:0;m.b.position.y=Math.abs(k.lat)>W+1.5&&Math.abs(k.v)>3&&!k.y?Math.random()*.2:Math.sin(now/45+k.c)*.025;m.wh.forEach((w,i)=>{if(i<2)w.rotation.y=-k.st*.5;w.r.rotation.x+=k.v*dt/w.r.raio});
      m.sh.position.y=.19-k.y/g.scale.x;if(ELI&&!rep)g.visible=!k.fora;if(BT){if(!rep)g.visible=!k.fora;m.bal.forEach((b,i)=>{b.visible=i<k.vid;b.rotation.x=-.12-clamp(k.v,0,50)*.006+Math.sin(now/300+i*2+k.c)*.06})}m.bub.visible=k.est>0||k.shield>0&&(k.shield>2||now%240<140);m.bub.material=k.est>0?estM:bubM;
      if(U.state!=='race')continue;const tr=(x,z)=>[k.x-sn*z+cs*x,k.z-cs*z-sn*x];
      if(real)continue;if(k.sn>0)for(const x of[-.7,.7]){const[a,b]=tr(x,3);FX.emit(a,k.y+1.1,b,{cor:pick([0x5bd0ff,0x9fe6ff,0xffffff]),esp:2,vida:.3,tam:1.3})}if(k.turbo>0)for(const x of[-.5,.5]){const[a,b]=tr(x,2.8);FX.emit(a,k.y+1.1,b,{cor:pick([0xffb02e,0xff6a2a,0xffe27a]),esp:1.5,vida:.22,tam:.9})}
      if(k.est>0){FX.emit(k.x,k.y+2,k.z,{cor:pick([0xff5a9a,0x5be6ff,0xffe27a,0x8aff7a]),esp:3,raio:1.6,vida:.5,tam:.6})}
      if(k.dr&&k.y<=0)for(const x of[-1.5,1.5]){const[a,b]=tr(x,1.4);FX.emit(a,.4,b,k.ch>.7?{cor:k.ch>1.7?0xff9a2a:0x4fd0ff,esp:4,v:[0,3,0],vida:.25,tam:.45,grav:9}:{cor:0xf2f2f2,esp:1,vida:.5,tam:.9,cresce:2,alfa:.7})}
      if(Math.abs(k.lat)>W+1.5&&k.v>8&&!k.y&&Math.random()<.5){const[a,b]=tr(rand(-1.3,1.3),1.8);FX.emit(a,.4,b,{cor:claro(DEF.beira),esp:2,v:[0,3,0],vida:.5,tam:.9,cresce:1})}}
    const live=U.state==='race'||U.state==='count';if(real)real.quadro(now,dt,live);
    if(rep){const k=clip.k,q=rep.t-(clip.t-clip.f[0].t);view(0,0,1,1);cam.fov=q<-.9?46:38;let x,y,z;if(BT){const a=Math.atan2(k.x,k.z)+(q<-.7?.5:-.4),r=Math.hypot(k.x,k.z)-20;x=Math.sin(a)*r;z=Math.cos(a)*r;y=q<-.7?12:7}else if(q<-.9){[x,z]=at(6,W+4);y=3.2}else{[x,z]=at(9,-W+2);y=2.4}
      cam.position.set(x,y,z);olha(k.x,1.8+k.y*.7,k.z);cam.updateProjectionMatrix();rend('replay')}
    else if(!live){view(0,0,1,1);cam.fov=60;const a=now/9000;cam.position.set(mx+Math.cos(a)*(BT?66:150),BT?34:62,mz+Math.sin(a)*(BT?66:150));olha(mx,0,mz);cam.updateProjectionMatrix();rend('volta')}
    else{
      const vs=V(humans.length);if(humans.length===3){R.setViewport(0,0,innerWidth,innerHeight);R.setScissor(innerWidth/2,0,innerWidth/2,innerHeight/2);R.setClearColor(0x3a1a12);R.clear()}
      humans.forEach((k,i)=>{const kf=1-Math.exp(-dt*7);if(k.fora){k.fx=(k.fx||0)+dt;if(k.fx>1.6){view(...vs[i]);cam.fov=60;const a=now/7000;if(BT){cam.position.set(Math.cos(a)*58,42,Math.sin(a)*58);olha(0,0,0)}else{const q=karts.find(q=>q.rank===1)||k;cam.position.set(q.x+Math.cos(a)*16,9,q.z+Math.sin(a)*16);olha(q.x,1.5,q.z)}cam.updateProjectionMatrix();rend('volta');return}}else k.fx=0;k.cx+=(k.x-Math.sin(k.h)*10-k.cx)*kf;k.cz+=(k.z-Math.cos(k.h)*10-k.cz)*kf;
        view(...vs[i]);k.fv=(k.fv||0)+((k.turbo>0?12:0)-(k.fv||0))*kf;cam.fov=(cam.aspect>1.2?64:Math.min(82,2*Math.atan(.75/cam.aspect)*57.3))+k.fv;
        k.cy=(k.cy||0)+(k.y-(k.cy||0))*kf;
        if(k.p.vol&&!k.fora){const h=k.h+(k.dr?-k.dr*.14:0),y=(k.f===3?3.35:2.9)*k.m.g.scale.x,c0=real?{g:{}}:cabine(k,i,now),v=k.m.g.visible,sx=Math.sin(h),cx=Math.cos(h),z=k.spin>0?Math.sin(k.spin*14)*.5:0;cam.fov+=6;cam.position.set(k.x-sx*.3,y+k.y,k.z-cx*.3);olha(k.x+sx*10+cx*z*8,y-1.25+k.y-clamp(k.vy*.05,-1,.6)*(k.y>0?-1:0),k.z+cx*10-sx*z*8);cam.rotateZ(-k.st*.035+z*.3);cam.updateProjectionMatrix();k.m.g.visible=false;c0.g.visible=true;rend('dentro',k);c0.g.visible=false;k.m.g.visible=v;return}
        k.bat=Math.max(0,(k.bat||0)-dt);const tr=(k.turbo>0?.06:0)+k.bat*k.bat*2.2;cam.position.set(k.cx+Math.sin(now*.071)*tr,5.8+k.cy*.8+Math.sin(now*.089+1)*tr*.7,k.cz);olha(k.x+Math.sin(k.h)*7,1.9+k.cy*.8,k.z+Math.cos(k.h)*7);cam.rotateZ(-k.st*.03);cam.updateProjectionMatrix();rend('atras',k)});
    }
    $('map').hidden=!live||!!rep;flash=Math.max(0,flash-dt*3);$('big').style.background=flash>0?`rgba(255,255,255,${flash*.8})`:'';
    if(live&&!rep&&now-hud>66){hud=now;
      mc.clearRect(0,0,340,340);mc.lineJoin='round';mc.lineWidth=20;mc.strokeStyle='#3a1a12';mc.stroke(path);mc.lineWidth=11;mc.strokeStyle='#fff';mc.stroke(path);
      for(const k of karts){if(k.fora)continue;mc.beginPath();mc.arc(MX(k.x),MZ(k.z),k.p?14:9,0,7);mc.fillStyle=COL[k.c];mc.fill();mc.lineWidth=3;mc.strokeStyle='#3a1a12';mc.stroke()}
      const set=(e,v)=>{if(e._v!==v){e._v=v;e.textContent=v}};
      for(const k of humans){const[a,b,c,d,e,f,g,h]=k.el;g.firstChild.style.transform=`scaleX(${k.nt.toFixed(2)})`;g.classList.toggle('on',k.nt>=1);{const o=Math.min(1,k.lama/1.5).toFixed(2);if(h._o!==o){if(h._o==='0.00'&&k.lama>0)h.innerHTML=manchas();h._o=o;h.style.opacity=o}}if(BT){set(f,'Acertos: '+k.pts);set(a,k.fora?'Fora':'●'.repeat(k.vid));set(c,'Restam '+karts.filter(q=>!q.fora).length)}else{set(f,'Moedas: '+k.mo+'/10');set(a,k.fora?'Fora':k.rank+'º');set(c,ELI?`Restam ${karts.filter(q=>!q.fora).length} · último sai em ${Math.max(0,Math.ceil(eliT))}s`:(PAI.copa?`Etapa ${PAI.copa.i+1} · `:'')+`Volta ${clamp(k.lap,1,LAPS)}/${LAPS}`)}
        const r=[...k.p.rtt].sort((x,y)=>x-y);set(d,`${Math.abs(Math.round(k.v*3))} km/h`+(r.length?` · ${Math.round(r[r.length>>1]/2)} ms`:''));set(e,k.p.id!=='kb'&&!k.p.conn?'Celular desconectado':k.mt>0?k.msg:'');
        const it=k.roll>0?pick(Object.keys(ITEMS)):k.item;if(b._v!==it){b._v=it;b.innerHTML=it?icon(it):''}}
      engine()}
    else if(!live)engine();
  }

  return{begin,step,draw,layout,get trilha(){return rep?null:'kart'+TK},get tensao(){return U.state==='race'&&(BT?karts.filter(k=>!k.fora).length<3:humans.some(k=>k.lap===LAPS&&!k.done))},press(p,i){if(rep&&rep.t>.6)return fimRep();if(!p.k)return;if(i===1&&U.state==='race')p.k.use=true;if(i===2)p.k.ant=performance.now();if((i===1||i===4)&&p.k.lama>0)p.k.lama=Math.max(0,p.k.lama-.9);if(i===4&&U.state==='race')soltaNitro(p.k);if(i===3){p.vol=!p.vol;sfx(500,800,.08)}},stop(){rep=clip=null;document.body.classList.remove('replay');$('map').hidden=true;humans=[];engine();RL?.liga(false)},
    info:({k})=>k?{t1:BT?(k.fora?'Fora!':k.vid+(k.vid===1?' balão':' balões')):k.rank+'º',t2:rep?'Replay':BT?'Acerte os outros!':`Volta ${clamp(k.lap,1,LAPS)} de ${LAPS}`,it:k.roll>0?'?':k.item,sp:k.nt>=1&&!k.fora,sn:'NITRO!',b2:k.lama>0}:null,get karts(){return karts},near,P,ramps,ATQ,get rep(){return rep},fimRep,get real(){return real},get temReal(){return!!RL?.ok},
    async carregaReal(av){if(!RL)RL=(NE?KULTRA:NV?KNEVE:DU?KDUNA:VU?KLAVA:MA?KMATA:KREAL)(U,{TK,BT,RA,P,D,N,W,E,at,near,ATQ,DEF,OBS,boxes,coins,pads,ramps,mov,quebra,gelo,train,lamps,comTrem,X,CX,TZ,TX0,TX1,mx,mz,TIPO,get met(){return met},get karts(){return karts},get humans(){return humans},get obj(){return obj},get clima(){return clima},get festa(){return festa},get cd(){return cd},get rep(){return rep},get clock(){return clock}});await RL.carrega(av);RL.ok=true},usaReal(on){real=on&&RL?.ok?RL:null;if(!real)RL?.liga(false);obj.forEach(kill);obj=[]}};
};
