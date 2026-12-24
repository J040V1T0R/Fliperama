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
  // geometria de cada parte do corpo
  function partes(o){
    o={pele:0xf0b48a,cabelo:0x3a2418,cab:'curto',blusa:0x3b7be0,calca:0x2e3a55,sapato:0x22242c,luva:null,manga:1,w:1,olho:0x20232c,...o};const{w,pele:s,blusa:b,calca:p}=o,hand=o.luva??s;
    const tronco=[[rb(1.12*w,1.25,.78*(.6+w*.4),.33),b,0,.72,0],[rb(.96*w,.5,.7*(.6+w*.4),.2),p,0,.06,0],[cyl(.2,.23,.3),s,0,1.42,0],...(o.cinto?[[rb(1.0*w,.16,.76*(.6+w*.4),.07),o.cinto,0,.26,0]]:[]),...(o.tr||[])];
    const e=o.morto,cabeca=[[egg(.53,.56,.51),s,0,.38,0],...[-1,1].flatMap(d=>[[egg(.09,.14,.1),s,d*.53,.36,-.02],...(o.mascara?[]:[]),[egg(.15,e&&d>0?.13:.18,.07),e?0xf7f2b8:0xffffff,d*.2,.43,.44],[ball(e?.045:.075,10,8),e?glow(0xff3a20):o.olho,d*.18,.42,e?.51:.49],[rb(.25,.07,.08,.03),o.sobr??o.cabelo,d*.21,.67,.46,0,0,d*(e?.0:-.22)]]),
      [egg(.075,.085,.09),s,0,.3,.52],[e?egg(.17,.1,.05):rb(.2,.05,.05,.02),e?0x3a1016:0x7a2f2a,0,.12,.47],...(CAB[o.cab]?.(o.cabelo)||[]),...(o.hd||[])];
    const mk=(L)=>mg(L);
    return{tronco:mk(tronco),cabeca:mk(cabeca),
      bracoA:mk([[limb(.23,.19,.5),o.manga>0?b:s],...(o.ba||[])]),bracoB:mk([[limb(.18,.15,.42),o.manga>1?b:s],[o.luvona?egg(.31,.34,.33):egg(.2,.22,.2),hand,0,-.64,.02],...(o.luvona?[[ball(.13),hand,.2,-.56,.2],[cyl(.2,.2,.14),0xffffff,0,-.38,0]]:[[ball(.08),hand,.13,-.58,.12]]),...(o.bb||[])]),
      pernaA:mk([[limb(.27,.22,.62),p]]),pernaB:mk([[limb(.22,.17,.52),o.bermuda?s:p],[egg(.21,.17,.36),o.sapato,0,-.68,.12],[rb(.4,.09,.7,.04),0xf2f2ee,0,-.8,.12]])};
  }
  // monta com juntas: j = [braço D, cotovelo D, braço E, cotovelo E, perna D, joelho D, perna E, joelho E]
  function boneco(o,linha=true){
    const P=partes(o),w=o.w||1,g=new T.Group(),b=new T.Group(),t=new T.Group(),M=(q,p,x=0,y=0,z=0)=>{const j=new T.Group(),m=new T.Mesh(q,VM);j.position.set(x,y,z);if(linha)linha===true?out(m):out(m,linha);j.add(m);p.add(j);return j};
    b.position.y=1.52;b.add(t);g.add(b);M(P.tronco,t);const hd=M(P.cabeca,t,0,1.5,0);hd.scale.setScalar(GENTE.cab||1);
    const arm=x=>{const a=M(P.bracoA,t,x*w,1.14,0);return[a,M(P.bracoB,a,0,-.58,0)]},leg=x=>{const a=M(P.pernaA,b,x*w,-.02,0);return[a,M(P.pernaB,a,0,-.72,0)]};
    return{g,b,t,hd,j:[...arm(-.7),...arm(.7),...leg(-.28),...leg(.28)],livre:()=>Object.values(P).forEach(q=>q.dispose())}}
  // armas de fogo, com o cano para -z
  const esc=0x2b2f3a,mad=0x9a5a2e,aco=0x8b95a5;
  const ARMA={pistola:[[rb(.2,.24,.85,.06),esc,0,.05,-.25],[rb(.17,.45,.24,.07),mad,0,-.22,.05,.25,0,0],[cyl(.05,.05,.1),aco,0,.07,-.71,H,0,0],[box(.05,.07,.06),glow(0xffc531),0,.2,-.6]],
    escopeta:[[cyl(.09,.09,1.5),esc,0,.1,-.7,H,0,0],[cyl(.07,.07,1.2),aco,0,-.07,-.55,H,0,0],[rb(.24,.24,.5,.08),mad,0,-.07,-.75],[rb(.2,.3,.5,.08),esc,0,0,.05],[rb(.18,.3,.6,.1),mad,0,-.12,.5,.2,0,0]],
    smg:[[rb(.22,.3,.8,.07),0x3a6ea8,0,.05,-.2],[cyl(.06,.06,.4),esc,0,.08,-.78,H,0,0],[rb(.14,.6,.2,.05),esc,0,-.35,-.2,.1,0,0],[rb(.16,.4,.2,.06),esc,0,-.22,.15,.3,0,0],[box(.06,.12,.06),glow(0x5bffb0),0,.26,-.4]],
    fuzil:[[rb(.2,.28,1.1,.07),0x4f6b3a,0,.05,-.25],[cyl(.05,.05,.7),esc,0,.09,-1.1,H,0,0],[rb(.24,.22,.5,.07),esc,0,.04,-.8],[rb(.14,.55,.24,.06),esc,0,-.32,-.25,-.25,0,0],[rb(.16,.38,.2,.06),mad,0,-.22,.15,.3,0,0],[rb(.16,.28,.55,.08),0x4f6b3a,0,-.02,.55],[cyl(.08,.08,.45),esc,0,.3,-.3,H,0,0],[cyl(.06,.06,.02),glow(0xff5030),0,.3,-.07,H,0,0]],
    mini:[...[0,1,2,3,4,5].map(i=>[cyl(.05,.05,1.3),aco,Math.cos(i*1.047)*.13,Math.sin(i*1.047)*.13,-.9,H,0,0]),[cyl(.2,.2,.12),esc,0,0,-1.3,H,0,0],[rb(.45,.45,.7,.12),0xd8902a,0,0,-.05],[rb(.3,.4,.3,.08),esc,-.35,-.15,0],[rb(.1,.12,.5,.04),esc,0,.32,0]],
    lanca:[[cyl(.2,.2,1.5),0x5a7a42,0,.08,-.5,H,0,0],[cyl(.26,.2,.25),esc,0,.08,-1.3,H,0,0],[cyl(.24,.24,.12),esc,0,.08,.2,H,0,0],[rb(.16,.4,.2,.06),mad,0,-.25,.05,.25,0,0],[ball(.16),glow(0xff7a30),0,.08,-1.32]]};
  const cache={},arma=n=>cache[n]||(cache[n]=mg(ARMA[n]));
  return{partes,boneco,arma};
};
