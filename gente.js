// Bonecos de desenho animado articulados: rosto, cabelo, roupa e extras
const GENTE=X=>{
  const{T,VM,mg,rb,ball,cyl,egg,limb,out,glow}=X,box=(a,b,c)=>new T.BoxGeometry(a,b,c),H=Math.PI/2,cone=(r,h,s=10)=>new T.ConeGeometry(r,h,s),tor=(a,b,arc=6.283)=>new T.TorusGeometry(a,b,8,20,arc);
  const touca=(r,a=1.6)=>new T.SphereGeometry(r,18,10,0,6.283,0,a);
  const CAB={ // cabelos e chapéus; c = cor
    curto:c=>[[touca(.56,1.35),c,0,.43,-.05],[egg(.34,.13,.2),c,0,.82,.3]],
    espeto:c=>[[touca(.55,1.4),c,0,.42,-.05],...[[-.32,.85,.1,.5],[0,1,.12,0],[.32,.85,.1,-.5],[-.2,.85,-.28,.35],[.22,.85,-.28,-.35],[0,.8,.4,0]].map(([x,y,z,r],i)=>[cone(.2,.55,8),c,x,y,z,i===5?.9:z<0?-.5:.15,0,r])],
    rabo:c=>[[touca(.57,1.5),c,0,.42,-.05],[egg(.36,.14,.18),c,.08,.76,.36,0,0,-.2],[ball(.17),0xe23b6e,0,.72,-.52],[egg(.2,.5,.2),c,0,.35,-.75,.35,0,0],[egg(.13,.3,.13),c,0,-.1,-.88,.1,0,0]],
    careca:()=>[],
    moicano:c=>[-.4,-.2,0,.2,.38].map((z,i)=>[cone(.15,.5,8),c,0,.95-Math.abs(z)*.35,z*.9,z*1.1,0,0]),
    black:c=>[[egg(.78,.66,.7),c,0,.72,-.14],[tor(.54,.06),0xffffff,0,.62,-.02,H+.12,0,0]],
    bone:c=>[[touca(.57,1.45),c,0,.44,-.03],[egg(.36,.05,.34),c,0,.6,.56,.12,0,0],[ball(.07),0xffffff,0,1,-.03]],
    capacete:c=>[[touca(.64,1.6),c,0,.42,-.02],[tor(.62,.06),0x222831,0,.42,-.02,H,0,0]],
    palha:c=>[[cyl(.95,.95,.07,20),c,0,.68,-.02],[cyl(.42,.55,.42),c,0,.9,-.02],[cyl(.56,.56,.12),0xb23a2a,0,.76,-.02]]};
  // o personagem que a pessoa montou entra por cima da roupa do jogo; sem personagem, fica o boneco do jogo
  const meu=(p,o,m)=>p?.av?AVA.veste(X,p.av,o,m):o;
  // geometria de cada parte do corpo
  function partes(o){
    o={pele:0xf0b48a,cabelo:0x3a2418,cab:'curto',blusa:0x3b7be0,calca:0x2e3a55,sapato:0x22242c,luva:null,manga:1,w:1,olho:0x20232c,...o};const{w,pele:s,blusa:b,calca:p}=o,hand=o.luva??s;
    const tronco=[[rb(1.12*w,1.25,.78*(.6+w*.4),.33),b,0,.72,0],[rb(.96*w,.5,.7*(.6+w*.4),.2),p,0,.06,0],[cyl(.2,.23,.3),s,0,1.42,0],...(o.cinto?[[rb(1.0*w,.16,.76*(.6+w*.4),.07),o.cinto,0,.26,0]]:[]),...(o.tr||[])];
    const e=o.morto,cabeca=o.cara?[[egg(.53,.56,.51),s,0,.38,0],...o.cara,...(CAB[o.cab]?.(o.cabelo)||[]),...(o.hd||[])]:[[egg(.53,.56,.51),s,0,.38,0],...[-1,1].flatMap(d=>[[egg(.09,.14,.1),s,d*.53,.36,-.02],...(o.mascara?[]:[]),[egg(.15,e&&d>0?.13:.18,.07),e?0xf7f2b8:0xffffff,d*.2,.43,.44],[ball(e?.045:.075,10,8),e?glow(0xff3a20):o.olho,d*.18,.42,e?.51:.49],[rb(.25,.07,.08,.03),o.sobr??o.cabelo,d*.21,.67,.46,0,0,d*(e?.0:-.22)]]),
      [egg(.075,.085,.09),s,0,.3,.52],[e?egg(.17,.1,.05):rb(.2,.05,.05,.02),e?0x3a1016:0x7a2f2a,0,.12,.47],...(CAB[o.cab]?.(o.cabelo)||[]),...(o.hd||[])];
    const mk=(L)=>mg(L);
    return{tronco:mk(tronco),cabeca:mk(cabeca),
      bracoA:mk([[limb(.23,.19,.5),o.manga>0?b:s],...(o.ba||[])]),bracoB:mk([[limb(.18,.15,.42),o.manga>1?b:s],[o.luvona?egg(.31,.34,.33):egg(.2,.22,.2),hand,0,-.64,.02],...(o.luvona?[[ball(.13),hand,.2,-.56,.2],[cyl(.2,.2,.14),0xffffff,0,-.38,0]]:[[ball(.08),hand,.13,-.58,.12]]),...(o.bb||[])]),
      pernaA:mk([[limb(.27,.22,.62),p],...(o.pa||[])]),pernaB:mk([[limb(.22,.17,.52),o.bermuda?s:p],[egg(.21,.17,.36),o.sapato,0,-.68,.12],[rb(.4,.09,.7,.04),o.sola??0xf2f2ee,0,-.8,.12],...(o.pb||[])])};
  }
  // monta com juntas: j = [braço D, cotovelo D, braço E, cotovelo E, perna D, joelho D, perna E, joelho E]
  function boneco(o,linha=true){
    const P=partes(o),w=o.w||1,g=new T.Group(),b=new T.Group(),t=new T.Group(),M=(q,p,x=0,y=0,z=0)=>{const j=new T.Group(),m=new T.Mesh(q,VM);j.position.set(x,y,z);if(linha)linha===true?out(m):out(m,linha);j.add(m);p.add(j);return j};
    b.position.y=1.52;b.add(t);g.add(b);M(P.tronco,t);const hd=M(P.cabeca,t,0,1.5,0);hd.scale.setScalar(GENTE.cab||1);
    const arm=x=>{const a=M(P.bracoA,t,x*w,1.14,0);return[a,M(P.bracoB,a,0,-.58,0)]},leg=x=>{const a=M(P.pernaA,b,x*w,-.02,0);return[a,M(P.pernaB,a,0,-.72,0)]};
    return{g,b,t,hd,j:[...arm(-.7),...arm(.7),...leg(-.28),...leg(.28)],livre:()=>Object.values(P).forEach(q=>q.dispose())}}
  // armas de fogo, com o cano para -z
  const esc=0x2b2f3a,mad=0x9a5a2e,aco=0x8b95a5;
  const luv=0x6b4c32,tan=0xc09a5e,cz=0x6e7787,cinza=0x4a505e,tubo=(a,b,r1,r2)=>{const A=new T.Vector3(...a),d=new T.Vector3(...b).sub(A),l=d.length(),q=limb(r1,r2,l);q.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,-1,0),d.normalize())));q.translate(...a);return q};
  const ARMA={pistola:[[rb(.2,.24,.85,.06),esc,0,.05,-.25],[rb(.21,.1,.8,.04),cz,0,.14,-.25],...[0,1,2,3].map(i=>[rb(.225,.12,.03,.01),esc,0,.13,.02+i*.05]),[rb(.17,.45,.24,.07),mad,0,-.22,.05,.25,0,0],[tor(.09,.022),esc,0,-.12,-.16,0,H,0],[cyl(.05,.05,.1),aco,0,.07,-.71,H,0,0],[box(.05,.07,.06),glow(0xffc531),0,.22,-.6]],
    magnum:[[cyl(.085,.085,.95),aco,0,.16,-.62,H,0,0],[rb(.1,.1,.9,.04),cz,0,.24,-.6],[rb(.1,.11,.72,.04),cz,0,.03,-.55],[cyl(.05,.05,.03),0x15171f,0,.16,-1.1,H,0,0],[box(.04,.12,.14),0xe8532c,0,.32,-1],
      [cyl(.2,.2,.36),aco,0,.09,-.05,H,0,0],...[0,1,2,3,4,5].map(i=>[limb(.045,.045,.22),cz,Math.cos(i*1.047+.5)*.19,.09+Math.sin(i*1.047+.5)*.19,.02,H,0,0]),[rb(.14,.1,.62,.04),cz,0,.29,.02],[rb(.16,.42,.2,.06),cz,0,.06,.24],[rb(.07,.2,.1,.03),cinza,0,.33,.36,.6,0,0],[tor(.1,.025),cz,0,-.12,-.02,0,H,0],[rb(.18,.52,.24,.09),0x8a4a28,0,-.27,.32,.4,0,0],[ball(.035),0xffc531,-.09,-.22,.3]],
    escopeta:[[cyl(.095,.095,1.65),cz,0,.13,-.95,H,0,0],[cyl(.11,.11,.1),cinza,0,.13,-1.74,H,0,0],[cyl(.06,.06,.02),0x15171f,0,.13,-1.8,H,0,0],[ball(.04),0xffc531,0,.26,-1.7],[cyl(.075,.075,1.3),cinza,0,-.06,-.8,H,0,0],[cyl(.15,.15,.62),0xb5652e,0,-.06,-.85,H,0,0],...[0,1,2,3,4].map(i=>[cyl(.165,.165,.05),0x8a4a22,0,-.06,-1.07+i*.11,H,0,0]),
      [rb(.24,.36,.72,.08),cz,0,.04,.05],[rb(.02,.12,.3,.01),cinza,-.12,.1,0],[tor(.09,.024),cinza,0,-.2,.12,0,H,0],[rb(.12,.08,.1,.03),cinza,0,.25,.3],[rb(.17,.3,.45,.09),0x9a5228,0,-.13,.52,.5,0,0],[rb(.18,.34,.6,.1),0xb5652e,0,-.24,.95,.12,0,0],[rb(.19,.36,.08,.03),cinza,0,-.28,1.25,.12,0,0]],
    smg:[[rb(.22,.3,.8,.07),0x3a6ea8,0,.05,-.2],[rb(.12,.08,.7,.03),esc,0,.23,-.2],[cyl(.06,.06,.4),esc,0,.08,-.78,H,0,0],[rb(.14,.6,.2,.05),esc,0,-.35,-.2,.1,0,0],[rb(.16,.4,.2,.06),esc,0,-.22,.15,.3,0,0],[box(.06,.12,.06),glow(0x5bffb0),0,.31,-.4]],
    fuzil:[[rb(.2,.26,.8,.06),tan,0,.03,-.05],[rb(.13,.09,1.2,.03),esc,0,.2,-.35],...[...Array(9)].map((_,i)=>[rb(.15,.05,.06,.01),cinza,0,.26,-.9+i*.13]),[rb(.23,.25,.7,.07),tan,0,.07,-.78],...[0,1,2,3].map(i=>[rb(.245,.09,.09,.03),0x8a6a3a,0,.07,-1.04+i*.17]),[cyl(.045,.045,.5),esc,0,.09,-1.3,H,0,0],[cyl(.07,.07,.2),cinza,0,.09,-1.55,H,0,0],[rb(.05,.2,.05,.02),esc,0,.28,-1.12],
      [rb(.15,.42,.26,.05),cinza,0,-.25,-.22,-.12,0,0],[rb(.15,.32,.25,.05),cinza,0,-.55,-.29,-.32,0,0],[rb(.155,.04,.2,.01),0x3f8ae0,0,-.36,-.24,-.2,0,0],[tor(.09,.024),esc,0,-.14,.08,0,H,0],[rb(.16,.4,.2,.06),esc,0,-.24,.25,.35,0,0],[cyl(.07,.07,.5),cinza,0,.05,.55,H,0,0],[rb(.18,.34,.45,.07),tan,0,-.02,.82],[rb(.19,.36,.07,.03),esc,0,-.02,1.06],
      [rb(.2,.09,.4,.03),esc,0,.3,-.18],[rb(.05,.3,.34,.02),cinza,-.12,.45,-.18],[rb(.05,.3,.34,.02),cinza,.12,.45,-.18],[rb(.28,.07,.36,.03),cinza,0,.6,-.18],[ball(.028),glow(0xff3a20),0,.45,-.3],[box(.2,.22,.01),0xd08a80,0,.45,-.36]],
    mini:[...[0,1,2,3,4,5].map(i=>[cyl(.05,.05,1.3),aco,Math.cos(i*1.047)*.13,Math.sin(i*1.047)*.13,-.9,H,0,0]),[cyl(.2,.2,.12),esc,0,0,-1.3,H,0,0],[rb(.45,.45,.7,.12),0xd8902a,0,0,-.05],[rb(.3,.4,.3,.08),esc,-.35,-.15,0],[rb(.1,.12,.5,.04),esc,0,.32,0]],
    lanca:[[cyl(.2,.2,1.5),0x5a7a42,0,.08,-.5,H,0,0],[cyl(.26,.2,.25),esc,0,.08,-1.3,H,0,0],[cyl(.24,.24,.12),esc,0,.08,.2,H,0,0],[rb(.16,.4,.2,.06),mad,0,-.25,.05,.25,0,0],[ball(.16),glow(0xff7a30),0,.08,-1.32]],
    fogo:[[rb(.32,.34,.7,.14),0xf0ac2e,0,.08,.05],[rb(.33,.08,.72,.03),0xc97f1c,0,-.02,.05],[rb(.04,.14,.3,.02),esc,-.16,.14,.02],[rb(.03,.09,.11,.01),glow(0x5bff8a),-.175,.14,-.04],[rb(.03,.09,.11,.01),glow(0x4fb8ff),-.175,.14,.09],[cyl(.09,.09,.8),aco,0,.1,-.65,H,0,0],[cyl(.13,.13,.1),cz,0,.1,-.42,H,0,0],[cyl(.13,.13,.1),cz,0,.1,-.72,H,0,0],[cyl(.16,.13,.38),0xa8623a,0,.1,-1.15,H,0,0],...[0,1,2,3,4,5].flatMap(i=>[ball(.03,6,5)].map(b=>[b,glow(0xffa030),Math.cos(i*1.047)*.145,.1+Math.sin(i*1.047)*.145,-1.12])),[cyl(.03,.03,1),0x8a5a3a,-.05,-.1,-.75,H,0,0],[new T.ConeGeometry(.06,.18,8),glow(0xffb02e),-.05,-.03,-1.3,0,0,0],
      [cyl(.17,.17,.5),0xe0402e,0,-.42,-.2],[ball(.17),0xe0402e,0,-.17,-.2],[cyl(.175,.175,.1),0xffd23a,0,-.42,-.2],[tor(.12,.03),0xe0402e,0,.36,.1,H,0,0],[cyl(.03,.03,.14),cinza,0,.29,.1],[rb(.15,.4,.2,.06),esc,0,-.22,.35,.35,0,0],[tubo([0,.05,.4],[.35,-.45,1.2],.07,.07),0xd8412e]]};
  // mãos com luva sem dedos segurando a arma: d = punho, e = apoio da frente
  const PEGA={pistola:[[0,-.24,.07],[-.05,-.34,.02]],magnum:[[0,-.24,.3],[-.06,-.38,.24]],escopeta:[[0,-.14,.45],[0,-.1,-.85]],smg:[[0,-.22,.16],[0,-.12,-.42]],fuzil:[[0,-.24,.26],[0,-.02,-.8]],mini:[[.16,-.25,.2],[-.3,-.1,-.2]],lanca:[[0,-.26,.06],[0,-.1,-.6]],fogo:[[0,-.22,.36],[0,0,-.58]]};
  const mcache={},maos=(n,manga=0x4a6a9a,pele=0xf0b48a)=>{const id=n+manga+pele;if(mcache[id])return mcache[id];const[d,e]=PEGA[n],L=[],
      mao=([x,y,z],s,cot)=>{L.push([rb(.2,.27,.27,.1),luv,x+s*.1,y,z+.02],[tubo([x+s*.12,y-.06,z+.12],cot,.12,.15),luv]);const m=[0,1,2].map(i=>(i===0?x+s*.12:0)||0);
        for(let i=0;i<4;i++){const h=y+.11-i*.075;L.push([limb(.045,.043,.13),luv,x+s*.1,h,z-.1,0,0,-s*H*.9],[limb(.043,.04,.07),pele,x-s*.05,h+.01,z-.12,0,0,-s*H*.8])}
        L.push([limb(.05,.045,.13),luv,x+s*.07,y+.15,z+.02,-H*.8,0,0]);
        const a=new T.Vector3(x+s*.12,y-.06,z+.12),b=new T.Vector3(...cot),p=a.clone().lerp(b,.4),q=a.clone().lerp(b,1.9);L.push([tubo(p.toArray(),q.toArray(),.17,.25),manga],[tubo(a.clone().lerp(b,.34).toArray(),a.clone().lerp(b,.42).toArray(),.185,.185),0x4a3322])};
    mao(d,1,[d[0]+.3,d[1]-.42,d[2]+.5]);mao(e,-1,[e[0]-.42,e[1]-.42,e[2]+.5]);return mcache[id]=mg(L)};
  const cache={},arma=n=>cache[n]||(cache[n]=mg(ARMA[n]));
  return{meu,partes,boneco,arma,maos};
};
