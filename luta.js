// Luta: até 4 lutadores. Versus, Duplas, Torneio e Sobrevivência; a partida é uma só e o visual (desenho ou realista) é trocável
GAMES.luta=U=>{
  const{$,T,R,VM,flat,mg,box,rb,ball,cyl,egg,glow,out,boneco,sky,tex,spots,parts,clamp,rand,pick,sfx,COL,nameOf,CAT}=U,ME=CAT.find(g=>g.id==='luta'),FIG=ME.fig,NF=FIG.length;
  const XM=15,PY=4.95,TIME=70,H=Math.PI/2,Q=Math.PI/4;let PLAT=[],ar=0,perigo=null,CH=false,fin=0,vit=null,WINS=2,MODO=0,onda=0,TOR=null,resta=0,cine=null,objs=[],trem=0,brisa=0,apr=0;
  const S=new T.Scene(),FXD=parts(S,350);let real=null;const RLS={},FX={emit:(...a)=>real?real.emite(...a):FXD.emit(...a),step:d=>real?real.FX.step(d):FXD.step(d)},hiss=(...a)=>U.hiss?.(...a);
  if(!document.getElementById('lutacss')){const e=document.createElement('style');e.id='lutacss';e.textContent='#lcb{position:absolute;top:26%;font-weight:800;color:#ffd23a;font-size:clamp(26px,6vh,58px);line-height:1;text-shadow:0 0 5px #15121c,0 3px 0 #15121c;transition:transform .08s}#lcb small{display:block;font-size:.42em;color:#fff}#lcb.e{left:4%}#lcb.d{right:4%;text-align:right}#fh .fu .sp s{background:#ff4a2a}body.real #fh>div{background:#0c0e12c0;border-radius:4px}body.real .hp{border-radius:2px;height:13px}#lci{position:absolute;inset:0;background:linear-gradient(#000 0 11%,#0000 11% 89%,#000 89%);opacity:0;transition:opacity .12s}#lci.on{opacity:1}';document.head.append(e)}

  /* ---- arenas ---- */
  const chao=(g,a,b,borda,t)=>{const m=new T.Mesh(new T.PlaneGeometry(40,10),new T.MeshBasicMaterial({map:t}));m.rotation.x=-H;m.position.set(0,.01,0);g.add(m,new T.Mesh(mg([[rb(41,1.6,10.5,.3),a,0,-.82,0],[rb(41.4,.5,.5,.2),borda,0,-.15,5.1]]),VM))};
  const piso=(a,b,n=4)=>tex(256,(x,z)=>{for(let i=0;i<n;i++)for(let j=0;j<n;j++){x.fillStyle=(i+j)%2?a:b;x.fillRect(i*z/n,j*z/n,z/n,z/n);x.strokeStyle='#0002';x.lineWidth=3;x.strokeRect(i*z/n,j*z/n,z/n,z/n)}},5,1.25);
  const plats=(g,L,f)=>L.forEach(([a,b])=>f(g,(a+b)/2,b-a,a,b));
  const predio=(L,x,z,w,h,c,j,r)=>{L.push([rb(w,h,4,.25),c,x,h/2,z],[rb(w+.5,.5,4.5,.2),r,x,h,z]);for(let y=1.8;y<h-1.2;y+=2.1)for(let i=-1;i<2;i++)L.push([rb(w*.18,1.1,.15,.06),(i*3+(y|0)+(x|0))%3?j:0x3a4766,x+i*w*.29,y,z+2])};
  const arvore=(L,x,z,k=1,c=0x57b34a)=>L.push([cyl(.25*k,.4*k,3*k),0x8a5a34,x,1.5*k,z],[ball(1.7*k),c,x,4*k,z],[ball(1.2*k),c,x-1.2*k,3.3*k,z+.3],[ball(1.25*k),c,x+1.2*k,3.5*k,z+.2]);
  const AR=[
    {P:[[-10,-4.5],[4.5,10]],f:[0xbfe6f7,60,170],mk(g){ // praça
      sky(g,{dir:[-30,50,-60],frente:1});chao(g,0xd8b48a,0,0xf2dcb8,piso('#f0d9b0','#e6c99a'));
      const L=[[box(240,1,70),0x7ccf5a,0,-1,-40],[box(240,.1,5),0xc9c2b4,0,-.45,-10]],c=[[0xff9d7a,0xc9503e],[0xffd36e,0xd0853a],[0x8fd3f0,0x4a8fc0],[0xf7a8c4,0xc05a86],[0xb8e08a,0x6aa04a]];for(let i=0;i<13;i++)predio(L,-48+i*8,-24-(i%2)*2,6.6,8+(i*5%7),c[i%5][0],0xeaf8ff,c[i%5][1]);
      for(const x of[-26,-17,-1,17,27])arvore(L,x,-13,1.1,x%2?0x57b34a:0x74c653);for(const x of[-9,9])L.push([cyl(.12,.16,6),0x3a4456,x,3,-8],[ball(.55),glow(0xfff0b0),x,6.2,-8]);
      L.push([cyl(2.6,3,.9,24),0xdfe6ea,0,0,-15.5],[cyl(2.2,2.2,.2,24),0x5bc4f0,0,.45,-15.5],[cyl(.4,.6,2),0xdfe6ea,0,1,-15.5],[ball(.7),0x8fdcf7,0,2.2,-15.5]);g.add(new T.Mesh(mg(L),VM));
      plats(g,this.P,(g,m,w,a,b)=>g.add(out(new T.Mesh(mg([[rb(w,.5,2.8,.2),0xb87a45,m,PY-.26,0],...[...Array(6)].map((_,i)=>[rb(w/6,.8,.2,.1),i%2?0xffffff:0xe8463a,a+w/12+i*w/6,PY-.75,-1.4]),[cyl(.14,.14,PY),0x8a5a34,a+.5,PY/2,-1],[cyl(.14,.14,PY),0x8a5a34,b-.5,PY/2,-1]]),VM))))}},
    {P:[[-4,4],[-14,-9.5],[9.5,14]],f:[0x2a2a5e,60,190],mk(g){ // telhado à noite
      sky(g,{a:0x141438,b:0x5a3f86,sol:0xfdf6d8,dir:[-34,40,-70],nuvem:.5,nc:0x4a3f7e,nb:0x3a3168,estrela:300,luz:.7,amb:.72,chao:0x5a4a8a,frente:1,cor:0xcfd4ff});chao(g,0x4a5270,0,0xe8c14a,piso('#6a7394','#5f6888'));
      const L=[],c=[0x3a3f6e,0x4a3f74,0x2f4a78,0x5a3a6a];for(let i=0;i<17;i++)predio(L,-64+i*8,-22-(i%3)*7,6.8,9+(i*7%13),c[i%4],glow(i%3?0xffdf80:0x8fe6ff),0x262a4e);for(let i=0;i<17;i++)L[0]&&L.push([box(7.5,14,4),0x23264a,-64+i*8,-7,-20]);
      L.push([rb(5,2.2,3,.3),0x7a86a8,-12,1,-7],[cyl(.9,.9,.3,20),0x3a4260,-12,2.2,-7],[cyl(1.6,1.6,3.2,20),0xa86a48,12,3.6,-8],[new T.ConeGeometry(1.9,1.4,20),0x6a4230,12,5.9,-8],...[-1,1].flatMap(a=>[-1,1].map(b=>[cyl(.12,.12,2.2),0x5a4a48,12+a,1,-8+b])),[rb(7,2.6,.4,.2),0x1c1f3c,0,7.6,-9],[rb(6.4,.25,.2,.1),glow(0xff4fa3),0,8.6,-8.7],[rb(6.4,.25,.2,.1),glow(0x4fe0ff),0,6.6,-8.7],...['-2','-1','0','1','2'].map((q,i)=>[rb(.7,1,.2,.15),glow([0xffc531,0xff4fa3,0x4fe0ff][i%3]),q*1.15,7.6,-8.7]),[cyl(.12,.12,6.5),0x3a4260,-2.6,3.2,-9.1],[cyl(.12,.12,6.5),0x3a4260,2.6,3.2,-9.1]);g.add(new T.Mesh(mg(L),VM));
      plats(g,this.P,(g,m,w)=>g.add(out(new T.Mesh(mg([[rb(w,.45,2.6,.15),0x8792b8,m,PY-.23,0],[rb(w-.2,.12,.15,.05),glow(0x4fe0ff),m,PY-.24,1.3],[cyl(.06,.06,14),0x3a4260,m-w/2+.4,PY+7,-1],[cyl(.06,.06,14),0x3a4260,m+w/2-.4,PY+7,-1]]),VM))))}},
    {P:[[-11,-6],[-2.5,2.5],[6,11]],f:[0x8a2f2a,50,170],mk(g){ // vulcão
      sky(g,{a:0x3a1430,b:0xff8a4a,sol:0,nuvem:1.2,nc:0x7a2f44,nb:0x5a2238,luz:.7,amb:.7,chao:0xff7a3a,dir:[-20,50,40],cor:0xffd9b0});chao(g,0x5a3a44,0,0x3a242e,piso('#7a5560','#6e4b57',3));
      const L=[[box(260,1,90),glow(0xff7a1a),0,-2.6,-45]];for(let i=0;i<26;i++){const x=-70+(i*37%140),z=-9-(i*13%50);L.push([egg(2+i%3,.6,1.4,8,6),0x4a2c36,x,-2,z])}
      L.push([new T.ConeGeometry(30,34,14),0x5a2f3c,-8,12,-75],[cyl(7,8,3,14),glow(0xffb03a),-8,28,-75],[new T.ConeGeometry(20,20,12),0x4a2838,-48,6,-70],[new T.ConeGeometry(22,24,12),0x4a2838,40,8,-72]);for(const x of[-22,-16,16,23])L.push([new T.ConeGeometry(1.5,7+x%4,7),0x6a4450,x,2,-10],[new T.ConeGeometry(1,4,7),0x7a5260,x+1.7,1,-9]);g.add(new T.Mesh(mg(L),VM));
      plats(g,this.P,(g,m,w)=>g.add(((q)=>(q.userData.pl=1,q))(out(new T.Mesh(mg([[rb(w,.7,2.8,.3),0x8a6470,m,PY-.36,0],[egg(w*.36,.9,1),0x6e4b57,m,PY-.8,0],[egg(.2,.5,.2),glow(0xff9a3a),m,PY-1.5,.7]]),VM)))))}},
    {P:[[-13,-7],[3,9]],f:[0xe0a08a,60,190],mk(g){ // porto no fim da tarde
      sky(g,{a:0x4a4a8a,b:0xffb48a,sol:0xffe6b0,dir:[-40,16,-60],nuvem:.9,nc:0xe89a9a,nb:0xb8708a,luz:.65,amb:.75,chao:0x8a6a7a,frente:1,cor:0xffe0c0});chao(g,0x7a7f8a,0,0xffc531,piso('#9aa0a8','#8f959e'));
      const L=[[box(260,1,120),0x3a6a9a,0,-2.4,-62]],c=[0xc9583e,0x3e7ab0,0x5a9a5a,0xc99a3a,0x8a5ac0];for(let i=0;i<14;i++)for(let k=0;k<1+i*7%3;k++)L.push([rb(6.6,2.8,3,.2),c[(i+k*2)%5],-46+i*7.1,1.4+k*2.85,-11-(i%2)*3],...[-2,-1,0,1,2].map(q=>[rb(.2,2.3,.15,.05),0x2b2f3a,-46+i*7.1+q*1.2,1.4+k*2.85,-9.4-(i%2)*3]));
      L.push([rb(34,6,7,1.2),0x8a2f2a,16,0,-34],[rb(10,5,5,.4),0xf2f2ee,26,5.5,-34],[cyl(1,1,4),0xffc531,26,9.5,-34]);for(const x of[-22,-8])L.push([rb(1,24,1,.2),0xffa52e,x,12,-20]);L.push([rb(40,1.2,1.2,.2),0xffa52e,-6,23,-20],[rb(14,.2,.2,.05),0x2b2f3a,-4,16,-20,0,0,H]);g.add(new T.Mesh(mg(L),VM));
      plats(g,this.P,(g,m,w)=>g.add(out(new T.Mesh(mg([[rb(w,.45,2.8,.12),0xffa52e,m,PY-.23,0],[cyl(.07,.07,16),0x2b2f3a,m-w/2+.4,PY+8,-1],[cyl(.07,.07,16),0x2b2f3a,m+w/2-.4,PY+8,-1],...[...Array(7)].map((_,i)=>[rb(.35,.3,.08,.03),i%2?0x2b2f3a:0xffa52e,m-w/2+.6+i*(w-1.2)/6,PY-.24,1.42])]),VM))))}},
    {P:[[-7,-1],[7,13]],f:[0x2a3448,40,120],mk(g){ // estação de metrô
      sky(g,{a:0x20283a,b:0x3a4660,sol:0,nuvem:0,luz:.6,amb:.85,chao:0x8a94a8,dir:[-10,40,40]});chao(g,0x5a6478,0,0xffd23a,piso('#aab4c4','#9ca6b8'));
      const L=[[box(120,16,.6),0xd8e0ea,0,6,-15],[box(120,.6,24),0x4a5468,0,12.5,-6],[box(120,.4,7),0x2b3040,0,-1.6,-11],...[-12.3,-9.6].map(z=>[box(120,.2,.25),0x9aa4b4,0,-1.2,z])];for(let i=0;i<9;i++)L.push([rb(1.3,12.5,1.3,.15),0x4a90d8,-32+i*8,6.2,-6.6],[rb(1.5,.5,1.5,.1),0xffffff,-32+i*8,.3,-6.6]);for(let i=0;i<8;i++)L.push([rb(5,.2,.5,.08),glow(0xf4fbff),-28+i*8,11.9,-3],[rb(6,3,.2,.1),[0xe8453a,0x3fae6a,0xffc531][i%3],-28+i*8,6.4,-14.6]);g.add(new T.Mesh(mg(L),VM));
      const V=[];for(let i=0;i<4;i++){V.push([rb(17,5.4,3.4,.5),0xf2f4f8,i*17.6,2,0],[rb(17.1,.7,3.5,.1),0xe8453a,i*17.6,.6,0]);for(let k=0;k<5;k++)V.push([rb(2.1,1.7,.1,.2),glow(0xffe9b0),i*17.6-6.4+k*3.2,2.9,1.72])}this.tr=new T.Mesh(mg(V),VM);this.tr.position.set(200,0,-11);g.add(this.tr);
      plats(g,this.P,(g,m,w)=>g.add(out(new T.Mesh(mg([[rb(w,.5,2.6,.12),0x3a4660,m,PY-.25,0],[rb(w-.6,.3,.12,.05),glow(0xffd23a),m,PY-.26,1.3],[cyl(.08,.08,8),0x9aa4b4,m-w/2+.5,PY+4,-1],[cyl(.08,.08,8),0x9aa4b4,m+w/2-.5,PY+4,-1]]),VM))))}},
    {P:[[-3.5,3.5],[-14,-9.5],[9.5,14]],f:[0x3a3a6a,60,190],mk(g){ // templo na neve, à noite
      sky(g,{a:0x141a40,b:0x5a5a9a,sol:0xfdf6e0,dir:[20,40,-70],nuvem:.4,nc:0x4a4a7e,nb:0x3a3a68,estrela:320,luz:.65,amb:.75,chao:0x8a90c0,frente:1,cor:0xdce4ff});chao(g,0x5a5f78,0,0xc9392e,piso('#9aa2b8','#8d95ac',5));
      const L=[[box(260,1,80),0xe6ecf8,0,-1,-46]];for(const s of[-1,1])L.push([cyl(.6,.75,12,14),0xd8382c,s*8,6,-13],[cyl(.9,1,1,14),0x2b2f3a,s*8,.5,-13]);L.push([rb(23,1.2,1.4,.3),0x2b2f3a,0,12.6,-13],[rb(21,.9,1,.2),0xd8382c,0,11.6,-13],[rb(18,.8,.8,.2),0xd8382c,0,9.4,-13],[rb(1.4,1.6,.4,.1),0xffd23a,0,10.5,-12.6]);
      for(const[x,k]of[[-28,1],[28,1.2]])for(let q=0;q<3;q++)L.push([rb(12*k-q*3,3,7,.3),0x7a3a34,x,1.5+q*5,-24],[new T.CylinderGeometry(3.5*k,(9-q*1.6)*k,2.2,4,1),0x2b3050,x,4+q*5,-24,0,Math.PI/4,0]);for(let i=0;i<9;i++)L.push([new T.ConeGeometry(16,20+i%3*8,7),0x4a5080,-80+i*20,6,-66]);for(let i=0;i<22;i++)L.push([cyl(.16,.2,11,7),0x4f9a5a,(i%2?1:-1)*(13+i*.8),5,-10-(i%4)]);for(const x of[-13,-4.5,4.5,13])L.push([cyl(.1,.1,3.4),0x2b2f3a,x,1.7,-6.5],[rb(1,1.3,1,.3),glow(0xffb04a),x,3.8,-6.5],[rb(1.4,.3,1.4,.1),0x2b2f3a,x,4.6,-6.5]);g.add(new T.Mesh(mg(L),VM));
      plats(g,this.P,(g,m,w)=>g.add(out(new T.Mesh(mg([[rb(w,.5,2.8,.12),0xb8432e,m,PY-.26,0],[rb(w+.5,.25,3.1,.1),0xeef2fa,m,PY-.02,0],[rb(.4,PY,.4,.08),0x7a2a20,m-w/2+.4,PY/2-.3,-1.1],[rb(.4,PY,.4,.08),0x7a2a20,m+w/2-.4,PY/2-.3,-1.1]]),VM))))}}];
  const plCH=new T.Group();[-10.5,10.5].forEach(m=>plCH.add(out(new T.Mesh(mg([[rb(5,.7,2.8,.3),0x8a6470,m,PY-.36,0],[egg(1.8,.9,1),0x6e4b57,m,PY-.8,0]]),VM))));S.add(plCH);
  AR.forEach(a=>{a.g=new T.Group();a.mk(a.g);a.g.visible=false;S.add(a.g)});
  function arena(i){CH=i===3;ar=CH?2:i>3?i-1:i;AR.forEach((a,n)=>a.g.visible=n===ar);PLAT=CH?[[-13,-8],[8,13]]:AR[ar].P;AR[2].g.children.forEach(o=>{if(o.userData.pl)o.visible=!CH});plCH.visible=CH;S.fog=new T.Fog(...AR[ar].f);poeReal()}
  // visual realista: um cenário por arena, carregado quando ela é usada
  let querReal=false,avisoReal=null;const chv=()=>CH?'c':ar;
  async function poeReal(av){const c=chv();if(!querReal){if(real){real.liga(false);real=null}return}if(RLS[c]?.ok){if(real&&real!==RLS[c])real.liga(false);real=RLS[c];return}const q=RLS[c]||(RLS[c]=LREAL(U,CXR(ar,CH)));try{await q.carrega(av||avisoReal||(()=>{}));q.ok=true;avisoReal?.(0,0)}catch(e){delete RLS[c];if(av)throw e;console.error(e);return}if(querReal&&chv()===c){if(real&&real!==q)real.liga(false);real=q}}

  /* ---- objetos do cenário: quebram, explodem, dá para erguer e jogar ---- */
  const OG={caixa:mg([[rb(1.6,1.6,1.6,.1),0xc98a4b,0,.8,0],[rb(1.7,.24,1.7,.05),0x9a6232,0,.25,0],[rb(1.7,.24,1.7,.05),0x9a6232,0,1.38,0]]),barril:mg([[cyl(.7,.7,1.9,18),0xd8402e,0,.95,0],[cyl(.75,.75,.13,18),0xffffff,0,.6,0],[cyl(.75,.75,.13,18),0xffffff,0,1.3,0],[rb(.5,.5,.1,.05),0xffd23a,0,.96,.68,0,0,Math.PI/4]]),vaso:mg([[cyl(.7,.42,1.1,16),0x4a90b8,0,.55,0],[cyl(.78,.78,.18,16),0x3a7aa0,0,1.1,0],[ball(.75),0x57b34a,0,1.75,0],[ball(.4),0x74c653,.4,2.2,.2]]),maquina:mg([[rb(1.9,3.3,1.3,.12),0xe8352c,0,1.65,0],[rb(1.15,1.9,.1,.05),glow(0xbfe9ff),-.25,2.05,.64],[rb(.35,.9,.1,.04),0x2b2f3a,.65,2.1,.64],[rb(1.2,.35,.1,.05),0x2b2f3a,-.2,.6,.64]]),pedra:mg([[new T.IcosahedronGeometry(.95,1),0x7a5a64,0,.75,0],[new T.IcosahedronGeometry(.4,0),0x8a6a74,.7,.3,.4]])},OH={caixa:13,barril:12,vaso:7,maquina:26,pedra:18};
  const OA=[[['caixa',-7],['vaso',7.5],['caixa',12]],[['caixa',-12],['barril',9]],[['barril',-4.5],['pedra',4.2],['pedra',13]],[['barril',-3.5],['caixa',-10],['barril',12],['caixa',1]],[['maquina',-11],['vaso',3],['maquina',4.8]],[['vaso',-7.5],['barril',6.5],['vaso',12.5]]];
  function poeObjs(){objs.forEach(o=>S.remove(o.m));objs=OA[ar].map(([t,x])=>{const m=out(new T.Mesh(OG[t],VM));m.position.set(x,0,-1.5);S.add(m);return{t,x,hp:OH[t],m,ry:rand(-.4,.4),tr:0}})}
  function quebra(o,dir,src){if(o.dead)return;o.dead=true;S.remove(o.m);objs=objs.filter(q=>q!==o);FX.emit(o.x,1.2,-.8,{n:26,cor:{caixa:0xc98a4b,barril:0xd8402e,vaso:0x4a90b8,maquina:0xbfe9ff,pedra:0x7a5a64}[o.t],esp:9,v:[dir*5,6,1],vida:.7,tam:.6,grav:20});hiss(.25,.3,o.t==='vaso'||o.t==='maquina'?5000:1400);sfx(210,60,.18,'square',.12);shake=Math.min(.8,shake+.25);if(src)src.sp=Math.min(100,src.sp+10);
    if(o.t==='barril')explode(o.x,1,src||F[0],16);else if(!food&&Math.random()<(o.t==='maquina'?1:.5))cai(pick(['kit','kit','taco','bomba','raio','pimenta','escudo']),o.x,2.5)}
  function bateObj(o,d,dir,src){o.hp-=d;o.tr=.25;o.d=dir;burst(o.x-dir*.6,1.4,5,4,6);hiss(.07,.18,1800);if(o.hp<=0)quebra(o,dir,src)}
  const cai=(t,x,y=16)=>{food={t,x:clamp(x,-13,13),y,m:out(new T.Mesh(IG[t],VM))};S.add(food.m)};
  function explode(x,y,own,d=19){shake=1;sfx(160,30,.6,'sawtooth',.25);hiss(.5,.35,500);FX.emit(x,y+.5,1,{n:22,cor:0xffa52e,esp:9,vida:.45,tam:1.3});FX.emit(x,y+.5,.8,{n:12,cor:0x5a5560,esp:4,vida:.8,tam:1.6,cresce:1});for(const q of F)if(!(own.boss&&q.boss)&&Math.hypot(Math.max(0,Math.abs(q.x-x)-rz(q)),q.boss?0:q.y+1.5-y)<4)hurt(q,q===own?8:d,13,13,own,Math.sign(q.x-x)||1);for(const o of[...objs])if(Math.abs(o.x-x)<3.6)quebra(o,Math.sign(o.x-x)||1,own)}

  /* ---- lutadores ---- */
  const VIS=[ // aparência de cada um; c = cor do jogador
    c=>({pele:0xd99a6c,cab:'curto',cabelo:0x2a1a14,blusa:c,manga:0,calca:c,bermuda:1,sapato:0x22242c,luva:0xe8352c,luvona:1,cinto:0xffffff,w:1.06}),
    c=>({pele:0xb87748,cab:'rabo',cabelo:0x2b1712,blusa:c,manga:0,calca:0x2b2f45,cinto:0xff5a9a,luva:0xffffff,sapato:0xff5a9a,w:.9}),
    c=>({pele:0xf2bd92,cab:'espeto',cabelo:0xffb52e,blusa:0xffffff,manga:1,calca:0xffffff,cinto:0x20232c,sapato:0xf2bd92,w:.98,hd:[[new T.TorusGeometry(.53,.075,8,20),c,0,.66,0,H,0,0],[rb(.12,.6,.06,.03),c,.12,.4,-.62,.3,0,.2],[rb(.12,.5,.06,.03),c,-.08,.42,-.62,.4,0,-.2]],tr:[[rb(.13,1,.08,.03),c,-.2,.9,.38,0,0,-.45],[rb(.13,1,.08,.03),c,.2,.9,.38,0,0,.45]]}),
    c=>({pele:0xe2a07a,cab:'careca',cabelo:0x5a2f1c,blusa:c,manga:0,calca:0x3a2f55,cinto:0xffc531,sapato:0x7a2f2a,w:1.35,luva:0x4a3a34,hd:[[egg(.42,.34,.24),0x5a2f1c,0,-.02,.34],[egg(.28,.08,.1),0x5a2f1c,0,.18,.52]],tr:[[egg(.62,.5,.3),c,0,.45,.34]]}),
    c=>({pele:0xf2bd92,cab:'careca',cabelo:0x1c1c28,blusa:0x2a2a3c,manga:2,calca:0x2a2a3c,cinto:c,sapato:0x1c1c28,luva:c,w:.88,hd:[[egg(.58,.6,.55),0x2a2a3c,0,.44,-.07],[egg(.44,.24,.3),0x2a2a3c,0,.1,.3],[new T.TorusGeometry(.57,.07,8,20),c,0,.68,-.03,H,0,0]],tr:[[new T.TorusGeometry(.3,.14,8,16),c,0,1.42,0,H,0,0],[rb(.24,.9,.08,.04),c,.15,1.05,-.55,-.5,0,.2],[rb(.1,1.6,.1,.04),0xaab4c4,.1,.8,-.48,0,0,.7]]}),
    c=>({pele:0x9fb0c4,cab:'careca',cabelo:0x5a6880,blusa:c,manga:2,calca:0x5a6880,sapato:0x3a4458,luva:0x3a4458,luvona:1,w:1.22,olho:0x20232c,hd:[[rb(1.12,.98,1,.2),0xb8c6d8,0,.4,-.02],[rb(.9,.34,.2,.1),0x1c2434,0,.46,.46],[egg(.13,.1,.08),glow(0x5bf0ff),-.2,.46,.55],[egg(.13,.1,.08),glow(0x5bf0ff),.2,.46,.55],[cyl(.04,.04,.4),0x5a6880,0,1.05,0],[ball(.11),glow(0xff5040),0,1.28,0]],tr:[[cyl(.24,.24,.12,20),0x1c2434,0,.8,.4,H,0,0],[cyl(.17,.17,.14,20),glow(0x5bf0ff),0,.8,.42,H,0,0]]})];
  VIS.push(()=>({pele:0xc9583e,cab:'careca',cabelo:0x2b1712,blusa:0xc9583e,manga:0,calca:0x3a2438,sapato:0x2b1a28,luva:0x7a2a24,luvona:1,cinto:0xffc531,w:1.6,olho:0x20101a,hd:[...[-1,1].flatMap(d=>[[new T.ConeGeometry(.2,.75,10),0xf6e6c4,d*.42,.95,0,0,0,-d*.55],[rb(.3,.12,.1,.04),0x2b1712,d*.22,.7,.48,0,0,d*.35],[new T.ConeGeometry(.07,.22,7),0xffffff,d*.14,.2,.52]]),[egg(.34,.2,.2),0x2b1712,0,-.06,.36]],tr:[[egg(.75,.6,.4),0xe0785a,0,.55,.34],[new T.TorusGeometry(.62,.1,8,20),0x8b95a5,0,1.3,0,H,0,0],[ball(.24),glow(0xffb03a),0,.75,.74],...[-1,1].map(d=>[new T.ConeGeometry(.24,.6,9),0xf6e6c4,d*1.15,1.55,0,0,0,-d*.7])]}));
  function build(f,c){const m=boneco(VIS[f](c)),sh=new T.Mesh(new T.CircleGeometry(.95,20),flat(0,{transparent:true,opacity:.28,depthWrite:false}));sh.rotation.x=-H;S.add(sh,m.g);m.g.scale.setScalar(f===6?2.5:f===5?1.06:1);if(f===6)sh.geometry=new T.CircleGeometry(2.6,24);
    const bat=out(new T.Mesh(mg([[cyl(.17,.09,1.9),0xd9a05a,0,.9,0],[cyl(.1,.1,.5),0x3a2f55,0,.1,0]]),VM)),bom=out(new T.Mesh(mg([[ball(.42),0x2b2f3a,0,0,0],[cyl(.12,.12,.2),0x8b95a5,0,.45,0],[ball(.1),glow(0xffb03a),0,.65,0]]),VM));bat.rotation.x=H;bat.position.set(0,-.64,0);bom.position.set(0,-.95,0);const obj=out(new T.Mesh(OG.caixa,VM));obj.position.set(0,3.6,.3);m.t.add(obj);m.j[1].add(bat,bom);bat.visible=bom.visible=obj.visible=false;return{...m,sh,bat,bom,obj}}

  // pose: [tronco x, tronco y, braço D, cotovelo D, braço E, cotovelo E, perna D, joelho D, perna E, joelho E, altura, deitar]
  const PO={idle:[.12,.3,-.6,-1.7,-1,-1.5,.3,.35,-.4,.4,-.06,0],jump:[.1,.2,-.4,-1.2,-1.6,-.8,-1,1.6,-.3,1.2,0,0],
    s0:[.2,.7,-1.6,0,-.8,-1.9,.45,.3,-.5,.4,-.08,0],s1:[.2,-.55,-.7,-1.9,-1.6,0,.45,.3,-.5,.4,-.08,0],s2:[-.15,.7,-2.7,-.2,-.6,-1.6,.3,.2,-.3,.3,.12,0],
    ch:[-.45,.5,.5,-1,-.9,-1.4,-1.75,.05,.15,.2,0,0],ar:[-.2,.3,.6,-.8,-1.2,-1,-1.1,0,.3,1.5,0,0],df:[.3,0,-1.5,-2.1,-1.5,-2.1,.35,.6,-.5,.7,-.2,0],
    ai:[-.55,-.3,.6,-.6,.5,-.8,-.4,.5,.2,.4,-.05,0],ko:[-.1,0,-2.4,-.2,-2.2,-.3,-.2,.3,.1,.2,-1.15,-1.5],vi:[-.12,0,-2.9,-.3,-2.9,-.3,.05,.05,-.05,.05,0,0],
    e0a:[-.35,0,-3,-.4,-3,-.4,.3,.3,-.5,.5,0,0],e0b:[.75,0,-1,-.1,-1,-.1,.5,.5,-.8,.9,-.35,0],e1:[.15,.8,-1.7,0,-.5,-1.2,.4,.2,-.5,.4,0,0],e2:[-.1,0,1.2,-.2,-1.5,-.2,-1.55,0,.1,.25,0,0],e3:[.85,0,-1.2,-1.5,-1.2,-1.5,.7,.6,-.9,.9,-.2,0],
    e4:[.3,.9,-1.7,0,-2.4,-.3,.7,.3,-.8,.6,-.25,0],e5:[-.1,0,-1.6,0,-1.6,0,.3,.3,-.4,.4,-.1,0],gp:[.5,0,-2.8,-.2,-2.8,-.2,-1.2,1.7,-1.2,1.7,0,0],bt:[.3,-.9,-1.5,0,-1.2,-.6,.5,.3,-.5,.4,-.1,0],bt0:[-.1,.9,-2.6,-.7,-1.2,-1,.3,.2,-.3,.3,0,0],th:[.4,-.6,-1.7,0,-.6,-1.2,.5,.3,-.5,.4,0,0],
    ag:[.35,0,-1.55,-.2,-1.55,-.2,.5,.4,-.5,.5,-.1,0],ag2:[-.35,0,-3,-.1,-3,-.1,.3,.2,-.4,.3,0,0],ag3:[.7,.5,-1.2,0,-1.2,0,.7,.4,-.7,.6,-.2,0],pr:[-.3,0,-2.6,-.5,-2.6,-.5,-.6,1,-.3,1.2,0,-1.1],
    b0:[-.3,0,-3,-.3,-3,-.3,.3,.2,-.4,.3,0,0],b1:[1,0,-.9,0,-.9,0,.6,.7,-.8,.9,-.35,0],b2:[.15,1,-1.5,-.4,-.4,-1.2,.4,.2,-.5,.4,0,0],b3:[.3,-1.1,-1.6,0,-.6,-1.4,.6,.3,-.6,.4,-.1,0],b4:[-.3,0,-1,-1.9,-1,-1.9,.2,.2,-.2,.2,0,0],b5:[.6,0,.3,-.6,.3,-.6,.8,1.3,.5,1.2,-.55,0],b6:[.75,0,-.4,-.3,-.4,-.3,-.7,1.7,.9,1.6,-.75,0],
    p0:[.05,-.65,.55,-2.2,-1,-1.8,.35,.45,-.5,.5,-.12,0],p1:[.05,.7,-1.1,-1.8,.55,-2.2,.35,.45,-.5,.5,-.12,0],pch:[-.12,.3,-.3,-1.4,-1,-1.6,-1.55,2,.1,.3,0,0],
    ra:[.45,.5,-.5,-.9,-.3,-1.1,-1.45,.05,-1.15,2.15,-.85,0,.4,.4],la:[-.28,.6,-3,-.1,-.3,-1.5,.45,.2,-.35,.6,.14,0],c2:[-.35,1.1,.5,-.9,-.6,-1.4,-1.85,.05,.2,.25,.05,0,.7,.5],ac:[.35,.2,.5,-.7,-.7,-1.1,-1.05,.05,-1.6,2,0,0,.5,.5],es:[.7,0,-1.3,-2,-1.3,-2,-1.3,2.1,-1,2,-.8,0],
    pv:[-.12,.3,-1.5,-1,.15,-.35,.15,.15,-.2,.15,0,0,.1,.3],pv2:[-.12,.3,-1.5,-2,.15,-.35,.15,.15,-.2,.15,0,0,.1,.3],ob:[-.15,0,-2.9,-.25,-2.9,-.25,.25,.25,-.3,.3,0,0],caido:[-.1,0,-1,-.7,-.7,-.6,-.4,.8,.1,.4,-1.15,-1.5,.5,.5],levanta:[.7,.3,-.9,-.4,-.5,-1,-.8,1.8,.3,1.6,-.7,0]};
  for(const k in PO){while(PO[k].length<16)PO[k].push(0)}
  const PRE={s0:'p0',s1:'p1',s2:'p0',ch:'pch',c2:'pch',la:'p0',e1:'p0',e4:'p1',ag:'p0'};
  // golpe: preparo, fim do acerto, duração, alcance, dano, empurrão x e y, pose
  const MV={s0:[.06,.16,.25,2.2,5,5,2,'s0'],s1:[.06,.16,.25,2.2,5,5,2,'s1'],s2:[.09,.2,.42,2.3,9,10,13,'s2'],ch:[.15,.27,.44,2.700,10,11,6,'ch'],ar:[.06,.34,.42,2.300,9,9,5,'ar'],
    e0:[.32,.42,.7,2.6,14,9,13,'e0b'],e1:[.12,.5,.6,0,0,0,0,'e1'],e2:[.08,.78,.9,2.700,6,6,4,'e2'],e3:[.14,.6,.75,2,20,17,11,'e3'],e4:[.16,.34,.6,2.8,24,14,12,'e4'],e5:[.3,.95,1.1,0,0,0,0,'e5'],
    gp:[.02,3,3.1,1.7,9,7,7,'gp'],bt:[.16,.28,.46,3.3,14,15,9,'bt'],ag:[.1,.22,.42,2.1,0,0,0,'ag'],th:[.1,.11,.35,0,0,0,0,'th'],ra:[.1,.24,.46,2.8,7,3,6,'ra'],la:[.1,.24,.5,2.3,11,4,17.5,'la'],c2:[.14,.32,.54,2.9,12,15,7,'c2'],ac:[.06,.32,.42,2.5,10,12,2,'ac'],es:[0,.3,.36,0,0,0,0,'es'],pv:[0,.9,.95,0,0,0,0,'pv']};
  const ENAME=['Marretada!','Bola de energia!','Giratória!','Investida!','Corte sombrio!','Raio de energia!',''];
  const SPD=[1,1.05,1.1,.9,1.2,.88],POW=[1.05,1,.95,1.16,.88,1.14,1];

  let F=[],shots=[],pgT=8,food=null,foodT=9,round=0,phase='',pt=0,clock=TIME,stop=0,slow=0,shake=0,els=[],count=0;
  const live=()=>U.state==='race'||U.state==='count',buzz=k=>{if(k.p)k.p.bz++};
  const mk=(c,f,name,p)=>({c,f,name,p,m:build(f,new T.Color(COL[c]).getHex()),w:0,dealt:0,pose:[...PO.idle],mr:0});
  const BC=[0xffffff,0xffc531,0x5bd0ff,0xff5a3a,0xc9b49a];
  const burst=(x,y,n,c,v=9)=>FX.emit(x,y,1,{n:n*1.6|0,cor:BC[c],esp:v,vida:.4,tam:.5,grav:16});
  const poeira=(x,y,n=6)=>FX.emit(x,y+.2,.6,{n,cor:0xe9dcc4,esp:2.4,vida:.45,tam:.8,cresce:1.4,alfa:.8});
  const SG={pao:mg([[ball(.5),glow(0x9ff0ff)],[ball(.36),glow(0xffffff),0,0,.25]]),onda:mg([[new T.ConeGeometry(.9,2.2,7),0xb9a08c,0,.8,0],[new T.ConeGeometry(.6,1.4,7),0xffc531,.7,.5,0]]),bomba:mg([[ball(.5),0x2b2f3a],[cyl(.14,.14,.2),0x8b95a5,0,.52,0],[ball(.12),glow(0xffb03a),0,.72,0]]),fogo:mg([[egg(.8,1.7,.8),glow(0xff7a1a),0,1.2,0],[egg(.45,1,.45),glow(0xffe070),0,1,.3]]),raio:mg([[cyl(.35,.35,18),glow(0xffffff),0,9,0],[cyl(.7,.7,18),glow(0x8fd8ff),0,9,-.3]])};
  const IG={pimenta:mg([[egg(.34,.75,.34),0xe8352c,0,.75,0,0,0,.35],[cyl(.07,.1,.4),0x3fae49,-.3,1.5,0,0,0,.4]]),escudo:mg([[egg(.7,.85,.2),0x5bd0ff,0,.85,0],[egg(.45,.55,.28),0xffffff,0,.85,0]]),kit:mg([[rb(1.4,1.05,.9,.2),0xffffff,0,.6,0],[rb(.28,.75,.1,.04),0xe8352c,0,.6,.45],[rb(.75,.28,.1,.04),0xe8352c,0,.6,.45]]),taco:mg([[cyl(.2,.11,2),0xd9a05a,0,.9,0,0,0,.6]]),bomba:mg([[ball(.6),0x2b2f3a,0,.7,0],[cyl(.17,.17,.25),0x8b95a5,0,1.3,0],[ball(.14),glow(0xffb03a),0,1.55,0]]),raio:mg([[rb(.5,1,.3,.1),glow(0xffd23a),.12,1.2,0,0,0,-.4],[rb(.5,1,.3,.1),glow(0xffd23a),-.12,.6,0,0,0,-.4]])};
  const shoot=o=>{const m=out(new T.Mesh(o.t==='obj'?OG[o.ot]:SG[o.t],VM));S.add(m);shots.push({m,age:0,hit:new Set([o.own]),...o})};
  const clean=()=>{shots.forEach(o=>S.remove(o.m));shots=[];if(food){S.remove(food.m);food=null}if(perigo?.m)S.remove(perigo.m);perigo=null;brisa=0;trem=0;cine=null;foodT=rand(4,7)};

  function reset(){
    clean();poeObjs();round++;phase='intro';pt=1.7;clock=TIME;slow=0;const n=F.length;
    F.forEach((k,i)=>Object.assign(k,{x:n<2?0:-9+18*i/(n-1),y:0,vx:0,vy:0,d:i<n/2?1:-1,hp:100,lag:100,guard:100,air:false,jumps:0,mv:null,t:0,hit:new Set(),stun:0,inv:0,blk:false,dead:false,buf:-1,bt:0,combo:0,ct:0,hc:0,ht:0,drop:0,wk:0,sq:0,in:{s:0,b:0},ai:0,win:false,arma:null,usos:0,par:0,mx:100,seq:'',fur:0,jaf:false,pim:0,bolha:0,dc:0,morte:0,pega:null,preso:null,esc:0,volta:0}));perigo=null;fin=0;vit=null;if(CH){const b=F.find(k=>k.boss),hu=F.filter(k=>!k.boss);b.mx=b.hp=b.lag=(230+260*hu.length)*[.75,1,1.25][U.level];b.x=8;b.d=-1;b.at=null;b.esp=1.5;b.prox=3;hu.forEach((k,i)=>{k.x=-11+i*3;k.d=1});clock=150}pgT=rand(6,9);
    apr=round===1&&MODO!==3&&!CH?F.length*1.15:0;if(apr)pt+=apr;U.big(MODO===3?'Sobrevivência':CH?'Golias!':MODO===2?'Etapa '+(TOR.i+1):'Round '+round,MODO>1?13:20);sfx(330,330,.3,'triangle');
  }
  function begin(ps){
    F.forEach(k=>{S.remove(k.m.g,k.m.sh);k.m.livre()});
    MODO=U.noite||(ME.on||0)===3?0:ME.on2||0;if(MODO!==2)TOR=null;else if(!TOR||TOR.fim||U.state==='lobby')TOR={i:0,l:[[0,1,4,6],[4,2,6,1],[5,0,2,4]][Math.floor(Math.random()*3)],p:{},b:null};WINS=MODO===2?1:2;
    arena(TOR?TOR.l[TOR.i]:ME.on||0);F=ps.map(p=>p.k=mk(p.c,p.f%NF,nameOf(p),p));
    const livres=()=>[2,1,0,3,4,5].filter(c=>!F.some(k=>k.c===c)),bot=(f)=>{const c=livres()[0];F.push(mk(c,f??pick(FIG.map((_,i)=>i).filter(i=>!F.some(k=>k.f===i))),'',null));const k=F[F.length-1];k.name=FIG[k.f];return k};
    if(MODO===2){if(TOR.b)for(const[f]of TOR.b)bot(f);else{while(F.length<4)bot();TOR.b=F.filter(k=>!k.p).map(k=>[k.f])}}else if(MODO===1)while(F.length<4)bot();else if(!CH&&MODO!==3&&F.length<2)bot();
    F.forEach((k,i)=>k.eq=MODO===1?(i>>1):MODO===3||CH?0:i);onda=0;resta=0;
    if(CH){const b=mk(2,6,'Golias',null);b.boss=true;b.eq=9;F.push(b)}
    F.forEach(k=>k.sp=0);round=0;U.state='race';
    const e=document.createElement('div');e.id='fh';els=F.map(k=>{const d=document.createElement('div');d.innerHTML='<p><b></b><i></i><i></i></p><div class="hp"><u></u><s></s></div><div class="sp"><s></s></div>';const b=d.querySelector('b');b.textContent=k.name+(k.p?' · '+FIG[k.f]:'');b.style.color=k.c===2?'#ff8a80':k.c===1?'#8fc0ff':COL[k.c];d.querySelector('.hp s').style.background=k.boss?'#ff5a3a':COL[k.c];if(k.boss)d.style.flex='1.8';e.append(d);return{w:d.querySelectorAll('i'),l:d.querySelector('u'),h:d.querySelector('.hp s'),s:d.querySelector('.sp s'),sp:d.querySelector('.sp')}});
    const tm=document.createElement('div');tm.id='ft';const cb=document.createElement('div');cb.id='lcb';const ci=document.createElement('div');ci.id='lci';$('hud').replaceChildren(ci,e,tm,cb);reset();
  }
  function hurt(t,dmg,kx,ky,src,dir){
    if(t.dead||t.inv>0||phase!=='fight'||t.volta>0||src!==t&&src.eq===t.eq)return false;const contra=t.mv&&MV[t.mv]&&t.t<MV[t.mv][0]&&src!==t&&!t.boss;if(contra)dmg*=1.3;if(src.fur>0||src.pim>0)dmg*=1.2;if(src.lac)dmg*=src.fra||.7;
    dmg*=POW[src.f]*(U.regra==='vidro'?2:1);if(t.boss)return doChefe(t,dmg,src,dir);solta(t);if(t.bolha&&src!==t){t.bolha=0;t.inv=.5;burst(t.x,t.y+2.2,18,2,10);sfx(900,300,.3,'triangle',.2);t.fala='Escudo!';t.fl=.8;return true}
    if(t.blk&&dir===-t.d){if(src.mv==='ra')t.guard-=26;
      if(t.par>0&&src!==t){t.par=0;t.sp=Math.min(100,t.sp+18);t.guard=100;if(Math.abs(src.x-t.x)<5&&!src.dead){src.mv=null;src.stun=.75;src.vx=dir*-9}burst(t.x+t.d,t.y+2.2,14,2,10);sfx(900,1500,.2,'triangle',.2);stop=.14;hiss(.2,.25,4200);t.fala='Perfeito!';t.fl=.8;return true}
      t.guard-=dmg*2.3;t.hp=Math.max(1,t.hp-dmg*.12);t.vx=dir*kx*.5;burst(t.x+t.d,t.y+2,4,2,6);sfx(260,180,.08,'triangle');stop=.03;
      if(t.guard<=0){t.guard=60;t.fala='Tonto!';t.fl=1;t.blk=false;t.stun=1.1;burst(t.x,t.y+2.5,14,2);sfx(700,90,.4);buzz(t)}
      return true}
    if(t.ht<=0)t.hc=t.dc=0;t.ht=.9;t.hc++;t.dc+=dmg;if(src!==t&&t.hc>1)mostra(src,t);if(contra){src.fala='Contra-ataque!';src.fl=.9}if(dmg>12&&t.arma){if(t.arma==='obj')burst(t.x,t.y+4,12,4,8);t.arma=null}
    t.hp-=dmg;if(t.hp>0&&t.hp<28&&!t.jaf){t.jaf=true;t.fur=8;t.sp=Math.min(100,t.sp+30);t.fala='Fúria!';t.fl=1.2;sfx(90,500,.6,'sawtooth',.16);U.torcida(.4,1.2)}if(src!==t)src.dealt+=dmg;src.sp=Math.min(100,src.sp+dmg*2.1);t.sp=Math.min(100,t.sp+dmg*1.4);
    t.stun=.16+dmg*.017;t.mv=null;t.blk=false;t.vx=dir*kx;t.vy=Math.max(t.vy,ky);if(ky>3)t.air=true;t.d=-dir;
    if(t.hc>=(t.air?9:7)){t.inv=.9;t.vx=dir*13} // evita prender alguém numa sequência sem fim
    stop=Math.min(.12,.035+dmg*.004);shake=Math.min(.7,shake+dmg*.03);burst(t.x-dir*.4,t.y+2,6+dmg*.5|0,dmg>8?1:0,7+dmg*.4);sfx(180+rand(0,50),50,.1+dmg*.006,'square',.16);hiss(.05+dmg*.004,.2+dmg*.008,dmg>9?900:1700);if(real)real.impacto(t.x-dir*.5,t.y+(src.mv==='ra'?.6:2.4),dmg,dir);buzz(t);
    if(t.hp<=0){if(CH)t.volta=9;t.morte=performance.now();const q=F.filter(k=>k!==t&&!k.dead);if(!CH&&MODO!==3&&q.length&&q.every(k=>k.eq===q[0].eq)&&q[0].w===WINS-1){fin=1.5;vit=t;U.big('GOLPE FINAL!',17);U.torcida(1,3);sfx(90,30,1.4,'sawtooth',.25)}else{U.torcida(.6,1.8);if(!CH&&MODO!==3)U.fala('Nocaute!',false)}t.hp=0;t.dead=true;t.vy=13;t.vx=dir*13;t.air=true;slow=MODO===3?.25:.9;shake=.9;burst(t.x,t.y+2,20,3,14);sfx(500,40,.9,'sawtooth',.18)}
    return true;
  }
  const rz=q=>q.boss?1.9:0,perto=(k,q,h=2.4)=>q.boss?k.y<8:k.boss?q.y<6:Math.abs(q.y-k.y)<h;
  // contador de sequência na tela
  function mostra(src,t){const e=$('lcb');if(!e)return;e.className=src.x<=t.x?'e':'d';e.innerHTML=t.hc+' golpes<small>'+Math.round(t.dc)+' de dano</small>';e.style.transform='scale(1.25)';e.style.opacity=1;e._t=1.1;if(t.hc===4)U.torcida(.35,1);if(t.hc===6)U.fala('Incrível!',false)}
  // agarrão: segura, ergue e arremessa; passa pela defesa
  function solta(k){if(k.pega){const q=k.pega;k.pega=null;q.preso=null;k.mv=null;if(q.y>.1)q.air=true}if(k.preso){k.preso.pega=null;k.preso.mv=null;k.preso=null}}
  function agarra(k,q,dt){
    k.t+=dt;q.stun=.1;q.mv=null;q.blk=false;const s=k.in.s,u=Math.min(1,k.t/.4);if(Math.abs(s)>.35)k.d=Math.sign(s);k.vx=0;q.vx=q.vy=0;q.air=false;q.d=-k.d;q.x=clamp(k.x+k.d*(1.5-u*1.3),-XM,XM);q.y=k.y+u*2.5;
    if(q.esc>=4){solta(k);k.stun=.45;k.vx=-k.d*7;q.vx=k.d*8;q.air=true;q.vy=7;q.fala='Escapou!';q.fl=.9;burst(q.x,q.y+2,8,2);sfx(300,700,.15,'triangle');return}
    if(k.t>.72){solta(k);k.mv='th';k.t=.05;q.x=clamp(k.x+k.d*.8,-XM,XM);q.stun=0;q.inv=0;hurt(q,13,21,8,k,k.d);k.fala='Arremesso!';k.fl=1;U.torcida(.35,1)}}
  // o chefe não é empurrado: cansa a cada quarto de vida
  function doChefe(t,dmg,src,dir){const a=Math.ceil(t.hp/t.mx*4);t.hp-=dmg;src.dealt+=dmg;src.sp=Math.min(100,src.sp+dmg*2.1);t.fd=.09;stop=Math.min(.09,.03+dmg*.003);shake=Math.min(.6,shake+dmg*.02);burst(clamp(src.x+dir*1.6,t.x-2,t.x+2),src.y+2.4,6+dmg*.5|0,dmg>8?1:0,8);sfx(170,50,.12,'square',.16);
    if(t.hp<=0){t.hp=0;t.dead=true;t.at=null;t.morte=performance.now();fin=2;vit=t;shake=1;U.big('GOLPE FINAL!',17);U.torcida(1,3.5);sfx(90,30,1.6,'sawtooth',.28);for(let i=0;i<5;i++)burst(t.x+rand(-2,2),rand(2,8),22,i%2?3:1,15)}
    else if(Math.ceil(t.hp/t.mx*4)<a){t.at=null;t.stun=2.4;t.fala='está tonto! Ataquem!';t.fl=2;U.torcida(.5,1.6);U.fala('Golias está tonto! Ataquem!');sfx(700,90,.6);if(a===3)t.furia=1}
    return true}
  const ATQ={ // preparo, acerto, fim, pose de preparo, pose do golpe
    esmaga:[.85,1,1.5,'b0','b1'],varre:[.6,.85,1.25,'b2','b3'],bombas:[.7,.8,1.2,'b4','b0'],pulo:[.7,1.65,2.3,'b5','b1'],corre:[.75,1.7,2.2,'b4','e3']};
  function chefe(k,dt){
    const vel=k.furia?1.35:1,al=foe(k);k.fd=Math.max(0,(k.fd||0)-dt);k.fl=Math.max(0,(k.fl||0)-dt);k.inv=0;if(phase!=='fight'||k.dead||!al){k.vx=0;if(!k.dead)k.at=null;k.y=Math.max(0,k.y-20*dt);return}
    if(k.stun>0){k.stun-=dt;k.vx=0;k.y=Math.max(0,k.y-30*dt);return}
    if(!k.at){k.d=al.x>k.x?1:-1;const d=Math.abs(al.x-k.x);k.vx=d>4.5?k.d*4.2*vel:0;k.x=clamp(k.x+k.vx*dt,-12.5,12.5);k.wk+=k.vx*dt*.5;k.prox-=dt*vel;if(k.prox<=0){const o=d<6?['varre','varre','esmaga','pulo']:['esmaga','bombas','pulo','corre','corre'];let n=pick(o);if(n===k.ultimo)n=pick(o);k.ultimo=n;k.at=n;k.t=0;k.sq=0;k.hit.clear();k.ax=al.x;sfx(110,150,.5,'sawtooth',.12)}return}
    const q=ATQ[k.at],t0=k.t;k.t+=dt*vel;const pre=k.t<q[0],bate=(n,f)=>{if(t0<n&&k.t>=n)f()},soco=(x,w,h,dm,kx,ky)=>{for(const p of F)if(!p.boss&&!p.dead&&!k.hit.has(p)&&Math.abs(p.x-x)<w&&p.y<h){if(hurt(p,dm,kx,ky,k,Math.sign(p.x-k.x)||k.d))k.hit.add(p)}};
    if(pre&&Math.random()<dt*25)FX.emit(k.x+rand(-1.5,1.5),rand(.3,1),1,{cor:0xff8a2a,v:[0,5,0],esp:1,vida:.5,tam:.6});
    if(k.at==='esmaga')bate(q[0]+.05,()=>{shake=1;sfx(110,28,.7,'sawtooth',.25);poeira(k.x+k.d*3,0,18);soco(k.x+k.d*2.6,3.2,3,20,14,14);for(const d of[-1,1])shoot({t:'onda',x:k.x+d*3,y:0,vx:d*15*vel,vy:0,own:k,dmg:13,life:1.5})});
    if(k.at==='varre'&&!pre&&k.t<q[1]){soco(k.x+k.d*3.2,3.4,4.2,17,19,8);if(!k.sq){k.sq=1;sfx(260,90,.25,'triangle',.2)}}
    if(k.at==='bombas')for(let i=0;i<(k.furia?4:3);i++)bate(q[0]+i*.12,()=>{const p=pick(F.filter(p=>!p.boss&&!p.dead))||al;shoot({t:'bomba',x:k.x+k.d,y:8,vx:(p.x+rand(-3,3)-k.x)*.95,vy:6,own:k,dmg:0,life:1.15});sfx(300,500,.12,'triangle')});
    if(k.at==='pulo'){if(k.t>=q[0]&&k.t<q[1]){const u=(k.t-q[0])/(q[1]-q[0]);if(!k.sq){k.sq=1;k.x0=k.x;k.ax=clamp(al.x,-12.5,12.5);sfx(120,400,.4,'triangle',.2);poeira(k.x,0,14)}k.x=k.x0+(k.ax-k.x0)*Math.min(1,u*1.15);k.y=Math.sin(Math.PI*Math.min(1,u*.98))*11;if(Math.random()<dt*30)FX.emit(k.ax+rand(-3,3),.15,.6,{cor:0xffd23a,v:[0,3,0],esp:.5,vida:.35,tam:.4})}bate(q[1],()=>{k.y=0;shake=1;sfx(100,25,.9,'sawtooth',.3);poeira(k.x,0,26);soco(k.x,4.4,2.2,23,16,15)})}
    if(k.at==='corre'&&!pre&&k.t<q[1]){k.x+=k.d*19*vel*dt;k.wk+=dt*9;soco(k.x+k.d*1.2,2.7,5,15,18,10);if(Math.random()<dt*30)poeira(k.x-k.d*2,0,2);if(Math.abs(k.x)>12.5){k.x=Math.sign(k.x)*12.5;k.t=q[1];shake=.9;sfx(110,30,.5,'sawtooth',.2);k.stun=1;k.at=null;k.prox=.6;return}}
    if(k.t>=q[2]){k.at=null;k.prox=rand(.5,1.4)}}
  const foe=k=>F.filter(q=>q!==k&&!q.dead&&q.eq!==k.eq).sort((a,b)=>Math.hypot(a.x-k.x,a.y-k.y)-Math.hypot(b.x-k.x,b.y-k.y))[0];
  function start(k,n,livre){k.mv=n;k.t=0;k.hit.clear();k.sq=0;k.ho=0;k.blk=false;const q=foe(k);if(!livre&&q&&Math.abs(q.x-k.x)<6)k.d=q.x>k.x?1:-1}
  function act(k,i){
    if(k.preso)return true;
    if(i===0){
      if(k.in.b&&!k.air&&k.y>1){k.drop=.25;k.air=true;return true}
      if(k.in.b&&!k.air){start(k,'es',1);k.inv=Math.max(k.inv,.34);k.vx=(Math.abs(k.in.s)>.25?Math.sign(k.in.s):-k.d)*21;poeira(k.x,k.y,7);sfx(420,240,.12,'triangle',.08);hiss(.1,.12,1500);return true}
      if(k.jumps<2){k.vy=k.jumps?15:17.5;k.jumps++;k.air=true;k.blk=false;poeira(k.x,k.y,4);sfx(260,520,.12,'triangle',.08);return true}}
    if(i===3&&k.air&&k.y>1.6){start(k,'gp');k.vy=-30;k.vx=0;sfx(500,120,.25,'triangle',.1);return true}
    if((i===1||i===2)&&k.arma==='bomba'){k.arma=null;start(k,'th');const q=foe(k),dx=q?clamp(Math.abs(q.x-k.x),3,14):8;shoot({t:'bomba',x:k.x+k.d,y:k.y+3,vx:k.d*dx*1.25,vy:9,own:k,dmg:0,life:.95});sfx(300,500,.12,'triangle');return true}
    if((i===1||i===2)&&k.arma==='obj'){k.arma=null;start(k,'th');shoot({t:'obj',ot:k.ot,x:k.x+k.d*1.2,y:k.y+3.2,vx:k.d*25,vy:3.5,own:k,dmg:17,life:1.6});sfx(260,520,.14,'triangle',.14);hiss(.15,.15,1000);return true}
    if(i===1&&k.in.b&&!k.air&&!k.arma){const o=objs.find(o=>o.t!=='maquina'&&Math.abs(o.x-k.x)<1.9&&k.y<1),q=foe(k);if(o&&!(q&&Math.abs(q.x-k.x)<1.8)){objs=objs.filter(q=>q!==o);S.remove(o.m);k.arma='obj';k.ot=o.t;k.fala='Soque para jogar!';k.fl=1;poeira(k.x,0,6);sfx(160,320,.2,'triangle',.12);k.mv=null;return true}}
    if(i===1&&k.arma==='taco'&&!k.air){start(k,'bt');if(--k.usos<=0)k.quebra=1;sfx(240,120,.15,'triangle',.1);return true}
    if(i===1&&k.in.b&&!k.air){start(k,'ag');sfx(260,200,.08,'triangle',.08);return true}
    if(i===1){if(k.air)start(k,'ar');else{k.combo=k.ct>0?(k.combo+1)%3:0;k.seq=(k.ct>0?k.seq:'')+'s';start(k,'s'+k.combo);k.ct=.7}sfx(500,300,.05,'triangle',.06);hiss(.05,.07,2600);return true}
    if(i===2){if(k.air)start(k,'ac');else if(k.in.b)start(k,'ra');else{const q=k.ct>0?k.seq:'';start(k,/ss$/.test(q)?'la':/c$/.test(q)?'c2':'ch');k.seq=/ss$/.test(q)||/cc$/.test(q)?'':q+'c';k.ct=.75}hiss(.08,.1,1600);sfx(380,180,.09,'triangle',.07);return true}
    if(i===4&&k.sp<100){const q=foe(k);if(!k.air&&(!q||Math.abs(q.x-k.x)>4.5)&&Math.abs(k.in.s)<.3){start(k,'pv');k.fala=pick(['Vem!','É só isso?','Cansou?','Pode vir!']);k.fl=1;U.torcida(.25,.8);return true}return false}
    if(i===4&&k.sp>=100){k.sp=0;start(k,'e'+k.f);cine={k,t:.5};k.fra=.7;hiss(.6,.25,2400);if(k.f===4){const q=foe(k);if(q){poeira(k.x,k.y,10);k.x=clamp(q.x+(q.x>k.x?1.8:-1.8),-XM,XM);k.y=q.y;k.vy=0;k.d=q.x>k.x?1:-1;poeira(k.x,k.y,10)}}k.inv=Math.max(k.inv,.3);k.say=1.2;burst(k.x,k.y+2,12,1,10);sfx(300,1100,.35,'sawtooth',.1);return true}
    return false;
  }
  function ai(k,dt){
    k.ai-=dt;const q=foe(k);if(!q){k.in={s:0,b:0};return}if(k.ai>0)return;
    if(k.preso){if(Math.random()<[.3,.5,.75][U.level])k.esc++;k.ai=.13;return}
    const L=U.level,dx=q.x-k.x,ad=Math.max(0,Math.abs(dx)-rz(q)),dy=q.y-k.y;k.ai=[.34,.2,.11][L]*rand(.6,1.4);k.in={s:0,b:0};
    if(q.boss&&q.at&&q.t<ATQ[q.at][1]&&ad<5&&Math.random()<[.3,.6,.85][L]){k.in.s=q.at==='pulo'?(k.x>q.ax?1:-1):-Math.sign(dx);if(Math.random()<.6){k.buf=0;k.bt=.2}k.ai=.3;return}
    if(!q.boss&&ad<2&&Math.abs(dy)<1.5&&!k.air&&Math.random()<(q.blk?[.25,.5,.8][L]:.07)){k.in.b=1;k.buf=1;k.bt=.2;k.ai=.15;return}
    if(k.arma==='obj'&&ad<9){k.buf=1;k.bt=.2;return}if(q.mv&&ad<3.4&&Math.random()<[.15,.4,.68][L]){k.in.b=1;k.ai=.28;if(Math.random()<.22){k.in.s=-Math.sign(dx);k.buf=0;k.bt=.2}return}if(ad>6&&Math.random()<.02){k.in.s=0;k.buf=4;k.bt=.2;return}if(!q.boss&&!k.arma&&!k.air&&ad>4&&objs.some(o=>o.t!=='maquina'&&Math.abs(o.x-k.x)<1.8)&&Math.random()<.35){k.in.b=1;k.buf=1;k.bt=.2;return}if(ad<2.6&&Math.abs(dy)<1&&!k.air&&Math.random()<.10){k.in.b=1;k.buf=2;k.bt=.2;return}
    if(k.sp>=100&&(k.f===1||k.f===3||k.f===5?ad<11&&Math.abs(dy)<2:k.f===4||ad<3.2)&&Math.random()<.5){k.buf=4;k.bt=.2;return}
    if(ad<2.5&&Math.abs(dy)<2){if(Math.random()<[.4,.65,.85][L]){k.buf=k.ct>0&&/ss$/.test(k.seq)?(Math.random()<.6?2:1):Math.random()<.66?1:2;k.bt=.2;k.ai*=.8}else k.in.s=-Math.sign(dx)*.7;return}
    if(k.arma==='bomba'&&ad<10){k.buf=1;k.bt=.2;return}if(k.air&&dy<-2&&ad<1.5&&Math.random()<.4){k.buf=3;k.bt=.2;return}if(perigo&&perigo.t>0&&Math.abs(perigo.x-k.x)<2){k.in.s=k.x>perigo.x?1:-1;return}
    let go=Math.sign(dx);if(food&&(food.t!=='kit'||k.hp<65)&&Math.random()<.7)go=Math.sign(food.x-k.x);
    k.in.s=go;if((dy>2&&ad<6)||Math.random()<.05){k.buf=0;k.bt=.2}
    if(dy<-2&&k.y>1&&ad<3){k.in.b=1;k.buf=0;k.bt=.2}
  }
  function fighter(k,dt){
    if(k.boss)return chefe(k,dt);if(k.volta>0){k.volta-=dt;if(!k.dead)k.volta=0;else if(k.volta<=0&&phase==='fight'){Object.assign(k,{dead:false,hp:60,x:rand(-6,6),y:11,vy:0,air:true,inv:2,stun:0,pose:[...PO.jump]});burst(k.x,11,14,1);k.fala='voltou!';k.fl=1;sfx(400,900,.3,'triangle')}}
    if(k.pega){k.in={s:k.p&&k.p.conn!==null||k.p?.id==='kb'?k.p.inp.s:0,b:0};agarra(k,k.pega,dt);k.inv=.1;for(const t of['fl','say','bt'])k[t]=Math.max(0,(k[t]||0)-dt);return}if(k.preso){k.ai-=dt;if(!k.p||k.p.id!=='kb'&&!k.p.conn)ai(k,dt);k.fl=Math.max(0,(k.fl||0)-dt);return}
    const bot=!k.p||(k.p.id!=='kb'&&!k.p.conn);
    if(phase!=='fight'||k.dead)k.in={s:0,b:0};else if(bot)ai(k,dt);else k.in={s:k.p.inp.s,b:k.p.inp.h[3]};
    if(k.in.b&&!k.ob)k.par=.16;k.ob=k.in.b;for(const t of['inv','ct','ht','drop','bt','say','par','fl','fur','pim'])k[t]=Math.max(0,(k[t]||0)-dt);k.guard=Math.min(100,k.guard+(k.blk?4:16)*dt);
    let s=k.in.s;s=Math.abs(s)<.12?0:clamp(s*1.7,-1,1);const fr=k.air?1.5:11;
    if(k.stun>0||k.dead){k.stun-=dt;k.blk=false;k.vx*=Math.exp(-(k.air?.8:7)*dt)}
    else if(k.mv){
      const m=MV[k.mv];k.t+=dt;const on=k.t>=m[0]&&k.t<=m[1];
      if(k.mv==='es')k.vx*=Math.exp(-2.6*dt);else if(k.mv==='pv'){k.vx=0;k.sp=Math.min(99.9,k.sp+20*dt)}else if(k.mv==='gp'){k.vx=0;k.vy=Math.min(k.vy,-26)}else if(k.mv==='e2')k.vx=s*8;else if(k.mv==='e3')k.vx=on?k.d*25:k.vx*Math.exp(-9*dt);else if(k.air)k.vx+=(s*9-k.vx)*3*dt;else k.vx*=Math.exp(-9*dt);
      if(k.mv==='e2'){const n=Math.floor((k.t-m[0])/.17);if(n>k.sq){k.sq=n;k.hit.clear();sfx(420,260,.08,'triangle',.07)}}
      if(k.mv==='e0'&&on&&!k.sq){k.sq=1;shake=.8;sfx(120,35,.5,'sawtooth',.2);for(const d of[-1,1])shoot({t:'onda',x:k.x+d*1.5,y:k.y,vx:d*19,vy:0,own:k,dmg:15,life:.75})}
      if(k.mv==='e5'&&on){for(const q of F){const dx=(q.x-k.x)*k.d;if(q!==k&&dx>.5&&dx<17&&perto(k,q,2.2)){q.lz=(q.lz||0)-dt;if(q.lz<=0){q.lz=.12;hurt(q,5,5,1,k,k.d)}}}if(!k.sq){k.sq=1;sfx(1400,300,.7,'sawtooth',.12);shake=.5}FX.emit(k.x+k.d*rand(1,16),k.y+2.3,.5,{n:2,cor:0x9ff6ff,esp:2,vida:.25,tam:.4})}
      if(k.mv==='e1'){const n=Math.floor((k.t-.12)/.13);if(k.t>.12&&n>=k.sq&&k.sq<3){k.sq++;sfx(600,300,.1,'triangle');shoot({t:'pao',x:k.x+k.d*1.3,y:k.y+2.3,vx:k.d*24,vy:[0,4,-1.5][k.sq-1],own:k,dmg:10,life:1.3})}}
      if(k.mv==='ag'&&on)for(const q of F){const dx=(q.x-k.x)*k.d;if(q!==k&&!q.dead&&!q.preso&&!q.pega&&q.inv<=0&&dx>-.3&&dx<m[3]+rz(q)&&perto(k,q,1.6)&&q.eq!==k.eq){if(q.boss){k.fala='Pesado demais!';k.fl=.9;k.mv=null;k.stun=.25;k.vx=-k.d*8;break}k.pega=q;q.preso=k;q.esc=0;q.mv=null;k.t=0;buzz(q);sfx(200,120,.15);if(q.p)q.fala='aperte tudo para escapar!',q.fl=.8;break}}
      if(on&&m[4]&&!k.ho&&k.y<2.4)for(const o of[...objs]){const dx=(o.x-k.x)*k.d;if(dx>-.6&&dx<m[3]+.3){k.ho=1;bateObj(o,m[4]*POW[k.f],k.d,k);break}}
      if(on&&m[4])for(const q of F)if(q!==k&&!k.hit.has(q)){
        const dx=(q.x-k.x)*(k.mv==='e2'||k.mv==='e0'?Math.sign(q.x-k.x)||1:k.d);
        if(dx>-.6-rz(q)&&dx<m[3]+.5+rz(q)&&perto(k,q)){const dir=k.mv==='e2'||k.mv==='e0'?Math.sign(q.x-k.x)||k.d:k.d;if(hurt(q,m[4],m[5],m[6],k,dir))k.hit.add(q)}}
      if(k.t>=m[2]){k.mv=null;if(k.quebra){k.quebra=0;k.arma=null;burst(k.x+k.d,k.y+2,8,4)}}
    }else{
      if(k.bt>0&&k.buf>=0&&act(k,k.buf))k.buf=-1;
      if(!k.mv){k.blk=!!k.in.b&&!k.air&&k.guard>5;const sp=k.blk?0:s*10.500*SPD[k.f]*(k.pim>0?1.3:1)*(k.fur>0?1.08:1)*(k.arma==='obj'?.7:1);k.vx+=(sp-k.vx)*Math.min(1,(k.air?5:16)*dt);if(!k.blk&&s)k.d=Math.sign(s);if(k.blk){const q=foe(k);if(q)k.d=q.x>k.x?1:-1}}
    }
    // física
    const y0=k.y;k.vy-=(U.regra==='lua'?21:43)*dt;if(k.air||k.y>0)k.y+=k.vy*dt;k.x=clamp(k.x+(k.vx+brisa*(k.blk?.35:1))*dt,-XM,XM);if(Math.abs(k.x)===XM&&k.stun>0){if(Math.abs(k.vx)>10){burst(k.x,k.y+2,8,0);poeira(k.x,k.y,8);shake=Math.min(.7,shake+.2);sfx(120,50,.15,'square',.12)}k.vx*=-.5}
    if((k.stun>0||k.dead)&&Math.abs(k.vx)>9&&k.y<2.4)for(const o of[...objs])if(Math.abs(o.x-k.x)<1.2){k.vx*=.5;quebra(o,Math.sign(k.vx),null);if(!k.dead)k.hp=Math.max(1,k.hp-4)}
    if(k.pim>0&&Math.random()<dt*14)FX.emit(k.x+rand(-.5,.5),k.y+rand(.5,3),.3,{cor:0xff8a2a,v:[0,3,0],esp:.6,vida:.4,tam:.4});if(k.fur>0&&Math.random()<dt*10)FX.emit(k.x+rand(-.6,.6),k.y+rand(.2,2.4),.3,{cor:0xff3a2a,v:[0,5,0],esp:.5,vida:.35,tam:.35});
    let g=null;if(k.y<=0)g=0;else if(k.vy<=0&&k.drop<=0)for(const[a,b]of PLAT)if(k.x>a-.3&&k.x<b+.3&&y0>=PY-.02&&k.y<=PY)g=PY;
    if(g!==null){if(k.air&&k.vy<-9)poeira(k.x,g);k.y=g;k.vy=0;k.air=false;k.jumps=0;if(k.mv==='ar'||k.mv==='ac')k.mv=null;if(k.mv==='gp'){k.mv=null;k.stun=.16;shake=.6;poeira(k.x,g,14);sfx(120,40,.3,'sawtooth',.18);for(const q of F)if(q!==k&&Math.abs(q.x-k.x)<3.4+rz(q)&&perto(k,q,1.4))hurt(q,9,8,10,k,Math.sign(q.x-k.x)||1)}}else{if(!k.air){k.air=true;k.jumps=Math.max(k.jumps,1)}}
    k.wk+=k.vx*dt*1.15;if(!k.air&&Math.abs(k.vx)>9&&Math.random()<dt*9)poeira(k.x,k.y,1);
  }
  function endRound(w,t){phase='over';pt=3;const l=F.filter(k=>k.eq===w.eq);l.forEach(k=>{k.w++;k.win=!k.dead||k===w;k.mv=null});U.big(t||(l.length>1?l.map(k=>k.name).join(' e ')+' venceram!':w.name+' venceu!'),l.length>1?10:13);sfx(500,1000,.5,'triangle')}
  // torneio: quatro etapas em arenas diferentes, com pontos pela colocação
  function torneio(w){const o=[...F].sort((a,b)=>(b===w)-(a===w)||(b.dead?b.morte:1e15)-(a.dead?a.morte:1e15)||b.hp-a.hp),pt=[6,4,2,1];o.forEach((k,i)=>{const id=k.c,q=TOR.p[id]||(TOR.p[id]={t:0});q.g=pt[i]||0;q.t+=q.g;q.name=k.name;q.f=k.f;q.me=!!k.p});TOR.i++;TOR.fim=TOR.i>=4;const t=Object.entries(TOR.p).map(([c,q])=>({c:+c,...q})).sort((a,b)=>b.t-a.t);
    U.finish(TOR.fim?t[0].name+' é campeão do torneio!':w.name+' venceu a etapa '+TOR.i+' de 4',t.map(q=>({c:q.c,name:q.name+' · '+FIG[q.f],val:`+${q.g} · ${q.t} pontos`,me:q.me})));$('again').textContent=TOR.fim?'Novo torneio':'Próxima etapa';
    if(querReal&&!TOR.fim)setTimeout(()=>{if(!TOR)return;const o=TOR.l[TOR.i],i=o>3?o-1:o,q=RLS[i]||(RLS[i]=LREAL(U,CXR(i,false)));q.ok||q.carrega(()=>{}).then(()=>q.ok=true).catch(()=>{delete RLS[i]})},900)}
  // sobrevivência: os rivais entram em ondas; a cada quatro vem um Golias menor
  function ondas(dt){
    const hu=F.filter(k=>k.p),en=F.filter(k=>!k.p);for(const k of en)if(k.dead){k.some=(k.some||0)+dt;if(k.some>1.5&&!vit){S.remove(k.m.g,k.m.sh);k.m.livre();real?.tira?.(k);F=F.filter(q=>q!==k)}}
    if(hu.every(k=>k.dead)){phase='over';pt=3;U.big('Fim! Onda '+onda,13);sfx(400,80,1,'sawtooth',.18);return}
    const viv=en.filter(k=>!k.dead);if(!viv.length&&resta<=0&&!(en.length&&vit)){onda++;resta=onda%4===0?1:1+onda+hu.length>>1;resta=Math.max(1,Math.min(8,resta));U.big('Onda '+onda,14);U.fala('Onda '+onda,false);count=1.2;sfx(220,440,.5,'triangle');for(const k of hu){if(k.dead)Object.assign(k,{dead:false,hp:45,y:11,x:rand(-5,5),vy:0,air:true,inv:2,stun:0,pose:[...PO.jump],jaf:false});else if(onda>1)k.hp=Math.min(100,k.hp+22)}}
    if(resta>0&&viv.length<(onda%4===0?1:Math.min(3,1+(onda>>1)))&&(F.nv=(F.nv||0)-dt)<=0){F.nv=.9;resta--;const c=[4,5,2,1,3,0].find(c=>!F.some(k=>k.c===c))??4,x=(Math.random()<.5?-1:1)*rand(9,13);
      if(onda%4===0){const b=mk(2,6,'Golias',null);reseta(b,x);Object.assign(b,{boss:true,eq:9,hp:130+onda*22,x:Math.sign(x)*9,at:null,prox:2,sp:0});b.mx=b.lag=b.hp;F.push(b)}
      else{const f=Math.floor(Math.random()*NF),k=mk(c,f,FIG[f],null);reseta(k,x);Object.assign(k,{eq:9,lac:1,fra:.55+onda*.05,hp:26+onda*6,y:12,air:true,sp:Math.min(80,onda*8)});k.mx=k.lag=k.hp;F.push(k);poeira(x,0,8)}}}
  const reseta=(k,x)=>Object.assign(k,{x,y:0,vx:0,vy:0,d:x>0?-1:1,hp:100,lag:100,guard:100,air:false,jumps:0,mv:null,t:0,hit:new Set(),stun:0,inv:0,blk:false,dead:false,buf:-1,bt:0,combo:0,ct:0,hc:0,ht:0,drop:0,wk:0,sq:0,in:{s:0,b:0},ai:0,win:false,arma:null,usos:0,par:0,mx:100,pega:null,preso:null,esc:0,volta:0,seq:'',fur:0,jaf:true,pim:0,bolha:0,dc:0,morte:0,sp:0});
  function step(dt){
    if(!live())return;
    {const e=$('lcb');if(e){e._t=(e._t||0)-dt;e.style.transform='';if(e._t<0)e.style.opacity=0}const c=$('lci');if(c)c.className=cine||vit||apr>0&&phase==='intro'?'on':''}
    if(cine){cine.t-=dt;dt*=.06;if(cine.t<=0)cine=null}
    if(fin>0){fin-=dt;dt*=.14;if(fin<=0){vit=null;U.big('')}}else if(slow>0){slow-=dt;dt*=.35}
    FX.step(dt);
    shake=Math.max(0,shake-dt*2);
    if(stop>0){stop-=dt;return}
    if(phase==='intro'){pt-=dt;if(apr>0){const a=Math.floor((F.length*1.15-apr)/1.15);apr-=dt;const b=Math.floor((F.length*1.15-apr)/1.15);if(apr<=0)U.big('Round '+round,20);else if(b!==a||!F.apres){F.apres=1;const k=F[Math.min(b,F.length-1)];U.big(FIG[k.f]||k.name,15);sfx(300,600,.2,'triangle',.12)}}if(pt<=0){phase='fight';U.big('Lutem!',20);sfx(700,900,.35);count=.7}}
    else if(phase==='fight'){
      if(count>0){count-=dt;if(count<=0)U.big('')}if(MODO!==3)clock-=dt;const a=F.filter(k=>!k.dead);
      if(CH){const b=F.find(k=>k.boss);if(b.dead){phase='over';pt=4;F.forEach(k=>{if(!k.boss){k.dead=false;k.win=true;k.mv=null;k.volta=0}});sfx(500,1000,.5,'triangle')}else if(F.every(k=>k.boss||k.dead)||clock<=0){phase='over';pt=3.5;b.win=true;b.at=null;b.y=0;U.big(clock<=0?'Acabou o tempo!':'Golias venceu!',13)}}
      else if(MODO===3)ondas(dt);else if(a.length&&a.every(k=>k.eq===a[0].eq))endRound(a[0]);else if(!a.length)endRound(pick(F));else if(clock<=0){const w=[...F].sort((a,b)=>b.hp-a.hp)[0];endRound(w,'Tempo! '+w.name)}
      foodT-=dt;if(foodT<=0&&!food){foodT=rand(5,9);cai(pick(['kit','taco','taco','bomba','bomba','raio','pimenta','escudo']),rand(-12,12))}
      if(food){let g=0;for(const[a,b]of PLAT)if(food.x>a&&food.x<b)g=PY;food.y=Math.max(g,food.y-9*dt);food.m.position.set(food.x,food.y+Math.sin(performance.now()/200)*.12,0);food.m.rotation.y+=dt*2;
        for(const k of F)if(!k.dead&&!k.boss&&Math.abs(k.x-food.x)<1.4&&Math.abs(k.y-food.y)<2){if(food.t==='kit')k.hp=Math.min(100,k.hp+22);else if(food.t==='raio')k.sp=100;else if(food.t==='pimenta')k.pim=7;else if(food.t==='escudo')k.bolha=1;else{k.arma=food.t;k.usos=6}k.fala={kit:'Vida!',raio:'Especial cheio!',taco:'Taco!',bomba:'Bomba! Soque para jogar',pimenta:'Pimenta! Mais força',escudo:'Escudo!'}[food.t];k.fl=1.3;burst(k.x,k.y+2,10,1);sfx(500,1000,.25,'triangle');S.remove(food.m);food=null;break}}
      // perigos: raio no telhado, fogo no vulcão
      if(ar&&(!CH||F.some(k=>k.furia))){pgT-=dt;if(pgT<=0&&!perigo){pgT=rand(5,9);const q=pick(F.filter(k=>!k.dead&&!k.boss))||F[0];perigo={x:clamp(q.x+rand(-3,3),-13,13),t:1.2}}
        if(perigo){perigo.t-=dt;const T0=['','raio','fogo','gancho','trem','lanterna'][ar];if(T0==='gancho'||T0==='trem'){const g=T0==='gancho';
            if(!perigo.on){if(!perigo.av){perigo.av=1;perigo.d=Math.random()<.5?1:-1;sfx(g?300:90,g?260:70,1,'sawtooth',.1);if(!g)hiss(1.2,.2,500);const b=F.find(k=>k.p)||F[0];b.fala=g?'cuidado com o gancho! Pule!':'o trem vem aí! Segure firme!';b.fl=1.2}if(perigo.t<=0){perigo.on=1;perigo.x=-perigo.d*19;if(g){const m=perigo.m=out(new T.Mesh(mg([[cyl(.09,.09,22),0x2b2f3a,0,14.5,0],[rb(1.6,1.6,1.2,.2),0xffa52e,0,2.9,0],[new T.TorusGeometry(.7,.2,8,16,4.6),0x8b95a5,0,1.5,0,0,0,.6]]),VM));S.add(m)}}}
            else if(g){perigo.x+=perigo.d*21*dt;const m=perigo.m;m.position.set(perigo.x,0,0);m.rotation.z=-perigo.d*.12;for(const k of F)if(!k.boss&&Math.abs(k.x-perigo.x)<1.3&&k.y<2.8&&!k.blk)hurt(k,11,17,9,k,perigo.d);for(const o of[...objs])if(Math.abs(o.x-perigo.x)<1)quebra(o,perigo.d,null);if(Math.abs(perigo.x)>19.5){S.remove(m);perigo=null}}
            else{const q=-perigo.t;trem=1+q;brisa=perigo.d*(q<3.2?Math.min(1,q*2)*(q>2.4?(3.2-q)/.8:1)*5.5:0);if(Math.random()<dt*20)FX.emit(rand(-14,14),rand(.3,6),-1,{cor:0xdfe8f4,v:[perigo.d*26,0,0],esp:1,vida:.4,tam:.4});shake=Math.max(shake,.12);if(q>3.4){perigo=null;brisa=0;trem=0}}}
          else if(perigo.t>0){if(Math.random()<dt*30)FX.emit(perigo.x+rand(-.8,.8),.2,.5,{cor:ar===1?0x9fe0ff:0xff8a2a,v:[0,5,0],esp:1,vida:.4,tam:.4})}
          else if(!perigo.on){perigo.on=1;const m=perigo.m=new T.Mesh(ar===1?SG.raio:SG.fogo,VM);m.position.set(perigo.x,0,-.4);if(ar===2)m.scale.set(1.5,2.2,1.5);S.add(m);shake=.6;sfx(ar===1?1600:200,60,.5,'sawtooth',.16);if(ar===1)hiss(1.2,.3,700);for(const k of F)if(!k.boss&&Math.abs(k.x-perigo.x)<1.7&&(ar===1||k.y<5))hurt(k,13,8,13,k,Math.sign(k.x-perigo.x)||1);for(const o of[...objs])if(Math.abs(o.x-perigo.x)<1.4)quebra(o,1,null)}
          else if(ar===5&&perigo.t>-2.4){for(const k of F)if(!k.boss&&k.y<2&&Math.abs(k.x-perigo.x)<1.3)hurt(k,6,8,9,k,Math.sign(k.x-perigo.x)||1)}
          else if(perigo.t<-(ar===1?.25:ar===5?2.4:.6)){S.remove(perigo.m);perigo=null}}}
    }else{pt-=dt;if(pt<=0){if(MODO===3){let q=0;try{q=+localStorage.lutaonda||0;if(onda>q)localStorage.lutaonda=onda}catch{}clean();U.finish('Vocês aguentaram até a onda '+onda+(onda>q&&q?'. Recorde!':q>onda?'. Recorde: '+q:''),F.filter(k=>k.p).sort((a,b)=>b.dealt-a.dealt).map(k=>({c:k.c,name:k.name+' · '+FIG[k.f],val:Math.round(k.dealt)+' de dano',me:true})));return}if(CH){clean();const b=F.find(k=>k.boss);U.finish(b.dead?'Vocês derrotaram o Golias!':'Golias venceu!',F.filter(k=>!k.boss).sort((a,b)=>b.dealt-a.dealt).map(k=>({c:k.c,name:k.name+' · '+FIG[k.f],val:Math.round(k.dealt)+' de dano',me:!!k.p})));return}const w=F.find(k=>k.w>=WINS);if(w){clean();if(TOR){torneio(w);return}const o=[...F].sort((a,b)=>b.w-a.w||b.dealt-a.dealt),l=F.filter(k=>k.w>=WINS);U.finish((l.length>1?l.map(k=>k.name).join(' e ')+' venceram!':w.name+' venceu!'),o.map(k=>({c:k.c,name:k.name+' · '+FIG[k.f],val:k.w+(k.w===1?' round':' rounds'),me:!!k.p})));return}reset()}}
    for(const k of F)fighter(k,dt);
    for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++){const a=F[i],b=F[j],d=b.x-a.x;if(!a.dead&&!b.dead&&!a.boss&&!b.boss&&a.mv!=='es'&&b.mv!=='es'&&!a.preso&&!b.preso&&Math.abs(d)<1.15&&Math.abs(a.y-b.y)<2){const o=(1.15-Math.abs(d))/2*(d<0?-1:1);a.x-=o;b.x+=o}}
    for(const o of shots){o.age+=dt;o.x+=o.vx*dt;if(o.t!=='onda'){o.vy-=(o.t==='bomba'?26:9)*dt;o.y+=o.vy*dt;if(o.t==='bomba'&&o.y<.5){o.y=.5;o.vy*=-.4;o.vx*=.6}}o.m.position.set(o.x,o.y,.2);if(o.t==='obj')o.m.rotation.z-=dt*9*Math.sign(o.vx);else o.m.rotation.y+=dt*8;
      if(o.t==='bomba'){if(o.age>o.life||F.some(q=>q!==o.own&&!q.dead&&q.eq!==o.own.eq&&Math.abs(q.x-o.x)<1.1+rz(q)&&(q.boss?o.y<9:Math.abs(q.y+2-o.y)<2))){o.dead=true;S.remove(o.m);explode(o.x,o.y,o.own)}continue}
      for(const q of F)if(!o.hit.has(q)&&Math.abs(q.x-o.x)<1.2+rz(q)&&o.y>q.y-.6&&o.y<q.y+(q.boss?9:3.6)){o.hit.add(q);if(hurt(q,o.dmg,o.t==='obj'?16:9,o.t==='onda'?12:o.t==='obj'?9:3,o.own,Math.sign(o.vx))&&(o.t==='pao'||o.t==='obj'))o.age=9}
      if(o.t!=='onda'&&!o.dead)for(const q of[...objs])if(Math.abs(q.x-o.x)<1.1&&o.y<2.6&&o.age>.05){quebra(q,Math.sign(o.vx),o.own);if(o.t==='obj')o.age=9}
      if(o.age>o.life||Math.abs(o.x)>XM+(o.t==='obj'?0:4)||o.y<-.2){o.dead=true;S.remove(o.m);if(o.t==='obj'){if(o.ot==='barril')explode(o.x,Math.max(.5,o.y),o.own);else{FX.emit(o.x,o.y+.6,0,{n:24,cor:{caixa:0xc98a4b,vaso:0x4a90b8,pedra:0x7a5a64}[o.ot],esp:9,v:[0,4,1],vida:.6,tam:.55,grav:20});hiss(.22,.28,1500);sfx(210,60,.15,'square',.1)}}}}
    shots=shots.filter(o=>!o.dead);
  }

  /* ---- desenho ---- */
  const cam=new T.PerspectiveCamera(42,1,.5,260);let cx=0,cy=4,cd=26,ca=0;const lz=new T.Mesh(mg([[rb(16,.9,.5,.4),glow(0x5be6ff)],[rb(16,.45,.3,.2),glow(0xffffff),0,0,.3]]),VM);S.add(lz);
  function pose(k,dt,now){
    let p=PO.idle,r=20;const w=Math.sin(k.wk),run=!k.air&&Math.abs(k.vx)>1.5;
    if(k.boss){r=k.at?17:9;p=k.dead?PO.ko:k.win?PO.vi:k.stun>0?PO.b6:k.at?PO[k.t<ATQ[k.at][0]?ATQ[k.at][3]:ATQ[k.at][4]]:p;if(!k.at&&!k.dead&&!k.win&&!(k.stun>0)&&Math.abs(k.vx)>1||k.at==='corre'&&k.t>ATQ.corre[0]){const v=Math.sin(k.wk*1.6);p=[.2,.2*v,-.5+v*.6,-1,-.5-v*.6,-1,-v*.8,.3+Math.max(0,v)*.8,v*.8,.3+Math.max(0,-v)*.8,-.05,0]}k.air=false}
    else if(k.pega)p=k.t<.12?PO.ag:PO.ag2;else if(k.preso)p=PO.pr;
    else if(k.dead)p=k.air?PO.ai:PO.caido;else if(k.win)p=PO.vi;else if(cine&&cine.k===k)p=PO.b4;else if(k.stun>0)p=PO.ai;
    else if(k.mv){const m=MV[k.mv];p=k.mv==='e0'&&k.t<.3?PO.e0a:k.mv==='bt'&&k.t<.13?PO.bt0:k.mv==='pv'?(k.t%.44<.22?PO.pv:PO.pv2):PRE[k.mv]&&k.t<m[0]*.62?PO[PRE[k.mv]]:PO[m[7]];r=k.mv==='pv'?18:44}else if(k.arma==='obj')p=PO.ob;
    else if(k.blk)p=PO.df;else if(k.air)p=PO.jump;
    else if(run){const v=w*Math.min(1,Math.abs(k.vx)/7);p=[.3,.2*v,-.5+v*.7,-1.6,-.5-v*.7,-1.6,-v*1.0,.35+Math.max(0,v)*.9,v*1.0,.35+Math.max(0,-v)*.9,-.05,0]}
    const a=1-Math.exp(-dt*r),q=k.pose,o=Math.sin(now/260+k.c)*.05;while(q.length<16)q.push(0);for(let i=0;i<16;i++)q[i]+=((p[i]||0)-q[i])*a;k.po=p;
    const m=k.m;m.t.rotation.set(q[0]+(p===PO.idle?o:0),q[1],0);for(let i=0;i<8;i++)m.j[i].rotation.x=q[i+2];m.j[0].rotation.z=-q[13];m.j[2].rotation.z=q[12];m.obj.visible=k.arma==='obj';if(m.obj.visible)m.obj.geometry=m.obj.out.geometry=OG[k.ot];m.hd.rotation.x=-q[0]*.6;m.hd.rotation.y=-q[1]*.7;
    m.bat.visible=k.arma==='taco';m.bom.visible=k.arma==='bomba';if(k.mv==='e5'&&k.t>.3&&k.t<.95){lz.visible=true;lz.position.set(k.x+k.d*9,k.y+2.45,.3);lz.scale.set(1,.8+Math.random()*.5,1)}
    m.b.position.y=1.52+q[10]+(p===PO.idle?o*.6:0);m.b.rotation.x=q[11];
    const tr=k.d*.95;k.mr+=(tr-k.mr)*Math.min(1,dt*18);m.g.rotation.y=k.mv==='e2'?k.mr+k.t*24:k.mv==='c2'?k.mr+Math.min(1,k.t/.32)*6.283*k.d:k.mv==='es'?k.mr+k.t/.36*6.283*Math.sign(k.vx||1):k.win?k.mr*.2:k.mr;
    m.g.position.set(k.x,k.y,0);m.g.visible=!(k.inv>0&&!k.mv&&!k.dead&&!k.pega&&now%120<50)&&!(k.volta>0&&k.volta<8&&k.dead);if(k.boss){m.g.position.z=-.8;const q=k.fd>0?1.04:1;m.g.scale.set(2.5*q,2.5*(k.fd>0?.97:1),2.5*q)}
    let g=0;for(const[a,b]of PLAT)if(k.y>=PY-.05&&k.x>a&&k.x<b)g=PY;m.sh.position.set(k.x,g+.04,0);m.sh.scale.setScalar(clamp(1.1-(k.y-g)*.08,.4,1.1));
  }
  function draw(now,dt){
    R.setViewport(0,0,innerWidth,innerHeight);R.setScissor(0,0,innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;
    lz.visible=false;let tx=0,ty=5.5,td=30,ta=0;if(real)real.liga(true);else{const t=AR[4].tr;if(ar===4&&t)t.position.x=trem?(perigo?.d||1)*(-120+(trem-1)*62)-26:200;for(const o of objs){o.tr=Math.max(0,o.tr-dt);o.m.position.x=o.x+Math.sin(o.tr*60)*o.tr*.5;o.m.rotation.z=(o.d||0)*-o.tr*.5;o.m.rotation.y=o.ry}}
    if(live()){
      const a=F.filter(k=>!k.dead||k.air||k.boss),xs=a.map(k=>k.x),lo=Math.min(...xs),hi=Math.max(...xs),top=Math.max(...a.map(k=>k.y));
      td=clamp(Math.max((hi-lo+(real?7:9))/(.768*cam.aspect),(top+(real?6.6:8))/.768),real?11:14,34);tx=clamp((lo+hi)/2,-9,9);ty=clamp(td*.2,2.8,6)+top*.15;
      if(CH){td=Math.max(td,22);ty=Math.max(ty,5)}
      if(phase==='over'){const w=F.find(k=>k.win);if(w){td=w.boss?20:12;tx=w.x;ty=w.y+(w.boss?5:2.6)}}
      if(phase==='intro'&&apr>0){const k=F[Math.min(F.length-1,Math.floor((F.length*1.15-apr)/1.15))];td=9;tx=k.x;ty=k.y+2.3;ta=k.d*.45}
      if(cine){td=cine.k.boss?16:8.5;tx=cine.k.x;ty=cine.k.y+2.4;ta=cine.k.d*-.4}
      if(vit){td=vit.boss?17:9.5;tx=vit.x;ty=vit.y+(vit.boss?4.5:2.2);ta=fin>.75?.55:-.5}else if(phase==='over'&&F.some(k=>k.win))ta=Math.sin(now/1500)*.35
      F.forEach(k=>{pose(k,cine?dt*(k===cine.k?1:.1):vit?dt*.3:dt,now);k.lag+=(k.hp-k.lag)*Math.min(1,dt*3)});
      els.forEach((e,i)=>{const k=F[i];if(!e||!k)return;e.sp.parentNode.classList.toggle('fu',k.fur>0);e.h.style.transform=`scaleX(${k.hp/k.mx})`;e.l.style.transform=`scaleX(${Math.max(k.hp,k.lag)/k.mx})`;e.s.style.transform=`scaleX(${k.sp/100})`;e.sp.className=k.sp>=100?'sp f':'sp';e.w.forEach((w,n)=>w.className=n<k.w?'w':'')});
      const t=$('ft');if(t){const s=F.find(k=>k.say>0),f=F.find(k=>k.fl>0),x=s?ENAME[s.f]:f?f.name+': '+f.fala:MODO===3?'Onda '+onda+' · '+(resta+F.filter(k=>!k.p&&!k.dead).length)+' rivais':String(Math.ceil(Math.max(0,clock)));if(t.textContent!==x)t.textContent=x}
    }else{if(!F.length)arena(ME.on||0);F.forEach(k=>pose(k,dt,now));tx=Math.sin(now/5000)*5}
    document.body.classList.toggle('final',!!vit&&live());const f=1-Math.exp(-dt*(vit||cine||apr>0?10:5));ca+=(ta-ca)*(1-Math.exp(-dt*(vit||cine?6:4)));cx+=(tx-cx)*f;cy+=(ty-cy)*f;cd+=(td-cd)*f;const q=shake*.5;
    const h=real?.4+clamp((cd-10)/8,0,1)*1.1:1.2;cam.fov=real?38:42;const dd=real?cd*1.1:cd;cam.position.set(cx+Math.sin(ca)*dd+rand(-q,q),Math.max(1,cy+h+rand(-q,q)),Math.cos(ca)*dd);cam.lookAt(cx,cy,0);cam.updateProjectionMatrix();if(real){real.quadro(now,dt,live());real.ver(cam)}else R.render(S,cam);
  }
  // o que o visual realista enxerga da partida
  const CXR=(i,ch)=>({ar:i,ch,PY,AR,FIG,plats:ch?[[-13,-8],[8,13]]:AR[i].P,get F(){return F},get shots(){return shots},get food(){return food},get objs(){return objs},get perigo(){return perigo},get trem(){return trem},get vit(){return vit},get cine(){return cine},get phase(){return phase},MV,PO});
  return{begin,step,draw,async visual(n,av){if(n==='pre'){querReal=true;await poeReal(av);return}querReal=n==='real';if(querReal)await poeReal(av);else await poeReal()},set aviso(f){avisoReal=f},get real(){return real},option(i){if(!live()){clean();objs.forEach(o=>S.remove(o.m));objs=[];F.forEach(k=>{S.remove(k.m.g,k.m.sh);k.m.livre()});F=[];TOR=null;arena(i)}},press(p,i){const k=p.k;if(k&&k.preso){k.esc++;return}if(apr>0&&phase==='intro'){apr=0;pt=1.4;U.big('Round '+round,20);return}if(k&&phase==='fight'&&!k.dead){k.buf=i;k.bt=.22}},stop(){clean();fin=0;vit=null;apr=0;real?.liga(false);document.body.classList.remove('final')},get trilha(){return (live()?CH:ME.on===3)?'chefe':'luta'},get tensao(){return CH?F.some(k=>k.furia):F.some(k=>k.w===WINS-1)},
    info:({k})=>k&&F.includes(k)?{t1:k.dead?'Nocaute!':Math.ceil(k.hp)+'%',t2:k.dead?(CH?`Você volta em ${Math.ceil(k.volta)}s`:'Volte no próximo round.'):k.preso?'Aperte tudo para escapar!':k.sp>=100?'Especial pronto: dê um tranco!':FIG[k.f],sp:!k.dead,sn:k.sp>=100?'ESPECIAL!':'Provocar'}:null,get F(){return F},get phase(){return phase},get st(){return{MODO,onda,round,objs:objs.length,TOR,ar,CH,trem,vit:!!vit,perigo:!!perigo,px:perigo?.on?perigo.x:99,pt:perigo?.t}}};
};
