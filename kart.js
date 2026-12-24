// Kart: três pistas, rampas, moedas e itens. U = recursos do fliperama
GAMES.kart=U=>{ // cada pista é montada só quando é usada
  const ME=U.CAT.find(g=>g.id==='kart'),feitas=[],pega=i=>feitas[i]||(feitas[i]=PISTA(U,i));let a=pega(ME.on||0);
  return{begin(p){a.stop();a=pega(ME.on||0);a.begin(p)},step:d=>a.step(d),draw:(n,d)=>a.draw(n,d),layout:()=>a.layout(),press:(p,i)=>a.press(p,i),stop:()=>a.stop(),info:p=>a.info(p),option(i){if(U.state==='lobby'||U.state==='end'){a.stop();a=pega(i);a.layout()}},get karts(){return a.karts},get trilha(){return a.trilha},get tensao(){return a.tensao},get rep(){return a.rep},get pista(){return a}}};
const PISTA=(U,TK)=>{const BT=TK===3,RA=78; // BT: arena de batalha
  let LAPS=3;const{$,T,R,VM,flat,mg,box,rb,ball,cyl,egg,limb,glow,out,sky,tex,spots,parts,clamp,rand,pick,sfx,COL,ITEMS,icon,nameOf}=U,TOTAL=6,H=Math.PI/2;
  let karts=[],humans=[];
  const engines=[];
  const engine=()=>{const{AC,vol}=U;if(!AC)return;humans.forEach((k,i)=>{let e=engines[i];if(!e){const o=AC.createOscillator(),g=AC.createGain(),f=AC.createBiquadFilter();o.type='sawtooth';f.frequency.value=500;g.gain.value=0;o.connect(f).connect(g).connect(vol);o.start();e=engines[i]={o,g}}
    e.o.frequency.setTargetAtTime(48+Math.abs(k.v)*2.6+(k.turbo>0?40:0),AC.currentTime,.05)});
    engines.forEach((e,i)=>e.g.gain.setTargetAtTime(U.state==='race'&&i<humans.length?.09/humans.length:0,AC.currentTime,.1))};

  const S=new T.Scene(),FX=parts(S,500);
  const DEF=[
    {pts:[[0,0],[0,90],[35,140],[95,130],[105,75],[70,35],[95,-15],[150,-40],[135,-100],[70,-110],[35,-75],[5,-60]],ceu:{dir:[60,60,-40],nuvem:1.3},fog:[0xcdeefc,170,560],chao:['#7ed159',['#8bdc63','#74c850','#96e36d']],beira:0xe8cf94,rua:['#6b7080','#747a8b'],zeb:[0xffffff,0xff5a4a],ramp:[30,255],atalho:[215,280]},
    {pts:[[0,0],[0,80],[-30,130],[-90,140],[-122,100],[-85,55],[-110,10],[-155,-35],[-125,-95],[-60,-105],[-12,-65]],ceu:{a:0x4aa6e8,b:0xffe2b0,dir:[-60,45,60],nuvem:.4,chao:0xc98a5a},fog:[0xffe2b0,170,560],chao:['#f2c67e',['#f6d08e','#ecba6e','#f9d99c']],beira:0xd99a5a,rua:['#8d7468','#987f72'],zeb:[0xfff3da,0xe8823a],ramp:[25,130],atalho:[145,245]},
    {pts:[[0,0],[0,100],[15,125],[45,130],[110,130],[130,110],[130,60],[110,40],[70,35],[55,15],[60,-15],[85,-30],[125,-40],[135,-70],[115,-100],[30,-105],[5,-80]],ceu:{a:0x15153e,b:0x6a48a0,sol:0xfdf6d8,dir:[-50,45,50],nuvem:.5,nc:0x4a3f7e,nb:0x3a3168,estrela:350,luz:.55,amb:.75,chao:0x6a5aa8,cor:0xd8dcff},fog:[0x4a3a80,150,520],chao:['#3a3f6a',['#40466f','#353a63','#444a78']],beira:0x565c8c,rua:['#3c4058','#444963'],zeb:[glow(0x4fe0ff),glow(0xff4fa3)],ramp:[130,310],atalho:[15,105]},
    {pts:[...Array(12)].map((_,i)=>[Math.cos(i/12*6.283)*-34,Math.sin(i/12*6.283)*34]),ceu:{a:0x2a1a60,b:0xff9a7a,sol:0xffe0a0,dir:[-60,24,-50],nuvem:1,nc:0xd07a9a,nb:0x9a5a90,estrela:90,luz:.55,amb:.72,chao:0x9a7ab8},fog:[0xe08a8a,190,520],chao:['#5a4a8a',['#625294','#524280']],beira:0x7a5ac0,rua:['#4a4668','#524e74'],zeb:[glow(0xffd23a),glow(0xff4fa3)],ramp:[50,150,250,350],atalho:null}][TK];
  const claro=c=>c?.glow??c;S.fog=new T.Fog(...DEF.fog);const ceu=sky(S,DEF.ceu);
  const gnd=new T.Mesh(new T.PlaneGeometry(1800,1800),new T.MeshBasicMaterial({map:tex(256,spots(DEF.chao[0],DEF.chao[1],70,14),45,45)}));gnd.rotation.x=-H;S.add(gnd);
  // pista
  const N=400,W=11,E=1.5,curve=new T.CatmullRomCurve3(DEF.pts.map(p=>new T.Vector3(p[0]*E,0,p[1]*E)),true);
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
    const c=[['#c08a54','#b07a46','#cc9a64'],['#b8764a','#a8683e','#c88a5c'],['#5a5f98','#4f548a','#666ca8']][TK];S.add(new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide,map:tex(256,(x,n)=>{spots(c[0],[c[1],c[2]],50,10)(x,n);x.fillStyle=c[1];x.fillRect(n*.24,0,n*.1,n);x.fillRect(n*.66,0,n*.1,n)})})));
    const L=[],fo=[0x4fb848,0xc9a04a,0x4fe0ff][TK];const fo2=ATQ.map(p=>Math.sqrt(Math.min(...P.map(q=>(q.x-p.x)**2+(q.z-p.z)**2)))>W+5),i0=fo2.indexOf(true),i1=fo2.lastIndexOf(true);for(const[i,s]of[[i0+1,1],[i1-1,-1]]){const p=ATQ[i];if(s>0){const h=Math.atan2(ATQ[i+1].x-p.x,ATQ[i+1].z-p.z),X=p.x+Math.cos(h)*7.5,Z=p.z-Math.sin(h)*7.5;L.push([cyl(.25,.3,4),0x8a5a34,X,2,Z],[rb(3.4,2.4,.4,.3),0xd9a05a,X,4.6,Z,0,h,0],[new T.TorusGeometry(.5,.16,6,14,4.4),glow(0xffd23a),X-Math.sin(h)*.3,5,Z-Math.cos(h)*.3,0,h+Math.PI,-.9],[ball(.18),glow(0xffd23a),X-Math.sin(h)*.3,3.9,Z-Math.cos(h)*.3])}if(TK===2)L.push([rb(12,1.2,.6,.3),glow(0xff4fa3),p.x,6.5,p.z,0,Math.atan2(ATQ[i+1].x-p.x,ATQ[i+1].z-p.z),0]);for(let k=0;k<6;k++)L.push([egg(1.5,1.3,1.4,9,7),TK===2?0x4a4f8a:fo,p.x+Math.sin(k*2.1)*3.6,.7,p.z+Math.cos(k*2.1)*3.6])}
    S.add(new T.Mesh(mg(L),VM))}
  const nearA=(x,z)=>{let m=1e9,j=0;ATQ.forEach((p,i)=>{const q=(p.x-x)**2+(p.z-z)**2;if(q<m){m=q;j=i}});return[Math.sqrt(m),j]};
  const near=(x,z)=>{const e=ATQ.length?nearA(x,z)[0]+5:1e9;let m=1e9;for(const p of P){const q=(p.x-x)**2+(p.z-z)**2;if(q<m)m=q}return Math.min(e,Math.sqrt(m))};
  {const L=[];for(let r=0;r<2;r++)for(let i=0;i<11;i++)L.push([box(2,.05,1.6),(i+r)%2?0xffffff:0x222222,-10+i*2,.16,r*1.6]);
   L.push([cyl(.6,.7,10),0xffffff,-W-2,5,0],[cyl(.6,.7,10),0xffffff,W+2,5,0],[rb(W*2+6,3,1.2,.5),0xff5a4a,0,10.4,0],...[...Array(7)].map((_,i)=>[ball(.5),glow(i%2?0xffffff:0xffd23a),-9+i*3,10.4,-.6]),[ball(1),0xffd23a,-W-2,10.8,0],[ball(1),0xffd23a,W+2,10.8,0]);
   const m=new T.Mesh(mg(L),VM);m.position.set(P[0].x,0,P[0].z);m.rotation.y=Math.atan2(D[0].x,D[0].z);if(!BT)S.add(m)}
  // trem
  const comTrem=TK===0;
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
  const movG=TK===1?mg([[new T.IcosahedronGeometry(2.3,1),0xb9683e],[ball(.7),0x9a5230,1.6,.8,.9],[ball(.6),0x9a5230,-1.2,-1,1.3]]):mg([[rb(2.6,1.2,5.4,.4),0xffc531,0,1.2,0],[rb(2.3,1.2,2.8,.4),0xffd96a,0,2.2,-.2],[rb(2.36,.7,2.3,.2),0x2b3056,0,2.25,-.2],[rb(1,.4,.6,.15),glow(0xffffff),0,3,-.2],...[-.8,.8].flatMap(x=>[[ball(.28),glow(0xfff6c0),x,1.2,2.7],[ball(.24),glow(0xff4a3a),x,1.2,-2.7]]),...[-1.3,1.3].flatMap(x=>[-1.6,1.6].map(z=>[cyl(.6,.6,.4),0x20232c,x,.6,z,0,0,H]))]);
  const mov=TK===1||TK===2?[110,195,285].map((i,n)=>{const m=new T.Mesh(movG,VM);S.add(m);return{m,i,f:n*2,x:0,z:0}}):[];
  // turbo, caixas, moedas e rampas
  const pads=(BT?[[0,0],[100,0],[200,0],[300,0]]:[[95,-5],[205,5],[300,0]]).map(([i,l])=>{const[x,z,h]=at(i,l),m=new T.Mesh(mg([[rb(6,.12,7,.05),0x2b3056,0,.14,0],...[0,1,2].flatMap(j=>[[rb(3.2,.14,.9,.06),glow(0xffd23a),-1.2,.24,j*2-2,0,.65,0],[rb(3.2,.14,.9,.06),glow(0xffd23a),1.2,.24,j*2-2,0,-.65,0]])]),VM);m.position.set(x,0,z);m.rotation.y=h;S.add(m);return{x,z}});
  const bg=mg([[rb(2.4,2.4,2.4,.4),0x8a6bff],[rb(2.6,.55,2.6,.2),0xffd23a],[rb(.55,2.6,2.6,.2),0xffd23a],...[0,1,2,3].map(k=>[ball(.34),0xffffff,Math.sin(k*H)*1.32,0,Math.cos(k*H)*1.32])]),boxes=[];
  for(const[i,l]of BT?[25,75,125,175,225,275,325,375].flatMap(i=>[[i,-3],[i,3],[i,-31]]):[45,130,235,335].flatMap(i=>[-7.5,-2.5,2.5,7.5].map(l=>[i,l]))){const[x,z]=at(i,l),m=out(new T.Mesh(bg,VM));m.position.set(x,2,z);S.add(m);boxes.push({x,z,m,t:0})}
  const coG=mg([[cyl(.95,.95,.25,18),0xffc531,0,0,0,H,0,0],[cyl(.62,.62,.32,18),0xffe27a,0,0,0,H,0,0]]),coins=[];for(const[i,l]of BT?[]:[[20,-5],[75,4],[108,0],[160,-6],[185,5],[225,0],[270,-4],[318,5],[365,-3]])for(let k=0;k<4;k++){const[x,z]=at(i+k*2,l*(1-k*.25)),m=new T.Mesh(coG,VM);m.position.set(x,1.2,z);S.add(m);coins.push({x,z,m,t:0})}
  const ramps=DEF.ramp.map(i=>{const g=new T.BufferGeometry(),w=5,h=2.4,l=5,v=[[-w,0,-l],[w,0,-l],[w,h,l],[-w,h,l],[-w,0,l],[w,0,l]],f=[0,3,2,0,2,1,3,4,5,3,5,2,0,4,3,1,2,5],a=[],n=[],c=[];const k=new T.Color();for(let t=0;t<f.length;t+=3){const q=[v[f[t]],v[f[t+1]],v[f[t+2]]].map(p=>new T.Vector3(...p)),N0=q[1].clone().sub(q[0]).cross(q[2].clone().sub(q[0])).normalize();k.set(t<6?0x5aa0ff:0x3468c0);for(const p of q){a.push(p.x,p.y,p.z);n.push(N0.x,N0.y,N0.z);c.push(k.r,k.g,k.b)}}
    for(const[s,q]of[['position',a],['normal',n],['color',c]])g.setAttribute(s,new T.Float32BufferAttribute(q,3));const[x,z,hh]=at(i,0),o=new T.Group();o.add(new T.Mesh(g,VM),new T.Mesh(mg([-1,0,1].flatMap(j=>[[rb(3,.15,.8,.07),glow(0xffffff),-1.1,1.35+j*.62,j*2.6,-.235,.6,0],[rb(3,.15,.8,.07),glow(0xffffff),1.1,1.35+j*.62,j*2.6,-.235,-.6,0]])),VM));o.position.set(x,0,z);o.rotation.y=hh;S.add(o);return{x,z,h:hh}});

  /* ---- karts ---- */
  const wg=mg([[cyl(.68,.68,.62,16),0x262a35,0,0,0,0,0,H],[cyl(.38,.38,.66,12),0xf2f4f8,0,0,0,0,0,H],[cyl(.14,.14,.7,8),0xffc531,0,0,0,0,0,H]]);
  const ROSTO=[[0xf0b48a,0x3a2418],[0xb87748,0x2b1712],[0xf2c39a,0xd97a2a],[0x8d5a3b,0x1c1410],[0xf0b48a,0xf2d25a],[0xd99a6c,0x5a2f1c]];
  const kartGeo=(c,i)=>{const[s,k]=ROSTO[i];return mg([[rb(2.2,.7,4,.32),c,0,.85,0],[rb(1.5,.6,1.7,.28),c,0,.95,2.1],[egg(.55,.3,.5),0xffffff,0,1.2,2.4],[rb(2.6,.35,.55,.17),0xffffff,0,.65,3],[rb(1.5,1.4,.5,.22),0x2b2f3a,0,1.6,-1.15],[rb(.6,.7,2.2,.25),c,-1.15,1.05,-.3],[rb(.6,.7,2.2,.25),c,1.15,1.05,-.3],[rb(2.9,.22,.9,.1),c,0,2.25,-2],[rb(.2,.9,.35,.08),0xffffff,-.9,1.8,-1.9],[rb(.2,.9,.35,.08),0xffffff,.9,1.8,-1.9],
      ...[-.45,.45].flatMap(x=>[[cyl(.2,.26,.8),0xaab4c4,x,1.05,-2.2,H,0,0],[ball(.2),glow(0xfff3b0),x*1.3,1.05,2.95]]),[new T.TorusGeometry(.36,.08,6,14),0x2b2f3a,0,1.65,.75,-.5,0,0],
      [rb(1.05,1,.75,.3),0xffffff,0,1.85,-.45],[rb(1.09,.3,.79,.14),c,0,1.75,-.45],[limb(.17,.14,.55),0xffffff,-.52,2.1,-.35,-1.1,0,.2],[limb(.17,.14,.55),0xffffff,.52,2.1,-.35,-1.1,0,-.2],[ball(.17),0x2b2f3a,-.36,1.75,.45],[ball(.17),0x2b2f3a,.36,1.75,.45],
      [egg(.6,.6,.58),s,0,2.85,-.35],...[-1,1].flatMap(d=>[[egg(.14,.18,.07),0xffffff,d*.21,2.86,.17],[ball(.075,8,6),0x20232c,d*.2,2.85,.24],[rb(.25,.07,.08,.03),k,d*.22,3.08,.2]]),[egg(.08,.08,.08),s,0,2.75,.26],[rb(.24,.05,.05,.02),0x7a2f2a,0,2.58,.18],
      [new T.SphereGeometry(.7,18,10,0,6.283,0,1.65),c,0,2.95,-.4],[rb(.22,.12,1.2,.05),0xffffff,0,3.6,-.42],[egg(.5,.05,.3),0xffffff,0,3.05,.32,.2,0,0]])};
  const geos=COL.map((c,i)=>kartGeo(c,i)),shG=new T.CircleGeometry(2.4,20),shM=flat(0,{transparent:true,opacity:.26,depthWrite:false}),bubG=ball(3.2,20,14),bubM=flat(0x9fe6ff,{transparent:true,opacity:.3,depthWrite:false}),estM=flat(0xffe27a,{transparent:true,opacity:.35,depthWrite:false});
  const balG=BT?COL.map(c=>mg([[egg(.95,1.15,.95),c,0,3.6,0],[new T.ConeGeometry(.2,.3,8),c,0,2.35,0],[cyl(.03,.03,2.4,5),0xffffff,0,1.2,0],[egg(.2,.3,.1),0xffffff,.35,4,.75]])):[];
  const pool=COL.map((_,c)=>{const g=new T.Group(),b=new T.Group();b.add(out(new T.Mesh(geos[c],VM)));const wh=[[-1.4,1.45],[1.4,1.45],[-1.45,-1.35],[1.45,-1.35]].map(([x,z])=>{const m=new T.Group(),r=out(new T.Mesh(wg,VM));m.position.set(x,.68,z);m.add(r);m.r=r;b.add(m);return m});
    const sh=new T.Mesh(shG,shM);sh.rotation.x=-H;sh.position.y=.19;sh.scale.y=1.35;const bub=new T.Mesh(bubG,bubM);bub.position.y=1.6;g.add(b,sh,bub);const bal=BT?[0,1,2].map(i=>{const m=new T.Group(),q=out(new T.Mesh(balG[c],VM));m.add(q);m.position.set((i-1)*1.1,2.6,-1.7);m.rotation.z=(1-i)*.32;g.add(m);return m}):[];g.visible=false;S.add(g);return{g,b,wh,sh,bub,bal}});
  const BOT=['Rafa','Duda','Nina','Caio','Leo','Bia'];
  const mk=(c,name,p)=>({c,name,p,m:pool[c],in:{s:0,b:0,d:0},x:0,z:0,h:0,v:0,st:0,i:0,lat:0,lap:0,rank:1,dr:0,ch:0,turbo:0,spin:0,safe:0,small:0,shield:0,item:null,roll:0,use:false,done:0,tl:rand(-5,5),tn:0,ui:0,sk:rand(-.02,.02),msg:'',mt:0,cx:0,cz:0,pd:0,y:0,vy:0,mo:0,vac:0,est:0,man:0,mt2:0,n:0,giro:0,ant:0,vid:3,fora:0,pts:0,atj:false,quer:false,atl:0});

  /* ---- objetos em jogo ---- */
  const chG=mg([[cyl(2,2,.14,18),0x1c1f2a,0,.25,0],[cyl(1,1,.14,14),0x1c1f2a,1.5,.24,.8],[cyl(.7,.7,.14,12),0x1c1f2a,-1.3,.24,-1.1],[egg(.6,.05,.3),0x7a6bd0,-.5,.34,.3]]),roG=mg([[limb(.45,.5,1.6),0xffffff,0,0,-.8,-H,0,0],[new T.ConeGeometry(.52,1.2,14),0xff5a4a,0,0,1.6,H,0,0],...[0,1,2].map(i=>[rb(.12,1,.8,.05),0xff5a4a,Math.sin(i*2.09)*.6,Math.cos(i*2.09)*.6,-.9,0,0,-i*2.09])]),boG=mg([[ball(1),0x2b2f3a],[cyl(.28,.28,.35),0x8b95a5,0,1,0],[ball(.24),glow(0xffb03a),0,1.35,0]]);
  let obj=[],clock=0,cd=0,endAt=0,flash=0;
  const spawn=(t,g,o)=>{const m=out(new T.Mesh(g,VM));m.position.set(o.x,t==='rojao'?1.4:0,o.z);S.add(m);obj.push({t,m,age:0,...o})};
  const kill=o=>{o.dead=true;S.remove(o.m)};
  const tell=(k,t)=>{k.msg=t;k.mt=1.5},buzz=k=>{if(k.p)k.p.bz++};
  function hit(k,t,src){
    if(k.safe>0||k.spin>0||k.est>0||k.fora)return;if(k.shield>0){k.shield=0;k.safe=1;if(k.p)sfx(500,250,.2,'triangle');return}
    k.mo=Math.max(0,k.mo-3);FX.emit(k.x,1.5,k.z,{n:12,cor:0xffd23a,esp:9,vida:.6,tam:.7,grav:18});k.spin=1.1;k.safe=2.6;k.v*=.25;k.turbo=0;k.dr=0;k.ch=0;buzz(k);if(t)tell(k,t);if(k.p)sfx(400,60,.6,'sawtooth');
    if(BT){k.vid--;festa=1.2;FX.emit(k.x,6,k.z,{n:16,cor:COL[k.c],esp:9,vida:.6,tam:.7,grav:8});if(src&&src!==k){src.pts++;if(src.p){tell(src,'Acertou '+k.name+'!');U.torcida(.35,1.1)}}
      if(k.vid<=0){k.fora=clock;k.item=null;k.roll=0;FX.emit(k.x,2,k.z,{n:34,cor:0xffa52e,esp:14,vida:.7,tam:2.4});sfx(170,30,.8,'sawtooth',.22);U.torcida(.8,2);marca(k);const v=karts.filter(q=>!q.fora);if(k.p){tell(k,'Você saiu!');k.mt=4}if(v.length>1)U.fala(k.name+' está fora! Restam '+v.length,false)}
      else if(k.vid===1&&k.p)tell(k,'Último balão!')}
  }
  function roulette(k){if(BT)return pick(['rojao','rojao','rojao','bomba','bomba','queijo','cafe','cafe','panela','trio','estrela']);const f=karts.length>1?(k.rank-1)/(karts.length-1):.5;return pick(f<.25?['queijo','queijo','panela','cafe','bomba']:f<.7?['rojao','rojao','cafe','panela','queijo','bomba','trio']:['trio','cafe','estrela','raio','estrela','bomba','rojao'])}
  function useItem(k){
    const t=k.item;if(!t||k.roll>0||k.spin>0||k.done)return;if(t==='trio'){k.n=k.n||3;if(--k.n<=0)k.item=null}else k.item=null;const sn=Math.sin(k.h),cs=Math.cos(k.h);
    if(t==='cafe'){k.turbo=1.7;sfx(200,900,.4,'sawtooth',.08)}
    if(t==='panela'){k.shield=9;sfx(300,600,.25,'triangle')}
    if(t==='queijo'){spawn(t,chG,{x:k.x-sn*4.5,z:k.z-cs*4.5,own:k});sfx(300,150,.15)}
    if(t==='estrela'){k.est=6;sfx(500,1500,.6,'triangle')}
    if(t==='bomba'){const f=30+Math.abs(k.v)*.9;spawn(t,boG,{x:k.x+sn*3,z:k.z+cs*3,y:3,vy:11,vx:sn*f,vz:cs*f,own:k});sfx(300,600,.2,'triangle')}
    if(t==='rojao'||t==='trio'){let tg=karts.find(q=>q.rank===k.rank-1&&!q.done);if(BT){let m=1e9;tg=null;for(const q of karts)if(q!==k&&!q.fora){const dx=q.x-k.x,dz=q.z-k.z,l=Math.hypot(dx,dz),f=(dx*sn+dz*cs)/l;if(f>.2&&l*(2-f)<m){m=l*(2-f);tg=q}}}spawn('rojao',roG,{x:k.x+sn*4,z:k.z+cs*4,h:k.h,i:k.i,own:k,tg});if(tg){tell(tg,'Míssil atrás de você!');buzz(tg)}sfx(900,200,.5,'sawtooth',.08)}
    if(t==='raio'){flash=1;for(const q of karts)if(q!==k&&!q.done&&!q.est){if(q.shield>0)q.shield=0;else{q.small=3.5;q.turbo=0;tell(q,'Raio!');buzz(q)}}sfx(1200,80,.7)}
  }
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
    for(const t of['turbo','safe','small','shield','mt','pd'])k[t]=Math.max(0,k[t]-dt);
    if(k.roll>0){k.roll-=dt;if(k.roll<=0){k.item=roulette(k);k.n=0;if(k.p)sfx(700,1000,.12)}}
    const{s,b,d}=k.in;
    if(k.spin>0){k.spin-=dt;k.v*=1-1.5*dt}
    else{
      k.st+=(s-k.st)*(1-Math.exp(-dt*(k.p?.id==='kb'?9:28)));
      if(!k.dr&&d&&k.y<=0&&Math.abs(k.st)>.22&&k.v>22){k.dr=Math.sign(k.st);k.ch=0}
      if(k.dr){if(!d||k.v<16||b){if(k.v>=16&&!b&&k.ch>.7){k.turbo=Math.max(k.turbo,k.ch>1.7?1.3:.65);if(k.p)sfx(250,700,.25,'sawtooth',.07)}k.dr=0;k.ch=0}else k.ch+=dt*(.7+.5*Math.max(0,k.st*k.dr))}
      const grass=!BT&&Math.abs(k.lat)>W+1.5;let max=b?-9:k.turbo>0?60:grass&&!k.est?17:(k.est>0?52:41)*(1+k.mo*.008);
      if(k.small>0)max*=.62;
      if(bot&&!b&&!k.done&&!BT){const best=Math.max(...humans.map(q=>q.lap*N+q.i)),g=k.lap*N+k.i-best;max*=[.86,.945,.995][U.level]+k.sk-clamp(g/900,-.07,.08)}
      if(k.done)max*=.7;if(BT&&max>0&&k.turbo<=0)max*=.86;
      k.v+=clamp(max-k.v,-(b?65:grass?45:25)*dt,(k.turbo>0?80:19)*dt);
      const tr=k.y>0?k.st*.35:k.dr?k.dr*1.05+k.st*.75:k.st*1.4;k.h-=tr*clamp(k.v/18,-1,1)*dt;
    }
    const mv=k.h+(k.dr?k.dr*.16:0);k.x+=Math.sin(mv)*k.v*dt;k.z+=Math.cos(mv)*k.v*dt;
    // pulo nas rampas, vácuo e moedas
    if(k.y<=0&&k.v>14)for(const q of ramps){const dx=k.x-q.x,dz=k.z-q.z,f=dx*Math.sin(q.h)+dz*Math.cos(q.h),l=dx*Math.cos(q.h)-dz*Math.sin(q.h);if(Math.abs(l)<5.4&&f>-4&&f<6&&Math.cos(k.h-q.h)>.3){k.y=.7;k.vy=8+k.v*.17;k.man=0;k.dr=0;k.ch=0;if(k.p)sfx(200,700,.3,'triangle')}}
    if(k.y>0){k.vy-=(U.regra==='lua'?10:26)*dt;k.y+=k.vy*dt;if(k.y<=0){k.y=0;FX.emit(k.x,.4,k.z,{n:10,cor:0xf0e6d0,esp:5,vida:.5,tam:1.4,cresce:2});if(k.man&&k.giro<=0){k.turbo=Math.max(k.turbo,1);if(k.p){tell(k,'Boa manobra!');U.torcida(.25,.9);sfx(300,900,.3,'sawtooth',.07)}}k.man=0}}
    {let v=false;if(k.v>26&&k.turbo<=0&&k.y<=0)for(const q of karts)if(q!==k){const dx=q.x-k.x,dz=q.z-k.z,d=Math.hypot(dx,dz);if(d>4&&d<17&&(dx*Math.sin(k.h)+dz*Math.cos(k.h))/d>.975){v=true;break}}k.vac=v?k.vac+dt:0;if(k.vac>1.1){k.vac=0;k.turbo=.8;if(k.p){tell(k,'Vácuo!');sfx(300,800,.25,'sawtooth',.06)}}}
    if(k.y<2)for(const q of coins)if(q.t<=0&&(q.x-k.x)**2+(q.z-k.z)**2<6){q.t=8;if(k.mo<10)k.mo++;if(k.p)sfx(900,1400,.1,'triangle',.1)}
    for(const q of mov)if(k.y<2&&(q.x-k.x)**2+(q.z-k.z)**2<12)hit(k,TK===1?'Pedra!':'Olha o táxi!');
    if(BT){for(const[x,z,q]of OBS){const dx=k.x-x,dz=k.z-z,l=Math.hypot(dx,dz)||1,m=q+1.8;if(l<m){k.x=x+dx/l*m;k.z=z+dz/l*m;const f=(Math.sin(k.h)*dx+Math.cos(k.h)*dz)/l;if(f<-.3&&k.v>0)k.v*=Math.exp(f*7*dt)}}
      const l=Math.hypot(k.x,k.z);if(l>RA-2){k.x*=(RA-2)/l;k.z*=(RA-2)/l;const f=(Math.sin(k.h)*k.x+Math.cos(k.h)*k.z)/l;if(f>.3)k.v*=Math.exp(-f*6*dt);let d=Math.atan2(-k.x,-k.z)-k.h;d=Math.atan2(Math.sin(d),Math.cos(d));k.h+=clamp(d,-1.6*dt,1.6*dt)}k.lat=0;k.i=0;
      for(const q of pads)if(k.pd<=0&&k.y<=0&&Math.hypot(q.x-k.x,q.z-k.z)<4){k.turbo=Math.max(k.turbo,.9);k.pd=1;if(k.p)sfx(300,800,.25,'sawtooth',.07)}
      for(const q of boxes)if(q.t<=0&&(q.x-k.x)**2+(q.z-k.z)**2<9){q.t=5;if(!k.item&&k.roll<=0){k.roll=.8;k.ui=rand(.6,1.6);if(k.p)sfx(400,800,.15)}}return}
    // atalho: dentro dele o progresso anda junto
    if(DEF.atalho){const[a,b]=DEF.atalho,[l,j]=nearA(k.x,k.z);if(!k.atj&&l<5.5&&j>4&&j<20&&k.i>a-12&&k.i<b&&Math.abs(k.lat)>W-1){k.atj=true;if(k.p){tell(k,'Atalho secreto!');sfx(600,1500,.4,'triangle')}}
      if(k.atj){if(l>13||j>=57||j<2){k.atj=false}else{k.atl=j;k.i=Math.round(a+(b-a)*j/60);k.lat=l<6?0:W+3;return resto(k)}}}
    // posição na pista: só procura perto, então cortar caminho não conta
    let m=1e9,j=k.i;for(let o=-9;o<10;o++){const n=(k.i+o+N)%N,q=(P[n].x-k.x)**2+(P[n].z-k.z)**2;if(q<m){m=q;j=n}}
    if(j-k.i<-N/2){k.lap++;if(k.lap>1&&k.lap<=LAPS&&k.p){tell(k,k.lap===LAPS?'Última volta!':'Volta '+k.lap);if(k.lap===LAPS)U.fala('Última volta!',false);sfx(600,900,.2)}}else if(j-k.i>N/2)k.lap--;
    k.i=j;k.lat=(k.x-P[j].x)*D[j].z-(k.z-P[j].z)*D[j].x;
    if(m>38*38){place(k,j,0);k.safe=2}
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
    mov.forEach(q=>{q.f+=dt;const c=q.f%6,l=Math.floor(q.f/6)%2?-1:1,s=l*(-20+c/6*40),[x,z,h]=at(q.i,s);q.x=x;q.z=z;q.m.position.set(x,TK===1?2.2:0,z);if(TK===1)q.m.rotation.set(0,h,-l*q.f*3);else q.m.rotation.y=h+l*H});
    for(const q of coins){q.t-=dt;q.m.visible=q.t<=0;q.m.rotation.y+=dt*3}
    FX.step(dt);for(const b of boxes){b.t-=dt;b.m.visible=b.t<=0;b.m.rotation.y+=dt*1.5}
    if(U.state==='count'){const o=Math.ceil(cd);cd-=dt;const n=Math.ceil(cd);if(n!==o)n>0?sfx(440,430,.2):sfx(880,870,.5);U.big(cd>0?n:'Vai!');if(cd<=0){U.state='race';for(const k of karts){const p=k.p?performance.now()-k.ant<450:Math.random()<.25+U.level*.2;if(p){k.turbo=1.1;if(k.p)tell(k,'Largada perfeita!')}}setTimeout(()=>U.big(''),700)}return}
    if(U.state!=='race')return;if(rep)return;clock+=dt;festa=Math.max(0,festa-dt);
    for(const k of karts)if(!k.fora)drive(k,dt);grava();
    for(let a=0;a<karts.length;a++)for(let b=a+1;b<karts.length;b++){const p=karts[a],q=karts[b];if(p.fora||q.fora)continue;const dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz)||.01;if(d<2.9&&Math.abs(p.y-q.y)<2){if(p.est>0&&!q.est)hit(q,'Atropelado!',p);if(q.est>0&&!p.est)hit(p,'Atropelado!',q);if(BT){const f=(p.x===q.x)?0:1;if(p.turbo>.1&&q.turbo<=0&&p.v>44&&f)hit(q,'Trombada!',p);else if(q.turbo>.1&&p.turbo<=0&&q.v>44&&f)hit(p,'Trombada!',q)}const o=(2.9-d)/2/d;p.x-=dx*o;p.z-=dz*o;q.x+=dx*o;q.z+=dz*o;const f=Math.sin(p.h)*dx+Math.cos(p.h)*dz>0?1:-1;p.v-=f*6*dt;q.v+=f*6*dt}}
    for(const o of obj){
      o.age+=dt;
      if(o.t==='rojao'){
        const g=o.tg,close=g&&Math.hypot(g.x-o.x,g.z-o.z)<24;let tx,tz;if(close||BT&&g){tx=g.x;tz=g.z}else if(BT){tx=o.x+Math.sin(o.h)*9;tz=o.z+Math.cos(o.h)*9}else[tx,tz]=at(o.i+6,0);
        {let d=Math.atan2(tx-o.x,tz-o.z)-o.h;d=Math.atan2(Math.sin(d),Math.cos(d));o.h+=BT?clamp(d,-2.4*dt,2.4*dt):d}if(BT&&(Math.hypot(o.x,o.z)>RA||OBS.some(([x,z,q])=>Math.hypot(o.x-x,o.z-z)<q)||o.age>3.5)){FX.emit(o.x,1.5,o.z,{n:12,cor:0xffa52e,esp:8,vida:.4,tam:1.4});kill(o);continue}o.x+=Math.sin(o.h)*78*dt;o.z+=Math.cos(o.h)*78*dt;
        let m=1e9,j=o.i;for(let e=-3;e<12;e++){const n=(o.i+e+N)%N,q=(P[n].x-o.x)**2+(P[n].z-o.z)**2;if(q<m){m=q;j=n}}o.i=j;o.m.position.set(o.x,1.4,o.z);o.m.rotation.y=o.h;if(o.age>8)kill(o)}
      if(o.t==='bomba'){o.vy-=26*dt;o.y+=o.vy*dt;o.x+=o.vx*dt;o.z+=o.vz*dt;o.m.position.set(o.x,o.y,o.z);o.m.rotation.x+=dt*7;if(o.y<.9||o.age>.15&&karts.some(k=>k!==o.own&&(k.x-o.x)**2+(k.z-o.z)**2<8&&Math.abs(k.y+1-o.y)<3)){kill(o);sfx(160,30,.7,'sawtooth',.2);FX.emit(o.x,2,o.z,{n:26,cor:0xffa52e,esp:14,vida:.5,tam:3});FX.emit(o.x,2,o.z,{n:14,cor:0x5a5560,esp:7,vida:.9,tam:3,cresce:2});for(const k of karts)if((k.x-o.x)**2+(k.z-o.z)**2<90)hit(k,'Bomba!',o.own)}continue}
      if(o.t==='rojao'&&Math.random()<dt*40)FX.emit(o.x-Math.sin(o.h)*2,1.4,o.z-Math.cos(o.h)*2,{cor:0xf2f2f2,esp:1,vida:.5,tam:1,cresce:1.5,alfa:.8});
      if(o.dead)continue;
      for(const k of karts)if(!k.fora&&(k!==o.own||(o.t==='queijo'&&o.age>1))&&k.y<1.8&&(k.x-o.x)**2+(k.z-o.z)**2<7){hit(k,o.t==='rojao'?'Míssil!':'Escorregou no óleo!',o.own);kill(o);break}
    }
    obj=obj.filter(o=>!o.dead);
    if(BT){[...karts].sort((a,b)=>(a.fora?a.fora:1e9)<(b.fora?b.fora:1e9)?1:(a.fora||1e9)>(b.fora||1e9)?-1:b.vid-a.vid||b.pts-a.pts).forEach((k,i)=>k.rank=i+1);const v=karts.filter(k=>!k.fora);if(!endAt&&(v.length<2||clock>150||humans.every(k=>k.fora)&&!BTsolo()))endAt=clock+2;if(endAt&&clock>=endAt)fecha();return}
    [...karts].sort((a,b)=>(a.done||1e9)-(b.done||1e9)||(b.lap*N+b.i)-(a.lap*N+a.i)).forEach((k,i)=>k.rank=i+1);
    if(!endAt&&humans.every(k=>k.done))endAt=clock+3.5;
    if(!endAt&&humans.some(k=>k.done))endAt=clock+45;
    if(endAt&&humans.every(k=>k.done))endAt=Math.min(endAt,clock+3.5);
    if(endAt&&clock>=endAt)fecha();
  }
  const BTsolo=()=>false;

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
  function begin(players){LAPS=U.noite?2:3;rep=clip=null;fita=[];gT=0;festa=0;document.body.classList.remove('replay');
    obj.forEach(kill);obj=[];pool.forEach(m=>m.g.visible=false);
    const hu=players.map(p=>p.k=mk(p.c,nameOf(p),p)),fr=COL.map((_,i)=>i).filter(i=>!players.some(p=>p.c===i)),nb=[...BOT].sort(()=>Math.random()-.5);
    karts=[...fr.slice(0,TOTAL-hu.length).map((c,i)=>mk(c,nb[i],null)),...hu];humans=hu;
    karts.forEach((k,i)=>{if(BT){place(k,i*N/TOTAL+25,0);k.h=Math.atan2(-k.x,-k.z)+.9;k.i=0}else place(k,N-3-(i>>1)*3,i%2?4.5:-4.5);k.rank=i+1;k.m.g.visible=true;k.cx=k.x-Math.sin(k.h)*10;k.cz=k.z-Math.cos(k.h)*10});
    boxes.forEach(b=>b.t=0);clock=0;endAt=0;cd=3.6;tt=2;U.state='count';
    $('hud').replaceChildren(...hu.map((k,i)=>{const[x,y,w,h]=V(hu.length)[i],e=document.createElement('div');e.className='v'+(hu.length>1?' m':'');e.style.cssText=`left:${x*100}%;top:${y*100}%;width:${w*100}%;height:${h*100}%`;
      e.innerHTML='<div class="pos"></div><div class="who"><i></i><span></span></div><div class="it"></div><div class="inf"><b></b><span></span></div><div class="say"></div><div class="moe"></div>';e.querySelector('i').style.background=COL[k.c];e.querySelector('.who span').textContent=k.name;
      k.el=['.pos','.it','.inf b','.inf span','.say','.moe'].map(s=>e.querySelector(s));return e}));
    layout();
  }
  const fmt=t=>`${Math.floor(t/60)}:${(t%60).toFixed(1).padStart(4,'0').replace('.',',')}`;
  function finish(){
    const o=[...karts].sort((a,b)=>a.rank-b.rank);
    U.finish(o[0].name+' venceu!',o.map(k=>({c:k.c,name:k.name,val:BT?(k.fora?'fora aos '+fmt(k.fora):k.vid+(k.vid===1?' balão':' balões'))+' · '+k.pts+(k.pts===1?' acerto':' acertos'):k.done?fmt(k.done):'–',me:!!k.p})));
  }

  /* ---- desenho ---- */
  const cam=new T.PerspectiveCamera(65,1,.5,900),mc=$('map').getContext('2d');
  const xs=BT?[-RA,RA]:P.map(p=>p.x),zs=BT?[-RA,RA]:P.map(p=>p.z),x0=Math.min(...xs),z0=Math.min(...zs),ms=300/Math.max(Math.max(...xs)-x0,Math.max(...zs)-z0),MX=x=>340-(20+(x-x0)*ms),MZ=z=>340-(20+(z-z0)*ms);
  const path=new Path2D();P.forEach((p,i)=>i?path.lineTo(MX(p.x),MZ(p.z)):path.moveTo(MX(p.x),MZ(p.z)));path.closePath();if(BT){path.moveTo(MX(RA),MZ(0));for(let i=1;i<=40;i++)path.lineTo(MX(Math.cos(i*.157)*RA),MZ(Math.sin(i*.157)*RA))}
  function layout(){
    const n=humans.length,m=$('map').style,s=Math.round(Math.min(innerWidth,innerHeight)*(n===3?.4:n>1?.22:.26));m.width=m.height=s+'px';
    [m.left,m.top]=n===3?[innerWidth*.75-s/2+'px',innerHeight*.75-s/2+'px']:n===4||n===2?[innerWidth/2-s/2+'px',innerHeight-s-8+'px']:['14px',innerHeight-s-14+'px'];
  }
  layout();
  function view(x,y,w,h){const Wd=innerWidth,Ht=innerHeight,a=[x*Wd,(1-y-h)*Ht,w*Wd,h*Ht];R.setViewport(...a);R.setScissor(...a);cam.aspect=a[2]/a[3]}
  let last=performance.now(),slow=0,hud=0;
  function draw(now,dt){
    if(rep)passaRep(dt);torc.forEach(m=>m.pu());
    for(const k of karts){const m=k.m,g=m.g,s=(k.small>0?.5:k.est>0?1.18:1)*(U.regra==='gigante'?1.45:1),sn=Math.sin(k.h),cs=Math.cos(k.h);g.position.set(k.x,k.y,k.z);g.rotation.y=k.h-(k.dr?k.dr*.42:0)+(k.spin>0?k.spin*11.4:0)+(k.giro>0?(1-k.giro)*6.283:0);g.scale.setScalar(g.scale.x+(s-g.scale.x)*Math.min(1,dt*8));
      m.b.rotation.z=k.st*.12*clamp(k.v/30,0,1);m.b.rotation.x=k.y>0?-clamp(k.vy*.025,-.3,.3):k.turbo>0?-.07:0;m.b.position.y=Math.abs(k.lat)>W+1.5&&Math.abs(k.v)>3&&!k.y?Math.random()*.2:Math.sin(now/45+k.c)*.025;m.wh.forEach((w,i)=>{if(i<2)w.rotation.y=-k.st*.5;w.r.rotation.x+=k.v*dt*1.4});
      m.sh.position.y=.19-k.y/g.scale.x;if(BT){if(!rep)g.visible=!k.fora;m.bal.forEach((b,i)=>{b.visible=i<k.vid;b.rotation.x=-.12-clamp(k.v,0,50)*.006+Math.sin(now/300+i*2+k.c)*.06})}m.bub.visible=k.est>0||k.shield>0&&(k.shield>2||now%240<140);m.bub.material=k.est>0?estM:bubM;
      if(U.state!=='race')continue;const tr=(x,z)=>[k.x-sn*z+cs*x,k.z-cs*z-sn*x];
      if(k.turbo>0)for(const x of[-.5,.5]){const[a,b]=tr(x,2.8);FX.emit(a,k.y+1.1,b,{cor:pick([0xffb02e,0xff6a2a,0xffe27a]),esp:1.5,vida:.22,tam:.9})}
      if(k.est>0){FX.emit(k.x,k.y+2,k.z,{cor:pick([0xff5a9a,0x5be6ff,0xffe27a,0x8aff7a]),esp:3,raio:1.6,vida:.5,tam:.6})}
      if(k.dr&&k.y<=0)for(const x of[-1.5,1.5]){const[a,b]=tr(x,1.4);FX.emit(a,.4,b,k.ch>.7?{cor:k.ch>1.7?0xff9a2a:0x4fd0ff,esp:4,v:[0,3,0],vida:.25,tam:.45,grav:9}:{cor:0xf2f2f2,esp:1,vida:.5,tam:.9,cresce:2,alfa:.7})}
      if(Math.abs(k.lat)>W+1.5&&k.v>8&&!k.y&&Math.random()<.5){const[a,b]=tr(rand(-1.3,1.3),1.8);FX.emit(a,.4,b,{cor:claro(DEF.beira),esp:2,v:[0,3,0],vida:.5,tam:.9,cresce:1})}}
    const live=U.state==='race'||U.state==='count';
    if(rep){const k=clip.k,q=rep.t-(clip.t-clip.f[0].t);view(0,0,1,1);cam.fov=q<-.9?46:38;let x,y,z;if(BT){const a=Math.atan2(k.x,k.z)+(q<-.7?.5:-.4),r=Math.hypot(k.x,k.z)-20;x=Math.sin(a)*r;z=Math.cos(a)*r;y=q<-.7?12:7}else if(q<-.9){[x,z]=at(6,W+4);y=3.2}else{[x,z]=at(9,-W+2);y=2.4}
      cam.position.set(x,y,z);cam.lookAt(k.x,1.8+k.y*.7,k.z);cam.updateProjectionMatrix();R.render(S,cam)}
    else if(!live){view(0,0,1,1);cam.fov=60;const a=now/9000;cam.position.set(mx+Math.cos(a)*(BT?66:150),BT?34:62,mz+Math.sin(a)*(BT?66:150));cam.lookAt(mx,0,mz);cam.updateProjectionMatrix();R.render(S,cam)}
    else{
      const vs=V(humans.length);if(humans.length===3){R.setViewport(0,0,innerWidth,innerHeight);R.setScissor(innerWidth/2,0,innerWidth/2,innerHeight/2);R.setClearColor(0x3a1a12);R.clear()}
      humans.forEach((k,i)=>{const kf=1-Math.exp(-dt*7);if(k.fora){k.fx=(k.fx||0)+dt;if(k.fx>1.6){view(...vs[i]);cam.fov=60;const a=now/7000;cam.position.set(Math.cos(a)*58,42,Math.sin(a)*58);cam.lookAt(0,0,0);cam.updateProjectionMatrix();R.render(S,cam);return}}else k.fx=0;k.cx+=(k.x-Math.sin(k.h)*10-k.cx)*kf;k.cz+=(k.z-Math.cos(k.h)*10-k.cz)*kf;
        view(...vs[i]);k.fv=(k.fv||0)+((k.turbo>0?12:0)-(k.fv||0))*kf;cam.fov=(cam.aspect>1.2?64:Math.min(82,2*Math.atan(.75/cam.aspect)*57.3))+k.fv;
        k.cy=(k.cy||0)+(k.y-(k.cy||0))*kf;const tr=k.turbo>0?.08:0;cam.position.set(k.cx+rand(-tr,tr),5.8+k.cy*.8,k.cz);cam.lookAt(k.x+Math.sin(k.h)*7,1.9+k.cy*.8,k.z+Math.cos(k.h)*7);cam.rotateZ(-k.st*.03);cam.updateProjectionMatrix();R.render(S,cam)});
    }
    $('map').hidden=!live||!!rep;flash=Math.max(0,flash-dt*3);$('big').style.background=flash>0?`rgba(255,255,255,${flash*.8})`:'';
    if(live&&!rep&&now-hud>66){hud=now;
      mc.clearRect(0,0,340,340);mc.lineJoin='round';mc.lineWidth=20;mc.strokeStyle='#3a1a12';mc.stroke(path);mc.lineWidth=11;mc.strokeStyle='#fff';mc.stroke(path);
      for(const k of karts){if(k.fora)continue;mc.beginPath();mc.arc(MX(k.x),MZ(k.z),k.p?14:9,0,7);mc.fillStyle=COL[k.c];mc.fill();mc.lineWidth=3;mc.strokeStyle='#3a1a12';mc.stroke()}
      const set=(e,v)=>{if(e._v!==v){e._v=v;e.textContent=v}};
      for(const k of humans){const[a,b,c,d,e,f]=k.el;if(BT){set(f,'Acertos: '+k.pts);set(a,k.fora?'Fora':'●'.repeat(k.vid));set(c,'Restam '+karts.filter(q=>!q.fora).length)}else{set(f,'Moedas: '+k.mo+'/10');set(a,k.rank+'º');set(c,`Volta ${clamp(k.lap,1,LAPS)}/${LAPS}`)}
        const r=[...k.p.rtt].sort((x,y)=>x-y);set(d,`${Math.abs(Math.round(k.v*3))} km/h`+(r.length?` · ${Math.round(r[r.length>>1]/2)} ms`:''));set(e,k.p.id!=='kb'&&!k.p.conn?'Celular desconectado':k.mt>0?k.msg:'');
        const it=k.roll>0?pick(Object.keys(ITEMS)):k.item;if(b._v!==it){b._v=it;b.innerHTML=it?icon(it):''}}
      engine()}
    else if(!live)engine();
  }

  return{begin,step,draw,layout,get trilha(){return rep?null:'kart'+TK},get tensao(){return U.state==='race'&&(BT?karts.filter(k=>!k.fora).length<3:humans.some(k=>k.lap===LAPS&&!k.done))},press(p,i){if(rep&&rep.t>.6)return fimRep();if(!p.k)return;if(i===1&&U.state==='race')p.k.use=true;if(i===2)p.k.ant=performance.now()},stop(){rep=clip=null;document.body.classList.remove('replay');$('map').hidden=true;humans=[];engine()},
    info:({k})=>k?{t1:BT?(k.fora?'Fora!':k.vid+(k.vid===1?' balão':' balões')):k.rank+'º',t2:rep?'Replay':BT?'Acerte os outros!':`Volta ${clamp(k.lap,1,LAPS)} de ${LAPS}`,it:k.roll>0?'?':k.item}:null,get karts(){return karts},near,P,ramps,ATQ,get rep(){return rep},fimRep};
};
