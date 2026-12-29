// Zumbis realista, modo História: lugares novos, luz de cada um e objetos das missões
const REALM=K=>{
  const{U,cx,S,R,T,rand,pick,clamp,V3,lin,H,LZ,LZ0,CID,MT,TILE,ilumina,tx,junta,monta,coleta,pe,cx_,cl,esf,tr,bx,luz,halo,container,carro,barreira,arvore,som,un,sol,hemi,chuva,NEV,solta,celular,gente,cano}=K,num=n=>[...Array(n).keys()];
  const m1=new T.Matrix4(),q1=new T.Quaternion(),e1=new T.Euler(),v1=V3(),v2=V3();
  const pedra=r=>{const g=new T.IcosahedronGeometry(r,2),p=g.attributes.position;for(let i=0;i<p.count;i++){v1.fromBufferAttribute(p,i);const k=1+.14*Math.sin(v1.x*3+1)*Math.cos(v1.y*2.6)+.1*Math.sin(v1.z*4+v1.x*2);p.setXYZ(i,v1.x*k,v1.y*k*.85,v1.z*k)}g.computeVertexNormals();return g};
  const Z=ZM({T,cx_,cl,esf,tr,luz,pedra}),mk={};
  MT.fosco=ilumina(new T.MeshStandardMaterial({vertexColors:true,roughness:.96}));TILE.fosco=1;
  /* objetos das missões: uma malha de cada, copiada */
  const G0={},faz=(n,...a)=>{if(n==='barricada'){const o=Z.mk.barricada(...a),g=new T.Group();g.add(monta(o.base));g.tab=o.tab.map(t=>{const m=monta(t);g.add(m);return m});return g}const g=G0[n]||(G0[n]=monta(Z.mk[n](...a),true,0,false));return g.clone()};
  mk.peca=(n,...a)=>{const g=faz(n,...a);if(n==='heli'){const h=halo(0,1.6,-6.4,lin(0xfff0d0),9,.7);S.remove(h);g.add(h);const l=new T.Mesh(new T.CylinderGeometry(.5,7,30,24,1,true),new T.MeshBasicMaterial({color:0xfff0d0,transparent:true,opacity:.05,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));l.position.set(0,-13,-6);g.add(l)}
    if(n==='caminhonete')for(const x of[-1.5,1.5]){const h=halo(x,1.65,-5.5,lin(0xffe8c0),3.4,.7);S.remove(h);g.add(h)}if(n==='luzAntena'){const h=halo(0,16.1,0,lin(0x70ff90),7,.8);S.remove(h);g.add(h)}return g};
  const DS={};mk.destroco=i=>(DS[i]||(DS[i]=coleta(()=>carro(0,0,[0x5f7480,0x6e1814,0x9c9484,0x2a3440,0x3a3230][i],0,i===4)))).clone();
  const gentes=[];mk.pessoa=c=>{const k={povo:1,c:c,x:0,z:0,yaw:0,pitch:0,passo:0,pa2:0,down:false,fora:false,alt:0,an:0};gentes.push(k);return{g:null,anda(s,x,z,ry,cai,alt=0){if(Math.abs(s-k.passo)>1e-4)k.mexe=3;k.passo=s;k.x=x;k.z=z;k.yaw=ry+Math.PI;k.down=cai;k.alt=alt},some(){gentes.splice(gentes.indexOf(k),1)}}};

  /* ---- natureza e chão ---- */
  const TX={},cor=q=>TX[q]||(TX[q]=tx('../kreal/'+q,true)),nor=q=>TX[q+'_n']||(TX[q+'_n']=tx('../kreal/'+q+'_n'));let folhaM=null;
  const folha=()=>{if(folhaM)return folhaM;const t=tx('../kreal/folhas',true,false);folhaM=ilumina(new T.MeshStandardMaterial({map:t,alphaTest:.42,side:T.DoubleSide,roughness:.9,color:0x8a9a90,envMapIntensity:.3}),s=>{s.vertexShader='uniform float tempo;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\ntransformed.x+=sin(tempo*1.3+instanceMatrix[3].x)*.02*max(0.,position.y);\n#endif');s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);')});folhaM.chave='folhaz';folhaM.prof=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:t,alphaTest:.42});return folhaM};
  const cartoes=L=>{const p=[],n=[],u=[];for(const[x,y,z,w,h,ry,rx,q]of L){e1.set(rx,ry,0,'YXZ');m1.makeRotationFromEuler(e1);const u0=q%2*.5,w0=q<2?.5:0;for(const[a,b]of[[-w/2,0],[w/2,0],[w/2,h],[-w/2,0],[w/2,h],[-w/2,h]]){v1.set(a,b,0).applyMatrix4(m1);const X=v1.x+x,Y=v1.y+y,Q=v1.z+z;p.push(X,Y,Q);v2.set(X,3,Q).normalize();n.push(v2.x,v2.y,v2.z);u.push(u0+(a/w+.5)*.5,w0+b/h*.5)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));return g};
  const pinG=()=>{const F=[];for(let k=0;k<3;k++)F.push([0,.6,0,9,17,k*1.047,0,1]);for(let k=0;k<8;k++){const y=2.6+k*1.5,s=1-k/9.5;for(let j=0;j<4;j++)F.push([0,y,0,3.4*s+.7,4.6*s+.6,j*1.57+k*.7,1.95,1])}return cartoes(F)};
  const varios=(g,M,l,som_=true)=>{const m=new T.InstancedMesh(g,M,l.length);l.forEach(([x,y,z,e,r],i)=>m.setMatrixAt(i,m1.compose(v1.set(x,y,z),q1.setFromEuler(e1.set(0,r||0,0,'XYZ')),v2.setScalar(e))));m.frustumCulled=false;m.castShadow=som_;m.receiveShadow=true;if(M.prof)m.customDepthMaterial=M.prof;return m};
  const secaG=i=>{const g=coleta(()=>arvore(0,0,1,i),0);return g.children[0].geometry};
  const plano=(n,w,d,tl,c,x=0,y=0,z=0,o={})=>{const g=new T.PlaneGeometry(w,d);g.rotateX(-H);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*w/tl,u.getY(i)*d/tl);const m=new T.Mesh(g,ilumina(new T.MeshStandardMaterial({map:n?cor(n):null,normalMap:n?nor(n):null,color:c,roughness:1,envMapIntensity:.4,...o})));m.position.set(x,y,z);m.receiveShadow=true;return m};
  const mar=()=>{const g=new T.PlaneGeometry(700,400);g.rotateX(-H);const M=ilumina(new T.MeshStandardMaterial({color:0x04080c,roughness:.12,envMapIntensity:1.5,normalMap:nor('neve'),normalScale:new T.Vector2(.5,.5)}),s=>{s.vertexShader='varying vec3 wP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwP=(modelMatrix*vec4(position,1.)).xyz;');s.fragmentShader='varying vec3 wP;\n'+s.fragmentShader.replace('vec4 nr=texture2D(normalMap,vUv);float roughnessFactor=roughness*nr.b;','vec4 nr=(texture2D(normalMap,wP.xz*.035+vec2(tempo*.012,tempo*.008))+texture2D(normalMap,wP.zx*.08-vec2(tempo*.02,0.)))*.5;float roughnessFactor=roughness;')});M.chave='marz';const m=new T.Mesh(g,M);m.position.set(0,-.35,-233);return m};

  /* ---- montagem dos mapas ---- */
  const LUZES={},GR={};
  const poeK=(o,LL)=>{if(o.k==='caixa'){const c={0xc9583e:0x7a2c20,0x3e7ab0:0x23475f,0x5a9a5a:0x36543a,0xc99a3a:0x8a6420}[o.c]||o.c,n=Math.round(o.h/6);for(let i=0;i<n;i++)if(!i)container(o.x,o.z,o.w,6,o.d,c)}
    else if(o.k==='carro')carro(o.x,o.z,{0x7ab0d0:0x5f7480,0xd06a5a:0x6e1814,0xd8c46a:0x9c9484,0x9a7ac0:0x2a3440}[o.c]||o.c,o.v,o.c===0x8a94a8);else if(o.k==='barra')barreira(o.x,o.z,o.v);else if(o.k==='arvore')arvore(o.x,o.z,o.e,o.x|0);
    else{const L=Z.K[o.k](o);for(const m in L)for(const p of L[m])pe(m,p[0],p[1],(p[2]||0)+o.x,p[3]||0,(p[4]||0)+o.z,p[5]||0,p[6]||0,p[7]||0);
      if(o.k==='torre'&&!o.off){const s=Math.sin(o.ry),c=Math.cos(o.ry);LL.push({p:[o.x+s*5,11,o.z+c*5],b:lin(0xfff0d8).multiplyScalar(9),hp:[o.x+s*1,12.3,o.z+c*1],hs:[5,17]})}if(o.k==='lampada'&&!o.off)LL.push({p:[o.x,5.8,o.z],b:lin(0xc8fff0).multiplyScalar(6),pisca:o.x<0?1:0,hp:[o.x,6.3,o.z],hs:[3,10]});if(o.k==='tambor')LL.push({p:[o.x,2.7,o.z],b:lin(0xff7a20).multiplyScalar(7),fogo:1})}};
  const VAZ=[8,16];
  function constroi(i){const g=new T.Group(),LL=[],q=ZM.mapas[i],r=som(i*31+4);
    if(i===4)return estrada();
    g.add(coleta(()=>{for(const o of q.obj)poeK(o,LL);
      if(i===2){for(let k=0;k<3;k++)for(let j=0;j<8;j++){const a=-49+j*14,c=pick([0x7a2c20,0x23475f,0x36543a,0x8a6420,0x5a5e62]);k===0?container(a,55,13.4,6,6,c):container(k===1?-55:55,a,6,6,13.4,c)}for(let j=0;j<21;j++)pe('concreto',cx_(4.9,1.6,2.2,.12),0x8a857b,-50+j*5,-.55,-32.2);for(let j=0;j<9;j++)pe('lata',cl(.35,.45,1.1,14),0x2a2c2e,-44+j*11,.5,-32)}
      if(i===3){for(const s of[-1,1]){const M=Z.K.muro;for(const o of[{k:'muro',x:0,z:s*51.5,w:104,h:7,d:.9},{k:'muro',x:s*51.5,z:0,w:.9,h:7,d:104}])poeK(o,LL)}pe('concreto',cl(10.4,10.6,.24,48),0x9a958a,0,.1,0);pe('liso',new T.RingGeometry(8.7,9.3,48),0xc8a020,0,.235,0,-H,0,0);for(const[x,w,d]of[[-2.4,.8,7],[2.4,.8,7],[0,4.8,.8]])pe('liso',bx(w,.02,d),0xd8d8d0,x,.235,0);for(let k=0;k<12;k++)pe('brilho',esf(.16),luz(k%2?0x40ff80:0xffffff,3),Math.cos(k*.5236)*10,.36,Math.sin(k*.5236)*10)}
      if(i===7){for(let x=0;x<8;x++)for(let z=0;z<8;z++)pe('concreto',bx(9.96,.06,9.96),(x+z)%2?0x9aa8a0:0x7c8a84,-35+x*10,.02,-35+z*10);for(let k=0;k<60;k++)pe('liso',bx(.5+r()*.7,.01,.7),0xc8ccc4,(r()*2-1)*37,.06,(r()*2-1)*37,0,r()*6,0)}
      if(i===1){for(const s of[-1,1])pe('liso',bx(18,.02,.25),0xc8b060,12,.03,-6+s*3.4);for(let k=0;k<26;k++)pe('tabua',cx_(.8+r()*.5,.5+r()*.4,.7,.02),0x9a7a56,(r()*2-1)*28,.28,(r()*2-1)*28*(r()<.5?1:-1)+(r()<.5?.1:0),0,r()*6,0)}}));
    // contêineres de cima, reaproveitando os de baixo
    if(i===2)g.add(coleta(()=>{for(const o of q.obj)if(o.k==='caixa'&&o.h>6)container(o.x,o.z,o.w,6,o.d,pick([0x7a2c20,0x23475f,0x36543a,0x8a6420]))}));if(i===2)g.children[1].position.y=6;
    if(i===2){const c=coleta(()=>{for(let k=0;k<3;k++)for(let j=0;j<8;j++)if((j*5+k)%3){const a=-49+j*14,c=pick([0x7a2c20,0x23475f,0x36543a,0x8a6420]);k===0?container(a,55.5,13.4,6,6,c):container(k===1?-55.5:55.5,a,6,6,13.4,c)}});c.position.y=6;g.add(c,mar());
      // navio ao longe
      g.add(monta({lata:[[cx_(110,13,16,1),0x3a1814,20,4,-150],[cx_(12,16,14,.4),0xa8a498,66,18,-150],...num(16).map(j=>[bx(9,6*(1+j%3),13),[0x7a2c20,0x23475f,0x36543a,0x8a6420][j*7%4],-28+j*5.4,13+(j%3)*3,-150])],brilho:[...num(9).map(j=>[esf(.5),luz(0xffd8a0,4),-32+j*13,12,-141]),...num(12).map(j=>[bx(1.2,.8,.1),luz(0xffd8a0,2),61.5+j%4*3,16+(j/4|0)*3.4,-142.9])]},false,0,false))}
    else{g.add(plano('terra',420,420,9,i===3?0x8a8070:0x5a5248,0,-.09,0));const l=[],s=[];for(let k=0;k<150;k++){const a=r()*6.283,d=58+r()*70+(i===3?6:0),x=Math.cos(a)*d*1.1,z=Math.sin(a)*d*1.1;if(Math.max(Math.abs(x),Math.abs(z))<56)continue;(k%5?l:s).push([x,-.4,z,.75+r()*.75,r()*6])}g.add(varios(pinG(),folha(),l),varios(coleta(()=>pe('casca',cl(.2,.5,12,7),0x9a8a78,0,6,0),0).children[0].geometry,MT.casca,l,false),varios(secaG(3),MT.casca,s))}
    if(i===6){g.add(plano('relva',112,112,9,0x8a7c50,0,-.02,0),plano('terra',9,112,9,0xa08a68,-22,0,0),plano('terra',74,8,9,0xa08a68,6,.01,-16))}
    LUZES[i]=LL.slice(0,8);return g}
  /* estrada: trechos iguais que correm para trás */
  function estrada(){const g=new T.Group(),r=som(77),LT=60,t=tx('asfalto',true);
    const as=new T.PlaneGeometry(25,LT);as.rotateX(-H);{const u=as.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*25/8,u.getY(i)*LT/8)}const asM=ilumina(new T.MeshStandardMaterial({map:t,normalMap:tx('asfalto_n'),roughness:.62,color:0x9a9a9c,envMapIntensity:.9}));asM.chave='estr';
    const ob=coleta(()=>{for(const x of[-11.2,11.2])pe('liso',bx(.28,.02,LT),0xc8c4b4,x,.02,0);for(let i=0;i<6;i++)for(const x of[-3.7,3.7])pe('liso',bx(.26,.02,4.6),0xc8c4b4,x,.02,-25+i*10);
      for(const s of[-1,1]){for(let i=0;i<10;i++)pe('lata',cx_(.22,1.7,.3,.04),0x5a5e60,s*13.5,.85,-27+i*6);pe('lata',cx_(.12,.28,LT,.05),0x8a8e90,s*13.3,1.55,0);pe('lata',cx_(.12,.28,LT,.05),0x8a8e90,s*13.3,1.1,0);for(let i=0;i<5;i++)pe('brilho',cx_(.06,.14,.2,.02),luz(0xffa030,1.4),s*13.2,1.35,-24+i*12)}
      pe('lata',cl(.13,.24,12,12),0x4c5254,14.9,6,0);pe('lata',cano([14.9,11.8,0],[11.2,12.6,0],.09),0x4c5254);pe('lata',cx_(1.6,.26,.7,.08),0x565c5e,10.8,12.55,0);pe('brilho',bx(1.2,.05,.5),luz(0xffb060,3.4),10.8,12.4,0);
      pe('casca',cl(.2,.28,13,9),0x8a7a68,-19,6.5,10);pe('casca',cx_(4.6,.25,.25,.03),0x8a7a68,-19,12,10);for(const x of[-2,0,2])pe('liso',cano([-19+x,12.2,-30],[-19+x,12.2,30],.035),0x0a0a0a);
      for(let i=0;i<10;i++)pe('concreto',cx_(.5+r()*1.4,.4+r()*.5,.5+r()*1.2,.2),0x7a7468,(r()<.5?-1:1)*(15+r()*20),.1,-28+r()*56,0,r()*6,0)}),la=[],ls=[];for(let i=0;i<34;i++){const s=i%2?1:-1,x=s*(19+Math.pow(r(),1.6)*55),z=-29+r()*58;(i%6?la:ls).push([x,-.4,z,.7+r()*.75,r()*6])}
    const pG=pinG(),tG=coleta(()=>pe('casca',cl(.2,.5,12,7),0x9a8a78,0,6,0),0).children[0].geometry,sG=secaG(5),n=celular?4:5;g.tr=num(n).map(i=>{const q=new T.Group(),a=new T.Mesh(as,asM);a.receiveShadow=true;q.add(a,ob.clone(),varios(pG,folha(),la,i<3),varios(tG,MT.casca,la,false),varios(sG,MT.casca,ls,false));const h=halo(10.8,12.3,0,lin(0xffb060),5,.6);S.remove(h);const h2=halo(10.8,12.3,0,lin(0xffb060),18,.12);S.remove(h2);q.add(h,h2);g.add(q);return q});g.LT=LT;
    const gr=plano('relva',420,420,9,0x3a4030,0,-.1,0);g.add(gr);g.gr=gr;return g}

  /* ---- luz e céu de cada lugar ---- */
  const CEUS={ceu:S.ceu.material.map},ceuDe=n=>CEUS[n]||(CEUS[n]=tx('../kreal/'+n,true));
  const AMB=[{f:[NEV,.0125],s:[0xa9c2ff,.8,[-50,72,-60]],h:[0x5f7596,0x2a241e,.8],c:['ceu',1],e:1.4,ch:1,env:1},
    {f:[0x10151c,.0135],s:[0xa9c2ff,.65,[-50,72,-60]],h:[0x566a88,0x241f1a,.75],c:['ceu',.9],e:1.4,ch:1,env:.9},
    {f:[0x111a22,.0155],s:[0x9ab8e8,.5,[40,72,-60]],h:[0x4c6684,0x1c1c20,.7],c:['ceu',.8],e:1.45,ch:1,env:1},
    {f:[0x5a4038,.0085],s:[0xffb070,2.1,[60,38,-70]],h:[0x8a84a8,0x4a3428,.8],c:['ceufogo',.55],e:1.05,ch:0,env:1.1},
    {f:[0x2a2230,.0095],s:[0xff9a68,.95,[-40,30,-90]],h:[0x6a6488,0x2a221e,.8],c:['ceufogo',.32],e:1.35,ch:0,env:.8},
    {f:[0x3a2c30,.0085],s:[0xffa870,1.5,[50,34,-70]],h:[0x7c78a0,0x40302a,.85],c:['ceufogo',.42],e:1.2,ch:0,env:.95},
    {f:[0x7a5a40,.0062],s:[0xffc080,2.7,[-60,34,-60]],h:[0x9a94b0,0x5a4430,.9],c:['ceufogo',.8],e:1.0,ch:0,env:1.1},
    {f:[0x0a1012,.017],s:[0x9ab8e8,.42,[40,72,-60]],h:[0x48605c,0x1a1c1a,.62],c:['ceu',.7],e:1.5,ch:0,env:.9}];
  let at=0,forca=1,esc=0;
  function troca(i){at=i;for(const o of CID)o.visible=i===0;S.asf.visible=i!==4&&i!==6;S.asf.position.z=i===2?20:0;for(const k in GR)GR[k].visible=false;if(i&&!GR[i]){GR[i]=constroi(i);S.add(GR[i])}if(i)GR[i].visible=true;
    const a=AMB[i];S.fog.color.copy(lin(a.f[0]));S.fog.density=a.f[1];sol.color.set(a.s[0]);sol.intensity=a.s[1];sol.position.set(...a.s[2]).normalize().multiplyScalar(90);hemi.color.set(a.h[0]);hemi.groundColor.set(a.h[1]);hemi.intensity=a.h[2];S.ceu.material.map=ceuDe(a.c[0]);S.ceu.material.color.setScalar(a.c[1]);R.toneMappingExposure=a.e;if(chuva)chuva.visible=!!a.ch;for(const m in MT)if(MT[m].envMapIntensity!==undefined){MT[m].env0??=MT[m].envMapIntensity;MT[m].envMapIntensity=MT[m].env0*a.env}
    const L=i?LUZES[i]||[]:LZ0;LZ.forEach((l,k)=>{const q=L[k];if(l.h)for(const h of l.h)h.visible=false;if(!q){l.b=lin(0);l.h=null;l.fogo=0;l.pisca=0;l.p.set(0,-99,0);return}l.p.set(...(q.p.isVector3?q.p.toArray():q.p));l.b=q.b;l.fogo=q.fogo;l.pisca=q.pisca;if(q.hp&&!q.h)q.h=q.hs.map((s,j)=>{const h=halo(...q.hp,lin(0xfff0d8),s,j?.13:.6);return h});l.h=q.h||null;un.lF.value[k]=q.fogo?0:1});}
  function quadro(now,dt){if(cx.mi!==at)troca(cx.mi);const alvo=cx.escuro?.0:1;esc+=(alvo-esc)*Math.min(1,dt*(cx.escuro?3:1.5));forca=at===2||at===7?esc*(cx.escuro&&Math.random()<.06?6:1):1;if(at===2||at===7){sol.intensity=AMB[at].s[1]*(.35+.65*esc);hemi.intensity=AMB[at].h[2]*(.45+.55*esc)}else esc=1;
    if(at===4&&cx.rod){const g=GR[4],n=g.tr.length,D=g.LT*n,s=cx.rod.s;g.tr.forEach((q,i)=>{let z=(i*g.LT+s)%D;q.position.z=z-D+g.LT*1.7});g.gr.position.z=0;const M=g.gr.material;M.map.offset.y=(s/9)%1;if(M.normalMap)M.normalMap.offset.y=(s/9)%1;
      const l=g.tr.map(q=>q.position.z).sort((a,b)=>Math.abs(a+12)-Math.abs(b+12));LZ.forEach((q,i)=>{if(i<3){q.p.set(9,11.5,l[i]);q.b=lin(0xffb060).multiplyScalar(11);un.lF.value[i]=1}});const X=cx.rod.x;for(const[i,z]of[[3,-15],[4,-27]]){LZ[i].p.set(X,3.4,z);LZ[i].b=lin(0xffe8c0).multiplyScalar(i===3?3.4:6);un.lF.value[i]=0}LZ[5].p.set(X,2.2,7.5);LZ[5].b=lin(0xff3018).multiplyScalar(1.4);un.lF.value[5]=0;
      if(Math.random()<dt*9)solta(X+rand(-2,2),.2,5.4,{q:0,c:0x4a443c,v:[0,.8,cx.rod.v*.7],esp:.8,vida:1,tam:.9,cresce:2,alfa:.25})}}
  function povo(now){for(const k of gentes){const v=k.mexe>0;k.mexe=Math.max(0,(k.mexe||0)-1);if(!v)k.pa2=k.passo;else k.pa2=k.passo-1;gente(k,now)}}
  const pre=()=>{ceuDe('ceufogo');folha();cor('terra');cor('relva');nor('terra');nor('relva');nor('neve')};
  return{pre,mk,quadro,povo,troca,get forca(){return forca},get i(){return at}}};
