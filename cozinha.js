// Cozinha Maluca: cozinhar em equipe contra o relógio, 1 a 4 jogadores
GAMES.cozinha=U=>{
  const{$,T,R,VM,flat,mg,box,rb,ball,cyl,egg,limb,glow,out,boneco,sky,tex,spots,parts,clamp,rand,pick,sfx,hiss,COL,nameOf}=U,ME=U.CAT.find(g=>g.id==='cozinha'),H=Math.PI/2,C=2.6,NX=13,NZ=8,ALT=2;
  // ---- ingredientes e receitas ----
  const ING={tomate:{n:'Tomate',c:1,cor:0xe8402f},alface:{n:'Alface',c:1,cor:0x6cc644},queijo:{n:'Queijo',c:1,cor:0xffc93c},carne:{n:'Carne',c:1,f:1,cor:0xb5523a},pao:{n:'Pão',cor:0xd9964a},massa:{n:'Macarrão',f:1,cor:0xf6d97a}};
  const REC=[{n:'Salada',i:['alface','tomate'],v:20,t:62},{n:'Hambúrguer',i:['pao','carne'],v:30,t:78},{n:'X-Salada',i:['pao','carne','alface','tomate'],v:52,t:98},{n:'Macarrão',i:['massa','tomate'],v:30,t:75},{n:'X-Queijo',i:['pao','carne','queijo'],v:42,t:90},{n:'Macarronada',i:['massa','tomate','queijo'],v:42,t:88}];
  const SV={tomate:'<circle cx="12" cy="13" r="8" fill="#e8402f"/><path d="M8 6l4 2 4-2-2 4h-4z" fill="#4c9a3a"/>',alface:'<path d="M12 3c6 0 9 4 9 9s-4 9-9 9-9-4-9-9 3-9 9-9z" fill="#6cc644"/><path d="M12 6v13M7 10l5 4 5-4" stroke="#d9f5b8" stroke-width="1.800" fill="none"/>',queijo:'<path d="M2 16 19 6q4 4 3 10z" fill="#ffc93c"/><path d="M2 16h20v4H2z" fill="#f0ab1e"/><circle cx="14" cy="13" r="1.800" fill="#e09a14"/>',carne:'<ellipse cx="12" cy="12" rx="10" ry="7" fill="#8a3a26"/><ellipse cx="12" cy="11" rx="7" ry="4" fill="#b5523a"/>',pao:'<path d="M3 13q0-9 9-9t9 9z" fill="#d9964a"/><path d="M3 15h18v2q0 3-3 3H6q-3 0-3-3z" fill="#c07c34"/><circle cx="9" cy="8" r="1" fill="#fff"/><circle cx="14" cy="9" r="1" fill="#fff"/>',massa:'<path d="M3 14q3-8 9-8t9 8M5 16q3-7 7-7t7 7M8 17q1-5 4-5t4 5" stroke="#f6d97a" stroke-width="2.600" fill="none"/>'};
  /* mapas: # balcão, letras são estações
     T A Q C P M caixas; X tábua; F fogão; D pratos; S pia; R pratos sujos; L lixo; E entrega */
  const MAPA=[
    ['#TAQ#XX#CPM##','#...........#','#...........#','D...#XX#....F','S...####....F','R...........F','#...........#','##L###EE#####'],
    ['#TAP#C#MQ####','#.....#.....#','X.....#.....F','X...........F','X.....#.....F','#.....#.....#','D.....#.....#','#RS#L####EE##'],
    ['#TAQ###CPM###','#...........#','X...........F','X...........F','#...........F','D...........X','#...........#','#RSL#####EE##']];
  const CX={T:'tomate',A:'alface',Q:'queijo',C:'carne',P:'pao',M:'massa'};
  const px=c=>(c-(NX-1)/2)*C,pz=r=>(r-(NZ-1)/2)*C;

  // ---- peças ----
  const cam=new T.PerspectiveCamera(38,1,.1,500);
  const geoI={}; // geometria de cada item, por estado
  const IG={tomate:(c)=>c?[[cyl(.5,.5,.16),0xe8402f,-.25,.1,.1],[cyl(.5,.5,.16),0xf0604a,.2,.2,-.1],[cyl(.42,.42,.18),0xffb09a,.2,.21,-.1]]:[[ball(.58),0xe8402f,0,.52,0],[new T.ConeGeometry(.3,.2,5),0x4c9a3a,0,1.08,0]],
    alface:c=>c?[[egg(.55,.12,.4),0x7fd854,-.25,.12,0,0,.4,.2],[egg(.5,.12,.4),0x6cc644,.25,.18,.1,0,-.5,-.2],[egg(.45,.1,.35),0xa8ea7c,0,.28,-.12]]:[[ball(.62),0x6cc644,0,.55,0],[egg(.5,.6,.3),0x8ee064,.25,.55,.25],[egg(.5,.6,.3),0x7fd854,-.3,.5,.15]],
    queijo:c=>c?[[rb(.85,.12,.85,.04),0xffc93c,-.1,.1,.05,0,.3,0],[rb(.85,.12,.85,.04),0xffd966,.1,.24,-.05,0,-.2,0]]:[[cyl(.75,.75,.6,18),0xffc93c,0,.32,0],[cyl(.76,.76,.2,18),0xf0ab1e,0,.32,0],[ball(.13),0xe09a14,.4,.62,.2],[ball(.1),0xe09a14,-.2,.62,-.3]],
    carne:(c,f)=>{const k=f>1?0x2a211e:f?0x8a4a2a:0xd8604e;return c?[[cyl(.6,.6,.28,16),k,0,.16,0],...(f===1?[-.25,0,.25].map(z=>[rb(.9,.05,.08,.02),0x4a2414,0,.31,z]):[])]:[[egg(.75,.28,.5),0xd8604e,0,.28,0],[egg(.4,.1,.26),0xffd0c0,.05,.5,0],[cyl(.12,.12,.5),0xfff4e0,-.75,.3,0,0,0,H]]},
    pao:()=>[[cyl(.62,.58,.26,16),0xd9964a,0,.14,0],[egg(.62,.4,.62),0xe0a252,0,.34,0],...[0,1,2,3].map(i=>[egg(.06,.04,.09),0xfff4d8,Math.cos(i*1.6)*.3,.68,Math.sin(i*1.6)*.3])],
    massa:(c,f)=>f?[[egg(.65,.34,.65),f>1?0x2a211e:0xf6d97a,0,.24,0],...[0,1,2].map(i=>[new T.TorusGeometry(.22+i*.12,.06,6,14),f>1?0x1a1412:0xffe89a,(i-1)*.12,.5-i*.06,0,H,0,0])]:[[cyl(.24,.24,1.3,10),0xf2cf6a,0,.28,0,0,0,H],[cyl(.27,.27,.2,10),0xe8453a,0,.28,0,0,0,H]]};
  const CAM=['pao0','carne','queijo','alface','tomate','massa'];
  function pecas(it){
    if(it.t==='ext')return[[cyl(.3,.3,1),0xe8352c,0,.5,0],[cyl(.1,.14,.3),0x2b2f3a,0,1.1,0],[limb(.08,.08,.5),0x2b2f3a,.3,1.1,0]];
    if(it.t==='ing')return IG[it.k](it.c,it.f);
    const L=[[cyl(.95,.7,.16,22),it.sujo?0xc9b89a:0xffffff,0,.08,0],[cyl(.72,.66,.18,22),it.sujo?0xa8906a:0xeaf0f6,0,.09,0]];if(it.sujo)L.push([egg(.35,.07,.25),0x7a5a34,.1,.2,.1],[egg(.2,.06,.16),0x7a5a34,-.3,.2,-.2]);
    if(it.i.length){let y=.16;const pao=it.i.includes('pao'),mas=it.i.includes('massa'),add=(P,e=1,dy=.26)=>{for(const[g,c,x=0,yy=0,z=0,...r]of P)L.push([g,c,x,yy+y,z,...r]);y+=dy*e};
      if(pao)add([[cyl(.66,.62,.24,16),0xd9964a,0,.12,0]],1,.22);if(mas)add(IG.massa(0,1),1,.42);for(const k of['carne','queijo','alface','tomate'])if(it.i.includes(k))add(k==='carne'?IG.carne(1,1):IG[k](1),1,k==='carne'?.28:.2);if(pao)add([[egg(.66,.42,.66),0xe0a252,0,.12,0],...[0,1,2,3].map(i=>[egg(.06,.04,.09),0xfff4d8,Math.cos(i*1.6)*.32,.47,Math.sin(i*1.6)*.32])])}
    return L}
  const chave=it=>it.t==='ing'?`${it.k}${it.c?1:0}${it.f||0}`:it.t==='prato'?`p${it.sujo?1:0}${it.i.slice().sort().join()}`:it.t;
  const malha=(it)=>{const k=chave(it);if(!it.m){it.m=out(new T.Mesh(geoI[k]||(geoI[k]=mg(pecas(it))),VM));S.add(it.m);it.kk=k}else if(it.kk!==k){it.kk=k;it.m.geometry=it.m.out.geometry=geoI[k]||(geoI[k]=mg(pecas(it)))}return it.m};
  const some=it=>{if(it?.m){S.remove(it.m);it.m=null}};
  const ing=k=>({t:'ing',k,c:0,f:0,q:0}),prato=()=>({t:'prato',i:[],sujo:false}),pronto=it=>it.t==='ing'&&(!ING[it.k].c||it.c)&&(!ING[it.k].f||it.f===1);

  /* ---- cenas ---- */
  let S,FX,cur=null;const cenas=[];
  const TOP=[0xf4e6cc,0xc98a4b,0xc9d4ea],LAD=[0xe8604c,0x8a5630,0x5a6ab0],BORDA=[0xffffff,0xe8b86a,0x7fe6ff];
  function cena(n){
    if(cenas[n])return cenas[n];const s=new T.Scene(),fx=parts(s,500),q={S:s,FX:fx,n,E:[],G:[new T.Group(),new T.Group()],fogo:[]};S=s;
    const L=[],add=(...a)=>L.push(...a);
    if(n===0){sky(s,{a:0x7ac8f0,b:0xfff0d0,sol:0,luz:.42,amb:.62,dir:[20,60,40],nuvem:1});add([box(60,.4,50),0x9ccf6a,0,-1.3,0],[rb(37,1,24,.4),0xd9b98a,0,-.55,0]);
      add([rb(38,11,1.4,.3),0xffd98a,0,4.5,-13.2],[rb(38.4,1,1.8,.3),0xe8604c,0,10,-13.2]);for(const x of[-13,-4.5,4.5,13])add([rb(5,4,.4,.3),0xffffff,x,6.4,-12.5],[rb(4.4,3.4,.4,.2),0x9fdcf5,x,6.4,-12.4],[box(.2,3.4,.5),0xffffff,x,6.4,-12.3]);for(let i=0;i<10;i++)add([cyl(.05,.05,1.6,5),0x8b95a5,-17+i*3.8,9,-11.9],[i%2?egg(.5,.35,.5):cyl(.55,.55,.14),i%2?0xc98a4a:0x8b95a5,-17+i*3.8,8,-11.9,i%2?0:H,0,0])}
    if(n===1){sky(s,{a:0x2f8fe0,b:0xd6f2ff,luz:.45,amb:.62,dir:[-30,60,30],nuvem:1.4});q.mar=new T.Mesh(new T.PlaneGeometry(400,400,1,1),new T.MeshBasicMaterial({map:tex(256,spots('#2a9ad8',['#38a8e4','#2590cc','#4fb8ee'],60,14),16,16)}));q.mar.rotation.x=-H;q.mar.position.y=-5;s.add(q.mar);
      add([rb(39,3,25,1.2),0x9a5f34,0,-1.6,0],[rb(41,1.2,27,.5),0x7a4726,0,-.75,0]);for(let i=0;i<18;i++)add([rb(1.98,.12,23.5,.04),i%2?0xc98a50:0xbd7e46,-17+i*2,-.1,0]);for(const x of[-19.5,19.5])for(let i=0;i<5;i++)add([cyl(.25,.3,2.6),0x7a4726,x,.8,-11+i*5.5]);for(const x of[-19.5,19.5])add([rb(.4,.4,24,.15),0xe8b86a,x,2.1,0]);
      add([cyl(.7,.9,26),0x8a5630,0,12,-14.5],[rb(16,.6,.6,.2),0x8a5630,0,20,-14.5],[rb(14,9,.4,.2),0xfff4e0,0,15,-14.2],[ball(1.6),0x2b2f45,0,15.6,-13.8],[rb(5,.6,.5,.2),0x2b2f45,0,13.4,-13.7,0,0,.5],[rb(5,.6,.5,.2),0x2b2f45,0,13.4,-13.7,0,0,-.5]);for(const s2 of[-1,1])add([cyl(1.3,1.3,2.4,14),0xa86a38,s2*21.5,.6,-9],[cyl(1.35,1.35,.3,14),0x5a6070,s2*21.5,.9,-9])}
    if(n===2){sky(s,{a:0x0c0c2e,b:0x4a2a7e,sol:0xfff6d8,dir:[-40,20,-60],nuvem:0,estrela:700,luz:.45,amb:.66,chao:0x6a6ab8,cor:0xe6e6ff});add([ball(26,28,20),0xe8825a,-52,-34,-70],[new T.TorusGeometry(38,2.4,6,50),0xf6c98a,-52,-34,-70,1.25,.3,0],[ball(9,22,16),0x5ab0e8,48,-14,-66],[egg(5,2,3),0x7fd87a,46,-8,-60])}
    if(L.length)s.add(new T.Mesh(mg(L),VM));
    for(const g of q.G)s.add(g);
    // piso: quadriculado, por metade
    for(const h of[0,1]){const F=[],c0=h?7:0,c1=h?NX:7;for(let c=c0;c<c1;c++)for(let r=0;r<NZ;r++)F.push([box(C,.3,C),n===1?((c+r)%2?0xd39a5e:0xc88c50):n===2?((c+r)%2?0x8a96c8:0x7c88bc):((c+r)%2?0xfff2dc:0xe8c9a0),px(c),-.15,pz(r)]);
      if(n===2){const m=(px(c0)+px(c1-1))/2,w=(c1-c0)*C;F.push([rb(w+.6,2,NZ*C+.8,.6),0x5a64a0,m,-1.3,0],...[-1,1].map(i=>[egg(1.1,1.4,1.1),glow(0x5be6ff),m+i*w*.3,-2.6,0]))}
      q.G[h].add(new T.Mesh(mg(F),VM))}
    // estações
    const top=TOP[n],lad=LAD[n],bd=BORDA[n];
    MAPA[n].forEach((l,r)=>[...l].forEach((t,c)=>{if(t==='.')return;const h=c>6?1:0,x=px(c),z=pz(r),P=[[rb(C-.04,ALT-.3,C-.04,.16),lad,0,ALT/2-.15,0],[rb(C,.36,C,.12),top,0,ALT-.16,0]],e={t,c,r,h,x0:x,z,it:null,p:0,fogo:0,ex:0,g:new T.Group()};
      if(CX[t]){const k=CX[t];P[1][1]=0xb87a3e;P.push([rb(C-.3,.7,C-.3,.12),0xd99a56,0,ALT+.2,0],[box(C-.7,.1,C-.7),0x6a4020,0,ALT+.54,0]);for(const[a,b,d]of[[-.45,-.4,0],[.5,-.3,.5],[-.3,.5,1],[.45,.5,.2],[0,.05,.8]])for(const[g,cc,xx=0,yy=0,zz=0,...rr]of IG[k](0,0))P.push([g,cc,xx*.9+a,yy*.9+ALT+.45+(a===0?.35:0),zz*.9+b,...rr])}
      if(t==='X')P.push([rb(1.9,.2,1.5,.1),0xe0aa6a,0,ALT+.1,0],[rb(1.1,.05,.34,.02),0xdfe6ee,1.05,ALT+.12,.2,0,1.2,0],[rb(.5,.12,.16,.05),0x3a2a22,1.2,ALT+.14,-.55,0,1.2,0]);
      if(t==='F')P.push([rb(2.2,.12,2.2,.05),0x2b2f3a,0,ALT+.06,0],[cyl(.92,.8,.36,20),0x4a5266,0,ALT+.34,0],[cyl(.8,.8,.38,20),0x20242e,0,ALT+.36,0],[rb(.24,.14,1.1,.06),0x9a5a2e,0,ALT+.4,h&&c===NX-1?0:1.3,0,h&&c===NX-1?0:0,0],[rb(.3,.3,.1,.05),0xffd23a,-1.28,ALT-.6,0,0,H,0]);
      if(t==='E'){P[1][1]=0x2b2f3a;P.push([rb(C-.2,.1,C-.3,.04),0x4a5266,0,ALT+.05,0],...[-.7,0,.7].map(o=>[rb(.22,.12,C-.5,.04),glow(0x7dff9a),o,ALT+.07,0]),[rb(C-.1,.5,.2,.1),glow(0x4fe08a),0,ALT-.7,1.28])}
      if(t==='L')P.push([cyl(.85,.7,.5,18),0x5a6478,0,ALT+.2,0],[cyl(.72,.72,.52,18),0x14161c,0,ALT+.22,0]);
      if(t==='S')P.push([rb(2,.3,1.8,.1),0xc8d4e0,0,ALT+.08,0],[rb(1.6,.32,1.4,.1),0x5ab8f0,0,ALT+.1,0],[cyl(.1,.1,1),0xaab4c4,0,ALT+.5,-.9],[limb(.1,.09,.6),0xaab4c4,0,ALT+1,-.9,-1.4,0,0],[ball(.25),0xffffff,.5,ALT+.25,.3],[ball(.18),0xffffff,-.4,ALT+.25,.35]);
      if(t==='D')P.push([rb(2.1,.1,2.1,.05),0x5ab8f0,0,ALT+.05,0]);if(t==='R')P.push([rb(2.1,.12,2.1,.05),0xe8a23a,0,ALT+.05,0],[rb(C,1.6,.3,.1),0x8b95a5,-1.3,ALT+.6,0,0,H,0]);
      e.g.add(out(new T.Mesh(mg(P),VM)));e.g.position.set(x,0,z);q.G[h].add(e.g);q.E.push(e)}));
    q.grid=(c,r)=>q.E.find(e=>e.c===c&&e.r===r);q.sel=null;
    q.barra=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({depthTest:false,transparent:true}),80);q.barra.frustumCulled=false;q.barra.renderOrder=9;s.add(q.barra);
    return cenas[n]=q}

  /* ---- estado ---- */
  let pl=[],humans=[],ped=[],chao=[],voo=[],sujos=0,volta=[],din=0,combo=0,clock=0,DUR=180,npT=0,feitos=0,perd=0,gap=0,gapT=0,inc=0,t0=0,avisoT=0,ultRec='',limpos=4;
  const isBot=k=>!k.p||!U.live(k.p),msg=(k,t,s=1.4)=>{k.msg=t;k.mt=s},off=h=>cur.n===2?(h?gap/2:-gap/2):0,ex=e=>e.x0+off(e.h);
  const est=(x,z)=>{const h=cur.n===2?(x>px(6.5)?1:0):0,X=x-(cur.n===2?off(h):0),c=Math.round(X/C+(NX-1)/2),r=Math.round(z/C+(NZ-1)/2);return[c,r,c>6?1:0]};
  const livreEm=(x,z)=>{const[c,r]=est(x,z);return c>=0&&r>=0&&c<NX&&r<NZ&&MAPA[cur.n][r][c]==='.'};
  const vazio=x=>cur.n===2&&gap>.9&&Math.abs(x-px(6.5))<gap/2-.2;
  const colide=(x,z)=>{const R0=.78;for(const e of cur.E){const X=ex(e);if(Math.abs(x-X)<C/2+R0&&Math.abs(z-e.z)<C/2+R0){const dx=Math.max(0,Math.abs(x-X)-C/2),dz=Math.max(0,Math.abs(z-e.z)-C/2);if(dx*dx+dz*dz<R0*R0)return true}}return Math.abs(x)>px(NX-1)+C/2+gap/2||Math.abs(z)>pz(NZ-1)+C/2};
  const frente=k=>{let b=null,m=1e9;const fx=Math.sin(k.ry),fz=Math.cos(k.ry);for(const e of cur.E){const dx=ex(e)-k.x,dz=e.z-k.z,l=Math.hypot(dx,dz);if(l>C*1.32)continue;const a=(dx*fx+dz*fz)/l;if(a<.35)continue;const s=l-a*2.2;if(s<m){m=s;b=e}}return b};
  const pts=(k,n)=>{k.pt+=n};

  /* ---- ações ---- */
  function junta(p,it){if(p.sujo||!pronto(it)||p.i.includes(it.k)||p.i.length>=4)return false;const n=[...p.i,it.k];if(!REC.some(r=>n.every(x=>r.i.includes(x))))return false;p.i=n;some(it);return true}
  const cabe=(e,it)=>!e.it&&!e.fogo&&(e.t==='#'||e.t==='X'&&it.t==='ing'||e.t==='F'&&it.t==='ing'&&ING[it.k].f&&(!ING[it.k].c||it.c)&&it.f<2);
  function solta(k){ // no chão, logo à frente
    const it=k.it,x=k.x+Math.sin(k.ry)*1.3,z=k.z+Math.cos(k.ry)*1.3;it.x=livreEm(x,z)?x:k.x;it.z=livreEm(x,z)?z:k.z;it.y=0;chao.push(it);k.it=null}
  function pegar(k){
    if(k.cai>0)return;const e=frente(k),s=()=>k.p&&sfx(420,620,.07,'triangle',.12);
    if(!k.it){
      if(e&&!e.fogo){if(CX[e.t]&&!e.it){k.it=ing(CX[e.t]);s();return}if(e.t==='D'){if(limpos>0){limpos--;k.it=prato();s()}else if(k.p)msg(k,'Acabaram os pratos: lave os sujos');return}
        if(e.t==='R'){if(sujos>0){sujos--;k.it={t:'prato',i:[],sujo:true};s()}return}
        if(e.t==='S'&&e.it&&!e.it.sujo){k.it=e.it;e.it=null;s();return}if(e.it){if(e.t==='S')return;k.it=e.it;e.it=null;e.p=0;s();return}}
      const c=chao.filter(i=>Math.hypot(i.x-k.x,i.z-k.z)<2.1).sort((a,b)=>Math.hypot(a.x-k.x,a.z-k.z)-Math.hypot(b.x-k.x,b.z-k.z))[0];if(c){chao.splice(chao.indexOf(c),1);k.it=c;s()}return}
    const it=k.it;if(!e){solta(k);s();return}if(e.fogo){msg(k,'Está pegando fogo! Apague primeiro');return}
    if(e.t==='L'){if(it.t==='prato'){if(it.i.length){it.i=[];sfx(200,90,.2)}}else{some(it);k.it=null;sfx(200,90,.2)}return}
    if(e.t==='E'){entrega(k,it);return}
    if(e.t==='S'){if(it.sujo&&!e.it){e.it=it;e.p=0;k.it=null;s()}return}
    if(e.t==='D'){if(it.t==='prato'&&!it.sujo&&!it.i.length){some(it);k.it=null;limpos++;s()}return}
    if(CX[e.t]){if(it.t==='ing'&&it.k===CX[e.t]&&!it.c&&!it.f){some(it);k.it=null;s()}else if(it.t==='prato'&&junta(it,ing(CX[e.t])))s();return}
    if(e.it){if(e.it.t==='prato'&&it.t==='ing'&&junta(e.it,it)){k.it=null;pts(k,3);sfx(600,900,.1,'triangle',.14);return}if(it.t==='prato'&&e.it.t==='ing'&&junta(it,e.it)){e.it=null;e.p=0;pts(k,3);sfx(600,900,.1,'triangle',.14);return}
      if(it.t==='prato'&&e.it.t==='prato'&&!it.sujo&&!e.it.sujo&&it.i.length){const a=it.i.slice();for(const q of a){const g={t:'ing',k:q,c:1,f:ING[q].f?1:0};if(junta(e.it,g))it.i.splice(it.i.indexOf(q),1)}s()}return}
    if(cabe(e,it)){e.it=it;e.p=0;k.it=null;if(e.t==='F'){pts(k,1);hiss(.5,.12,3800)}s();return}
    if(k.p)msg(k,e.t==='F'?(it.t==='ing'&&ING[it.k].c&&ING[it.k].f?'Corte antes de fritar':'Isso não vai ao fogão'):e.t==='R'?'Aqui só saem pratos sujos':'Não cabe aqui')}
  function jogar(k){if(!k.it||k.cai>0||k.it.t==='prato'){if(k.it&&k.p)msg(k,'Prato não se joga!');return}const it=k.it;k.it=null;it.x=k.x;it.z=k.z;it.y=2.6;it.own=k;it.vx=Math.sin(k.ry)*17;it.vz=Math.cos(k.ry)*17;it.vy=7;voo.push(it);k.arr=.25;sfx(300,700,.14,'triangle',.12)}
  function entrega(k,it){
    if(it.t!=='prato'||it.sujo||!it.i.length){if(k.p)msg(k,'Só dá para entregar no prato');return}
    const i=ped.findIndex(p=>p.r.i.length===it.i.length&&p.r.i.every(x=>it.i.includes(x)));some(it);k.it=null;volta.push(5);const X=k.x+Math.sin(k.ry)*2;
    if(i<0){combo=0;din=Math.max(0,din-5);msg(k,'Ninguém pediu isso!');sfx(300,110,.4,'sawtooth',.14);U.ohh(.5);return}
    const p=ped[i],g=Math.round(p.t/p.r.t*8);combo=i===0?Math.min(4,combo+1):Math.max(1,combo);const v=p.r.v+g*Math.max(1,combo);din+=v;feitos++;pts(k,8);ped.splice(i,1);k.fala='+'+v;U.narra('festa.entrega');msg(k,p.r.n+' entregue! +$'+v+(combo>1?' (combo x'+combo+')':''),2);sfx(700,1400,.3,'triangle',.2);U.torcida(.35,1.1);FX.emit(X,3,k.z+1.4,{n:18,cor:0xffd23a,esp:7,vida:.7,tam:.5,grav:12});if(npT>3)npT=3}
  // cortar, lavar e apagar: segurar o botão ou sacudir o celular
  function fazer(k,dt,f){
    const e=frente(k);k.faz=0;if(!f||k.cai>0||!e)return;
    if(e.fogo){k.faz=2;e.fogo-=f*.62;FX.emit(ex(e),ALT+.6,e.z,{n:2,cor:0xffffff,esp:3,vida:.5,tam:.8,cresce:1.5});if(Math.random()<.2)hiss(.12,.12,5000);if(e.fogo<=0){e.fogo=0;pts(k,6);msg(k,'Fogo apagado!');sfx(400,900,.25,'triangle')}return}
    if(e.t==='X'&&e.it?.t==='ing'&&ING[e.it.k].c&&!e.it.c){k.faz=1;e.p+=f*.38;k.som=(k.som||0)+f;if(k.som>.16){k.som=0;sfx(900,300,.04,'square',.07);FX.emit(ex(e),ALT+.6,e.z,{n:2,cor:ING[e.it.k].cor,esp:3.5,vida:.35,tam:.25,grav:14})}if(e.p>=1){e.it.c=1;e.p=0;pts(k,3);sfx(600,1000,.12,'triangle',.16);FX.emit(ex(e),ALT+.8,e.z,{n:8,cor:0xffffff,esp:4,vida:.35,tam:.3})}return}
    if(e.t==='S'&&e.it?.sujo){k.faz=1;e.p+=f*.34;if(Math.random()<.3)FX.emit(ex(e)+rand(-.6,.6),ALT+.5,e.z+rand(-.5,.5),{cor:0xd8f4ff,v:[0,2.5,0],esp:1,vida:.6,tam:.35});k.som=(k.som||0)+f;if(k.som>.3){k.som=0;hiss(.08,.08,3000)}if(e.p>=1){some(e.it);e.it=null;e.p=0;limpos++;pts(k,4);sfx(800,1300,.18,'triangle',.16)}}}

  /* ---- robô cozinheiro ---- */
  const DQ=new Int16Array(NX*NZ),fila=new Int16Array(NX*NZ);
  function rota(k,e){ // distância até a estação, a partir do chão ao lado dela
    DQ.fill(999);let a=0,b=0;for(const[dc,dr]of[[1,0],[-1,0],[0,1],[0,-1]]){const c=e.c+dc,r=e.r+dr;if(c<0||r<0||c>=NX||r>=NZ||MAPA[cur.n][r][c]!=='.')continue;DQ[r*NX+c]=0;fila[b++]=r*NX+c}
    while(a<b){const i=fila[a++],c=i%NX,r=i/NX|0;for(const[dc,dr]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=c+dc,Z=r+dr;if(X<0||Z<0||X>=NX||Z>=NZ||MAPA[cur.n][Z][X]!=='.')continue;if(gap>.5&&(c>6)!==(X>6))continue;const j=Z*NX+X;if(DQ[j]<999)continue;DQ[j]=DQ[i]+1;fila[b++]=j}}}
  const dist=(k,e)=>{rota(k,e);const[c,r]=est(k.x,k.z);return DQ[clamp(r,0,NZ-1)*NX+clamp(c,0,NX-1)]};
  const perto=(k,l)=>{let b=null,m=998;for(const e of l){if(!CX[e.t]&&e.t!=='E'&&e.t!=='D'&&e.t!=='L'&&pl.some(q=>q!==k&&(isBot(q)?q.alvo===e:q.faz&&frente(q)===e)))continue;const d=dist(k,e);if(d<m){m=d;b=e}}return b};
  function pensa(k){
    const E=cur.E,it=k.it,tem=t=>E.filter(e=>e.t===t&&!e.fogo),livre=()=>E.filter(e=>e.t==='#'&&!e.it&&!e.fogo),pr=E.filter(e=>e.it?.t==='prato'&&!e.it.sujo),mao=pl.filter(q=>q.it).map(q=>q.it);
    // cada prato fica ligado ao pedido que ele ainda pode virar
    const usados=new Set(),liga=new Map(),pratos=[...pr.map(e=>e.it),...mao.filter(i=>i.t==='prato'&&!i.sujo)].sort((a,b)=>b.i.length-a.i.length);for(const p of pratos){const o=ped.find(o=>!usados.has(o)&&p.i.every(x=>o.r.i.includes(x)));if(o){usados.add(o);liga.set(p,o)}}
    const quer=(p,x)=>liga.get(p)&&liga.get(p).r.i.includes(x)&&!p.i.includes(x),comp=p=>liga.get(p)&&liga.get(p).r.i.length===p.i.length;
    if(it){
      if(it.t==='prato'){if(it.sujo){const s=perto(k,tem('S').filter(e=>!e.it));return s?[s,'pega']:[perto(k,livre()),'pega']}
        if(comp(it))return[perto(k,tem('E')),'pega'];if(it.i.length&&!liga.get(it))return[perto(k,tem('L')),'pega'];
        const m=perto(k,E.filter(e=>e.it?.t==='ing'&&pronto(e.it)&&quer(it,e.it.k)));if(m)return[m,'pega'];return[perto(k,livre()),'pega']}
      const g=ING[it.k];if(it.f===2)return[perto(k,tem('L')),'pega'];if(g.c&&!it.c)return[perto(k,tem('X').filter(e=>!e.it))||perto(k,livre()),'pega'];if(g.f&&!it.f)return[perto(k,tem('F').filter(e=>!e.it))||perto(k,livre()),'pega'];
      const p=perto(k,pr.filter(e=>quer(e.it,it.k)));if(p)return[p,'pega'];return[perto(k,livre())||perto(k,tem('L')),'pega']}
    const fg=perto(k,E.filter(e=>e.fogo));if(fg)return[fg,'faz'];
    const q2=perto(k,E.filter(e=>e.t==='F'&&e.it&&e.it.f===2));if(q2)return[q2,'pega'];
    const cz=perto(k,E.filter(e=>e.t==='F'&&e.it&&e.it.f===1));if(cz)return[cz,'pega'];
    const cp=perto(k,pr.filter(e=>comp(e.it)));if(cp)return[cp,'pega'];
    const ct=perto(k,E.filter(e=>e.t==='X'&&e.it&&ING[e.it.k]?.c&&!e.it.c&&!pl.some(q=>q!==k&&q.faz&&q.alvo===e)));if(ct)return[ct,'faz'];
    const ok=perto(k,E.filter(e=>e.it?.t==='ing'&&e.t!=='F'&&(pronto(e.it)&&pr.some(p=>quer(p.it,e.it.k))||!pronto(e.it)&&(e.it.c||!ING[e.it.k].c)&&ING[e.it.k].f&&tem('F').some(f=>!f.it)||e.t==='#'&&ING[e.it.k].c&&!e.it.c&&tem('X').some(f=>!f.it))));if(ok)return[ok,'pega'];
    const lv=perto(k,tem('S').filter(e=>e.it?.sujo));if(lv&&limpos<2)return[lv,'faz'];if(sujos>0&&limpos<2){const s=perto(k,tem('R'));if(s&&tem('S').some(e=>!e.it))return[s,'pega']}
    const falt=[...usados].length<Math.min(ped.length,2+pl.length)&&limpos>0&&!mao.some(i=>i.t==='prato'&&!i.i.length);if(falt)return[perto(k,tem('D')),'pega'];
    // ingrediente que ainda falta e que ninguém está preparando
    const prep={};for(const i of[...E.map(e=>e.it),...mao,...chao,...voo])if(i?.t==='ing'&&i.f<2)prep[i.k]=(prep[i.k]||0)+1;for(const q of pl)if(q!==k&&isBot(q)&&q.alvo&&CX[q.alvo.t]&&!q.it)prep[CX[q.alvo.t]]=(prep[CX[q.alvo.t]]||0)+1;
    for(const o of ped){const p=[...liga].find(([,b])=>b===o)?.[0];for(const x of o.r.i){if(p?.i.includes(x))continue;if(prep[x]>0){prep[x]--;continue}const s=perto(k,E.filter(e=>CX[e.t]===x));if(s)return[s,'pega']}}
    if(lv)return[lv,'faz'];if(sujos>0){const s=perto(k,tem('R'));if(s&&tem('S').some(e=>!e.it))return[s,'pega']}return null}
  function robo(k,dt){
    k.tn-=dt;if(k.tn<0){k.tn=rand(.25,.45)*[1.5,1,.7][U.level];const p=pensa(k);k.alvo=p?.[0];k.jeito=p?.[1]}
    const e=k.alvo;let mx=0,mz=0,f=0;if(e){rota(k,e);const[c,r,h]=est(k.x,k.z),i=clamp(r,0,NZ-1)*NX+clamp(c,0,NX-1),d=DQ[i];
      const vai=(X,Z,s=.18)=>{const a=X-k.x,b=Z-k.z,l=Math.hypot(a,b);if(l>s){mx=a/l;mz=b/l}return l<=s};
      if(d===0){const X=px(c)+off(h),o=vai(X,pz(r),.45),q=Math.atan2(ex(e)-k.x,e.z-k.z);if(o){mx=mz=0;k.ry=q;k.esp-=dt;if(k.jeito==='faz')f=dt*[.8,1,1.25][U.level];else if(k.esp<=0){k.esp=.3;pegar(k);k.tn=.12;k.alvo=null}}}
      else if(d<900){let b=d,bc=null;for(const[dc,dr]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=c+dc,Z=r+dr;if(X<0||Z<0||X>=NX||Z>=NZ)continue;if(gap>.5&&(c>6)!==(X>6))continue;if(DQ[Z*NX+X]<b){b=DQ[Z*NX+X];bc=[X,Z]}}if(bc)vai(px(bc[0])+off(bc[0]>6?1:0),pz(bc[1]))}}
    if(cur.n===2&&!mx&&Math.abs(k.x)<3&&!f)mx=k.x>=0?.6:-.6;
    return[mx*.82,mz*.82,f]}

  /* ---- passo ---- */
  function novoPedido(){const nv=clock<DUR*.3?2:clock<DUR*.55?4:6,l=REC.slice(0,nv).filter(r=>r.n!==ultRec),r=pick(l.length?l:REC);ultRec=r.n;ped.push({r,t:r.t*[1.25,1,.85][U.level],id:Math.random()});sfx(660,880,.16,'triangle',.12)}
  const alvos=()=>[45,105,175].map(v=>Math.round(v*(.62+.3*pl.length)*DUR/180/5)*5),estrelas=()=>alvos().filter(a=>din>=a).length;
  function step(dt){
    if(!cur)return;FX.step(dt);if(U.state!=='race')return;if(t0>0){const a=t0;t0-=dt;if(a>1&&t0<=1){U.big('Cozinhar!',14)}if(t0<=0)U.big('');return}
    clock+=dt;for(const n of[60,30,10])if(clock-dt<DUR-n&&clock>=DUR-n)U.fala(n===60?'Falta um minuto!':'Faltam '+n+' segundos!');if(clock>=DUR)return fim();
    npT-=dt;if((npT<=0||!ped.length)&&ped.length<5){npT=clamp(24-pl.length*3.6-clock*.03,8,24);novoPedido()}
    for(const p of ped)p.t-=dt;for(const p of ped.filter(p=>p.t<=0)){ped.splice(ped.indexOf(p),1);perd++;combo=0;din=Math.max(0,din-8);avisoT=2;sfx(260,120,.5,'sawtooth',.12);U.ohh(.45)}avisoT-=dt;
    volta=volta.map(v=>v-dt).filter(v=>v>0||(sujos++,false));
    // perigo de cada cozinha
    inc=0;if(cur.n===1){inc=Math.sin(clock*.55)*Math.min(1,clock/12);if(Math.random()<dt*Math.abs(inc)*8)FX.emit(Math.sign(inc)*21,-.5,rand(-10,10),{n:3,cor:0xe6f8ff,v:[-inc*3,7,0],esp:2,vida:.7,tam:.7,grav:14})}
    if(cur.n===2){gapT+=dt;const c=gapT%24,a=c<11?0:c<13?(c-11)/2:c<21?1:c<23?1-(c-21)/2:0;gap=5*a*a*(3-2*a);if(c>9.5&&c-dt<=9.5){sfx(500,500,.7,'square',.1);U.fala('A nave vai separar!',false)}for(const h of[0,1])cur.G[h].position.x=off(h)}
    // fogões e fogo
    for(const e of cur.E){
      if(e.t==='F'&&e.it&&!e.fogo){const v=e.it.f===0?1/8:1/9;e.it.q+=dt*v;if(Math.random()<dt*6)FX.emit(ex(e)+rand(-.4,.4),ALT+.8,e.z+rand(-.4,.4),{cor:e.it.f?(e.it.q>.6?0x4a4458:0xffffff):0xffffff,v:[0,2.4,0],esp:.5,vida:.8,tam:.45,cresce:.8,alfa:.7});
        if(e.it.q>=1){if(e.it.f===0){e.it.f=1;e.it.q=0;sfx(900,1200,.25,'triangle',.2)}else{e.it.f=2;e.it.q=0;e.fogo=1;e.ex=0;U.fala('Fogo na cozinha!');sfx(180,60,.5,'sawtooth',.2);for(const k of humans)msg(k,'Fogo! Chegue perto e sacuda para apagar',2.5)}}
        else if(e.it.f===1&&e.it.q>.55&&Math.floor(e.it.q*22)!==Math.floor((e.it.q-dt*v)*22))sfx(1300,1300,.05,'square',.06)}
      if(e.fogo){e.fogo=Math.min(1,e.fogo+dt*.1);if(Math.random()<dt*26)FX.emit(ex(e)+rand(-.8,.8),ALT+.4,e.z+rand(-.8,.8),{cor:pick([0xff6a1a,0xffb02e,0xffe070]),v:[0,4.5,0],esp:1,vida:.5,tam:.9});e.ex+=dt;if(e.ex>9){e.ex=0;const v=cur.E.filter(q=>q!==e&&!q.fogo&&q.t!=='E'&&q.t!=='D'&&q.t!=='R'&&Math.abs(q.c-e.c)+Math.abs(q.r-e.r)===1);const a=pick(v);if(a&&cur.E.filter(q=>q.fogo).length<5)a.fogo=.5}}}
    // coisas jogadas
    for(const i of voo){i.vy-=22*dt;i.x+=i.vx*dt;i.y+=i.vy*dt;i.z+=i.vz*dt;const q=pl.find(q=>q!==i.own&&!q.it&&q.cai<=0&&Math.hypot(q.x-i.x,q.z-i.z)<1.5&&i.y<4.2);if(q){q.it=i;i.fim=1;sfx(500,900,.1,'triangle',.14);if(q.p)msg(q,'Pegou no ar!');continue}
      if(i.y<ALT+.5){const[c,r]=est(i.x,i.z),e=cur.grid(c,r);if(e){if(e.it?.t==='prato'&&junta(e.it,i)){i.fim=1;pts(i.own,3);sfx(600,900,.1,'triangle');continue}if(cabe(e,i)){e.it=i;e.p=0;i.fim=1;continue}if(e.t==='L'){some(i);i.fim=1;continue}i.vx*=-.3;i.vz*=-.3;i.x+=i.vx*dt*3;i.z+=i.vz*dt*3}
        if(i.y<=0){i.fim=1;if(vazio(i.x)||Math.abs(i.x)>px(NX-1)+gap/2+C||Math.abs(i.z)>pz(NZ-1)+C)some(i);else{i.y=0;if(!livreEm(i.x,i.z)){i.x=i.own.x;i.z=i.own.z}chao.push(i)}}}}voo=voo.filter(i=>!i.fim);
    // jogadores
    for(const k of pl){
      k.mt=Math.max(0,k.mt-dt);k.dsh=Math.max(0,k.dsh-dt);k.dc=Math.max(0,k.dc-dt);k.arr=Math.max(0,(k.arr||0)-dt);
      if(k.cai>0){k.cai-=dt;k.y-=dt*16;if(k.cai<=0){k.y=0;k.x=(k.x<0?-1:1)*px(9)+(k.x<0?off(0):off(1))*1;k.z=0;for(let i=0;i<20&&colide(k.x,k.z);i++)k.z=rand(-6,6)}continue}
      let mx,mz,f;const tp0=k.tp;if(isBot(k)){[mx,mz,f]=robo(k,dt);if(k.p)k.tp=k.p.inp.tp}
      else{const i=k.p.inp;mx=i.mx;mz=-i.my;f=i.h[1]?dt:0;if(k.p.id==='kb'){mx=(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0);mz=(K.s||K.arrowdown?1:0)-(K.w||K.arrowup?1:0);if(U.regra==='invertido'){mx*=-1;mz*=-1}const l=Math.hypot(mx,mz);if(l>1){mx/=l;mz/=l}f=K.e?dt:0}
        k.tp=i.tp;const n=clamp(k.tp-tp0,0,6);if(n)k.sac=Math.min(1.2,(k.sac||0)+n*.3);if(k.sac>0){const g=Math.min(k.sac,dt*3.4);k.sac-=g;f+=g}}
      fazer(k,dt,f);let v=9.6;if(k.dsh>0)v=25;else if(k.faz)v=3;const l=Math.hypot(mx,mz);if(l>.15){const a=Math.atan2(mx,mz);let d=a-k.ry;d=Math.atan2(Math.sin(d),Math.cos(d));k.ry+=clamp(d,-15*dt,15*dt);k.ps+=l*v*dt*1.15}k.an=l>.15;
      let vx=mx*v,vz=mz*v;if(k.dsh>0&&l<.15){vx=Math.sin(k.ry)*v;vz=Math.cos(k.ry)*v}vx+=inc*3.4;
      const a=k.x+vx*dt,b=k.z+vz*dt;if(!colide(a,k.z))k.x=a;if(!colide(k.x,b))k.z=b;
      if(cur.n===2){const D=off(1)-(k.go??off(1));k.go=off(1);if(Math.abs(D)>0)k.x+=k.x>0?D:-D;if(gap>.9&&vazio(k.x)){k.cai=2.2;k.dsh=0;if(k.it){some(k.it);if(k.it.t==='prato')volta.push(4);k.it=null}sfx(700,80,1,'triangle',.18);if(k.p){k.p.bz++;msg(k,'Caiu no espaço!',2)}}}
      for(const q of pl)if(q!==k&&q.cai<=0&&!isBot(k)&&!isBot(q)){const dx=k.x-q.x,dz=k.z-q.z,s=Math.hypot(dx,dz);if(s<1.45&&s>.01){const o=(1.45-s)/2,X=k.x+dx/s*o,Z=k.z+dz/s*o;if(!colide(X,Z)){k.x=X;k.z=Z}if(k.dsh>0&&q.dsh<=0){const X2=q.x-dx/s*.3,Z2=q.z-dz/s*.3;if(!colide(X2,Z2)){q.x=X2;q.z=Z2}}}}}
    if(cur.n===2)for(const i of chao)if(gap>.9&&vazio(i.x)){some(i);if(i.t==='prato')volta.push(4);i.fim=1}chao=chao.filter(i=>!i.fim)}
  const K={};addEventListener('keydown',e=>K[e.key.toLowerCase()]=1);addEventListener('keyup',e=>K[e.key.toLowerCase()]=0);
  function fim(){const e=estrelas();for(const k of pl)k.vit=1;U.finish(e?'★'.repeat(e)+' $ '+din+(e===3?' Chefs de cozinha!':' Boa equipe!'):'$ '+din+'. A cozinha virou bagunça!',[...pl].sort((a,b)=>b.pt-a.pt).map(k=>({c:k.c,name:k.name,val:k.pt+' de ajuda',me:!!k.p})))}
  function limpa(){for(const l of[chao,voo,pl.map(k=>k.it)])l.forEach(some);for(const q of cenas)if(q){S=q.S;for(const e of q.E){some(e.it);e.it=null;e.p=e.fogo=e.ex=0}q.G.forEach(g=>g.position.x=0);q.FX.clear()}chao=[];voo=[];pilha.forEach(some);pilha=[];if(cur){S=cur.S;FX=cur.FX}}
  function usa(n){cur=cena(n);S=cur.S;FX=cur.FX}
  let pilha=[];const v3=new T.Vector3(),m4=new T.Matrix4(),q4=new T.Quaternion(),s3=new T.Vector3(),cr=new T.Color();

  /* ---- desenho ---- */
  function draw(now,dt){
    if(!cur)usa(ME.on||0);const jogo=U.state==='race',a=U.full();cam.aspect=a;const z=Math.max(1,1.62/a)*(1+gap*.018);cam.position.set(jogo?0:Math.sin(now/5000)*9,31*z,25*z);cam.lookAt(0,-.4,.7);cam.rotateZ(-inc*.035);cam.updateProjectionMatrix();if(cur.mar){cur.mar.material.map.offset.set(now/60000,Math.sin(now/4000)*.02);}
    // itens nas estações, nas mãos, no chão e no ar
    for(const e of cur.E){if(e.it){const m=malha(e.it);m.position.set(ex(e),ALT+(e.t==='X'?.2:e.t==='F'?.5:e.t==='S'?.2:.03),e.z);m.rotation.set(0,0,0);if(e.t==='F'&&e.it.f<2)m.rotation.y=now/900;m.scale.setScalar(1.12)}e.g.scale.y=e.puls>0?1+Math.sin(e.puls*20)*.05:1}
    for(const i of chao){const m=malha(i);m.position.set(i.x,.05,i.z);m.rotation.set(0,now/1200,0);m.scale.setScalar(1)}for(const i of voo){const m=malha(i);m.position.set(i.x,i.y,i.z);m.rotation.set(now/90,now/130,0)}
    // pilhas de pratos limpos e sujos
    const pp=[];for(const e of cur.E)if(e.t==='D'||e.t==='R')for(let i=0;i<(e.t==='D'?limpos:sujos);i++)pp.push([ex(e),ALT+.1+i*.2,e.z,e.t==='R']);while(pilha.length>pp.length)some(pilha.pop());while(pilha.length<pp.length)pilha.push(prato());pp.forEach(([x,y,zz,sj],i)=>{const p=pilha[i];p.sujo=sj;malha(p).position.set(x,y,zz)});
    for(const k of pl){const m=k.m,s=Math.sin(k.ps),c=k.cai>0;m.g.position.set(k.x,k.y+(k.vit?Math.abs(Math.sin(now/160+k.c))*.7:0),k.z);m.g.rotation.set(c?now/200:0,k.ry,c?now/300:0);k.an_=k.an?1:0;const ce=k.it&&!k.vit,co=k.faz?Math.sin(now/45):0;
      const da=k.vit&&k.p?.av?AVA.danca(k.p.av,now/1000):null;if(da){m.g.position.y=k.y+da.y;m.g.rotation.y=k.ry+da.g}const v=da?da.j:k.vit?[-2.8,-.2,-2.8,-.2,0,.1,0,.1]:[ce?-1.35:k.faz?-1.2+co*.5:k.an?s*.9:-.1,ce?-.25:k.faz?-.7:-.5,ce?-1.35:k.faz===2?-1.2:k.faz?-1:k.an?-s*.9:-.1,ce?-.25:k.faz?-.8:-.5,k.an?-s*.95:0,.2+(k.an?Math.max(0,s)*.8:0),k.an?s*.95:0,.2+(k.an?Math.max(0,-s)*.8:0)];v.forEach((r,j)=>m.j[j].rotation.x+=(r-m.j[j].rotation.x)*Math.min(1,dt*22));m.t.rotation.x=k.dsh>0?.4:.06;m.hd.rotation.z=k.an?s*.04:Math.sin(now/600+k.c)*.04;
      k.aro.position.set(k.x,.06,k.z);k.aro.visible=!c&&jogo;k.fac.visible=k.faz===1&&!k.it;
      if(k.it){const q=malha(k.it);q.position.set(k.x+Math.sin(k.ry)*1.25,k.y+2.05+(k.an?Math.abs(s)*.08:0),k.z+Math.cos(k.ry)*1.25);q.rotation.set(0,k.ry,0);q.scale.setScalar(1)}}
    // barras de progresso viradas para a câmera
    let n=0;const B=cur.barra,bar=(x,y,zz,w,h,c,dz=0)=>{if(n>=80)return;m4.compose(v3.set(x,y+dz*.55,zz+dz*.8),cam.quaternion,s3.set(w,h,1));B.setMatrixAt(n,m4);B.setColorAt(n,cr.set(c));n++},prog=(x,y,zz,p,c)=>{bar(x,y,zz,2.15,.5,0x15121c);bar(x-1*(1-p),y,zz,Math.max(.01,2*p),.34,c,.02)};
    if(jogo)for(const e of cur.E){const X=ex(e);if(e.p>0&&e.it)prog(X,ALT+2.1,e.z-.4,Math.min(1,e.p),0x7dff9a);else if(e.fogo)prog(X,ALT+2.6,e.z-.4,1-e.fogo*.98,0x8fdcff);else if(e.t==='F'&&e.it&&e.it.f<2){const u=e.it.f===1;if(!u||e.it.q<.5||now%260<150)prog(X,ALT+2,e.z-.4,Math.max(.02,e.it.q),u?(e.it.q>.5?0xff4a3a:0xffc531):0x7dff9a)}}
    for(const k of humans){if(!jogo||k.cai>0)continue;const e=frente(k);if(e){const X=ex(e),y=ALT+.08,c=COL[k.c];for(const[dx,dz,w,h]of[[0,-1.25,2.6,.16],[0,1.25,2.6,.16]]){m4.compose(v3.set(X+dx,y,e.z+dz),q4.setFromEuler(new T.Euler(-H,0,0)),s3.set(w,h,1));if(n<80){B.setMatrixAt(n,m4);B.setColorAt(n,cr.set(c));n++}}for(const s of[-1.25,1.25]){m4.compose(v3.set(X+s,y,e.z),q4.setFromEuler(new T.Euler(-H,0,0)),s3.set(.16,2.6,1));if(n<80){B.setMatrixAt(n,m4);B.setColorAt(n,cr.set(c));n++}}}}
    B.count=n;B.visible=n>0;if(n){B.instanceMatrix.needsUpdate=true;B.instanceColor.needsUpdate=true}
    R.render(S,cam);
    if(jogo&&el){const set=(e,v)=>{if(e._v!==v){e._v=v;e.textContent=v}},s=Math.max(0,Math.ceil(DUR-clock)),ch=ped.map(p=>p.id).join();
      if(el.ch!==ch){el.ch=ch;el.o.replaceChildren(...ped.map(p=>{const d=document.createElement('div');d.className='ped';d.innerHTML=`<b>${p.r.n}</b><span>${p.r.i.map(i=>`<svg viewBox="0 0 24 24">${SV[i]}</svg>`).join('')}</span><s><i></i></s>`;p.b=d.querySelector('i');p.d=d;return d}))}
      for(const p of ped){const q=Math.max(0,p.t/(p.r.t*[1.25,1,.85][U.level]));p.b.style.transform=`scaleX(${q})`;p.b.style.background=q<.25?'#ff5a4a':q<.5?'#ffc531':'#5bd86a';p.d.classList.toggle('pre',q<.2)}
      set(el.t,`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`);el.t.style.color=s<=10?'#ff6a5a':'#fff';set(el.d,'$ '+din);const A=alvos(),e=estrelas();set(el.s,'★'.repeat(e)+'☆'.repeat(3-e)+(e<3?'  próxima: $ '+A[e]:''));
      const m=pl.filter(k=>k.mt>0&&k.p).sort((a,b)=>b.mt-a.mt)[0];set(el.m,m?(humans.length>1?m.name+': ':'')+m.msg:avisoT>0?'Um cliente foi embora!':'')}}
  let el=null;
  return{
    begin(ps){limpa();for(const k of pl){k.m.g.parent?.remove(k.m.g);k.aro.parent?.remove(k.aro);k.m.livre()}usa(ME.on||0);limpa();
      humans=ps.map(p=>p.k={p,c:p.c,name:nameOf(p)});pl=[...humans];if(pl.length<2)pl.push({c:[2,1,3,0].find(c=>c!==ps[0].c),name:'Robô'});
      const ini=[[3,2],[9,2],[3,5],[9,5]];pl.forEach((k,i)=>{Object.assign(k,{x:px(ini[i][0]),z:pz(ini[i][1]),y:0,ry:0,it:null,ps:0,pt:0,mt:0,dsh:0,dc:0,cai:0,tp:k.p?.inp.tp||0,sac:0,tn:rand(0,.4),esp:0,alvo:null,faz:0,vit:0,go:undefined});const c=new T.Color(COL[k.c]).getHex(),r=!k.p;
        k.m=boneco(U.meu(k.p,{pele:r?0xb8c6d8:[0xf0b48a,0xb87748,0xf2c39a,0x8d5a3b][k.c],cab:'careca',cabelo:[0x3a2418,0x2b1712,0xd97a2a,0x1c1410][k.c],blusa:0xffffff,manga:2,calca:0x3a4560,sapato:0x2b2430,hd:[[cyl(.5,.52,.4,16),0xffffff,0,.92,-.03],[ball(.4),0xffffff,-.28,1.25,0],[ball(.42),0xffffff,.28,1.25,.02],[ball(.42),0xffffff,0,1.35,-.2],[ball(.4),0xffffff,0,1.28,.24],[cyl(.54,.54,.16,16),c,0,.8,-.03],...(k.c===3||r?[]:[[egg(.55,.3,.4),[0x3a2418,0x2b1712,0xd97a2a][k.c],0,.5,-.24]])],tr:[[rb(1.02,.95,.3,.14),c,0,.42,.32],[new T.TorusGeometry(.3,.1,8,16),c,0,1.38,0,H,0,0]]},{roupa:false,costas:false,chapeu:false,cobre:1,hd:[[cyl(.5,.56,.44,16),0xffffff,0,.94,-.03],[ball(.4),0xffffff,-.28,1.29,0],[ball(.42),0xffffff,.28,1.29,.02],[ball(.42),0xffffff,0,1.39,-.2],[ball(.4),0xffffff,0,1.32,.24],[cyl(.6,.6,.16,16),c,0,.8,-.03]]}));
        S.add(k.m.g);k.aro=new T.Mesh(new T.RingGeometry(.95,1.25,26),flat(COL[k.c],{transparent:true,opacity:.9}));k.aro.rotation.x=-H;S.add(k.aro);k.fac=out(new T.Mesh(mg([[rb(.1,.42,1,.04),0xe6edf4,0,-.95,.5],[rb(.14,.2,.5,.05),0x3a2a22,0,-.85,-.15]]),VM));k.m.j[1].add(k.fac)});
      ped=[];volta=[];sujos=0;limpos=pl.length>2?5:4;din=combo=clock=feitos=perd=gap=gapT=inc=0;DUR=U.noite?120:180;npT=0;t0=3.2;ultRec='';novoPedido();U.state='race';
      $('hud').replaceChildren();const h=document.createElement('div');h.id='coz';h.innerHTML='<div class="peds"></div><div class="cx"><b class="tm"></b><b class="dn"></b><small></small></div><div class="avi"></div>';$('hud').append(h);el={o:h.querySelector('.peds'),t:h.querySelector('.tm'),d:h.querySelector('.dn'),s:h.querySelector('small'),m:h.querySelector('.avi')};U.big(ME.opt[1][cur.n],12)},
    step,draw,stop(){U.big('');limpa();for(const k of pl){k.m.g.visible=false;k.aro.visible=false}},
    shot(p){if(p.k&&t0<=0){pegar(p.k)}},press(p,i){if(p.k&&i===0&&t0<=0)pegar(p.k)},
    acao(p,a){const k=p.k;if(!k||t0>0)return;if(a==='troca'&&k.dc<=0&&k.cai<=0){k.dsh=.17;k.dc=.6;FX.emit(k.x,.4,k.z,{n:6,cor:0xffffff,esp:2,vida:.4,tam:.6,cresce:1});sfx(300,500,.1,'triangle',.08)}if(a==='granada')jogar(k)},
    option(i){if(U.state!=='race'){for(const k of pl){k.m.g.visible=false;k.aro.visible=false}usa(i)}},get trilha(){return'cozinha'},get tensao(){return DUR-clock<30},
    info:({k})=>{if(!k||!cur)return null;const e=k.cai>0?null:frente(k),it=k.it,n=it?it.t==='prato'?(it.sujo?'Prato sujo':it.i.length?'Prato com '+it.i.map(x=>ING[x].n.toLowerCase()).join(', '):'Prato limpo'):ING[it.k].n+(it.f===2?' queimado':it.f?' no ponto':it.c?' cortado':''):'';
      const f=e?.fogo?'Apagar fogo':e?.t==='X'&&e.it?.t==='ing'&&ING[e.it.k].c&&!e.it.c?'Cortar':e?.t==='S'&&e.it?.sujo?'Lavar':'';return{mode:'coz',t1:`$ ${din} · ${Math.max(0,Math.ceil(DUR-clock))}s`,t2:k.mt>0?k.msg:n||(f?'Sacuda o celular ou segure o botão.':'Mãos livres'),b2:f||'Cortar / lavar',on:!!f,b:it?'Soltar':'Pegar'}},
    get st(){return{din,feitos,perd,clock,ped:ped.map(p=>p.r.n),limpos,sujos,fogo:cur.E.filter(e=>e.fogo).length,pl:pl.map(k=>[k.name,k.pt,k.it?chave(k.it):'',k.alvo?.t])}},get pl(){return pl},get E(){return cur.E}
  };
};
