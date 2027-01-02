// As motos e o jeito do piloto. Medidas em metros; x = esquerda, y = cima, z = frente. Serve para os dois visuais.
const MOTOCORPO=(()=>{
  const H=Math.PI/2;
  // formas básicas; q = quantidade de detalhe (1 cheio, .6 leve)
  const formas=(T,q=1)=>{const V=(x,y,z)=>new T.Vector3(x,y,z),n=a=>Math.max(5,Math.round(a*q));
    const cl=(a,b,h,s=16)=>new T.CylinderGeometry(a,b,h,n(s)),esf=(r,a=18,b=12)=>new T.SphereGeometry(r,n(a),n(b)),tr=(r,t,a=8,b=28,arc=6.2832)=>new T.TorusGeometry(r,t,n(a),n(b),arc),lat=(P,s=26)=>new T.LatheGeometry(P.map(p=>new T.Vector2(...p)),n(s));
    const gira=(g,a,b)=>{const p=V(...a),d=V(...b).sub(p),l=d.length();g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.divideScalar(l))));g.translate((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);return g},
      cano=(a,b,r,r2=r,s=10)=>gira(cl(r2,r,Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),s),a,b),
      tubo=(l,r,k=24,s=8)=>new T.TubeGeometry(new T.CatmullRomCurve3(l.map(p=>V(...p))),n(k),r,n(s));
    // caixa de quina redonda
    const cx=(w,h,d,r=.02)=>{r=Math.min(r,w/2.05,h/2.05,d/2.05);const s=q<.8?2:3,g=new T.BoxGeometry(2,2,2,s,s,s),p=g.attributes.position,N=g.attributes.normal,v=V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const X=Math.sign(v.x)*(w/2-r),Y=Math.sign(v.y)*(h/2-r),Z=Math.sign(v.z)*(d/2-r),m=Math.max(Math.abs(v.x),Math.abs(v.y),Math.abs(v.z));v.normalize();N.setXYZ(i,v.x,v.y,v.z);p.setXYZ(i,X+v.x*r,Y+v.y*r,Z+v.z*r)}return g};
    // recorte visto de lado: contorno [z,y], espessura e no eixo x
    const pf=(P,e,b=.006)=>{const a=P.reduce((s,p,i)=>{const k=P[(i+1)%P.length];return s+p[0]*k[1]-k[0]*p[1]},0);if(a<0)P=[...P].reverse();const g=new T.ExtrudeGeometry(new T.Shape(P.map(p=>new T.Vector2(...p))),{depth:Math.max(.001,e-2*b),bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2,curveSegments:6});g.translate(0,0,-e/2+b);g.rotateY(-H);return g};
    // chapa curva: P[i][j] são pontos; e = espessura. Alisa entre as linhas
    const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
    const folha=(P,e=.006,ku=5,kv=4)=>{ku=Math.max(1,Math.round(ku*q));kv=Math.max(1,Math.round(kv*q));const A=P.length,B=P[0].length,I=(l,i)=>l[Math.max(0,Math.min(l.length-1,i))],L=[];
      for(let i=0;i<A-1;i++)for(let k=0;k<(i===A-2?ku+1:ku);k++){const t=k/ku,r=[];for(let j=0;j<B;j++)r.push([0,1,2].map(c=>cr(I(P,i-1)[j][c],P[i][j][c],P[i+1][j][c],I(P,i+2)[j][c],t)));const o=[];for(let j=0;j<B-1;j++)for(let m=0;m<(j===B-2?kv+1:kv);m++){const u=m/kv;o.push([0,1,2].map(c=>cr(I(r,j-1)[c],r[j][c],r[j+1][c],I(r,j+2)[c],u)))}L.push(o)}
      const a=L.length,b=L[0].length,p=[],ix=[];for(const l of L)for(const v of l)p.push(...v);for(let i=0;i<a-1;i++)for(let j=0;j<b-1;j++){const o=i*b+j;ix.push(o,o+1,o+b,o+1,o+b+1,o+b)}
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();const N=g.attributes.normal.array,c=a*b,p2=[...p],i2=[...ix];for(let i=0;i<c*3;i++)p2.push(p[i]-N[i]*e);for(let i=0;i<ix.length;i+=3)i2.push(ix[i]+c,ix[i+2]+c,ix[i+1]+c);
      const bo=(x,y)=>i2.push(x,x+c,y,y,x+c,y+c);for(let j=0;j<b-1;j++){bo(j+1,j);bo((a-1)*b+j,(a-1)*b+j+1)}for(let i=0;i<a-1;i++){bo(i*b,(i+1)*b);bo((i+1)*b+b-1,i*b+b-1)}
      const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p2,3));G.setIndex(i2);G.computeVertexNormals();return G};
    // corpo cheio que muda de seção ao longo de z: cada linha [z, x da meia largura, y baixo, y alto, redondeza]
    const casco=(C,ks=18,kz=5)=>{ks=n(ks);kz=Math.max(1,Math.round(kz*q));const I=i=>C[Math.max(0,Math.min(C.length-1,i))],F=[];for(let i=0;i<C.length-1;i++)for(let k=0;k<(i===C.length-2?kz+1:kz);k++)F.push(C[i].map((_,c)=>cr(I(i-1)[c],C[i][c],C[i+1][c],I(i+2)[c],k/kz)));
      const p=[],ix=[];for(const[z,w,b,t,r]of F){const e=2/(r||2);for(let j=0;j<ks;j++){const a=j/ks*6.2832,c=Math.cos(a),s=Math.sin(a);p.push(Math.sign(c)*Math.abs(c)**e*w,(b+t)/2+Math.sign(s)*Math.abs(s)**e*(t-b)/2,z)}}for(let i=0;i<F.length-1;i++)for(let j=0;j<ks;j++){const o=i*ks+j,u=i*ks+(j+1)%ks;ix.push(o,u,o+ks,u,u+ks,o+ks)}
      for(const i of[0,F.length-1]){const o=p.length/3,f=F[i];p.push(0,(f[2]+f[3])/2,f[0]);for(let j=0;j<ks;j++){const a=i*ks+j,b=i*ks+(j+1)%ks;i?ix.push(o,a,b):ix.push(o,b,a)}}
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g};
    return{V,cl,esf,tr,lat,cano,tubo,cx,pf,folha,casco,n,q}};

  const EIXO={a:[0,1.03,.405],t:[0,.35,.735],d:null},PIV=[0,.44,-.10],TRA=[0,.335,-.735],RF=.35,RT=.335,GUI=[.375,1.185,.30],PED=[.225,.43,-.07];
  {const d=[0,EIXO.a[1]-EIXO.t[1],EIXO.a[2]-EIXO.t[2]],l=Math.hypot(...d);EIXO.d=d.map(v=>v/l)}
  const FIG=['Cross','Rali','Retrô'];
  /* ---- a moto: devolve peças por parte e por material ----
     partes: quadro, frente (gira com o guidão), garfo (sobe e desce), balanca (gira no pivô), rodaF, rodaT. cor = plástico */
  function moto(K,f,cor,c2=0xf2efe8){const{cl,esf,tr,lat,cano,tubo,cx,pf,folha,casco,n}=K,o={};for(const k of['quadro','frente','garfo','balanca','rodaF','rodaT'])o[k]={};
    let alvo='quadro';const p=(m,...a)=>(o[alvo][m]||(o[alvo][m]=[])).push(a),PT=0x131416,AL=0xb9bdc3,AC=0x7d8188,QC=f===2?0x1b1c1f:0x22252b,raly=f===1,ret=f===2;
    /* quadro perimetral de alumínio */
    for(const s of[-1,1]){if(!ret){p('metal',folha([[[s*.05,.99,.36],[s*.05,.88,.37]],[[s*.115,.93,.20],[s*.118,.80,.22]],[[s*.135,.80,-.02],[s*.138,.68,.0]],[[s*.120,.56,-.13],[s*.122,.47,-.06]],[[s*.115,.42,-.15],[s*.118,.36,-.06]]].map(r=>s>0?r:[...r].reverse()),.03,5,2),AL)}else p('lata',tubo([[s*.04,.98,.36],[s*.10,.90,.12],[s*.12,.84,-.15],[s*.12,.60,-.20],[s*.12,.40,-.14]],.019,22),PT);
      p('lata',tubo([[s*.035,.90,.38],[s*.075,.66,.36],[s*.10,.40,.28],[s*.105,.29,.16],[s*.105,.28,-.06],[s*.11,.36,-.15]],.016,26),QC);p('lata',tubo([[s*.10,.82,-.14],[s*.095,.87,-.45],[s*.085,.93,-.80]],.012,14),PT);p('lata',tubo([[s*.11,.50,-.16],[s*.10,.70,-.40],[s*.09,.89,-.62]],.011,12),PT);
      // pedaleira com dentes
      p('metal',cx(.115,.018,.055,.006),0x54575d,s*.19,.42,-.07);for(let i=0;i<5;i++)p('metal',cx(.016,.022,.050,.004),0x7d8188,s*(.145+i*.023),.43,-.07);p('metal',cano([s*.11,.40,-.09],[s*.15,.42,-.07],.016),AC)}
    p('metal',cl(.034,.034,.17,16),AL,0,.96,.385,-.44,0,0);
    // protetor de motor
    p('preto',folha([[[-.10,.33,.36],[0,.315,.375],[.10,.33,.36]],[[-.135,.275,.20],[0,.25,.20],[.135,.275,.20]],[[-.13,.27,-.08],[0,.245,-.08],[.13,.27,-.08]]],.008,4,2),PT);
    /* motor monocilíndrico */
    p('metal',casco([[-.15,.085,.33,.56,3],[-.06,.118,.285,.60,3.4],[.10,.122,.28,.55,3.4],[.22,.095,.31,.50,3]]),0x8d9097);p('metal',cl(.088,.088,.05,26),0xa5a8ae,-.125,.40,.10,0,0,H);p('metal',cl(.060,.060,.02,22),0x6a6d73,-.155,.40,.10,0,0,H);p('metal',cl(.080,.080,.05,26),0x9a9da4,.122,.38,.0,0,0,H);p('metal',cl(.070,.070,.04,22),0x8d9097,.128,.43,.13,0,0,H);for(let i=0;i<6;i++){const a=i*1.047;p('metal',cl(.007,.007,.02,6),0x3a3c41,-.153,.40+Math.sin(a)*.075,.10+Math.cos(a)*.075,0,0,H)}
    for(let i=0;i<9;i++)p('metal',cx(.150-(i>6?.02:0),.010,.165,.004),i%2?0x54575d:0x62656b,0,.575+i*.021,.155+i*.008,-.22,0,0);p('metal',cx(.118,.20,.125,.02),0x44474c,0,.655,.185,-.22,0,0);p('metal',cx(.135,.085,.15,.022),0x74777e,0,.79,.235,-.22,0,0);p('metal',cx(.10,.025,.11,.01),f===0?0xb0201a:0x8d9097,0,.84,.245,-.22,0,0);p('preto',cl(.012,.009,.08,8),0x26282c,.062,.80,.26,0,0,-.9);
    // escape: curva na frente do cilindro e ponteira do lado direito
    p('cromo',tubo([[-.03,.76,.30],[-.06,.70,.40],[-.125,.54,.40],[-.165,.47,.24],[-.165,.52,.04],[-.150,.66,-.14],[-.150,.75,-.34]],.023,40,10),0xb59a78);p('cromo',tubo([[-.150,.75,-.32],[-.152,.77,-.40],[-.156,.79,-.46]],.028,10,10),0x9c8f82);p('metal',casco([[-.90,.020,-.030,.030,2],[-.88,.046,-.052,.052,2.4],[-.60,.052,-.058,.058,2.6],[-.46,.046,-.05,.05,2.2],[-.42,.026,-.028,.028,2]],16,3),ret?0x2a2c30:0xaeb2b8,-.162,.96,0,-.22,0,0);p('preto',cl(.022,.022,.03,14),0x050505,-.162,.965+.055,-.885,H-.22,0,0);p('pele',cx(.006,.055,.16,.002),cor,-.215,.94,-.63,-.22,0,0);
    // radiadores
    for(const s of[-1,1])if(!ret){p('metal',cx(.085,.24,.032,.008),0x5d6066,s*.105,.72,.335,-.12,0,0);for(let i=0;i<7;i++)p('preto',cx(.075,.006,.036,.002),0x1b1c1e,s*.105,.63+i*.03,.337,-.12,0,0)}p('preto',tubo([[.09,.61,.33],[.07,.55,.28],[.05,.62,.24]],.014,10),PT);
    // amortecedor traseiro com mola
    {const a=[0,.46,-.20],b=[0,.80,-.11];p('metal',cano(a,b,.014),0xd8dade);p('metal',cano([0,.68,-.143],b,.030),0x3a3d44);const l=[];for(let i=0;i<=n(90);i++){const t=i/n(90),w=t*7*6.2832;l.push([Math.cos(w)*.043,a[1]+.03+(t*.22),a[2]+.008+t*.058+Math.sin(w)*.043])}p('pele',tubo(l,.0085,120,6),ret?0xd8d8d8:0xe8b41a);p('metal',cl(.024,.024,.11,12),0xc8a020,.05,.78,-.09,-.25,0,0)}
    // corrente, coroa e guia do pinhão
    p('metal',cl(.045,.045,.012,16),0x3a3c41,.118,.445,-.085,0,0,H);
    /* plásticos */
    const L=(r,s)=>s>0?r:r.map(l=>[...l].reverse());
    if(!ret){const larg=raly?1.18:1,tq=raly?.05:0;
      for(const s of[-1,1]){// aba do radiador: ombro alto, ponta na frente
        p('pinta',folha(L([[[s*.055*larg,.985+tq,.30],[s*.120*larg,.965+tq,.345],[s*.172*larg,.885,.415],[s*.165*larg,.775,.455],[s*.128,.690,.420]],[[s*.095*larg,1.005+tq,.16],[s*.158*larg,.965+tq,.18],[s*.196*larg,.870,.23],[s*.182*larg,.755,.26],[s*.135,.655,.26]],[[s*.10,.985+tq*.6,.0],[s*.152,.945,.0],[s*.170,.865,.02],[s*.158,.775,.04],[s*.130,.695,.06]],[[s*.095,.945,-.14],[s*.128,.920,-.15],[s*.142,.865,-.14],[s*.138,.805,-.12],[s*.125,.760,-.10]]],s),.007,7,5),cor);
        p('pinta',folha(L([[[s*.178*larg,.895,.395],[s*.176*larg,.830,.432]],[[s*.203*larg,.885,.23],[s*.198*larg,.815,.245]],[[s*.176,.880,.02],[s*.172,.840,.03]]],s),.004,6,2),c2);
        // lateral com número
        p('pinta',folha(L([[[s*.100,.925,-.20],[s*.140,.86,-.20],[s*.145,.74,-.19],[s*.120,.62,-.20]],[[s*.105,.935,-.42],[s*.165,.86,-.42],[s*.170,.74,-.40],[s*.140,.66,-.36]],[[s*.095,.955,-.62],[s*.140,.90,-.62],[s*.145,.83,-.60],[s*.120,.77,-.56]]],s),.006,6,5),c2)}
      // tanque e banco
      p('pinta',casco([[-.10,.075,.82,.955,2.4],[.05,.10,.80,.985+tq,2.5],[.20,.105,.82,1.01+tq*1.4,2.5],[.33,.07,.86,.985+tq,2.3]],18,5),raly?cor:0x1a1b1e);p('metal',cl(.033,.036,.03,18),0x2a2c30,0,1.02+tq*1.5,.18);p('preto',tubo([[0,1.03+tq*1.5,.18],[.01,1.09,.24],[0,1.06,.34]],.006,10),PT);
      p('tecido',casco([[-.66,.070,.885,.965,3],[-.45,.092,.88,.962,3.4],[-.20,.098,.875,.948,3.4],[.02,.085,.885,.965,3],[.16,.055,.93,.995+tq,2.6]],18,6),0x17181b);p('pinta',casco([[-.655,.073,.895,.935,3],[-.45,.096,.89,.925,3.4],[-.22,.101,.885,.915,3.4]],16,4),cor);
      // rabeta
      p('pinta',folha([[[-.085,.925,-.50],[-.06,.965,-.52],[0,.975,-.52],[.06,.965,-.52],[.085,.925,-.50]],[[-.105,.955,-.72],[-.06,.99,-.72],[0,.998,-.72],[.06,.99,-.72],[.105,.955,-.72]],[[-.095,.995,-.92],[-.055,1.025,-.93],[0,1.032,-.93],[.055,1.025,-.93],[.095,.995,-.92]],[[-.060,1.040,-1.08],[-.035,1.056,-1.10],[0,1.060,-1.105],[.035,1.056,-1.10],[.060,1.040,-1.08]]],.008,6,4),cor);p('pinta',folha([[[-.06,1.002,-.70],[0,1.008,-.70],[.06,1.002,-.70]],[[-.05,1.036,-.92],[0,1.042,-.92],[.05,1.036,-.92]]],.003,4,3),c2);p('brilho',cx(.07,.016,.012,.004),0xff2a14,0,1.030,-1.095)}
    else{ // retrô: tanque gota, banco costurado, lanterna redonda
      p('pinta',casco([[-.16,.055,.84,.94,2.2],[.0,.115,.82,.995,2.3],[.18,.150,.815,1.05,2.3],[.32,.125,.84,1.03,2.2],[.40,.05,.89,.97,2]],22,6),cor);p('pinta',casco([[-.10,.084,.90,.935,2.3],[.05,.139,.885,.945,2.3],[.20,.1535,.885,.965,2.3],[.33,.122,.90,.955,2.2]],20,5),c2);p('cromo',cl(.032,.032,.02,18),0xd8dade,0,1.055,.17);
      p('tecido',casco([[-.72,.085,.90,.985,2.8],[-.50,.108,.89,.985,3],[-.25,.110,.885,.965,3],[-.08,.09,.89,.96,2.8]],18,6),0x5a3620);for(let i=0;i<9;i++)p('tecido',tr(.098,.006,5,14,2.2),0x3e2414,0,.885,-.66+i*.065,0,0,.47);p('cromo',tubo([[.10,.90,-.70],[.07,.95,-.80],[0,.96,-.82],[-.07,.95,-.80],[-.10,.90,-.70]],.010,16),0xc8ccd2);
      p('pinta',folha([[[-.09,.86,-.58],[-.05,.90,-.58],[0,.91,-.58],[.05,.90,-.58],[.09,.86,-.58]],[[-.10,.84,-.80],[-.055,.89,-.80],[0,.90,-.80],[.055,.89,-.80],[.10,.84,-.80]],[[-.095,.75,-1.00],[-.05,.80,-1.02],[0,.81,-1.025],[.05,.80,-1.02],[.095,.75,-1.00]]],.008,6,4),cor);p('preto',cl(.045,.045,.05,18),PT,0,.87,-1.0,H-.3,0,0);p('brilho',esf(.036,12,8),0xff2a14,0,.875,-1.02);
      for(const s of[-1,1]){p('pinta',folha(L([[[s*.11,.84,-.16],[s*.15,.78,-.16],[s*.12,.62,-.18]],[[s*.12,.86,-.38],[s*.17,.78,-.36],[s*.13,.66,-.34]],[[s*.10,.87,-.52],[s*.13,.82,-.50],[s*.11,.76,-.46]]],s),.006,5,4),c2);p('preto',cx(.016,.14,.20,.008),0x26221e,s*.158,.95,.14)}}
    if(raly){// carenagem alta, torre de navegação e tanques
      for(const s of[-1,1]){p('pinta',folha(L([[[s*.055,1.26,.60],[s*.115,1.16,.56],[s*.155,1.02,.52],[s*.150,.90,.47]],[[s*.14,1.20,.42],[s*.185,1.10,.40],[s*.205,.98,.38],[s*.190,.88,.36]]],s),.006,5,5),cor);p('pinta',folha(L([[[s*.158,1.03,.512],[s*.150,.96,.49]],[[s*.209,1.0,.38],[s*.203,.94,.37]]],s),.004,4,2),c2)}
      p('pinta',folha([[[-.055,1.26,.60],[0,1.265,.625],[.055,1.26,.60]],[[-.11,1.14,.60],[0,1.14,.665],[.11,1.14,.60]],[[-.12,1.00,.60],[0,.99,.655],[.12,1.00,.60]]],.006,5,5),cor);p('vidro',folha([[[-.045,1.44,.50],[0,1.445,.515],[.045,1.44,.50]],[[-.085,1.36,.545],[0,1.36,.58],[.085,1.36,.545]],[[-.065,1.25,.60],[0,1.25,.628],[.065,1.25,.60]]],.004,5,5),0x39434c);
      for(const y of[1.10,1.19]){p('preto',cl(.040,.044,.03,20),PT,0,y-.005,.652-(y-1.10)*.14,H,0,0);p('brilho',cl(.030,.030,.01,18),0xfff0d8,0,y-.005,.670-(y-1.10)*.14,H,0,0)}p('preto',cx(.10,.14,.03,.01),PT,0,1.33,.47,-.3,0,0);p('brilho',cx(.08,.10,.004,.002),0x2a5a48,0,1.335,.452,-.3,0,0)}
    /* frente: mesas, guidão, placa, para-lama */
    alvo='frente';const A=EIXO.a,d=EIXO.d,F=(x,u,e=0)=>[x,EIXO.t[1]+d[1]*u+d[2]*-e,EIXO.t[2]+d[2]*u+d[1]*e]; // u = metros acima do eixo, e = para a frente
    for(const s of[-1,1]){p('pinta',cano(F(s*.098,.40),F(s*.098,.79),.0245,.0245,14),ret?0x2a2c30:0xc8962a);p('metal',cano(F(s*.098,.79),F(s*.098,.81),.029,.029,14),0x2a2c30);p('metal',cl(.011,.011,.018,8),0xc02018,...F(s*.098,.815),-.45,0,0)}
    for(const u of[.60,.775]){p('metal',cx(.255,.036,.085,.014),0x8d9097,...F(0,u,-.03),.45,0,0)}p('metal',cx(.075,.055,.05,.012),0x2e3035,...F(0,.83,-.02),.45,0,0);
    const G=GUI;p('metal',tubo([[G[0]+.10,G[1]-.005,G[2]-.045],[.24,G[1]-.012,G[2]-.005],[.13,G[1]-.055,G[2]+.065],[0,G[1]-.068,G[2]+.078],[-.13,G[1]-.055,G[2]+.065],[-.24,G[1]-.012,G[2]-.005],[-G[0]-.10,G[1]-.005,G[2]-.045]],.0115,40),ret?0xc8ccd2:0x2a2c30);if(!ret)p('pele',casco([[-.10,.030,-.030,.030,3],[.10,.030,-.030,.030,3]],14,1),c2,0,G[1]-.05,G[2]+.075,0,H,0);
    for(const s of[-1,1]){p('preto',cano([s*.30,G[1]-.009,G[2]-.022],[s*.475,G[1]-.005,G[2]-.045],.0175,.0175,12),f===0?cor:0x1b1c1e);p('preto',cl(.023,.023,.008,14),PT,s*.30,G[1]-.009,G[2]-.022,0,0,H);p('metal',tubo([[s*.265,G[1]-.012,G[2]+.03],[s*.33,G[1]-.018,G[2]+.050],[s*.45,G[1]-.028,G[2]+.030]],.0062,12,6),0xa5a8ae);p('metal',cx(.05,.035,.04,.01),0x3a3c41,s*.262,G[1]-.005,G[2]+.008);
      if(!ret){p('pinta',folha(L([[[s*.265,G[1]+.022,G[2]+.070],[s*.265,G[1]-.005,G[2]+.082],[s*.27,G[1]-.030,G[2]+.075]],[[s*.34,G[1]+.045,G[2]+.088],[s*.34,G[1]+.0,G[2]+.108],[s*.34,G[1]-.048,G[2]+.095]],[[s*.42,G[1]+.050,G[2]+.070],[s*.42,G[1]+.0,G[2]+.090],[s*.42,G[1]-.050,G[2]+.078]],[[s*.485,G[1]+.030,G[2]+.015],[s*.49,G[1]-.005,G[2]+.030],[s*.485,G[1]-.035,G[2]+.022]]],-s),.006,5,2),cor);p('preto',cano([s*.25,G[1]-.01,G[2]+.02],[s*.29,G[1]-.01,G[2]+.083],.009),PT)}else{p('cromo',cano([s*.26,G[1],G[2]],[s*.34,G[1]+.17,G[2]+.02],.006),0xc8ccd2);p('cromo',cl(.050,.050,.016,20),0xc8ccd2,s*.345,G[1]+.20,G[2]+.02,H,0,0)}}
    p('preto',tubo([[.25,G[1]-.01,G[2]+.02],[.12,1.02,.56],[.10,.78,.60]],.0055,16,5),PT);p('preto',tubo([[-.25,G[1]-.01,G[2]+.02],[-.10,1.06,.55],[0,.92,.42]],.0055,14,5),PT);
    if(!ret){p('pinta',folha([[[-.055,.90,.44],[-.03,.925,.44],[0,.93,.44],[.03,.925,.44],[.055,.90,.44]],[[-.075,.885,.64],[-.04,.925,.65],[0,.935,.65],[.04,.925,.65],[.075,.885,.64]],[[-.075,.845,.90],[-.04,.890,.92],[0,.900,.925],[.04,.890,.92],[.075,.845,.90]],[[-.045,.790,1.10],[-.025,.815,1.13],[0,.82,1.14],[.025,.815,1.13],[.045,.790,1.10]]],.007,6,4),cor);p('pinta',folha([[[-.035,.929,.62],[0,.9405,.63],[.035,.929,.62]],[[-.035,.895,.90],[0,.906,.91],[.035,.895,.90]]],.003,5,3),c2);
      if(!raly)p('pinta',folha([[[-.075,1.215,.425],[0,1.225,.465],[.075,1.215,.425]],[[-.105,1.10,.475],[0,1.10,.525],[.105,1.10,.475]],[[-.080,.985,.520],[0,.98,.565],[.080,.985,.520]]],.006,5,5),c2)}
    else{p('preto',cl(.095,.08,.09,26),PT,0,1.03,.57,H,0,0);p('cromo',tr(.095,.010,8,30),0xd8dade,0,1.03,.615);p('brilho',cl(.060,.060,.012,22),0xfff0d8,0,1.03,.614,H,0,0);for(const s of[-1,1])p('metal',cx(.012,.07,.16,.005),0x3a3c41,s*.098,1.03,.50);p('cromo',cl(.042,.042,.04,20),0xc8ccd2,0,1.135,.45,.35,0,0);
      p('pinta',folha([[[-.065,.755,.52],[-.035,.785,.50],[0,.79,.495],[.035,.785,.50],[.065,.755,.52]],[[-.068,.755,.74],[-.035,.79,.745],[0,.797,.745],[.035,.79,.745],[.068,.755,.74]],[[-.06,.68,.96],[-.03,.71,.985],[0,.717,.99],[.03,.71,.985],[.06,.68,.96]]],.007,6,4),cor)}
    alvo='garfo';for(const s of[-1,1]){p('cromo',cano(F(s*.098,.18),F(s*.098,.52),.0215,.0215,14),0xd8c48a);p('metal',cano(F(s*.098,-.045),F(s*.098,.20),.028,.024,14),0x8d9097);if(!ret)p('pinta',folha(L([[F(s*.118,.00,.045),F(s*.132,.00,.0),F(s*.118,.00,-.035)],[F(s*.120,.20,.050),F(s*.138,.20,.005),F(s*.120,.20,-.035)],[F(s*.118,.42,.040),F(s*.134,.42,.005),F(s*.118,.42,-.03)]],-s),.005,5,3),c2)}
    if(ret)for(const s of[-1,1])for(let i=0;i<5;i++)p('preto',tr(.030,.006,5,14),PT,...F(s*.098,.24+i*.03),H-.45,0,0);
    p('metal',cl(.010,.010,.25,10),0x3a3c41,...EIXO.t,0,0,H);p('metal',cx(.032,.075,.06,.012),0x2e3035,.072,EIXO.t[1]+.07,EIXO.t[2]-.095);
    /* balança */
    alvo='balanca';const B=PIV,t=TRA;for(const s of[-1,1]){p('metal',folha(L([[[s*.075,B[1]+.045,B[2]],[s*.11,B[1],B[2]],[s*.075,B[1]-.04,B[2]]],[[s*.088,.445,-.34],[s*.122,.40,-.34],[s*.088,.355,-.34]],[[s*.100,t[1]+.03,t[2]+.03],[s*.120,t[1],t[2]+.02],[s*.100,t[1]-.03,t[2]+.03]],[[s*.100,t[1]+.022,t[2]-.06],[s*.114,t[1],t[2]-.07],[s*.100,t[1]-.022,t[2]-.06]]],-s),.03,5,3),ret?0x2a2c30:0x9a9da4);p('pele',cx(.016,.034,.05,.006),c2,s*.118,t[1],t[2]-.06)}p('metal',cx(.17,.09,.10,.02),0x8d9097,0,.42,-.20);p('metal',cl(.011,.011,.26,10),0x3a3c41,...t,0,0,H);
    for(const u of[.045,-.055])p('preto',cx(.014,.012,.60,.004),0x2a2622,.118,.42+u*.9-.02,-.41,(.44-.335)/-.62*-1*.55,0,0);p('preto',cx(.03,.10,.07,.01),PT,.118,.30,-.66);
    /* rodas: cravos, aro, raios e disco */
    const roda=(R,w,aro,disco,tras)=>{const ar=R*(tras?.68:.765),rw=w*.5;p('preto',lat([[ar*.985,-rw*.62],[ar+(R-ar)*.35,-rw*.95],[R*.945,-rw*.88],[R*.965,-rw*.40],[R*.968,0],[R*.965,rw*.40],[R*.945,rw*.88],[ar+(R-ar)*.35,rw*.95],[ar*.985,rw*.62]],44),0x18181a,0,0,0,0,0,H);const nc=n(tras?26:30);
      for(let i=0;i<nc;i++){const a=i/nc*6.2832,b=a+3.1416/nc,q=(x,an,ww,l,inc=0)=>p('preto',cx(ww,.030,l,.004),0x151517,x,Math.cos(an)*(R*.985),Math.sin(an)*(R*.985),an,0,inc);if(ret){q(0,a,w*.34,.036);for(const s of[-1,1])q(s*w*.34,b,w*.24,.034,s*-.25)}else{for(const s of[-1,1]){q(s*w*(i%2?.15:.20),a,w*.17,.026);q(s*w*.41,b,w*.17,.030,s*-.38)}}}
      for(const s of[-1,1])p('metal',tr(ar,.0085,6,40),aro,s*rw*.60,0,0,0,H,0);p('metal',new K.T.CylinderGeometry(ar*.965,ar*.965,rw*1.2,n(40),1,true),aro,0,0,0,0,0,H);
      p('metal',lat([[0,-.055],[.030,-.055],[.030,-.040],[.017,-.030],[.017,.030],[.030,.040],[.030,.055],[0,.055]],18),tras||!ret?0x2e3035:0xb9bdc3,0,0,0,0,0,H);const nr=n(ret?32:28);for(let i=0;i<nr;i++){const a=i/nr*6.2832,s=i%2?1:-1,a2=a+(i%4<2?.42:-.42);p('cromo',cano([s*.034,Math.cos(a)*.028,Math.sin(a)*.028],[s*rw*.18,Math.cos(a2)*ar*.97,Math.sin(a2)*ar*.97],.0028,.0028,4),0xc8ccd2)}
      for(const[x,r]of disco){p('metal',new K.T.RingGeometry(r*.72,r,n(36)),0xa9adb3,x+.0035,0,0,0,H,0);p('metal',new K.T.RingGeometry(r*.72,r,n(36)),0xa9adb3,x-.0035,0,0,0,-H,0);p('metal',tr(r,.0028,4,36),0x8d9097,x,0,0,0,H,0);for(let i=0;i<5;i++){const a=i*1.2566;p('metal',cano([x,Math.cos(a)*.03,Math.sin(a)*.03],[x,Math.cos(a+.35)*r*.76,Math.sin(a+.35)*r*.76],.0065,.0055,5),0x3a3c41)}}
      if(tras){for(const s of[-1,1])p('metal',new K.T.RingGeometry(.070,.105,n(30)),ret?0x8d9097:0xc8962a,.082+s*.003,0,0,0,s*H,0);const nd=n(36);for(let i=0;i<nd;i++){const a=i/nd*6.2832;p('metal',cx(.006,.014,.009,.002),0x8d9097,.082,Math.cos(a)*.108,Math.sin(a)*.108,a,0,0)}}};
    const ARO=ret?0xd8dade:raly?0x1a1b1e:0x22252b;alvo='rodaF';roda(RF,.092,ARO,[[.064,.130]],0);alvo='rodaT';roda(RT,.135,ARO,[[-.070,.118]],1);
    return o}

  /* ================= O PILOTO: uma pose é uma lista de 21 números =================
     0-2 quadril, 3-5 giro do tronco (frente, lado, tomba), 6 coluna, 7-8 cabeça (cima/baixo, lado), 9-14 mãos, 15-20 pés */
  const g=GUI,e=PED,M=[g[0]+.01,g[1]+.035,g[2]-.085],P_=[e[0],e[1]+.085,e[2]-.03],po=(q,rx,sp,cb,mE=M,mD=[-M[0],M[1],M[2]],pE=P_,pD=[-P_[0],P_[1],P_[2]],ry=0,rz=0)=>[...q,rx,ry,rz,sp,cb,0,...mE,...mD,...pE,...pD];
  const POSE={senta:po([0,1.06,-.20],.30,.20,-.18),ataca:po([0,1.20,-.36],.74,.24,-.66),pe:po([0,1.28,-.22],.42,.20,-.38),empina:po([0,1.09,-.50],.52,.14,-.42),encolhe:po([0,1.10,-.34],.95,.50,-.30),
    super:po([0,1.47,-.53],1.34,.02,-.95,M,undefined,[.13,1.56,-1.38],[-.13,1.60,-1.40]),livre:po([0,1.10,-.30],-.02,-.05,-.12,[.84,1.86,-.12],[-.84,1.86,-.12]),cruza:po([.10,1.22,-.34],.44,.14,-.28,M,undefined,[-.50,1.30,.40],[-.42,.62,-.05],0,-.10),vence:po([0,1.08,-.22],.02,.0,-.10,M,[-.42,2.20,.02]),fila:po([0,1.05,-.16],.40,.18,-.26,M,undefined,[.34,.10,.02],[-P_[0],P_[1],P_[2]]),solto:po([0,1.0,0],.2,.1,0,[.7,1.5,.3],[-.7,1.7,.1],[.35,.3,.3],[-.3,.35,-.3])};
  const TRUQUE={super:'Super-homem',livre:'Sem as mãos',cruza:'Cancã'};
  // escolhe e suaviza a pose do momento; k = piloto, t = segundos
  function pose(k,dt,t){const a=k.pose||(k.pose=POSE.fila.slice()),vv=Math.abs(k.v);let b=k.cai>0?POSE.solto:k.ven?POSE.vence:k.ar?(k.tq?POSE[k.tq]:k.gira||k.rot>.6?POSE.encolhe:POSE.pe):k.emp>0?POSE.empina:k.parado?POSE.fila:k.agit>.25||k.turbo>0?POSE.ataca:k.dr||Math.abs(k.st)>.35?POSE.senta:POSE.ataca;const o=b.slice();
    if(k.cai<=0&&!k.ar&&!k.parado){const s=k.st;// dentro da curva o corpo fica mais em pé que a moto e a perna de dentro sai
      o[0]+=s*.05;o[5]+=-s*.20;o[4]+=-s*.16;o[8]-=s*.30;const q=k.dr?1:Math.max(0,Math.abs(s)-.45)*1.3;if(q>0&&vv>10){const d=s>0?-1:1,i=d>0?15:18,u=Math.min(1,q);o[i]+=(d*.50-o[i])*u;o[i+1]+=(.30-o[i+1])*u;o[i+2]+=(.44-o[i+2])*u}
      if(k.chu>0){const i=k.chd>0?15:18,u=Math.sin(Math.min(1,k.chu/.42)*3.14);o[i]+=(k.chd*1.02-o[i])*u;o[i+1]+=(.92-o[i+1])*u;o[i+2]+=(.05-o[i+2])*u;o[5]+=k.chd*.18*u}
      o[1]+=Math.sin(t*21+k.c)*.006*Math.min(1,vv/30)}
    if(k.cai>0){const w=t*9+k.c;o[9]+=Math.sin(w)*.3;o[10]+=Math.cos(w*.9)*.35;o[12]-=Math.sin(w*1.1)*.3;o[13]+=Math.sin(w*.8)*.35;o[17]+=Math.sin(w)*.3;o[20]-=Math.sin(w)*.3}
    if(k.ven)o[13]+=Math.sin(t*8)*.10;if(k.tq==='super')o[2]-=.03*Math.sin(t*6);if(k.tq==='livre'){o[10]+=Math.sin(t*9)*.05;o[13]-=Math.sin(t*9)*.05}
    // o corpo sente a pancada do pouso e a subida da rampa
    const s=k.cai>0?0:Math.max(-.14,Math.min(.10,(k.sus||0)*.9));o[1]+=s;o[3]-=s*1.3;
    const f=1-Math.exp(-dt*(k.tq?11:k.chu>0?26:k.cai>0?7:12));for(let i=0;i<21;i++)a[i]+=(o[i]-a[i])*f;return a}
  return{formas,moto,pose,POSE,TRUQUE,EIXO,PIV,TRA,RF,RT,GUI,PED,FIG,E:1.5}})();
