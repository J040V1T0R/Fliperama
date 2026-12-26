// Zumbis: sobrevivência em ondas, 1 a 4 jogadores juntos, com loja entre as ondas
GAMES.zumbi=U=>{
  const{$,T,R,VM,flat,mg,box,rb,ball,cyl,egg,limb,glow,out,boneco,partes,arma,maos,hiss,leve,sky,tex,spots,parts,clamp,rand,pick,sfx,COL,nameOf}=U,ME=U.CAT.find(g=>g.id==='zumbi'),A=50,EYE=4,H=Math.PI/2,MAXZ=44;
  const S=new T.Scene(),FXD=parts(S,600),FX={emit:(...a)=>VIS.FX.emit(...a),step:d=>VIS.FX.step(d),clear:()=>VIS.FX.clear()};S.fog=new T.Fog(0x3c4a78,35,135);
  sky(S,{a:0x1a1f4a,b:0x5a6a9a,sol:0xf6ffe0,dir:[-50,38,-60],nuvem:.8,nc:0x3f4a80,nb:0x323c70,estrela:260,luz:.55,amb:.78,chao:0x5a6a7a,cor:0xdfe8ff});

  /* ---- cidade abandonada ---- */
  const B=[],L=[],OBJ=[]; // B: x,z,largura,altura,fundo (bloqueia)
  const bl=(x,z,w,h,d)=>B.push([x,z,w,h,d]);
  function carro(x,z,c,vir){OBJ.push({k:'carro',x,z,c,v:vir});const w=vir?9:4.6,d=vir?4.6:9,ry=vir?H:0,q=(g,col,a,b,e,rx=0,r2=0,rz=0)=>L.push([g,col,x+(vir?e:a),b,z+(vir?-a:e),rx,ry+r2,rz]);bl(x,z,w,3.4,d);q(rb(4.4,1.7,9,.6),c,0,1.5,0);q(rb(3.8,1.7,4.6,.6),c,0,2.9,-.4);q(rb(3.9,1,3.8,.25),0x222a44,0,3,-.4);for(const a of[-1.4,1.4]){q(ball(.4),0xe8e2c0,a,1.7,4.4);q(ball(.32),0xb03a30,a,1.7,-4.4)}
    for(const a of[-2.1,2.1])for(const e of[-2.8,2.8])L.push([cyl(.9,.9,.6),0x1c2030,x+(vir?e:a),.9,z+(vir?-a:e),vir?H:0,0,vir?0:H])}
  const caixa=(x,z,w,h,d,c)=>{OBJ.push({k:'caixa',x,z,w,h,d,c});bl(x,z,w,h,d);L.push([rb(w,h,d,.25),c,x,h/2,z]);const v=w>=d;for(let i=0;i<6;i++){const o=(i-2.5)*(v?w:d)/6.4;for(const s of[-1,1])L.push([rb(v?.35:.2,h*.8,v?.2:.35,.08),c,x+(v?o:s*w/2),h/2,z+(v?s*d/2:o)])}};
  const barra=(x,z,v)=>{OBJ.push({k:'barra',x,z,v});const w=v?1.6:7,d=v?7:1.6;bl(x,z,w,2,d);L.push([rb(w,1.5,d,.4),0xcfd3da,x,.75,z],[rb(w*.8,.7,d*.8,.3),0xe8a23a,x,1.7,z])};
  caixa(-14,-12,12,6,5,0xc9583e);caixa(14,14,12,6,5,0x3e7ab0);caixa(16,-16,5,6,12,0x5a9a5a);caixa(-16,16,5,6,12,0xc99a3a);
  carro(-30,4,0x7ab0d0,0);carro(30,-6,0xd06a5a,0);carro(-4,30,0xd8c46a,1);carro(6,-31,0x9a7ac0,1);carro(-36,-34,0x8a94a8,1);carro(36,34,0x6ab08a,0);
  barra(0,14,0);barra(0,-14,0);barra(-34,20,1);barra(34,-22,1);barra(20,34,0);barra(-20,-34,0);
  bl(0,0,7,3,7);L.push([cyl(4.6,5,1.5,24),0xa8b0c0,0,.7,0],[cyl(4,4,.2,24),0x5fae6a,0,1.45,0],[cyl(.8,1.2,3.5),0xa8b0c0,0,2.5,0],[egg(.9,1.2,.7),0xc2c9d6,0,5,0],[ball(.6),0xc2c9d6,0,6.4,0]);
  for(const[x,z]of[[-26,-26],[26,26],[-26,30],[28,-30],[8,8],[-8,-8]]){L.push([cyl(.18,.26,9),0x252b45,x,4.5,z],[rb(2.4,.25,.35,.1),0x252b45,x+1,9,z],[egg(.8,.35,.5),glow(0xffeeb0),x+2,8.8,z])}
  for(const[x,z,k]of[[-44,14,1],[44,-14,1.1],[14,44,1],[-12,-45,1.2],[-42,42,1.3],[43,-42,1.2]])L.push([cyl(.5*k,.8*k,6*k),0x5a4a50,x,3*k,z],[limb(.3,.15,3),0x5a4a50,x,5*k,z,0,0,2.3],[limb(.3,.15,3),0x5a4a50,x,5.4*k,z,.5,0,-2.4],[limb(.3,.15,2.6),0x5a4a50,x,6*k,z,2.6,0,.2]);
  const cp=[0x54608e,0x6a5488,0x4a7088,0x7a5a78,0x5a7a72];let n=0;
  for(const s of[-1,1])for(const eixo of[0,1])for(let i=0;i<7;i++){const w=14,h=16+(n*7%19),p=-A+7+i*14.4,x=eixo?s*(A+7):p,z=eixo?p:s*(A+7),c=cp[n%5];L.push([rb(w,h,w,.4),c,x,h/2,z],[rb(w+1,1,w+1,.3),0x2b3050,x,h,z]);
    const f=(a,y,g,col,zz=0)=>L.push([g,col,eixo?x-s*(7+zz):x+a,y,eixo?z+a:z-s*(7+zz),0,eixo?H:0,0]);for(let y=6;y<h-2;y+=4)for(const a of[-4,0,4])f(a,y,rb(2.2,2.4,.3,.12),(n*3+a+y*2)%7===0?glow(0xffdf80):0x232a48);f(0,1.9,rb(3,3.8,.3,.15),0x3a2c30);if(n%2)f(0,2.1,rb(3.6,.5,.4,.1),0x9a6a42,.2);f(-4.5,2.2,rb(3.4,2.4,.3,.15),0x2a3254);f(4.5,2.2,rb(3.4,2.4,.3,.15),0x2a3254);if(n%3===0)f(0,4.6,rb(12,1.1,1.6,.3),[0xc9583e,0x4a9a6a,0xc99a3a][n%9/3],.6);n++}
  S.add(new T.Mesh(mg(L),VM));
  const gt=tex(512,(x,n)=>{spots('#5a6480',['#546078','#626c8a'],60,20)(x,n);x.fillStyle='#d8d2a090';for(let i=0;i<8;i++){x.fillRect(n/2-5,i*n/8,10,n/16);x.fillRect(i*n/8,n/2-5,n/16,10)}x.strokeStyle='#3f4862';x.lineWidth=3;for(let i=0;i<9;i++){let a=Math.random()*n,b=Math.random()*n;x.beginPath();x.moveTo(a,b);for(let j=0;j<5;j++)x.lineTo(a+=Math.random()*50-25,b+=Math.random()*50-25);x.stroke()}},1,1);
  const gm=new T.Mesh(new T.PlaneGeometry(A*2+4,A*2+4),new T.MeshBasicMaterial({map:gt}));gm.rotation.x=-H;S.add(gm);
  const inBox=(x,z,m)=>B.some(([bx,bz,w,,d])=>Math.abs(x-bx)<w/2+m&&Math.abs(z-bz)<d/2+m);
  function wall(o,d,max=200){let best=max;const P=[o.x,o.y,o.z],D=[d.x,d.y,d.z];for(const[x,z,w,h,dd]of B){let lo=0,hi=best,k=true;const a0=[x-w/2,0,z-dd/2],a1=[x+w/2,h,z+dd/2];for(let i=0;i<3&&k;i++){if(Math.abs(D[i])<1e-6){k=P[i]>a0[i]&&P[i]<a1[i];continue}let a=(a0[i]-P[i])/D[i],b=(a1[i]-P[i])/D[i];if(a>b)[a,b]=[b,a];lo=Math.max(lo,a);hi=Math.min(hi,b);k=lo<=hi}if(k)best=lo}
    for(const i of[0,2])if(D[i])best=Math.min(best,((D[i]>0?A:-A)-P[i])/D[i]);if(d.y<0)best=Math.min(best,-o.y/d.y);return best}
  // caminho até o jogador mais perto: distância por quadrado, espalhada a partir de cada um
  const G=50,CS=2,cel=v=>clamp(Math.floor((v+A)/CS),0,G-1),BLQ=Array.from({length:G*G},(_,i)=>inBox((i%G+.5)*CS-A,((i/G|0)+.5)*CS-A,1)),DIST=new Float32Array(G*G),fila=new Int32Array(G*G);
  function campo(ps){DIST.fill(1e9);let a=0,b=0;for(const k of ps){const i=cel(k.z)*G+cel(k.x);DIST[i]=0;fila[b++]=i}while(a<b){const i=fila[a++],x=i%G,z=i/G|0;for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Z=z+dz,j=Z*G+X;if(X<0||Z<0||X>=G||Z>=G||BLQ[j]||DIST[j]<1e9)continue;DIST[j]=DIST[i]+1;fila[b++]=j}}}

  /* ---- zumbis ---- */
  leve.on=true;const pz=0x8fb56a,pe=0x6f9450,sg=0x8a2f36,cone=(r,h,s=7)=>new T.ConeGeometry(r,h,s),aro=(r,t)=>new T.TorusGeometry(r,t,5,9);
  // rosto de zumbi: olheira, olho (um maior que o outro), pupila, boca aberta com dentes e orelhas
  const cara=o=>{o={p:pz,s:pe,olho:0xfff6c0,pup:0x3a3020,a:1,b:1.22,boca:[.2,.17],w:.21,...o};const L=[];for(const d of[-1,1]){const t=d<0?o.b:o.a;L.push([egg(.19*t,.2*t,.09),o.s,d*o.w,.45,.4],[egg(.145*t,.155*t,.09),o.olho,d*o.w,.45,.44],[ball(.045*t,10,8),o.pup,d*o.w*.9,.44,.525],[egg(.1,.17,.08),o.p,d*.53,.36,-.02],[rb(.3*t,.085,.12,.04),o.s,d*o.w,.45+.21*t,.45,0,0,d*(o.bravo?.35:-.25)])}
    const[w,h]=o.boca;L.push([egg(.05,.06,.05),o.s,-.04,.28,.51],[egg(.05,.06,.05),o.s,.04,.28,.51],[egg(w+.05,h+.05,.12),o.s,0,.1,.41],[egg(w,h,.12),0x4a1418,0,.1,.44]);for(let i=0;i<4;i++)L.push([rb(.06,.075,.05,.02),0xf2ecc8,(i-1.5)*w*.44,.1+h*.62,.52]);for(let i=0;i<3;i++)L.push([rb(.06,.07,.05,.02),0xe0d8a8,(i-1)*w*.5,.1-h*.6,.51]);return L};
  const fios=c=>[-.25,-.08,.1,.28].map((x,i)=>[limb(.022,.012,.22),c,x,.88-Math.abs(x)*.3,-.05+i*.03,0,0,H*2-x*2.4]),rasgo=(c,y,n=7,w=.52,d=.36)=>[...Array(n)].map((_,i)=>[cone(.13,.3,4),c,Math.sin(i/n*6.283)*w,y,Math.cos(i/n*6.283)*d,H*2,0,0]),dedos=c=>[-.12,0,.12].map(x=>[ball(.075,8,6),c,x,-.72,.44]),feri=(x,y,z)=>[egg(.12,.07,.04),sg,x,y,z,0,0,.5];
  const garra=c=>[-.09,.02,.12].map(x=>[limb(.05,.035,.16),c,x,-.76,.06,-.3,0,0]);
  const comum=(p,blusa,calca,cab,o={})=>({pele:p,blusa,calca,cabelo:0x2b2a22,cab,manga:1,bermuda:1,sapato:p,sola:pe,w:.86,cara:cara({p}),hd:[...(cab==='careca'?fios(0x2b2a22):[]),feri(-.3,.72,.36)],
    tr:[[rb(.34,1,.1,.05),0xcdbb95,0,.78,.36],[rb(.12,.7,.08,.03),sg,.06,.62,.4,0,0,.3],...rasgo(blusa,.1),feri(.4,.4,.38)],ba:rasgo(blusa,-.42,5,.17,.17),bb:garra(p),pb:[...rasgo(calca,-.12,5,.17,.17),[limb(.235,.215,.12),calca,0,.02,0],...dedos(p)],...o});
  const musculo=p=>({ba:[[egg(.36,.34,.36),p,0,-.04,0],[egg(.31,.34,.31),p,.02,-.34,.05]],tr:[[egg(.5,.36,.3),p,-.42,1.02,.38],[egg(.5,.36,.3),p,.42,1.02,.38],...[0,1,2].flatMap(i=>[-1,1].map(d=>[egg(.2,.13,.12),p,d*.19,.62-i*.21,.52])),[egg(.95,.32,.42),p,0,1.3,-.08],[egg(.05,.14,.04),pe,-.62,.7,.45],feri(.55,1.18,.62),feri(-.4,.9,.68)]});
  const algema=[[cyl(.31,.31,.24,14),0x6e7787,0,-.36,0],[cyl(.33,.33,.06,14),0x4a505e,0,-.28,0],[cyl(.33,.33,.06,14),0x4a505e,0,-.45,0],...[0,1,2,3].map(i=>[aro(.09,.032),0x8b95a5,.33,-.42-i*.14,0,0,i%2?H:0,0])];
  const bolha=[[-.62,1.15,.3,.17],[.7,1.1,.2,.14],[-.75,.6,.35,.13],[.8,.55,.1,.18],[.3,.25,.78,.12],[-.35,.35,.76,.1],[0,1.05,-.75,.2],[.45,.7,-.72,.16],[-.45,.6,-.74,.14]].map(([x,y,z,r])=>[ball(r,10,8),glow(0x7de03a),x,y,z]);
  const TIPO={
    n0:{hp:60,v:5.2,d:11,g:60,e:1,o:comum(0x93b86c,0x6e7038,0x6b4a34,'careca')},
    n1:{hp:60,v:5.8,d:11,g:60,e:.95,o:comum(0xa3c27c,0x9a5a5e,0x46506a,'rabo',{cabelo:0x6a4a2e,w:.8})},
    n2:{hp:85,v:4.8,d:13,g:75,e:1.05,o:comum(0x86ad66,0x4f7a86,0x5a4a3a,'curto',{cabelo:0x3a3a34,w:.94})},
    cor:{hp:45,v:11,d:9,g:80,e:.95,o:{pele:0x86b05e,blusa:0x3a4150,calca:0x3a4150,manga:2,w:.84,cabelo:0x5a3a24,cab:'espeto',sapato:0xd8362c,sola:0xf2f2ee,cara:cara({p:0x86b05e,olho:glow(0xff8a20),pup:0xfff2b0,s:0x57743c,boca:[.21,.2],bravo:1,b:1.08}),hd:[-.25,0,.25].map(x=>[cone(.17,.6,7),0x5a3a24,x,.95,-.3,-.9,0,-x*1.6]),
      tr:[[rb(.07,1.15,.06,.02),0xe8e8ee,0,.72,.38],[rb(1,.16,.7,.06),0xd8362c,0,.14,0],[rb(.55,.18,.5,.08),0xd8362c,0,1.36,0],[egg(.13,.15,.05),glow(0xff6a20),.26,.95,.38],[egg(.1,.12,.05),glow(0xff6a20),-.28,.6,.38]],ba:[[rb(.05,.5,.1,.02),0xe8e8ee,-.2,-.25,0],[rb(.05,.5,.1,.02),0xe8e8ee,.2,-.25,0]],bb:[[cyl(.18,.18,.08),0xd8362c,0,-.42,0]],pa:[[rb(.05,.6,.1,.02),0xe8e8ee,-.24,-.32,0],[rb(.05,.6,.1,.02),0xe8e8ee,.24,-.32,0]],pb:[[cyl(.2,.2,.08),0xd8362c,0,-.5,0],[rb(.3,.06,.1,.02),0xf2f2ee,0,-.58,.32]]}},
    gor:{hp:300,v:3.7,d:26,g:180,e:1.4,o:{pele:0x84a866,blusa:0x84a866,calca:0x5a3f30,manga:0,bermuda:1,cab:'careca',w:1.45,sapato:0x84a866,sola:pe,cara:cara({p:0x84a866,s:0x5f8044,olho:glow(0xffc830),pup:0x5a1a10,a:.85,b:.85,boca:[.27,.19],bravo:1}),hd:[...fios(0x2b2a22),feri(-.3,.74,.34)],...musculo(0x84a866),bb:[[egg(.27,.33,.27),0x84a866,0,-.12,0],[egg(.32,.3,.32),0x84a866,0,-.7,.04],...algema],pa:[[egg(.36,.42,.36),0x5a3f30,0,-.2,0]],pb:[[limb(.28,.25,.1),0x5a3f30,0,.02,0],...rasgo(0x5a3f30,-.2,6,.22,.22),...dedos(0x84a866)]}},
    bom:{hp:55,v:7,d:45,g:110,e:1.05,o:{pele:0x94c24a,blusa:0x94c24a,calca:0x5a4030,manga:0,bermuda:1,cab:'careca',w:1.25,sapato:0x94c24a,sola:0x6f9438,cara:[...cara({p:0x94c24a,s:0x6f9c34,olho:0xf6f4d8,pup:0x8a8a60,a:.85,b:.95,boca:[.13,.09]}),[egg(.3,.24,.2),0x94c24a,-.34,.16,.3],[egg(.3,.24,.2),0x94c24a,.34,.16,.3],[egg(.45,.2,.3),0x94c24a,0,-.1,.22]],hd:[...fios(0x2b3a1a),[ball(.1,8,6),glow(0x7de03a),.42,.78,.1],[ball(.07,8,6),glow(0x7de03a),-.45,.7,.15]],
      tr:[[egg(1.02,.86,.86),0x94c24a,0,.52,.08],[egg(.06,.09,.04),0x5a7a2a,0,.32,.94],[rb(.7,.35,.2,.1),0xe0c8a0,0,1.14,.52,-.35,0,0],...[-1,1].flatMap(d=>[[egg(.42,.8,.86),0xf5822a,d*.72,.66,.1,0,0,d*.12],[rb(.1,1.15,.06,.02),0xfff08a,d*.62,.68,.93,0,d*.3,d*.1],[rb(.5,.12,.06,.02),0xe8eef0,d*.85,.5,.78,0,d*.75,0]]),[egg(.9,.8,.3),0xf5822a,0,.68,-.66],[rb(1.3,.13,.06,.02),0xe8eef0,0,.5,-.97],[rb(1.2,.13,.06,.02),0xe8eef0,0,.85,-.95],...bolha],ba:[[egg(.33,.36,.33),0x94c24a,0,-.2,0]],bb:[[egg(.25,.3,.25),0x94c24a,0,-.2,0],...garra(0x94c24a)],pa:[[egg(.38,.42,.38),0x5a4030,0,-.22,0]],pb:[[limb(.3,.25,.12),0x5a4030,0,.02,0],...rasgo(0x5a4030,-.22,6,.22,.22),...dedos(0x94c24a)]}},
    che:{hp:1700,v:5.6,d:38,g:1500,e:2.5,o:{pele:0x5f8f6a,blusa:0x5f8f6a,manga:0,calca:0x3a3040,bermuda:1,cab:'careca',w:1.55,cinto:0xc9a23a,sapato:0x5f8f6a,sola:0x3f6a4c,cara:cara({p:0x5f8f6a,s:0x3f6a4c,olho:glow(0xff5a20),pup:0xffe8a0,a:.9,b:.9,boca:[.3,.22],bravo:1}),...musculo(0x5f8f6a),bb:[[egg(.29,.35,.29),0x5f8f6a,0,-.12,0],[egg(.36,.34,.36),0x5f8f6a,0,-.72,.04],...algema],pa:[[egg(.36,.42,.36),0x3a3040,0,-.2,0]],pb:[[limb(.28,.25,.1),0x3a3040,0,.02,0],...dedos(0x5f8f6a)],hd:[...[-1,1].map(s=>[cone(.16,.7,9),0xe8e0c0,s*.38,.95,0,0,0,-s*.5])]}}};
  const NP=['tronco','cabeca','bracoA','bracoB','pernaA','pernaB'];
  for(const t in TIPO){const q=TIPO[t],P=partes({...q.o,morto:1});q.m=NP.map(n=>{const c=n[0]==='t'||n[0]==='c'?MAXZ:MAXZ*2,m=new T.InstancedMesh(P[n],VM,c);m.frustumCulled=false;m.setColorAt(0,new T.Color(1,1,1));out(m);S.add(m,m.out);m.count=m.out.count=0;return m})}leve.on=false;
  let zs=[];const M=[...Array(6)].map(()=>new T.Matrix4()),tmp=new T.Matrix4(),E=new T.Euler(),br=new T.Color(1,1,1),fl=new T.Color(5,5,5);
  const jt=(o,p,x,y,z,rx,ry,rz)=>o.multiplyMatrices(p,tmp.makeRotationFromEuler(E.set(rx,ry,rz)).setPosition(x,y,z));
  function desenhaZ(now){
    for(const t in TIPO)TIPO[t].c=0;
    for(const z of zs){const q=TIPO[z.t],i=q.c++,w=q.o.w||1,a=z.a,s=Math.sin(a),c=z.mt>0?Math.min(1,(1.6-z.mt)*3.2):0,bt=z.bate>0?Math.sin((1-z.bate/.55)*Math.PI):0,rua=z.t==='cor'?.95:.6;
      const root=M[0].makeRotationFromEuler(E.set(-c*1.5,z.ry,0,'YXZ')).scale(new T.Vector3(q.e,q.e,q.e)).setPosition(z.x,z.y-(z.mt>0&&z.mt<.6?(.6-z.mt)*2.5:0)+c*.35,z.z);E.order='XYZ';
      const b=jt(M[1],root,0,1.5+Math.abs(s)*.08,0,0,0,s*.06),t=jt(M[2],b,0,0,0,(z.t==='cor'?.5:.22)+bt*.4,s*.12,z.tq);
      const cor=z.fl>0?fl:br,put=(k,n,m)=>{q.m[k].setMatrixAt(n,m);q.m[k].setColorAt(n,cor)};put(0,i,t);put(1,i,jt(M[3],t,0,1.5,0,-.15+s*.08,Math.sin(a*.5)*.2,z.tq*2+s*.1));
      for(const l of[0,1]){const x=l?.7:-.7,ph=l?-1:1;jt(M[4],t,x*w,1.14,0,-1.35-bt*1.1*(l?.7:1)+s*ph*.14+z.tq*ph,0,-ph*.12);put(2,i*2+l,M[4]);put(3,i*2+l,jt(M[5],M[4],0,-.58,0,-.25-s*ph*.1,0,0));
        const g=s*ph*rua;jt(M[4],b,(l?.28:-.28)*w,-.02,0,g,0,0);put(4,i*2+l,M[4]);put(5,i*2+l,jt(M[5],M[4],0,-.72,0,.2+Math.max(0,-Math.cos(a)*ph)*.8,0,0))}}
    for(const t in TIPO){const q=TIPO[t];q.m.forEach((m,k)=>{m.count=m.out.count=q.c*(k<2?1:2);m.visible=m.out.visible=q.c>0;m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true})}
  }

  /* ---- armas ---- */
  const W={pistola:{n:'Pistola',c:400,d:27,r:.24,m:12,res:1e9,rl:1,e:.008},escopeta:{n:'Escopeta',c:700,d:17,b:9,r:.75,m:6,res:42,rl:1.5,e:.075},magnum:{n:'Revólver Magnum',c:900,d:95,r:.42,m:6,res:48,rl:1.5,e:.004,f:1},smg:{n:'Submetralhadora',c:1100,d:19,r:.09,m:32,res:224,rl:1.4,e:.03,auto:1},fuzil:{n:'Fuzil',c:1900,d:42,r:.13,m:30,res:180,rl:1.6,e:.014,auto:1,f:2},fogo:{n:'Lança-chamas',c:2400,d:9,r:.06,m:110,res:330,rl:2.2,e:0,auto:1,alc:14},lanca:{n:'Lança-foguete',c:3000,d:260,r:.9,m:4,res:24,rl:2.2,e:0,x:8},mini:{n:'Metralhadora giratória',c:4200,d:30,r:.055,m:160,res:480,rl:2.8,e:.035,auto:1,f:1}},WN=Object.keys(W);
  const pente=(k,w)=>Math.round(W[w].m*(1+.25*(k.w[w].n-1))),dano=(k,w)=>W[w].d*(1+.45*(k.w[w].n-1));
  let pl=[],humans=[],tor=[],gran=[],drops=[],rastro=[],onda=0,fase='',ft=0,falta=0,spT=0,cT=0,dobro=0,total=0,vidas=0;
  const isBot=k=>!k.p||!U.live(k.p),ativo=k=>!k.down&&!k.fora,eye=k=>new T.Vector3(k.x,EYE,k.z),w=k=>k.w[k.arma],msg=(k,t,s=1.6)=>{k.msg=t;k.mt=s};
  const itens=k=>[...WN.map(a=>{const q=k.w[a];return q?[a,W[a].n+' '+'★'.repeat(q.n),q.n<5?'Melhorar: +45% de dano':'Melhorada ao máximo',q.n<5?Math.round(W[a].c*(.7+.35*q.n)/50)*50:0]:[a,W[a].n,'Arma nova',W[a].c]}),['vida','Vida','Cura e aumenta o limite',k.max<250||k.hp<k.max?350:0],['granada','2 granadas','Você tem '+k.gr,k.gr<8?250:0],['torreta','Torreta','Atira sozinha por 2 ondas',tor.length<4?1200:0]];
  function compra(k,id){
    if(fase!=='loja'||k.fora)return;if(id==='ok'){k.pronto=true;return}const L=itens(k),it=typeof id==='number'?L[id-1]:L.find(q=>q[0]===id);if(!it||!it[3])return;if(k.din<it[3]){if(k.p)sfx(200,140,.15);return msg(k,'Faltam $ '+(it[3]-k.din))}
    k.din-=it[3];id=it[0];if(k.p)sfx(700,1300,.2,'triangle');
    if(W[id]){if(k.w[id]){k.w[id].n++;k.w[id].b=pente(k,id)}else k.w[id]={n:1,b:W[id].m,res:W[id].res};k.arma=id;k.rec=0;msg(k,W[id].n+(k.w[id].n>1?' nível '+k.w[id].n:'')+'!')}
    if(id==='vida'){k.max=Math.min(250,k.max+25);k.hp=k.max;msg(k,'Vida cheia!')}if(id==='granada')k.gr+=2;
    if(id==='torreta'){const[g,t]=VIS.mk.torreta();g.position.set(k.x,0,k.z);VIS.S.add(g);tor.push({g,t,x:k.x,z:k.z,k,cd:0,vida:2});msg(k,'Torreta armada!')}
  }
  const DES_T=()=>{const g=new T.Group(),t=out(new T.Mesh(mg([[rb(1.5,1.1,1.8,.35),0x5aa0e8,0,0,0],[cyl(.16,.16,1.5),0x2b2f3a,-.3,0,-1.3,H,0,0],[cyl(.16,.16,1.5),0x2b2f3a,.3,0,-1.3,H,0,0],[ball(.2),glow(0x7dff9a),0,.6,.3]]),VM));t.position.y=2.4;g.add(t,out(new T.Mesh(mg([[cyl(.25,.3,1.7),0x3a4458,0,1.1,0],...[0,1,2].map(i=>[limb(.16,.13,1.4),0x3a4458,0,1,0,.8*Math.cos(i*2.09),0,.8*Math.sin(i*2.09)])]),VM)));return[g,t]};
  const troca=k=>{const l=WN.filter(a=>k.w[a]);k.arma=l[(l.indexOf(k.arma)+1)%l.length];k.rec=0;k.cd=.25;if(k.p)sfx(400,600,.08)};
  const recarga=k=>{const q=w(k);if(k.rec>0||q.b>=pente(k,k.arma)||!ativo(k))return;if(q.res<=0){troca(k);return}k.rec=W[k.arma].rl;if(k.p)sfx(200,400,.15,'square',.07)};
  const granada=k=>{if(k.gr<1||!ativo(k))return;k.gr--;const m=VIS.mk.granada();VIS.S.add(m);const c=Math.cos(k.pitch);gran.push({m,k,x:k.x,y:EYE,z:k.z,vx:-Math.sin(k.yaw)*22*c,vy:8+Math.sin(k.pitch)*18,vz:-Math.cos(k.yaw)*22*c,t:1.5,d:280,r:9})};
  const rG=mg([[box(.07,.07,1),glow(0xffe890),0,0,.5]]);
  const risco=(a,b)=>{const m=VIS.mk.risco();m.position.copy(a);m.lookAt(b);m.scale.z=a.distanceTo(b);VIS.S.add(m);rastro.push({m,t:.05})};
  function explode(x,y,z,d,r,k){sfx(140,28,.8,'sawtooth',.25);FX.emit(x,y+1,z,{n:26,cor:0xffa52e,esp:12,vida:.5,tam:2.4});FX.emit(x,y+1,z,{n:14,cor:0x5a5a70,esp:6,vida:1,tam:2.4,cresce:2});for(const q of zs)if(q.hp>0){const l=Math.hypot(q.x-x,q.z-z);if(l<r)fere(q,d*(1-l/r*.6),k,false,q.x-x,q.z-z)}for(const h of humans)h.tr=Math.max(h.tr,1-Math.hypot(h.x-x,h.z-z)/40)}
  function fere(z,d,k,cab,dx=0,dz=0){
    if(z.hp<=0)return;z.hp-=d;z.fl=.07;const l=Math.hypot(dx,dz)||1,f=Math.min(1.2,d/70)/TIPO[z.t].e;z.kx+=dx/l*f*9;z.kz+=dz/l*f*9;FX.emit(z.x,z.y+(cab?3.5:2.3)*TIPO[z.t].e,z.z,{n:cab?7:4,cor:0x8ae04a,esp:4,vida:.4,tam:.45,grav:14});if(k){k.acerto=.12;k.critico=cab}
    if(z.hp<=0){z.mt=1.6;total++;const q=TIPO[z.t];if(k){let g=q.g*(dobro>0?2:1)+(cab?30:0);k.din+=g;k.kills++;k.ganho='+'+g+(cab?' na cabeça!':'');k.gt=1}
      if(z.t==='bom')setTimeout(()=>{if(U.state==='race'){explode(z.x,z.y,z.z,120,7,k);perto(z,7,24)}},60);sfx(rand(150,220),50,.3,'sawtooth',.09);
      if(z.t==='che'||Math.random()<.075){const t=z.t==='che'?'mun':pick(['kit','kit','mun','dobro','nuke']);const m=VIS.mk.drop(t);VIS.S.add(m);drops.push({t,m,x:z.x,z:z.z,v:18})}}
  }
  const perto=(z,r,d)=>{for(const k of pl)if(ativo(k)&&Math.hypot(k.x-z.x,k.z-z.z)<r)dói(k,d)};
  function dói(k,d){if(!ativo(k)||k.inv>0)return;d*=[.7,1,1.35][U.level];k.hp-=d;k.dor=.5;k.semdor=0;if(k.p){k.p.bz++;sfx(240,90,.2,'sawtooth',.14)}if(k.hp<=0){k.hp=0;k.down=true;k.sangue=25;k.rev=0;if(pl.length===1&&vidas>0){vidas--;k.auto=2.5;msg(k,'Segunda chance!',2.5)}else for(const h of humans)if(h!==k)msg(h,k.name+' caiu! Chegue perto para ajudar',3)}}
  const DG={kit:mg([[rb(1.7,1.3,1,.25),0xffffff],[rb(.3,.9,.1,.04),0xe8352c,0,0,.5],[rb(.9,.3,.1,.04),0xe8352c,0,0,.5],[rb(.3,.9,.1,.04),0xe8352c,0,0,-.5],[rb(.9,.3,.1,.04),0xe8352c,0,0,-.5]]),mun:mg([[rb(1.8,1.1,1.1,.2),0x5a7a42],...[-.5,0,.5].map(x=>[limb(.16,.16,.5),glow(0xffd23a),x,.9,0])]),dobro:mg([[cyl(.9,.9,.3,20),glow(0xffd23a),0,0,0,H,0,0],[rb(.2,1.2,.4,.08),0xb8801a,0,0,0]]),nuke:mg([[ball(.8),0x2b2f3a],[egg(.85,.25,.85),glow(0xffd23a)],[cyl(.2,.2,.4),0x8b95a5,0,.9,0]])};
  // visual trocável: a partida é a mesma, muda só quem desenha
  const DESENHO={S,FX:FXD,mk:{torreta:DES_T,granada:()=>out(new T.Mesh(mg([[egg(.35,.42,.35),0x4f7a3a],[cyl(.13,.13,.2),0x8b95a5,0,.45,0]]),VM)),foguete:()=>out(new T.Mesh(mg([[limb(.2,.22,.7),0x5a7a42,0,0,.35,-H,0,0],[ball(.23),0xe8453a,0,0,.4]]),VM)),drop:t=>out(new T.Mesh(DG[t],VM)),risco:()=>new T.Mesh(rG,VM)}};
  let VIS=DESENHO,real=null,RL=null;
  const visual=async(nome,aviso)=>{if(nome!=='desenho'){RL=RL||REAL(U,{A,B,OBJ,W,TIPO,get zs(){return zs},get pl(){return pl}});if(RL.falhou)throw Error('sem WebGL2');await RL.carrega(aviso);if(nome==='pre')return}
    limpa();real=nome==='real'?RL:null;VIS=real||DESENHO;if(!real)RL?.liga?.(false)};
  function dispara(k){
    if(!ativo(k)||k.cd>0||k.rec>0||U.state!=='race')return false;const q=w(k),a=W[k.arma];if(q.b<=0){recarga(k);return false}
    q.b--;k.cd=a.r;real?.tiro(k,a);k.kick=a.alc?.3:k.arma==='magnum'?1.5:1;k.luz=.05;if(k.p&&a.alc)hiss(.12,.07,1500);else if(k.p){k.arma==='escopeta'||k.arma==='magnum'||a.x?sfx(150,35,.3,'sawtooth',.2):sfx(a.auto?300:230,50,.1,'sawtooth',.13)}
    const o=eye(k),dir=new T.Vector3(0,0,-1).applyEuler(E.set(k.pitch,k.yaw,0,'YXZ'));E.order='XYZ';
    if(!isBot(k)){let m=.055,v=new T.Vector3(),bd=null;for(const z of zs){if(z.hp<=0)continue;const e=TIPO[z.t].e;for(const y of[3.45,2.2]){v.set(z.x-o.x,z.y+y*e-o.y,z.z-o.z);const l=v.length();v.divideScalar(l);const g=dir.angleTo(v)*(y>3?1.5:1);if(g<m&&wall(o,v,l)>=l-.1){m=g;bd=v.clone()}}}if(bd)dir.copy(bd)}
    const boca=o.clone().addScaledVector(dir,1.6);boca.y-=.55;boca.x+=Math.cos(k.yaw)*.45;boca.z-=Math.sin(k.yaw)*.45;
    if(a.alc){ // jato de fogo: queima quem estiver na frente e continua queimando depois
      for(let i=0;i<3;i++)FX.emit(boca.x+dir.x*i*.5,boca.y+dir.y*i*.5,boca.z+dir.z*i*.5,{cor:pick([0xffe27a,0xffa52e,0xff6a2a,0xff4a20]),v:[dir.x*27,dir.y*27+1.5,dir.z*27],esp:2.4,vida:.5,tam:.5,cresce:4.5,alfa:.9});
      const v=new T.Vector3();for(const z of zs){if(z.hp<=0)continue;const e=TIPO[z.t].e;v.set(z.x-o.x,z.y+2.4*e-o.y,z.z-o.z);const l=v.length();if(l>a.alc+e)continue;v.divideScalar(l);if(dir.angleTo(v)<.2+1.1*e/Math.max(2,l)&&wall(o,v,l)>=l-.3){z.fogo=3;z.fk=k;z.fd=dano(k,k.arma);fere(z,z.fd,k,false,0,0)}}
      if(q.b<=0)recarga(k);return true}
    FX.emit(boca.x,boca.y,boca.z,{n:3,cor:0xffd97a,esp:1.5,vida:.07,tam:.35});
    if(a.x){const m=VIS.mk.foguete();VIS.S.add(m);m.lookAt(dir);gran.push({m,k,x:boca.x,y:boca.y,z:boca.z,vx:dir.x*55,vy:dir.y*55,vz:dir.z*55,t:3,d:dano(k,k.arma),r:a.x,reto:1});return true}
    for(let i=0;i<(a.b||1);i++){const d=dir.clone();d.x+=rand(-a.e,a.e);d.y+=rand(-a.e,a.e)*.7;d.z+=rand(-a.e,a.e);d.normalize();let lim=wall(o,d),f=(a.f||0)+1;const hs=[];
      for(const z of zs){if(z.hp<=0)continue;const e=TIPO[z.t].e,dx=z.x-o.x,dz=z.z-o.z,h2=d.x*d.x+d.z*d.z,t=(dx*d.x+dz*d.z)/h2;if(t<=0||t>lim)continue;const y=(o.y+d.y*t-z.y)/e;if(y>0&&y<4.2&&Math.hypot(o.x+d.x*t-z.x,o.z+d.z*t-z.z)<(TIPO[z.t].o.w||1)*.8*e)hs.push([t,z,y>2.95])}
      hs.sort((a,b)=>a[0]-b[0]);for(const[t,z,c]of hs){fere(z,dano(k,k.arma)*(c?2:1),k,c,d.x,d.z);if(--f<=0){lim=t;break}}
      const fim=o.clone().addScaledVector(d,lim);if(i<5)risco(boca,fim);if(!hs.length)FX.emit(fim.x,fim.y,fim.z,{n:2,cor:0xd8dce8,esp:2,vida:.25,tam:.35})}
    if(q.b<=0)recarga(k);return true}

  /* ---- ondas ---- */
  const SP=[];for(let i=0;i<9;i++)for(const s of[-1,1]){const p=-44+i*11;SP.push([p,s*48],[s*48,p])}
  function nasce(t){const viv=pl.filter(ativo),c=SP.filter(([x,z])=>!inBox(x,z,1)&&viv.every(k=>Math.hypot(k.x-x,k.z-z)>20)),[x,z]=pick(c.length?c:SP),q=TIPO[t],f=(1+.13*(onda-1))*(t==='che'?.6+pl.length*.4:1);zs.push({t,x:x+rand(-1,1),z:z+rand(-1,1),y:-4,hp:q.hp*f,v:q.v*rand(.88,1.12)*[.88,1,1.12][U.level],a:rand(0,6),ry:0,kx:0,kz:0,fl:0,bate:0,mt:0,tq:rand(-.14,.14)});FX.emit(x,.3,z,{n:8,cor:0x7a6a5a,esp:3,v:[0,3,0],vida:.6,tam:1,grav:8})}
  function novaOnda(){onda++;fase='onda';falta=Math.round((5+onda*3.2)*(.6+.4*pl.length));spT=1;U.big(onda%5?'Onda '+onda:'Chefe!',14);sfx(110,220,1,'sawtooth',.15);ft=2;
    for(const k of pl){k.pronto=false}}
  function fimOnda(){if(U.noite&&onda>=4)return fim();fase='loja';ft=22;U.big('Onda '+onda+' vencida!',10);sfx(500,1000,.5,'triangle');setTimeout(()=>{if(fase==='loja')U.big('')},1600);
    for(const k of pl){if(k.fora||k.down){k.fora=k.down=false;k.hp=k.max*.6;if(k.fx){k.x=0;k.z=9}k.inv=2}k.din+=100+onda*25;k.pronto=false;k.hp=Math.min(k.max,k.hp+30);for(const a in k.w){k.w[a].res=W[a].res;k.w[a].b=pente(k,a)}}
    tor=tor.filter(t=>{if(--t.vida>0)return true;VIS.S.remove(t.g);FX.emit(t.x,2,t.z,{n:10,cor:0x9aa4b8,esp:4});return false})}
  const tipo=()=>{const r=Math.random();return onda>=3&&r<.1+onda*.008?'cor':onda>=4&&r<.24?'bom':onda>=5&&r<.34?'gor':pick(onda<2?['n0','n1']:['n0','n1','n2'])};
  function anda(k,fx,fz,dt,r=1){const nx=clamp(k.x+fx*dt,-A+1.2,A-1.2),nz=clamp(k.z+fz*dt,-A+1.2,A-1.2);if(!inBox(nx,k.z,r))k.x=nx;if(!inBox(k.x,nz,r))k.z=nz}
  function robo(k,dt){
    const o=eye(k);let alvo=null,m=1e9;for(const z of zs){if(z.hp<=0||z.y<-1)continue;const e=TIPO[z.t].e,v=new T.Vector3(z.x-k.x,z.y+2.6*e-EYE,z.z-k.z),l=v.length();if(l<m&&wall(o,v.divideScalar(l),l)>=l-.2){m=l;alvo=z}}
    if(fase==='loja'){k.loj=(k.loj||0)-dt;if(k.loj<0){k.loj=1.2;const L=itens(k).filter(q=>q[3]&&q[3]<=k.din&&q[0]!=='granada'&&(q[0]!=='vida'||k.hp<k.max*.7));L.length?compra(k,L.sort((a,b)=>b[3]-a[3])[0][0]):k.pronto=true}return}
    const cai=pl.find(q=>q!==k&&q.down&&!q.fora);let mx=0,mz=0;
    if(alvo){let d=Math.atan2(k.x-alvo.x,k.z-alvo.z)-k.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));k.yaw+=clamp(d,-4*dt,4*dt);k.pitch=Math.atan2(alvo.y+2.6*TIPO[alvo.t].e-EYE,m);if(Math.abs(d)<.12&&m<55)dispara(k);if(m<13){mx=(k.x-alvo.x)/m;mz=(k.z-alvo.z)/m;const g=mx;mx+=-mz*.7*k.lado;mz+=g*.7*k.lado;const mr=Math.hypot(k.x,k.z)/A;mx-=k.x/A*mr*1.5;mz-=k.z/A*mr*1.5}}
    if(cai&&(!alvo||m>9)){const l=Math.hypot(cai.x-k.x,cai.z-k.z);if(l>2){mx=(cai.x-k.x)/l;mz=(cai.z-k.z)/l}else mx=mz=0}
    else if(!alvo){const h=humans.find(ativo)||{x:0,z:9},l=Math.hypot(h.x-k.x,h.z-k.z);if(l>8&&h!==k){mx=(h.x-k.x)/l;mz=(h.z-k.z)/l;k.yaw=Math.atan2(-mx,-mz)}else k.yaw+=dt*.8}
    const l=Math.hypot(mx,mz);if(l>.1){const px=k.x,pz=k.z;anda(k,mx/Math.max(1,l)*10,mz/Math.max(1,l)*10,dt);k.pre=(Math.hypot(k.x-px,k.z-pz)<3*dt)?(k.pre||0)+dt:0;if(k.pre>.4){k.lado*=-1;k.pre=0;anda(k,-mz*10*k.lado,mx*10*k.lado,.2)}k.passo+=dt*10}
    if(w(k).b<pente(k,k.arma)*.3&&m>18)recarga(k);if(m<12&&k.gr>0&&zs.filter(z=>z.hp>0&&Math.hypot(z.x-k.x,z.z-k.z)<16).length>6&&Math.random()<dt)granada(k)}
  function step(dt){
    if(U.state!=='race')return;FX.step(dt);dobro=Math.max(0,dobro-dt);
    for(let i=rastro.length-1;i>=0;i--)if((rastro[i].t-=dt)<0){VIS.S.remove(rastro[i].m);rastro.splice(i,1)}
    const viv=pl.filter(ativo);
    if(fase==='onda'){ft-=dt;if(ft<=0&&ft>-1){U.big('');ft=-2}spT-=dt;const n=zs.filter(z=>z.hp>0).length;if(falta>0&&spT<=0&&n<MAXZ-8){spT=Math.max(.22,1.3-onda*.07)/Math.sqrt(pl.length);if(onda%5===0&&!zs.che){zs.che=1;nasce('che')}else nasce(tipo());falta--}if(falta<=0&&!n){zs.che=0;fimOnda()}}
    else{ft-=dt;if(ft<=0||pl.every(k=>k.pronto||isBot(k)&&k.p))novaOnda()}
    if(!pl.some(k=>ativo(k)||k.auto>0))return fim();
    cT-=dt;if(cT<0){cT=.3;campo(viv)}
    // zumbis
    for(const z of zs){z.fl-=dt;if(z.mt>0){z.mt-=dt;continue}const q=TIPO[z.t];if(z.fogo>0){const f=z.fogo;z.fogo-=dt;if(Math.random()<dt*14)FX.emit(z.x,z.y+rand(1,3.6)*q.e,z.z,{cor:pick([0xffb02e,0xff6a2a]),v:[0,3,0],esp:1,raio:.5*q.e,vida:.45,tam:1.1*q.e});if((f*3|0)!==(z.fogo*3|0)){fere(z,z.fd*1.4,z.fk,false,0,0);if(z.hp<=0)continue}}z.y=Math.min(0,z.y+dt*4.5);z.a+=dt*z.v*(z.t==='che'?.7:1.05)/q.e*1.1;if(z.y<-1)continue;
      let al=null,m=1e9;for(const k of viv){const l=Math.hypot(k.x-z.x,k.z-z.z);if(l<m){m=l;al=k}}if(!al)continue;
      let dx=al.x-z.x,dz=al.z-z.z;if(m>5){const cx=cel(z.x),cz=cel(z.z);let b=DIST[cz*G+cx],bx=0,bz=0;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const X=cx+i,Z=cz+j;if(X<0||Z<0||X>=G||Z>=G)continue;if(i&&j&&(BLQ[cz*G+X]||BLQ[Z*G+cx]))continue;const d=DIST[Z*G+X]+(i&&j?.4:0);if(d<b){b=d;bx=(X+.5)*CS-A-z.x;bz=(Z+.5)*CS-A-z.z}}if(bx||bz){dx=bx;dz=bz}}
      const l=Math.hypot(dx,dz)||1;let vx=dx/l*z.v,vz=dz/l*z.v;const alc=1.9+q.e*.9;
      if(z.bate>0){const o=z.bate;z.bate-=dt;vx=vz=0;if(o>.27&&z.bate<=.27){if(m<alc+.8){dói(al,q.d);if(z.t==='che'){al.tr=1;sfx(100,40,.4,'sawtooth',.2)}}if(z.t==='bom'){fere(z,9999,null)}}}else if(m<alc){z.bate=.55;vx=vz=0}
      for(const o of zs)if(o!==z&&o.hp>0){const ax=z.x-o.x,az=z.z-o.z,r=.95*(q.e+TIPO[o.t].e),s=ax*ax+az*az;if(s<r*r&&s>.001){const e=Math.sqrt(s);vx+=ax/e*(r-e)*5;vz+=az/e*(r-e)*5}}
      anda(z,vx+z.kx,vz+z.kz,dt,z.t==='che'?.4:.7);z.kx*=Math.exp(-7*dt);z.kz*=Math.exp(-7*dt);
      let t=Math.atan2(dx,dz)-z.ry;t=Math.atan2(Math.sin(t),Math.cos(t));z.ry+=clamp(t,-6*dt,6*dt)}
    const ch=zs.che;zs=zs.filter(z=>z.hp>0||z.mt>0);zs.che=ch;
    for(const t of tor){t.cd-=dt;let a=null,m=30;for(const z of zs)if(z.hp>0&&z.y>-1){const l=Math.hypot(z.x-t.x,z.z-t.z);if(l<m){const v=new T.Vector3(z.x-t.x,-.2,z.z-t.z).normalize();if(wall({x:t.x,y:3.6,z:t.z},v,l)>=l-.2){m=l;a=z}}}if(a){t.t.rotation.y=Math.atan2(t.x-a.x,t.z-a.z);if(t.cd<=0){t.cd=.17;risco(new T.Vector3(t.x,2.4,t.z),new T.Vector3(a.x,2.4,a.z));fere(a,15+onda*1.6,t.k,false,a.x-t.x,a.z-t.z);sfx(500,200,.04,'square',.03)}}}
    for(const g of gran){g.t-=dt;if(!g.reto)g.vy-=24*dt;const nx=g.x+g.vx*dt,nz=g.z+g.vz*dt,bate=inBox(nx,nz,.2)&&g.y<4||Math.abs(nx)>A||Math.abs(nz)>A;if(bate&&!g.reto){g.vx*=-.4;g.vz*=-.4}else{g.x=nx;g.z=nz}g.y+=g.vy*dt;if(g.reto)FX.emit(g.x,g.y,g.z,{cor:0xe8e8f0,esp:.6,vida:.4,tam:.7,cresce:1,alfa:.8});if(g.y<.3){g.y=.3;g.vy*=-.4;g.vx*=.7;g.vz*=.7;if(g.reto)g.t=0}
      if(g.reto&&(bate||zs.some(z=>z.hp>0&&Math.hypot(z.x-g.x,z.z-g.z)<1.3*TIPO[z.t].e&&g.y<4.4*TIPO[z.t].e)))g.t=0;g.m.position.set(g.x,g.y,g.z);if(!g.reto)g.m.rotation.x+=dt*9;if(g.t<=0){VIS.S.remove(g.m);explode(g.x,g.y,g.z,g.d,g.r,g.k)}}gran=gran.filter(g=>g.t>0);
    for(const d of drops){d.v-=dt;d.m.position.set(d.x,1.8+Math.sin(d.v*3)*.3,d.z);d.m.rotation.y+=dt*2;d.m.visible=d.v>4||d.v%.4>.15;const k=viv.find(k=>Math.hypot(k.x-d.x,k.z-d.z)<2.6);if(k){d.v=0;sfx(600,1400,.3,'triangle');const t={kit:'Vida!',mun:'Munição cheia!',dobro:'Dinheiro em dobro!',nuke:'Bomba geral!'}[d.t];for(const q of humans)msg(q,t);if(d.t==='kit')k.hp=k.max;if(d.t==='mun')for(const q of pl)for(const a in q.w){q.w[a].res=W[a].res;q.w[a].b=pente(q,a)}if(d.t==='dobro')dobro=20;if(d.t==='nuke')for(const z of zs)fere(z,z.t==='che'?600:9999,k,false,z.x-k.x,z.z-k.z)}if(d.v<=0)VIS.S.remove(d.m)}drops=drops.filter(d=>d.v>0);
    // jogadores
    for(const k of pl){
      for(const n of['cd','luz','dor','inv','mt','gt','acerto'])k[n]=Math.max(0,k[n]-dt);k.kick=Math.max(0,k.kick-dt*8);k.tr=Math.max(0,k.tr-dt*2);k.semdor+=dt;if(ativo(k)&&k.semdor>5)k.hp=Math.min(k.max,k.hp+7*dt);
      if(k.fora)continue;
      if(k.down){if(k.auto>0){k.auto-=dt;if(k.auto<=0){k.down=false;k.hp=k.max;k.inv=3;explode(k.x,0,k.z,300,14,null)}continue}const a=viv.find(q=>Math.hypot(q.x-k.x,q.z-k.z)<3.6);if(a){k.rev+=dt;msg(a,'Ajudando '+k.name+'…',.3);if(k.rev>2.5){k.down=false;k.hp=k.max*.5;k.inv=2;a.din+=100;msg(k,'De volta!');sfx(400,900,.4,'triangle')}}else{k.rev=0;k.sangue-=dt;if(k.sangue<0){k.fora=true;k.fx=1}}continue}
      if(k.rec>0){k.rec-=dt;if(k.rec<=0){const q=w(k),n=Math.min(pente(k,k.arma)-q.b,q.res);q.b+=n;if(q.res<1e8)q.res-=n}}
      if(isBot(k)){robo(k,dt);continue}
      const i=k.p.inp;let mx=i.mx,my=i.my,seg=i.h[0];
      if(k.p.id==='kb'){mx=(K.d?1:0)-(K.a?1:0);my=(K.w?1:0)-(K.s?1:0);seg=k.seg;if(!document.pointerLockElement)k.yaw-=((K.arrowright?1:0)-(K.arrowleft?1:0))*2.2*dt}
      else{const d=i.ax-k.ax;k.ax=i.ax;if(Math.abs(d)<60)k.yaw-=d*Math.PI/180*2;k.pitch=clamp(i.ay*Math.PI/180*1.2,-.8,.8);if(i.ay<-38)recarga(k);if(i.rl!==k.rl){k.rl=i.rl;recarga(k)}}
      if((seg||k.raj>0)&&W[k.arma].auto&&dispara(k)&&k.raj>0)k.raj--;
      const s=Math.sin(k.yaw),c=Math.cos(k.yaw);anda(k,(-s*my+c*mx)*12.5,(-c*my-s*mx)*12.5,dt);k.passo+=Math.hypot(mx,my)*dt*11}
  }
  const K={};addEventListener('keydown',e=>K[e.key.toLowerCase()]=1);addEventListener('keyup',e=>K[e.key.toLowerCase()]=0);
  function limpa(){zs=[];if(!real)desenhaZ(0);for(const l of[tor.map(t=>t.g),gran.map(g=>g.m),drops.map(d=>d.m),rastro.map(r=>r.m)])l.forEach(m=>VIS.S.remove(m));tor=[];gran=[];drops=[];rastro=[];FX.clear()}
  function fim(){const o=[...pl].sort((a,b)=>b.kills-a.kills);let rec=0;try{rec=+localStorage.zumbi||0;if(onda>rec)localStorage.zumbi=onda}catch{}document.exitPointerLock?.();U.finish('Vocês chegaram à onda '+onda+(onda>rec&&rec?'. Recorde!':rec>onda?'. Recorde: '+rec:''),o.map(k=>({c:k.c,name:k.name,val:k.kills+' zumbis',me:!!k.p})))}

  /* ---- visão de cada jogador ---- */
  const views=[0,1,2,3].map(()=>{const c=new T.PerspectiveCamera(72,1,.1,260),g=new T.Group(),m=out(new T.Mesh(arma('pistola'),VM),U.FINA);c.rotation.order='YXZ';const mao=out(new T.Mesh(maos('pistola'),VM),U.FINA);g.add(m,mao);g.scale.setScalar(.72);c.add(g);S.add(c);g.visible=false;return{c,g,m,mao,a:''}});
  const rects=n=>n<2?[[0,0,1,1]]:n===2?[[0,0,.5,1],[.5,0,.5,1]]:[[0,0,.5,.5],[.5,0,.5,.5],[0,.5,.5,.5],[.5,.5,.5,.5]].slice(0,n);
  function pose(k,now){const m=k.m,j=m.j,s=Math.sin(k.passo),r=k.passo!==k.pa?1:0;k.pa=k.passo;m.g.visible=!k.fora;m.g.position.set(k.x,k.down?-1:0,k.z);m.g.rotation.set(0,k.yaw+Math.PI,0);m.b.rotation.x=k.down?-1.5:0;m.b.position.y=k.down?1.5:1.52;m.t.rotation.set(0,.3,0);
    [-1.45-k.pitch,-.15,-1.3-k.pitch,-.5,r?s*.8:.05,r?.3+Math.max(0,-s)*.7:.05,r?-s*.8:-.05,r?.3+Math.max(0,s)*.7:.05].forEach((v,i)=>j[i].rotation.x=v);j[2].rotation.z=.0;j[2].rotation.y=-.5;m.hd.rotation.set(-k.pitch*.6,-.3,0);if(m.a!==k.arma){m.a=k.arma;m.arm.geometry=m.arm.out.geometry=arma(k.arma)}}
  function draw(now,dt){
    real?.liga(true);
    if(!real)desenhaZ(now);const esc=v=>views.forEach(q=>q.g.visible=q===v);
    if(U.state!=='race'){for(const k of pl)k.m.g.visible=false;if(U.state==='lobby'&&pl.length){pl.forEach(k=>{S.remove(k.m.g);RL?.some?.(k)});pl=[];humans=[];limpa()}const a=U.full(),c=views[0].c,t=now/14000;esc(null);c.aspect=a;c.fov=60;c.position.set(Math.cos(t)*30,11,Math.sin(t)*30);c.lookAt(0,4,0);c.updateProjectionMatrix();if(!zs.length&&!pl.length)for(let i=0;i<14;i++)zs.push({t:pick(['n0','n1','n2','cor','gor','bom']),x:rand(-16,16),z:rand(-16,16),y:0,hp:1,a:rand(0,6),ry:rand(0,6),fl:0,bate:0,mt:0,tq:rand(-.1,.1)});for(const z of zs)if(!pl.length)z.a+=dt*4;if(real){c.position.set(Math.cos(t)*24,5.2,Math.sin(t)*24);c.lookAt(0,3.2,0);real.quadro(now,dt,[],[c.position]);real.cena(c)}else R.render(S,c);return}
    if(real)real.quadro(now,dt,pl,humans);else for(const k of pl)pose(k,now);const rs=rects(humans.length),Wd=innerWidth,Ht=innerHeight;if(humans.length===3){R.setViewport(0,0,Wd,Ht);R.setScissor(Wd/2,0,Wd/2,Ht/2);R.setClearColor(0x15171f);R.clear()}
    humans.forEach((k,i)=>{const[x,y,ww,h]=rs[i],v=views[i],r=[x*Wd,(1-y-h)*Ht,ww*Wd,h*Ht],c=v.c;R.setViewport(...r);R.setScissor(...r);c.aspect=r[2]/r[3];c.fov=c.aspect>1.2?70:Math.min(88,2*Math.atan(.8/c.aspect)*57.3);c.updateProjectionMatrix();const t=k.tr*.3;
      if(k.fora){const q=pl.find(ativo);if(q){c.position.set(q.x+Math.sin(q.yaw)*9,8,q.z+Math.cos(q.yaw)*9);c.rotation.set(-.35,q.yaw,0)}}else{c.position.set(k.x+rand(-t,t),k.down?1.3:EYE+Math.sin(k.passo*2)*.09,k.z+rand(-t,t));c.rotation.set(k.pitch+k.kick*.035,k.yaw,k.down?.5:0)}
      if(v.a!==k.arma){v.a=k.arma;v.m.geometry=v.m.out.geometry=arma(k.arma);v.mao.geometry=v.mao.out.geometry=maos(k.arma)}esc(ativo(k)?v:null);v.g.position.set(.52+Math.sin(k.passo)*.02,-.5-(k.rec>0?.28:0)+Math.abs(Math.cos(k.passo))*.02,-1.05+k.kick*.16);v.g.rotation.set(k.kick*.16-(k.rec>0?.7:0),.1,k.rec>0?.3:0);v.m.rotation.z=k.arma==='mini'&&k.cd>0?now/40:0;
      if(real){real.ver(k,i,c,v.g,dt);return}if(!k.fora)k.m.g.visible=false;R.render(S,c);k.m.g.visible=!k.fora});
    const set=(e,v)=>{if(e._v!==v){e._v=v;e.textContent=v}},nz=falta+zs.filter(z=>z.hp>0).length;
    for(const k of humans){const e=k.el,q=w(k);e.s.style.transform=`scaleX(${k.hp/k.max})`;e.s.style.background=k.hp/k.max<.35?'#ff5a4a':'#5bd86a';set(e.din,'$ '+k.din);set(e.info,fase==='loja'?`Loja: ${Math.ceil(ft)}s`:`Onda ${onda} · ${nz} zumbis`+(dobro>0?' · em dobro':''));set(e.b,k.rec>0?'Recarregando':q.b+' / '+(q.res>1e8?'∞':q.res));set(e.a,W[k.arma].n+' '+'★'.repeat(q.n)+' · Granadas: '+k.gr);
      set(e.say,k.fora?'Você volta na próxima onda':k.down?(k.auto>0?'Segunda chance!':`Você caiu! Espere ajuda (${Math.ceil(k.sangue)}s)`):k.p.id!=='kb'&&!k.p.conn?'Celular desconectado':k.mt>0?k.msg:'');set(e.g,k.gt>0?k.ganho:'');
      const lj=fase==='loja'&&!k.pronto;e.l.hidden=!lj;if(lj)set(e.l,k.p.id==='kb'?itens(k).map((q,i)=>`${i===9?0:i===10?'-':i+1}. ${q[1]}  ${q[3]?'$ '+q[3]:'máx.'}`).join('\n')+'\nEnter: pronto':'Loja aberta no seu celular');
      e.c.style.borderColor=k.acerto>0?(k.critico?'#ffd23a':'#ff5a4a'):'#fff';e.c.style.transform=k.acerto>0?'scale(1.35)':'';k.box.style.boxShadow=k.dor>0||k.down?`inset 0 0 90px rgba(230,30,30,${k.down?.6:k.dor*1.4})`:''}
  }
  return{
    visual,begin(ps){limpa();pl.forEach(k=>{S.remove(k.m.g);k.m.livre();RL?.some?.(k)});humans=ps.map(p=>p.k={p,c:p.c,name:nameOf(p),ax:p.inp.ax,rl:p.inp.rl});pl=[...humans];if(ME.on&&pl.length<4)pl.push({c:[3,2,1,0].find(c=>!ps.some(p=>p.c===c)),name:'Robô'});
      pl.forEach((k,i)=>{Object.assign(k,{x:-6+i*4,z:9,yaw:0,pitch:0,hp:100,max:100,din:0,kills:0,gr:2,w:{pistola:{n:1,b:12,res:1e9}},arma:'pistola',rec:0,cd:0,luz:0,dor:0,inv:2,mt:0,gt:0,acerto:0,kick:0,tr:0,semdor:9,down:false,fora:false,auto:0,passo:0,raj:0,lado:i%2?1:-1,pronto:false});
        const robo=!k.p;k.m=boneco({pele:robo?0x9fb0c4:[0xf0b48a,0xb87748,0xf2c39a,0x8d5a3b][i],cab:robo?'capacete':['bone','rabo','espeto','black'][i],cabelo:robo?0xb8c6d8:[COL[k.c],0x2b1712,0xd97a2a,0x1c1410][i],blusa:new T.Color(COL[k.c]).getHex(),calca:0x3a4560,sapato:0x2b2430,cinto:0x5a4630,tr:[[rb(1.0,.9,.4,.15),0x5a6a4a,0,.8,-.5]]});
        const g=k.m.arm=out(new T.Mesh(arma('pistola'),VM));g.rotation.x=H;g.rotation.y=0;g.position.set(0,-.7,.05);g.scale.setScalar(1.35);k.m.j[1].add(g);S.add(k.m.g)});
      onda=0;falta=0;dobro=0;total=0;vidas=1;fase='loja';ft=.1;zs.che=0;U.state='race';
      $('hud').replaceChildren(...humans.map((k,i)=>{const[x,y,ww,h]=rects(humans.length)[i],e=document.createElement('div');e.className='v'+(humans.length>1?' m':'');e.style.cssText=`left:${x*100}%;top:${y*100}%;width:${ww*100}%;height:${h*100}%`;
        e.innerHTML='<div class="cross"></div><div class="who" style="top:10px"><i></i><span></span></div><div class="pos" style="top:32px;font-size:clamp(24px,4.4vh,40px);color:#7dff9a"></div><div class="inf"><b></b></div><div class="lista" hidden></div><div class="say" style="top:22%;padding:0 8%"></div><div class="say" style="top:58%;font-size:20px;color:#ffd23a"></div><div class="vida"><s></s></div><div class="mun"><b></b><span></span></div>';e.querySelector('i').style.background=COL[k.c];e.querySelector('.who span').textContent=k.name;
        const f=s=>e.querySelector(s),sy=e.querySelectorAll('.say');k.el={c:f('.cross'),din:f('.pos'),info:f('.inf b'),l:f('.lista'),say:sy[0],g:sy[1],s:f('.vida s'),b:f('.mun b'),a:f('.mun span')};k.box=e;if((x+ww>.99)&&(y+h>.99))f('.mun').style.bottom='66px';return e}))},
    shot(p){const k=p.k;if(!k)return;const y=k.yaw,pt=k.pitch;if(p.id!=='kb'&&p.inp.sx!==p.inp.ax){k.yaw+=(k.ax-p.inp.sx)*Math.PI/180*2;k.pitch=clamp(p.inp.sy*Math.PI/180*1.2,-.8,.8)}const ok=dispara(k);k.yaw=y;k.pitch=pt;if(ok&&W[k.arma].auto&&!p.inp.h[0])k.raj=k.arma==='mini'?8:4},
    acao(p,a,v){const k=p.k;if(!k)return;if(a==='troca')troca(k);if(a==='granada')granada(k);if(a==='recarga')recarga(k);if(a==='compra')compra(k,v)},
    mouse(p,t,e){const k=p.k;if(!k)return;if(t==='down'){$('cv').requestPointerLock?.()?.catch?.(()=>{});k.seg=1;dispara(k)}if(t==='up')k.seg=0;if(t==='move'&&document.pointerLockElement){k.yaw-=e.movementX*.003;k.pitch=clamp(k.pitch-e.movementY*.003,-1,1)}},
    step,draw,stop(){document.exitPointerLock?.();limpa();pl.forEach(k=>RL?.some?.(k));RL?.liga?.(false)},
    info:({k})=>k&&k.w?{mode:'gun',t1:k.fora?'Fora até a próxima onda':k.down?'Você caiu!':`$ ${k.din} · Vida ${Math.ceil(k.hp)}`,t2:`${W[k.arma].n}: ${k.rec>0?'recarregando':w(k).b+' balas'}. ${W[k.arma].auto?'Segure Atirar ou dê o tranco.':'Dê um tranco para atirar.'}`,z:{d:k.din,g:k.gr},loja:fase==='loja'&&onda>0?{t:Math.ceil(ft),p:k.pronto,i:itens(k)}:null}:null,
    get st(){return{onda,fase,falta,z:zs.length,total,pl:pl.map(k=>[k.name,k.kills,k.din,Math.round(k.hp),k.arma,Object.values(k.w).map(q=>q.n).join('')])}},get real(){return real},get pl(){return pl},get zs(){return zs},ir(n){onda=n-1;zs=[];falta=0;novaOnda()}
  };
};
