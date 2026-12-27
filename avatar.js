// Personagem de cada pessoa: opções, montagem das peças, danças e o editor do celular
const AVA=(()=>{
  const COR=[0xe8453a,0xff7a2e,0xffc531,0x5cc04a,0x1fa58a,0x4fc3ff,0x2f7fe0,0x7a55e0,0xff6fb5,0xffffff,0xb8c2cc,0x2b2f3a,0x7a4a2e],PELE=[0xfbdcc0,0xf2c39a,0xe0a878,0xc68652,0x9c6238,0x6b4226,0x7ed16a,0x7fb4f0],CAB=[0x1c1410,0x3a2418,0x7a3a1a,0xd97a2a,0xf2cf5a,0xf4f1ea,0x9aa3b2,0xff5fa8,0x5a6ff0,0x35b8a0,0xe23b2e],OLHO=[0x20232c,0x5a3418,0x2f6fd0,0x3a8a4a,0x8a5ae0,0xc9402e];
  const O=(id,aba,nome,op)=>({id,aba,nome,op}),C=(id,aba,nome,cores,jog)=>({id,aba,nome,cores,jog});
  // a ordem não pode mudar: é assim que o personagem fica guardado. Campo novo entra no fim
  const F=[O('corpo','Corpo','Tamanho',['Magro','Normal','Forte','Grandão']),C('pele','Corpo','Pele',PELE),
    O('cab','Cabelo','Corte',['Careca','Curto','Topete','Espetado','Cacheado','Black','Moicano','Chanel','Longo','Rabo','Coque','Tranças','Maria-chiquinha','Dread']),C('ccab','Cabelo','Cor',CAB),
    O('chap','Cabelo','Na cabeça',['Nada','Boné','Boné pra trás','Gorro','Palha','Caubói','Capacete','Coroa','Cartola','Fone','Laço','Gatinho','Chifres']),C('cchap','Cabelo','Cor do chapéu',COR,1),
    O('barba','Rosto','Barba e rosto',['Nada','Bigode','Cavanhaque','Barba','Barbão','Batom','Sardas']),O('oculos','Rosto','Óculos',['Nada','Redondo','Quadrado','Escuro','Tapa-olho','Herói','Bandana']),C('olho','Rosto','Olhos',OLHO),
    O('blusa','Roupa','Em cima',['Camiseta','Regata','Manga longa','Moletom','Listrada','Terno','Quimono','Jaqueta','Camisa 10']),C('cblu','Roupa','Cor',COR,1),O('calca','Roupa','Embaixo',['Calça','Bermuda','Saia','Listra lateral']),C('ccal','Roupa','Cor',COR),C('sap','Roupa','Tênis',COR),
    O('costas','Extras','Nas costas',['Nada','Capa','Mochila','Asas','Violão']),C('ccos','Extras','Cor',COR,1),O('danca','Extras','Comemoração',['Pulos','Robô','Onda','Giro','Músculos','Chutes','Dança'])];
  const ABAS=['Corpo','Cabelo','Rosto','Roupa','Extras'],PAD=[1,1,1,1,0,0,0,0,0,0,0,0,11,9,0,0,0],max=f=>f.op?f.op.length:f.cores.length+(f.jog?1:0);
  const le=s=>{if(typeof s!=='string'||!/^\d{1,2}(,\d{1,2}){3,30}$/.test(s))return null;const v=s.split(',').map(Number);return F.map((f,i)=>i<v.length&&v[i]<max(f)?v[i]:PAD[i])};
  const sorte=()=>F.map(f=>{if(f.id==='pele')return Math.floor(Math.random()*(Math.random()<.12?8:6));if(['chap','barba','oculos','costas'].includes(f.id)&&Math.random()<.5)return 0;return Math.floor(Math.random()*max(f))});
  const abre=v=>{const o={};F.forEach((f,i)=>{o[f.id]=f.cores?f.jog?v[i]?f.cores[v[i]-1]:null:f.cores[v[i]]:v[i]});return o},H=Math.PI/2;
  // peças da cabeça e do tronco no mesmo formato dos bonecos: [geometria, cor, x, y, z, giro]
  function pecas(X,a,jog,m={}){
    const{T,rb,ball,cyl,egg,limb,glow}=X,cone=(r,h,s=10)=>new T.ConeGeometry(r,h,s),tor=(r,t,arc=6.283)=>new T.TorusGeometry(r,t,8,20,arc),touca=(r,k)=>new T.SphereGeometry(r,18,10,0,6.283,0,k);
    const w=[.86,1,1.16,1.34][a.corpo],c=a.ccab,hc=a.cchap??jog,chap=m.chapeu===false?0:a.chap,cobre=m.cobre||chap>0&&chap<7&&1||chap===8,S=[-1,1],hd=[];
    const base=[touca(.56,1.35),c,0,.43,-.05],nuca=[egg(.54,.4,.36),c,0,.42,-.24],franja=[egg(.34,.13,.2),c,0,.82,.3];
    const cab=[()=>[],()=>[base,cobre?null:franja],()=>[base,...cobre?[]:[[egg(.36,.26,.34),c,0,.92,.2,-.35,0,0],[egg(.2,.18,.22),c,.18,.98,.32,-.3,0,-.3]]],
      ()=>[base,...cobre?[]:[[-.32,.85,.1,.5],[0,1,.12,0],[.32,.85,.1,-.5],[-.2,.85,-.28,.35],[.22,.85,-.28,-.35],[0,.8,.4,0]].map(([x,y,z,r],i)=>[cone(.2,.55,8),c,x,y,z,i===5?.9:z<0?-.5:.15,0,r])],
      ()=>[base,...[[-.46,.5,.02],[.46,.5,.02],[-.42,.3,-.24],[.42,.3,-.24],[0,.25,-.5],[-.25,.5,-.5],[.25,.5,-.5],...cobre?[]:[[-.36,.8,.18],[0,.93,.26],[.36,.8,.18],[-.22,.98,-.1],[.22,.98,-.1],[0,.88,-.36]]].map(([x,y,z])=>[ball(.21,10,8),c,x,y,z])],
      ()=>cobre?[base,[egg(.7,.4,.5),c,0,.32,-.2]]:[[egg(.78,.66,.7),c,0,.72,-.14]],
      ()=>cobre?[]:[-.4,-.2,0,.2,.38].map(z=>[cone(.15,.5,8),c,0,.95-Math.abs(z)*.35,z*.9,z*1.1,0,0]),
      ()=>[base,cobre?null:[rb(.8,.16,.2,.08),c,0,.74,.38,.2,0,0],nuca,...S.map(d=>[egg(.17,.42,.34),c,d*.5,.24,-.06])],
      ()=>[base,cobre?null:franja,nuca,[rb(.98,1.15,.26,.13),c,0,-.12,-.42],...S.map(d=>[egg(.14,.55,.24),c,d*.52,.08,-.1])],
      ()=>[base,cobre?null:[egg(.36,.14,.18),c,.08,.76,.36,0,0,-.2],[ball(.17),jog,0,.6,-.55],[egg(.2,.5,.2),c,0,.25,-.75,.35,0,0],[egg(.13,.3,.13),c,0,-.2,-.88,.1,0,0]],
      ()=>[base,cobre?null:franja,cobre?[ball(.24),c,0,.3,-.62]:[ball(.29),c,0,1.05,-.2],cobre?null:[tor(.2,.05),jog,0,.88,-.17,H-.2,0,0]],
      ()=>[base,cobre?null:franja,...S.flatMap(d=>[...[0,1,2,3].map(i=>[ball(.15-i*.012,10,8),c,d*(.5+i*.03),.12-i*.21,-.12+i*.03]),[ball(.09,8,6),jog,d*.6,-.7,-.02]])],
      ()=>[base,cobre?null:franja,...S.flatMap(d=>[[tor(.1,.05),jog,d*.6,.6,-.12,0,H,0],[egg(.2,.4,.22),c,d*.76,.38,-.14,0,0,d*.35]])],
      ()=>[base,...[...Array(9)].map((_,i)=>{const x=Math.sin((i-4)*.42)*.5,z=-Math.cos((i-4)*.42)*.5;return[limb(.09,.07,.62+i%2*.14,7),c,x,.42,z,.12,0,x*.3]}),...cobre?[]:[[-.3,.84,.2],[0,.94,.24],[.3,.84,.2],[0,.94,-.1]].map(([x,y,z])=>[ball(.16,9,7),c,x,y,z])]][a.cab]();
    hd.push(...cab.filter(Boolean));
    const alto=a.cab===5?.42:a.cab===3||a.cab===2?.1:0;
    hd.push(...[()=>[],()=>[[touca(.62,1.42),hc,0,.45,-.03],[egg(.4,.05,.36),hc,0,.6,.6,.12,0,0],[ball(.07),0xffffff,0,1.07,-.03]],()=>[[touca(.62,1.42),hc,0,.45,-.03],[egg(.4,.05,.36),hc,0,.56,-.62,-.15,0,0],[tor(.2,.04,Math.PI),0xffffff,0,.6,.54,.1,0,0]],
      ()=>[[touca(.63,1.4),hc,0,.46,-.03],[tor(.59,.1),0xffffff,0,.6,-.02,H,0,0],[ball(.17),0xffffff,0,1.16,-.03]],()=>[[cyl(1,1,.07,22),0xe8cf94,0,.7,-.02],[cyl(.44,.58,.44),0xe8cf94,0,.92,-.02],[cyl(.595,.6,.13),hc,0,.79,-.02]],
      ()=>[[egg(1,.08,.72),hc,0,.7,-.02],...S.map(d=>[egg(.2,.1,.6),hc,d*.86,.8,-.02,0,0,d*.6]),[rb(.92,.62,.84,.24),hc,0,.98,-.02],[rb(.96,.12,.88,.05),0x2b2f3a,0,.78,-.02]],()=>[[touca(.66,1.5),hc,0,.5,-.08,-.22,0,0],[tor(.65,.055),0x222831,0,.545,-.09,H-.22,0,0],[rb(.18,.08,.7,.04),0xffffff,0,1.13,-.22,-.22,0,0]],
      ()=>[[cyl(.46,.42,.2,18),0xffc531,0,.93+alto,-.02],...[0,1,2,3,4,5].flatMap(i=>{const q=i*1.047,x=Math.sin(q)*.42,z=Math.cos(q)*.42;return[[cone(.12,.3,6),0xffc531,x,1.13+alto,z-.02],[ball(.06,8,6),i%2?0xe23b2e:0x4fc3ff,x,1.3+alto,z-.02]]})],()=>[[cyl(.86,.86,.07,22),hc,0,.76,-.02],[cyl(.54,.5,.75,20),hc,0,1.14,-.02],[cyl(.525,.525,.14,20),0xe23b2e,0,.88,-.02]],
      ()=>[[tor(.64+alto*.4,.06,Math.PI),0x2b2f3a,0,.42,-.02],...S.map(d=>[cyl(.22,.22,.2,16),hc,d*.62,.36,-.02,0,0,H])],()=>[...S.map(d=>[egg(.26,.2,.1),hc,d*.24,1.02+alto,.12,0,0,d*.35]),[ball(.1),hc,0,1+alto,.16]],
      ()=>S.flatMap(d=>[[cone(.2,.42,4),hc,d*.36,.98+alto,-.02,0,.78,-d*.3],[cone(.11,.26,4),0xffb8d0,d*.355,.97+alto,.08,0,.78,-d*.3]]),()=>S.map(d=>[cone(.15,.55,10),hc,d*.36,1.02+alto,.02,0,0,-d*.45])][chap]());
    const r=a.barba;if(r===1)hd.push(...S.map(d=>[egg(.17,.07,.08),c,d*.12,.21,.52,0,0,-d*.25]));if(r===2)hd.push([egg(.16,.15,.12),c,0,-.05,.45],...S.map(d=>[egg(.13,.05,.06),c,d*.1,.21,.52,0,0,-d*.3]));
    if(r===3||r===4)hd.push([egg(.44,r>3?.36:.25,.27),c,0,r>3?-.08:.0,.28],...S.map(d=>[egg(.13,.26,.24),c,d*.44,.18,.12]),[egg(.25,.07,.09),c,0,.22,.5],[egg(.13,.05,.05),0xb5483e,0,.12,.56],r>3?[cone(.3,.5,12),c,0,-.38,.3,Math.PI,0,0]:null);
    if(r===5)hd.push([egg(.13,.065,.06),0xe0284a,0,.12,.49]);if(r===6)hd.push(...S.flatMap(d=>[[.24,.27],[.33,.31],[.3,.22]].map(([x,y])=>[ball(.026,6,5),0xa85a30,d*x,y,.475-x*.1])));
    const u=a.oculos,es=0x20232c;if(u===1||u===2)hd.push(...S.flatMap(d=>u===1?[[tor(.17,.03),es,d*.21,.43,.54]]:[[0,.15,.36,.045],[0,-.15,.36,.045]].map(([,y,l,h])=>[rb(l,h,.05,.02),es,d*.21,.43+y,.54]).concat([-1,1].map(q=>[rb(.045,.34,.05,.02),es,d*.21+q*.17,.43,.54]))),[rb(.1,.04,.05,.02),es,0,.45,.56],...S.map(d=>[rb(.04,.04,.55,.02),es,d*.5,.47,.27]));
    if(u===3)hd.push(...S.flatMap(d=>[[rb(.36,.26,.08,.1),0x15171f,d*.21,.43,.54],[rb(.1,.05,.02,.01),0x9fc4e8,d*.21-.08,.49,.585],[rb(.04,.05,.55,.02),0x15171f,d*.5,.47,.27]]),[rb(.12,.06,.05,.02),0x15171f,0,.48,.55]);
    if(u===4)hd.push([egg(.19,.2,.08),0x15171f,.2,.43,.5],[tor(.555,.028),0x15171f,0,.47,-.01,H,.18,0]);if(u===5)hd.push(...S.map(d=>[tor(.16,.075),jog,d*.2,.43,.48]),...S.map(d=>[cone(.1,.24,5),jog,d*.42,.56,.4,0,0,-d*.8]),[rb(.14,.12,.08,.04),jog,0,.45,.5]);
    if(u===6)hd.push([tor(.55,.075),jog,0,.66,-.03,H,0,0],[rb(.12,.6,.06,.03),jog,.12,.4,-.64,.3,0,.2],[rb(.12,.5,.06,.03),jog,-.08,.42,-.64,.4,0,-.2]);
    // roupa
    const bc=a.cblu??jog,Z=.39*(.6+w*.4),L=1.12*w,tr=[],b=a.blusa,cl=new T.Color(bc),es2=cl.clone().lerp(new T.Color(0),.25).getHex();
    if(m.roupa!==false){
      if(b===3)tr.push([tor(.36,.14),bc,0,1.36,-.06,H-.15,0,0],[rb(.62*w,.32,.12,.1),es2,0,.42,Z],...S.map(d=>[limb(.025,.025,.3,6),0xffffff,d*.12,1.22,Z+.03]));
      if(b===4)tr.push(...[.36,.7,1.04].map(y=>[rb(L+.03,.15,Z*2+.03,.06),bc===0xffffff?0x2b2f3a:0xffffff,0,y,0]));
      if(b===5)tr.push([rb(.34,.95,.06,.02),0xffffff,0,.86,Z],...S.map(d=>[rb(.14,.8,.07,.03),es2,d*.2,.92,Z+.02,0,0,-d*.22]),[rb(.12,.6,.05,.02),0xd0202e,0,.8,Z+.05],[rb(.15,.12,.07,.03),0xd0202e,0,1.18,Z+.05]);
      if(b===6)tr.push(...S.map(d=>[rb(.13,1.02,.07,.03),0xffffff,d*.17,.92,Z+.01,0,0,-d*.42]),[rb(1.04*w,.17,Z*2+.02,.07),0x20232c,0,.28,0],[rb(.1,.42,.06,.02),0x20232c,.1,.08,Z+.03,0,0,.15]);
      if(b===7)tr.push([rb(.36,1.12,.05,.02),0xffffff,0,.76,Z+.005],...S.map(d=>[rb(.05,1.1,.07,.02),0xffc531,d*.19,.76,Z+.02]),[tor(.32,.1),es2,0,1.36,0,H,0,0],[rb(L+.02,.14,Z*2+.02,.06),es2,0,.16,0]);
      if(b===8){const n=bc===0xffffff||bc===0xffc531?0x20232c:0xffffff,z=Z+.02;tr.push([rb(.08,.42,.04,.01),n,-.22,.8,z],...S.map(d=>[rb(.07,.42,.04,.01),n,.12+d*.13,.8,z]),...S.map(d=>[rb(.33,.07,.04,.01),n,.12,.8+d*.18,z]),[tor(.26,.05),n,0,1.36,0,H,0,0])}
      if(a.calca===2)tr.push([cyl(.52*w,.86*w,.62,18),a.ccal,0,-.1,0]);
    }
    const k=a.ccos??jog;if(m.costas!==false){
      if(a.costas===1)tr.push([rb(1.05*w,1.9,.07,.03),k,0,.36,-Z-.2,.16,0,0],[rb(.8*w,.18,.3,.08),k,0,1.3,-Z+.04],...S.map(d=>[ball(.09),0xffc531,d*.34*w,1.26,Z-.02]));
      if(a.costas===2)tr.push([rb(.85,1,.42,.16),k,0,.78,-Z-.2],[rb(.6,.4,.16,.07),es,0,.56,-Z-.44],...S.map(d=>[rb(.13,.9,.06,.02),es,d*.33*w,.88,Z]));
      if(a.costas===3)tr.push(...S.flatMap(d=>[0,1,2].map(i=>[egg(.16,.62-i*.12,.08),i%2?0xffffff:k===0xffffff?0xe4ecf6:k,d*(.55+i*.2),1.05-i*.24,-Z-.12-i*.04,0,0,-d*(.5+i*.3)])));
      if(a.costas===4)tr.push([egg(.4,.4,.13),0xb5652e,-.16,.38,-Z-.14],[egg(.3,.28,.13),0xb5652e,.1,.74,-Z-.14],[ball(.12),0x2b1712,0,.54,-Z-.24],[rb(.13,1.15,.08,.03),0x5a3418,.46,1.26,-Z-.14,0,0,-.62],[rb(.2,.28,.09,.03),0x2b1712,.82,1.78,-Z-.14,0,0,-.62]);
    }
    return{w,hd:hd.filter(Boolean),tr:tr.filter(Boolean),bc,manga:[1,0,2,2,1,2,2,2,1][b]}}
  // veste o boneco do jogo com a aparência da pessoa. m.roupa=false mantém a roupa do jogo (avental, uniforme)
  function veste(X,v,o,m={}){const a=abre(v),q=pecas(X,a,o.blusa??0x3b7be0,m),r={...o,pele:a.pele,cab:'careca',cabelo:a.ccab,sobr:a.ccab,olho:a.olho,w:q.w,hd:[...q.hd,...(m.hd||[])]};
    if(m.roupa===false)return{...r,tr:[...(o.tr||[]),...q.tr]};
    return{...r,blusa:q.bc,manga:q.manga,calca:a.calca===2?a.pele:a.ccal,bermuda:a.calca===1||a.calca===2,sapato:a.sap,sola:a.sap===0xffffff?0xc2ccd8:0xf2f2ee,cinto:m.cinto?o.cinto:null,luva:m.luva?o.luva:null,luvona:m.luva?o.luvona:0,tr:[...q.tr,...(m.tr||[])],pa:a.calca===3?[-1,1].map(d=>[X.rb(.06,.7,.12,.02),0xffffff,d*.235,-.3,0]):[]}}
  // leva as peças para outra escala e lugar (piloto do kart, cabeça dos moles)
  const leva=(L,s,dx=0,dy=0,dz=0)=>L.map(([g,c,x=0,y=0,z=0,...r])=>[g.clone().scale(s,s,s),c,x*s+dx,y*s+dy,z*s+dz,...r]);
  // comemorações: ângulo das 8 juntas, altura e giro
  const danca=(v,t)=>{const s=Math.sin(t*7),c=Math.cos(t*7),q=Math.abs(s);return[
    ()=>({j:[-2.9,-.3,-2.9,-.3,-q*.3,.1+q*.4,-q*.3,.1+q*.4],y:q*.55,g:0}),()=>{const p=Math.floor(t*3)%4;return{j:[[-1.5,0,-1.5,-3][p],[-1.5,0,0,-1.5][p],[0,-1.5,-3,-1.5][p],[0,-1.5,-1.5,0][p],0,.1,0,.1],y:p%2*.12,g:[.5,0,-.5,0][p]}},
    ()=>({j:[-1.6+s*1.2,-.4,-1.6-s*1.2,-.4,s*.25,.15,-s*.25,.15],y:q*.12,g:s*.35}),()=>({j:[-2.6,-.2,-2.6,-.2,.1,.1,-1.1,1.6],y:.05,g:t*9}),()=>{const p=t%1.6<.8;return{j:p?[-1.5,-2.2-q*.3,-1.5,-2.2-q*.3,.1,.1,-.1,.1]:[-.3,-1.6-q*.3,-.3,-1.6-q*.3,.25,.4,-.25,.4],y:p?0:-.08,g:p?0:.5}},
    ()=>({j:[s*1.1,-.6,-s*1.1,-.6,Math.min(0,-s*1.5),.05,Math.min(0,s*1.5),.05],y:q*.25,g:0}),()=>({j:[-.9+c*.5,-1.7,-.9-c*.5,-1.7,s*.5,.3+Math.max(0,-s)*.8,-s*.5,.3+Math.max(0,s)*.8],y:q*.18,g:Math.sin(t*3.5)*.7})][v?.[16]||0]()};
  // janelinha 3D: serve ao editor, à TV e às fotos da lista
  function vista(cv){
    const T=THREE,R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:true}),X=GFX(T);X.T=T;Object.assign(X,GENTE(X));const S=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.1,100);S.add(new T.HemisphereLight(0xffffff,0x8a7a6a,.6));const l=new T.DirectionalLight(0xfff4e0,.6);l.position.set(4,7,9);S.add(l);
    let G=[],Lw=0,Lh=0;const ch=new T.Mesh(new T.CircleGeometry(1.5,32),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.25}));ch.rotation.x=-H;
    const por=L=>{const k=L.map(q=>q.v+'|'+q.cor).join(';');if(por.k===k)return;por.k=k;for(const g of G){S.remove(g.r);g.m.livre()}G=L.map((q,i)=>{const m=X.boneco(veste(X,q.v,{blusa:new T.Color(q.cor).getHex()})),r=new T.Group();r.position.x=(i-(L.length-1)/2)*3.2;r.add(m.g,ch.clone());S.add(r);return{m,r,v:q.v}})};
    return{por,livre(){for(const g of G)g.m.livre();R.dispose();R.forceContextLoss?.()},
      foto(v,cor){por([{v,cor}]);R.setPixelRatio(1);R.setSize(96,96,false);cam.aspect=1;cam.position.set(1,3.75,5.4);cam.lookAt(0,3.55,0);cam.updateProjectionMatrix();G[0].m.g.rotation.y=.1;ch.visible=false;R.render(S,cam);return cv.toDataURL()},
      desenha(o={}){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;if(w!==Lw||h!==Lh){Lw=w;Lh=h;R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(w,h,false);cam.aspect=w/h}
        const z=o.zoom||0,n=G.length,t=(o.t??performance.now()/1000),dist=Math.max(12.8,(n*3.2)/cam.aspect/.46)*(1-z)+7.2*z;cam.position.set(0,2.6+z*1.2,dist);cam.lookAt(0,2.2+z*1.35,0);cam.updateProjectionMatrix();
        for(const{m,v}of G){const d=o.danca?danca(v,t):{j:[.05+Math.sin(t*2)*.05,-.3,.05-Math.sin(t*2)*.05,-.3,0,.04,0,.04],y:0,g:0};m.j.forEach((j,i)=>j.rotation.x+=(d.j[i]-j.rotation.x)*.25);m.g.position.y+=(d.y-m.g.position.y)*.3;m.g.rotation.y=(o.giro??Math.sin(t*.8)*.6)+d.g;m.hd.rotation.x=o.danca?0:Math.sin(t*1.6)*.03}
        R.render(S,cam)}}}
  /* editor: v = personagem atual (ou nulo), cor do jogador, muda(texto) a cada toque, fim() ao sair */
  let aberto=null;const three=()=>window.THREE?Promise.resolve():new Promise((a,b)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';s.onload=a;s.onerror=b;document.head.append(s)});
  function editor({v,cor,muda,fim}){
    if(aberto)return;v=v?[...v]:sorte();const e=document.createElement('div');e.id='avm';e.innerHTML='<div class="vw"><canvas></canvas><p>Abrindo o personagem…</p></div><div class="op"><div class="ab"></div><div class="cs"></div><div class="fi"><button class="alt" data-s>Surpresa</button><button data-f>Pronto</button></div></div>';document.body.append(e);
    const q=s=>e.querySelector(s),cv=q('canvas'),hex=c=>'#'+c.toString(16).padStart(6,'0');let aba=0,V=null,giro=.25,zoom=0,dan=0,vivo=true,arr=null;
    const mudou=()=>{V?.por([{v,cor}]);muda(v.join(','))};
    const pinta=()=>{q('.ab').replaceChildren(...ABAS.map((n,i)=>{const b=document.createElement('button');b.textContent=n;b.className=i===aba?'on':'';b.onclick=()=>{aba=i;pinta();q('.cs').scrollTop=0;if(n==='Extras')giro=2.6;else giro=.25};return b}));
      q('.cs').replaceChildren(...F.map((f,i)=>[f,i]).filter(([f])=>f.aba===ABAS[aba]).map(([f,i])=>{const d=document.createElement('div'),h=document.createElement('h3'),l=document.createElement('div');h.textContent=f.nome;l.className=f.cores?'co':'tx';
        for(let n=0;n<max(f);n++){const b=document.createElement('button');if(f.op)b.textContent=f.op[n];else{const j=f.jog&&!n,c=j?cor:hex(f.cores[n-(f.jog?1:0)]);b.style.background=c;b.setAttribute('aria-label',j?'Cor do jogador':'Cor '+(n+1));if(j)b.textContent='sua'}b.className=v[i]===n?'on':'';b.onclick=()=>{v[i]=n;if(f.id==='danca'){dan=performance.now()+4000;giro=0}l.querySelector('.on')?.classList.remove('on');b.classList.add('on');mudou()};l.append(b)}
        d.append(h,l);return d}))};
    pinta();mudou();q('[data-s]').onclick=()=>{v=sorte();dan=performance.now()+1500;pinta();mudou()};
    const fecha=()=>{if(!vivo)return;vivo=false;aberto=null;V?.livre();e.remove();fim?.(v.join(','))};q('[data-f]').onclick=fecha;aberto={fecha,cor(c){if(c!==cor){cor=c;pinta();V?.por([{v,cor}])}}};
    cv.onpointerdown=p=>{arr=p.clientX;cv.setPointerCapture(p.pointerId)};cv.onpointermove=p=>{if(arr!==null){giro+=(p.clientX-arr)*.013;arr=p.clientX}};cv.onpointerup=cv.onpointercancel=()=>arr=null;
    three().then(()=>{if(!vivo)return;V=vista(cv);V.por([{v,cor}]);q('.vw p').remove();const f=()=>{if(!vivo)return;requestAnimationFrame(f);const n=ABAS[aba];zoom+=((n==='Cabelo'||n==='Rosto'?1:0)*(performance.now()<dan?0:1)-zoom)*.12;V.desenha({giro,zoom,danca:performance.now()<dan})};f()}).catch(()=>{const p=q('.vw p');if(p)p.textContent='Não deu para abrir o 3D. Você ainda pode escolher.'})}
  return{F,PAD,le,sorte,abre,pecas,veste,leva,danca,vista,editor,get aberto(){return aberto}}
})();
