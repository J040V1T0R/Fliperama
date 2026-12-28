// Fera: corpo inteiro por baixo, armadura em peças presas aos ossos e movimentos gravados de gente de verdade.
const LFERA=async(U,B)=>{
  const{T,clamp}=U,V3=B.V3,url='lreal/feramov.bin';
  const cache=LFERA.c||(LFERA.c=(async()=>{const r=await fetch(url);if(!r.ok)throw Error('feramov '+r.status);const b=await r.arrayBuffer(),n=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));return{h,d:new Int16Array(b,4+n)}})().catch(e=>{LFERA.c=null;throw e}));
  const mv=await cache,md=await B.modelo('feracorpo'),I=md.h.fera,NO=I.nomes,PA=I.pai,NB=NO.length,J=I.j.map(j=>V3(...j)),OS=mv.h.os,NO_=OS.length,PASSO=NO_*4+3,EH=4.72/1061/8,CL={};for(const c of mv.h.c)CL[c.n]=c;
  const ID={};NO.forEach((n,i)=>ID[n]=i);const pos={};OS.forEach((o,i)=>pos[o]=i);
  const PERNA=OS.map((o,i)=>/^(quadril|coxa|canela|pe[LR]|ponta)/.test(NO[o])?i:-1).filter(i=>i>=0);
  const PT={};for(const k in I.pt)PT[k]=V3(...I.pt[k]);const DEDO=Object.entries(I.dedo).map(([b,a])=>({b:+b,ax:V3(a[0],a[1],a[2]),k:a[3]}));
  const M=[...Array(NB)].map(()=>new T.Matrix4()),Qg=[...Array(NB)].map(()=>new T.Quaternion()),X=[...Array(NB)].map(V3);
  const qa=new T.Quaternion(),qb=new T.Quaternion(),qc=new T.Quaternion(),e1=new T.Euler(),v1=V3(),v2=V3(),v3=V3(),v4=V3(),UM=V3(1,1,1),m1=new T.Matrix4();
  const amostra=(c,f,q,h,so)=>{const n=c.f,a=c.laco?((Math.floor(f)%n)+n)%n:clamp(Math.floor(f),0,n-1),b=c.laco?(a+1)%n:Math.min(n-1,a+1),w=clamp(f-Math.floor(f),0,1),D=mv.d,oa=c.o+a*PASSO,ob=c.o+b*PASSO,l=so||null,N=l?l.length:NO_;
    for(let j=0;j<N;j++){const i=(l?l[j]:j)*4;let s=0;for(let k=0;k<4;k++)s+=D[oa+i+k]*D[ob+i+k];s=s<0?-1:1;let m=0;for(let k=0;k<4;k++){const x=D[oa+i+k]*(1-w)+D[ob+i+k]*w*s;q[i+k]=x;m+=x*x}m=1/Math.sqrt(m||1);for(let k=0;k<4;k++)q[i+k]*=m}
    if(h)for(let k=0;k<3;k++)h[k]=(D[oa+NO_*4+k]*(1-w)+D[ob+NO_*4+k]*w)*EH};
  // que gravação cada golpe usa, e quanto a mão fecha
  const G={s0:'jab',s1:'direto',s2:'gancho',s3:'upper',ch:'frontal',c2:'lateral',jo:'joelho',cot:'cruza',ba:'corpo',tor:'giro',av:'corpo',vo:'voadora',a0:'jab',a1:'direto',a2:'esmaga',ac:'voadora',ar:'voadora',ra:'rasteira',la:'sobe',bt:'pesado',ag:'segura',th:'esmaga',gp:'esmaga',e0:'esmaga',e1:'direto',e2:'giro',e3:'esmaga',e4:'esmaga',e5:'urro',e6:'esmaga',pv:'urro',es:'bloq'};
  const SOCO=new Set(['jab','direto','gancho','upper','cruza','corpo','sobe','pesado']),CHUTE=new Set(['frontal','lateral','joelho','giro','voadora','rasteira']);
  const EST=new Map(),tq=new Float32Array(NO_*4),th=[0,0,0],nova=()=>({n:'',q:new Float32Array(NO_*4),h:[0,0,0],q0:new Float32Array(NO_*4),h0:[0,0,0],w:1,wt:.1,ya:1,mao:.6,boca:0,cab:0,gy:1,inc:0,fa:0,fi:Math.random()*20,s:{},ini:0});
  const giraB=(b,q)=>{const p=PA[b];Qg[b].copy(Qg[p]).multiply(q);X[b].copy(J[b]).sub(J[p]).applyQuaternion(Qg[p]).add(X[p])};
  const PISO=[['pe',0,-.33,-.12,.02],['ponta',0,-.17,.05,.02],['ponta',0,-.17,.22,.02],['pe',0,0,0,.12],['canela',0,0,0,.26],['mao',0,0,0,.12],['ante',0,0,0,.16]].flatMap(([n,...r])=>['L','R'].map(s=>[ID[n+s],...r])).concat([[ID.quadril,0,0,-.05,.5],[ID.peito,0,0,0,.52],[ID.cabeca,0,.1,0,.27]]);
  // tiras e tranças: cada pedaço é um pêndulo que esbarra no corpo
  const SOLTO=Object.keys(PT).map(Number),CAPS=[['coxaL','canelaL',.40],['coxaR','canelaR',.40],['canelaL','peL',.30],['canelaR','peR',.30]].map(([a,b,r])=>[ID[a],ID[b],r]),COSTAS=[[ID.peito,V3(0,.1,.02),.50],[ID.pescoco,V3(0,.06,-.02),.36],[ID.clavL,V3(.3,-.05,-.05),.33],[ID.clavR,V3(-.3,-.05,-.05),.33]];
  const esbarra=(p,a,b,r)=>{v3.subVectors(b,a);const t=clamp(v4.subVectors(p,a).dot(v3)/v3.lengthSq(),0,1);v3.multiplyScalar(t).add(a);v4.subVectors(p,v3);const d=v4.length();if(d<r&&d>1e-4)p.addScaledVector(v4,(r-d)/d)};
  function soltos(st,dt,vb){const n=Math.max(1,Math.min(3,Math.ceil(dt/.012))),h=Math.min(dt,.05)/n;for(const b of SOLTO){const p=PA[b],tr=NO[b][1]==='q',lado=NO[b][0]==='l';let s=st.s[b];v1.copy(J[b]).sub(J[p]).applyQuaternion(Qg[p]).add(X[p]);X[b].copy(v1);const L=v2.copy(PT[b]).sub(J[b]).length();v2.applyQuaternion(Qg[p]);
      if(!s||s.p.distanceTo(v1)>L*3+1)s=st.s[b]={p:v1.clone().add(v2),v:V3()};
      const alvo=v2.clone().add(v1),k=tr?20:lado?70:46;for(let i=0;i<n;i++){s.v.x+=(alvo.x-s.p.x)*k*h;s.v.y+=(alvo.y-s.p.y)*k*h-(tr?36:20)*h;s.v.z+=(alvo.z-s.p.z)*k*h;{const z=Math.exp(-(tr?6:8)*h);s.v.x=vb+(s.v.x-vb)*z;s.v.y*=z;s.v.z*=z}const a=s.p.clone();s.p.addScaledVector(s.v,h);
        for(let q=0;q<2;q++){if(tr)for(const c of COSTAS){v3.copy(c[1]).applyQuaternion(Qg[c[0]]).add(X[c[0]]);v4.subVectors(s.p,v3);const d=v4.length();if(d<c[2]&&d>1e-4)s.p.addScaledVector(v4,(c[2]-d)/d)}else for(const c of CAPS)esbarra(s.p,X[c[0]],X[c[1]],c[2]);
          if(s.p.y<.04)s.p.y=.04;v3.subVectors(s.p,v1).setLength(L);const co=v3.dot(v2)/(L*L),li=tr?.3:.42;if(co<li){v4.copy(v3).addScaledVector(v2,-co).setLength(L*Math.sqrt(1-li*li));v3.copy(v2).multiplyScalar(li).add(v4)}s.p.addVectors(v1,v3)}
        s.v.subVectors(s.p,a).multiplyScalar(1/h);const w=s.v.length();if(w>14)s.v.multiplyScalar(14/w)}
      v3.copy(PT[b]).sub(J[b]).applyQuaternion(Qg[p]).normalize();v4.subVectors(s.p,v1).normalize();Qg[b].copy(qa.setFromUnitVectors(v3,v4)).multiply(Qg[p])}}
  function passo(k,t,dt,cx,MV){
    let st=EST.get(k);if(!st){st=nova();EST.set(k,st)}st.vivo=true;const m=k.mv&&MV[k.mv];let n='guarda',f=0,mis=.14,mao=.62,boca=.03+Math.sin(t*1.9)*.03,cab=-.24,inc=0,al=1.12,topo=false;
    const anda=!k.air&&Math.abs(k.vx)>1.5&&!m&&!k.blk;
    if(k.pega){n=k.t<.12?'segura':'ergue';mis=.12;mao=.8;boca=.12}
    else if(k.preso){n='preso';mis=.1;mao=.2}
    else if(k.dead||k.cai>.42){if(k.air){n='voa';mis=.1;inc=k.vy>0?-.7:-1.25;mao=.2}else{n='deitado';mis=.16;mao=.35}al=1.45}
    else if(k.cai>0){n='levanta';f=30+(1-k.cai/.42)*68;mis=.1;al=1.3;mao=.4}
    else if(k.win){n='urro';f=.5+.5*Math.sin(t*2.6);mis=.3;mao=-.1;boca=.2+.05*Math.sin(t*17);al=.7}
    else if(cx.cine&&cx.cine.k===k){n='urro';f=.5+.5*Math.sin(t*9);mis=.12;mao=-.15;boca=.24+.04*Math.sin(t*40)}
    else if(k.stun>0){if(k.air){n='voa';mis=.08;inc=k.vy>3?-.45:-1.0}else{n={hb:'hbaixo',hl:'hbaixo',hh:'hlado'}[k.rh]||'hcima';mis=.05;if(k.stun>.75){n='grog';mis=.2;cab=.1+Math.sin(t*5)*.12}}mao=.2;boca=.16;al=1.05}
    else if(m){n=G[k.mv]||'direto';const c=CL[n],[a,b,d]=m;let u;const s=Math.max(.03,a);
      if(c.chave){if(n==='esmaga')f=k.mv==='gp'?(k.air?0:1.6):k.t<a*.62?0:k.t<b?1+(k.t-a)/(b-a)*.6:1.8;else if(n==='urro')f=.5+.5*Math.sin(t*10);mis=n==='esmaga'?(k.t<a*.62?Math.max(.05,a*.5):.09):.1}
      else if(n==='giro'){f=c.h*Math.min(1,k.t/s)*(k.t<s?1:1)+(k.t>s?(k.t-s)/(d-s)*(c.f-1-c.h):0);mis=.05}
      else{if(k.t<s){u=k.t/s;f=c.h*(.35+.65*u*u)}else if(k.t<b)f=c.h+(k.t-s)/(b-s)*Math.min(2,c.f-1-c.h);else f=c.h+2+(k.t-b)/Math.max(.05,d-b)*(c.f-3-c.h);mis=Math.min(.07,s*.8)}
      if(SOCO.has(n)){mao=1;al=1.36}else if(CHUTE.has(n)){al=1.38;mao=.75}else al=1.25;if(n==='esmaga'||n==='urro')mao=-.15;boca=k.mv[0]==='e'||n==='urro'?.26+.03*Math.sin(t*38):k.t<b?.15:.05;cab=-.12;if(k.mv==='es'){mis=.06;al=1}}
    else if(k.arma==='obj'){n='ergue';mao=.5}
    else if(k.blk){n='bloq';mis=.07;mao=1;cab=.02}
    else if(k.air){n='pulo';f=k.vy>0?6+Math.min(5,2):9;mis=.12;boca=.12}
    else if(anda){n='anda';const v=k.vx*k.d;st.fa+=dt*30*clamp(v/5.2,-1.5,1.75);f=st.fa;cab=-.32;boca=.06}
    else{st.fi+=dt*30*.82;f=st.fi}
    if(k.stun<=0&&k.arma==='obj'&&anda){st.fa+=dt*30;topo=true}
    const chave=n+(m?k.mv+(n==='esmaga'?(f>=1?1:0):''):'');
    if(chave!==st.n||m&&k.t<st.kt){st.q0.set(st.q);for(let i=0;i<3;i++)st.h0[i]=st.h[i];st.w=st.ini?0:1;st.wt=mis;st.n=chave;st.ini=1}st.kt=m?k.t:0;
    const c=CL[n];amostra(c,f,tq,th);if(c.pern||topo||(m&&k.air&&!CHUTE.has(n))){const q2=k.air?CL.pulo:topo?CL.anda:CL.guarda,h2=[0,0,0];amostra(q2,k.air?9:topo?st.fa:st.fi,tq,h2,PERNA);if(!k.air)th[1]=h2[1]}
    st.w=Math.min(1,st.w+dt/st.wt);const w=1-Math.pow(1-st.w,2.2);
    for(let i=0;i<NO_*4;i+=4){let s=0,mm=0;for(let j=0;j<4;j++)s+=st.q0[i+j]*tq[i+j];s=s<0?-1:1;for(let j=0;j<4;j++){const x=st.q0[i+j]*(1-w)+tq[i+j]*w*s;st.q[i+j]=x;mm+=x*x}mm=1/Math.sqrt(mm||1);for(let j=0;j<4;j++)st.q[i+j]*=mm}
    for(let i=0;i<3;i++)st.h[i]=st.h0[i]*(1-w)+th[i]*w;
    const r=v=>Math.min(1,dt*v);st.mao+=(mao-st.mao)*r(22);st.boca+=(boca-st.boca)*r(16);st.cab+=(cab-st.cab)*r(10);st.inc+=(inc-st.inc)*r(12);st.ya+=(al-st.ya)*r(m?26:9);
    // corpo no mundo
    const yaw=k.mv==='es'?k.m.g.rotation.y:k.win?k.m.g.rotation.y:(k.mr||0)*st.ya,res=Math.sin(t*2.1+k.c);
    qa.setFromEuler(e1.set(0,yaw,0));qb.setFromEuler(e1.set(st.inc,0,0));qa.multiply(qb);v1.set(st.h[0],0,st.h[2]).applyQuaternion(qa);X[0].set(k.x+(k.tm||0)+v1.x*.8,k.y+J[0].y+st.h[1],v1.z*.5);qc.fromArray(st.q,pos[0]*4);Qg[0].copy(qa).multiply(qc);
    // o rosto vira um pouco para quem assiste
    const vira=k.win||k.dead?0:clamp(k.mr||0,-1,1)*.42;
    for(let b=1;b<45;b++){const i=pos[b];if(i!==undefined){qc.fromArray(st.q,i*4);
        if(b===ID.torax)qc.multiply(qb.setFromEuler(e1.set(res*.018,0,0)));else if(b===ID.pescoco)qc.multiply(qb.setFromEuler(e1.set(st.cab*.45,-vira*.45,0)));else if(b===ID.cabeca)qc.multiply(qb.setFromEuler(e1.set(st.cab*.55,-vira*.55,0)))}
      else if(b===ID.mandibula)qc.setFromEuler(e1.set(st.boca,0,0));else qc.set(0,0,0,1);giraB(b,qc)}
    for(const d of DEDO){const p=PA[d.b];qc.setFromAxisAngle(d.ax,d.k*st.mao+(st.mao<.9?Math.sin(t*2.3+d.b)*.05:0));giraB(d.b,qc)}
    // encosta no chão o ponto mais baixo
    let mi=1e9;for(const[b,x,y,z,r_]of PISO){v1.set(x,y,z).applyQuaternion(Qg[b]).add(X[b]);mi=Math.min(mi,v1.y-r_)}const ch=k.air&&!k.dead&&!k.preso?0:1;st.gy+=(ch-st.gy)*Math.min(1,dt*(ch?18:9));const sob=k.preso?0:(k.y-mi)*st.gy;for(let b=0;b<45;b++)X[b].y+=sob;
    soltos(st,dt,clamp(k.vx||0,-9,9)*.8);
    const cb=typeof GENTE==='undefined'?1:GENTE.cab||1;
    for(let b=0;b<NB;b++){v1.copy(J[b]).applyQuaternion(Qg[b]);M[b].compose(v2.subVectors(X[b],v1),Qg[b],UM);if(cb!==1&&(b===ID.cabeca||b===ID.mandibula||NO[b][1]==='q')){const c=J[ID.cabeca];M[b].multiply(m1.makeTranslation(c.x,c.y,c.z)).multiply(new T.Matrix4().makeScale(cb,cb,cb)).multiply(new T.Matrix4().makeTranslation(-c.x,-c.y,-c.z))}}
    const p=(b,f_,v)=>v.copy(J[f_]).sub(J[b]).applyQuaternion(Qg[b]).add(X[b]);if(!k.tp)k.tp=[V3(),V3(),V3(),V3()];p(ID.maoR,ID.d31R,k.tp[0]);p(ID.maoL,ID.d31L,k.tp[1]);p(ID.peR,ID.pontaR,k.tp[2]);p(ID.peL,ID.pontaL,k.tp[3]);return st}
  return{passo,M,J,ID,X,NB,limpa(){for(const[k,s]of EST){if(!s.vivo)EST.delete(k);s.vivo=false}}}};
