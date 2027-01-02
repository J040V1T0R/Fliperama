// Moto na lama: saltos, manobras, paredões, costelas, chutes e muito barro. U = recursos do fliperama
GAMES.moto=U=>{
  const ME=U.CAT.find(g=>g.id==='moto'),{$,T,R,VM,flat,mg,out,glow,sky,parts,rb,ball,cyl,egg,limb,spots,tex,clamp,rand,pick,sfx,COL,nameOf,leve}=U,H=Math.PI/2,TER=MOTOTERRA(U),C=MOTOCORPO,{N,W,P,D,DS,at,solo,alt,proj,CU,SAL,COS,moeda,YR,VAU,noGelo}=TER,E=C.E,G=26,TOTAL=6;
  let LAPS=3,FREE=false,karts=[],humans=[],clock=0,cd=0,endAt=0,clima=0,climaOn=false,lid=null,festa=0,tFim=0,real=null,RL=null,quer='desenho',aviso=null;
  const wr=a=>Math.atan2(Math.sin(a),Math.cos(a)),sst=TER.sst;
  const S=new T.Scene(),FXD=parts(S,700);const FX={emit:(x,y,z,o)=>real?real.emite(x,y,z,o):FXD.emit(x,y,z,o)};
  const coins=moeda.map(m=>{const[x,z]=at(m.i,m.l);let y=alt(x,z)+1.5;if(m.q){const q=m.q,[a,b]=at(q.i,0),sl=1.5*q.h/q.l*.88,v=37,t=m.d/v;y=alt(a,b)+Math.min(20,sl*v)*t-G/2*t*t+1.3}return{x,y,z,t:0,ar:!!m.q}});
  // arco de fogo no meio do salto gigante
  const gig=SAL.find(q=>q.t==='gigante'),arco=(()=>{const d=31,[x,z,h]=at(gig.i+d/DS,0),[a,b]=at(gig.i,0),t=d/37,vy=Math.min(20,1.5*gig.h/gig.l*.88*37);return{x,z,h,y:alt(a,b)+vy*t-G/2*t*t+1.2,r:5}})();
  // fardos e cones nas beiradas: bateu, voou
  const quebra=[];for(let i=4,k=0;i<N;i++){const c=Math.abs(CU[i]);if(c>.026&&i%2===0){const s=-Math.sign(CU[i]),[x,z,h]=at(i,-s*(W+1.1));if(!noGelo(x,z,3))quebra.push({t:'fardo',x0:x,z0:z,ry:h,i})}else if(i%19===0){const s=k++%2?1:-1;for(const o of[0,1]){const[x,z,h]=at(i+o,s*(W-.2));if(!noGelo(x,z,3)&&!SAL.some(q=>Math.abs(q.i-i)<4))quebra.push({t:'cone',x0:x,z0:z,ry:h,i})}}}
  const poeQ=q=>{q.x=q.x0;q.z=q.z0;q.y=alt(q.x0,q.z0);q.rx=q.rz=0;q.solto=0;q.vx=q.vy=q.vz=0};quebra.forEach(poeQ);

  /* ---------- pilotos ---------- */
  const TIPO=[{v:1,a:1.06,c:1.06,g:1.12},{v:1.035,a:.94,c:.97,g:.92},{v:.99,a:1.1,c:1,g:1}],BOT=['Rafa','Duda','Nina','Caio','Leo','Bia'];
  const mk=(c,name,p)=>({c,name,p,f:p?p.f%3:Math.floor(rand(0,3)),in:{s:0,b:0,m:0,d:0},x:0,z:0,Y:0,y:0,h:0,v:0,vy:0,st:0,i:0,lat:0,lap:0,rank:1,ar:false,tar:0,pit:0,om:0,gira:0,rot:0,tq:null,tqT:0,tqS:{},whip:0,emp:0,empT:0,dr:0,ch:0,turbo:0,sn:0,nt:0,cai:0,safe:0,chu:0,chd:1,chT:0,bal:0,lama:0,sus:0,susV:0,roll:0,yaw:0,pts:0,done:0,fora:0,par:0,msg:'',mt:0,sg:'',sgT:0,tl:rand(-4,4),tn:0,sk:rand(-.02,.02),ant:0,vel:0,cx:0,cz:0,cy:0,rf:0,rt:0,sf:0,str:0,yb:0,mb:new T.Matrix4(),mp:new T.Matrix4(),ven:false,parado:true,agit:0,best:0,coR:null,giro:0,spin:0,est:0});
  const tell=(k,t,m=1.5)=>{k.msg=t;k.mt=m},buzz=(k,f=0)=>{if(k.p){k.p.bf=f;k.p.bz++;k.bat=.4}},nitro=(k,q)=>{const a=k.nt;k.nt=Math.min(1,k.nt+q);if(a<1&&k.nt>=1&&k.p){tell(k,'Turbo cheio!');sfx(600,1500,.3,'triangle')}};
  function soltaNitro(k){if(k.nt<.999||k.cai>0||k.done)return;k.nt=0;k.sn=2.6;k.turbo=2.6;FX.emit(k.x,k.Y+1.2,k.z,{n:22,cor:0x5bd0ff,esp:9,vida:.5,tam:1});if(k.p){tell(k,'TURBO!');U.narra('kart.nitro',k);buzz(k,1);sfx(120,1200,.9,'sawtooth',.12);U.hiss(1.1,.2,2600)}}
  function suja(k,q){if(!k.p||k.cai>0)return;k.lama=Math.min(5,k.lama+q)}
  const v3=new T.Vector3(),q1=new T.Quaternion(),e1=new T.Euler(0,0,0,'YXZ'),s1=new T.Vector3(),m1=new T.Matrix4();

  function cai(k,t,src){
    if(k.cai>0||k.safe>0||k.done)return;k.cai=1.75;k.dr=0;k.ch=0;k.emp=0;k.gira=0;k.tq=null;k.turbo=k.sn=0;
    const s=Math.sin(k.h),c=Math.cos(k.h),v=k.v*.8;k.co={x:k.x,y:k.Y+1.5,z:k.z,vx:s*v+rand(-2,2),vy:Math.max(6,k.vy*.5+rand(6,9)),vz:c*v+rand(-2,2),rx:-k.pit,ry:k.h,rz:k.roll,wx:rand(4,9),wy:rand(-3,3),wz:rand(-5,5)};k.qw=[rand(-4,4),rand(-3,3)*1,Math.random()<.5?-1:1];
    FX.emit(k.x,k.Y+.5,k.z,{n:16,cor:0x6a3a1e,esp:7,v:[s*v*.3,5,c*v*.3],vida:.8,tam:.55,grav:17,lama:1});buzz(k,3);if(k.p){tell(k,t||'Caiu!',1.6);U.narra('moto.queda',k);sfx(300,50,.5,'sawtooth',.14);U.hiss(.35,.3,900);U.ohh?.(.5)}else if(src?.p)sfx(260,70,.3,'sawtooth',.08);if(src&&src!==k){nitro(src,.3);src.pts+=150;if(src.p){tell(src,'Derrubou '+k.name+'!');U.narra('moto.chute',src);U.torcida(.5,1.4)}}}
  function volta(k){const[x,z,h]=at(k.i,clamp(k.lat,-3.5,3.5));k.x=x;k.z=z;k.h=h;k.Y=solo(x,z);k.y=0;k.v=17;k.vy=0;k.ar=false;k.pit=k.roll=k.yaw=k.om=k.rot=0;k.safe=2.2;k.st=0;k.yb=k.Y;k.co=null;k.lama*=.4}

  /* ---------- rivais do computador ---------- */
  function ai(k,dt){k.tn-=dt;if(k.tn<0){k.tn=rand(1.4,3.6);k.tl=rand(-4.6,4.6)}
    const fr=7+Math.abs(k.v)*.14,cu=CU[((Math.round(k.i+fr*.8))%N+N)%N],alvo=clamp(k.tl*.55+Math.sign(cu)*-Math.min(3.4,Math.abs(cu)*90),-5.2,5.2),[tx,tz]=at(k.i+fr,alvo);let d=wr(Math.atan2(tx-k.x,tz-k.z)-k.h);
    const des=[.25,.55,.85][U.level],inn=k.in={s:clamp(-d*2.7,-1,1),b:false,m:false,d:false};
    if(k.ar){if(k.plano===undefined){const r=Math.random();k.plano=k.vy>11&&r<des*.75?(k.vy>15.5&&Math.random()<.35*des?2:1):k.vy>8&&r<.9?3:0;k.pq=pick(['super','livre','cruza'])}const t=k.tar,resta=pouso(k);
      if(k.plano===1||k.plano===2)inn.m=k.rot<(k.plano-.28)*6.283&&resta>.18;if(k.plano===3)inn.d=t>.12&&resta>.42;inn.s*=.3}
    else{k.plano=undefined;const a=Math.abs(k.st);inn.d=a>.55&&k.v>24&&Math.abs(CU[Math.round(k.i)%N])>.024;if(naCostela(k)>0&&Math.random()<.8)inn.m=true;if(k.nt>=1&&a<.25&&Math.random()<dt*.9)soltaNitro(k);
      if(k.chT<=0&&clock>9&&Math.random()<dt*[.08,.2,.4][U.level]&&vizinho(k))chuta(k)}}
  // quanto falta para tocar o chão
  const pouso=k=>{let y=k.Y,vy=k.vy,x=k.x,z=k.z;const s=Math.sin(k.h)*k.v*.06,c=Math.cos(k.h)*k.v*.06,g=grav();for(let t=0;t<2.6;t+=.06){vy-=g*.06;y+=vy*.06;x+=s;z+=c;if(y<=solo(x,z))return t}return 2.6},grav=()=>U.regra==='lua'?11:G;
  const naCostela=k=>{for(const[a,b]of COS)if(k.i>=a-1&&k.i<=b)return 1;return 0};
  const vizinho=k=>{let b=null,m=5.2;for(const q of karts)if(q!==k&&q.cai<=0&&q.safe<=0&&!q.done&&Math.abs(q.Y-k.Y)<2){const dx=q.x-k.x,dz=q.z-k.z,f=dx*Math.sin(k.h)+dz*Math.cos(k.h),l=dx*Math.cos(k.h)-dz*Math.sin(k.h);if(Math.abs(f)<3.4&&Math.abs(l)<m){m=Math.abs(l);b={q,l}}}return b};
  function chuta(k){const a=vizinho(k);if(!a)return false;k.chT=.9;k.chu=.42;k.chd=Math.sign(a.l)||1;const q=a.q;if(k.p)sfx(520,160,.12,'square',.08);
    setTimeout(()=>{if(q.cai>0||U.state!=='race')return;const e=k.chd,X=Math.cos(k.h)*e,Z=-Math.sin(k.h)*e;q.x+=X*.9;q.z+=Z*.9;q.emx=(q.emx||0)+X*9;q.emz=(q.emz||0)+Z*9;q.bal+=.55+(k.turbo>0?.5:0)+(q.emp>.2?.5:0);q.v*=.82;U.hiss(.08,.3,1400);sfx(150,60,.12,'sine',.25);buzz(q,1);FX.emit(q.x,q.Y+1.2,q.z,{n:8,cor:0xffd23a,esp:7,vida:.35,tam:.35,grav:12});if(q.bal>=1)cai(q,'Chute de '+k.name+'!',k);else{if(q.p)tell(q,'Levou um chute!');if(k.p)tell(k,'Chute!',.9);q.roll+=e*.5}},110);return true}

  /* ---------- pontos da manobra: conta quando pousa ---------- */
  function pousa(k,sl){const er=Math.abs(wr(k.pit-sl)),imp=k.vy-sl*k.v,t=k.tar;k.ar=false;k.susV-=clamp(-imp*.11,0,2.6);const n=Math.round(k.rot/6.2832),nomes=[];let p=0;
    if(er>1.15||k.tq&&k.tqT>.16){const m=k.tq?'Não voltou para o banco!':'Pouso de cabeça!';k.v*=.7;cai(k,m);return}
    if(n){p+=n*n*160+n*140;nomes.push(n>2?n+' mortais':n>1?'Mortal duplo':(k.rotS<0?'Mortal para a frente':'Mortal'))}for(const q in k.tqS)if(k.tqS[q]>.22){p+=110+k.tqS[q]*190|0;nomes.push(C.TRUQUE[q])}if(k.whipM>.55&&t>.6&&!n){p+=90;nomes.push('Chicote')}if(nomes.length>1)p=p*(1+.35*(nomes.length-1))|0;
    FX.emit(k.x,k.Y+.3,k.z,{n:10+Math.min(14,-imp),cor:0xf0e6d0,esp:5,vida:.5,tam:1,cresce:2,pouso:-imp});if(k.p){sfx(110,42,.2,'sine',.3);U.hiss(.18,.2,700);buzz(k,1)}
    if(er>.62){k.v*=.62;k.bal=Math.min(.9,k.bal+.4);if(k.p)tell(k,'Pouso torto!');p=p*.5|0}
    if(p){const per=er<.24;if(per)p=p*1.25|0;k.pts+=p;nitro(k,clamp(p/620,.12,.9));if(per){k.turbo=Math.max(k.turbo,1+.5*Math.min(2,n));}k.best=Math.max(k.best,p);if(k.p){k.sg=nomes.join(' + ')+'  +'+p;k.sgT=2.1;tell(k,per?'Pouso perfeito!':'Boa!',1.3);U.torcida(clamp(p/900,.25,1),1.4);sfx(300,per?1300:900,.3,'sawtooth',.07);festa=1.5;U.narra(n>1?'moto.duplo':n?'moto.mortal':per?'moto.perfeito':'moto.pose',k)}}
    else if(k.p&&t>.9&&er<.16){k.turbo=Math.max(k.turbo,.5);nitro(k,.06)}}

  /* ---------- pilotagem ---------- */
  function drive(k,dt){
    const bot=!k.p||k.done||(k.p.id!=='kb'&&!k.p.conn&&!k.p.fix);if(bot)ai(k,dt);else{const h=k.p.inp.h;k.in={s:k.p.inp.s,b:h[0],m:h[1],d:h[2]}}
    for(const t of['turbo','sn','safe','mt','chu','chT','sgT','lama'])k[t]=Math.max(0,k[t]-dt);k.bal=Math.max(0,k.bal-dt*.22);k.giro=0;
    if(k.cai>0){k.cai-=dt;const o=k.co;k.v*=Math.exp(-1.6*dt);k.x+=Math.sin(k.h)*k.v*dt;k.z+=Math.cos(k.h)*k.v*dt;k.vy-=grav()*dt;k.Y+=k.vy*dt;const g=solo(k.x,k.z);if(k.Y<g){if(k.vy<-6){FX.emit(k.x,g+.3,k.z,{n:8,cor:0x6a3a1e,esp:5,vida:.6,tam:.5,grav:16,lama:1})}k.Y=g;k.vy=k.vy<-5?-k.vy*.32:0}k.y=k.Y-g;
      const f=Math.min(1,dt*6);k.roll+=(k.qw[2]*1.42-k.roll)*f;k.yaw+=k.qw[1]*dt*Math.min(1,k.v/8);k.pit=k.y>.3?k.pit+k.qw[0]*dt:k.pit+(0-wr(k.pit))*f;if(k.y<=.3)k.pit=wr(k.pit);
      o.vy-=G*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;const c=alt(o.x,o.z)+.42;if(o.y<c){o.y=c;if(o.vy<-7){FX.emit(o.x,c,o.z,{n:6,cor:0x6a3a1e,esp:4,vida:.5,tam:.45,grav:15,lama:1});o.vy*=-.34}else o.vy=0;const q=Math.exp(-3.4*dt);o.vx*=q;o.vz*=q;o.wx*=q;o.wy*=q;o.wz*=q;const r=Math.round((o.rx-H)/Math.PI)*Math.PI+H;o.rx+=(r-o.rx)*Math.min(1,dt*6)}o.rx+=o.wx*dt;o.ry+=o.wy*dt;o.rz+=o.wz*dt*.4;
      if(k.cai<=0)volta(k);progresso(k);return}
    const{s,b,m,d}=k.in,tp=TIPO[k.f],mol=clima;k.st+=(s-k.st)*(1-Math.exp(-dt*(k.p?.id==='kb'?8:20)/(1+mol*.5)));
    const fx=Math.sin(k.h),fz=Math.cos(k.h);
    if(k.ar){ // no ar
      k.tar+=dt;const g=grav();k.vy-=g*dt;k.h-=k.st*.42*dt;k.whip=Math.max(k.whip-dt*1.4,0);
      const sl=incl(k,.9+Math.max(0,pouso(k))*k.v);
      if(!m)k.pre=false;if(m&&!k.tq&&!k.pre){const di=b?-1:1;if(!k.gira){k.rotS=di;if(k.p)sfx(300,800,.25,'triangle',.07)}k.gira=1;k.om+=(di*7.6*tp.g-k.om)*Math.min(1,dt*12);k.rot+=Math.abs(k.om)*dt;k.pit+=k.om*dt}
      else{ // solta: endireita sozinha, terminando a volta se já passou da metade
        k.gira=0;const a=wr(k.pit-clamp(sl,-.55,.4)*.9),dir=k.rot>3.4&&Math.abs(a)>.4?k.rotS:-Math.sign(a);let va=dir*Math.min(5.6,Math.abs(a)*7);if(dir!==-Math.sign(a))va=dir*5.6;k.om+=(va-k.om)*Math.min(1,dt*10);const pa=Math.abs(k.om)*dt;if(k.rot>.5&&Math.abs(a)>.25)k.rot+=pa;k.pit+=k.om*dt}
      if(d&&k.gira===0&&(k.rot<.4||Math.abs(wr(k.pit))<.5)){if(!k.tq){k.tq=k.pq&&bot?k.pq:s<-.35?'livre':s>.35?'cruza':'super';k.tqT=0;if(k.p)sfx(500,900,.15,'triangle',.06)}k.tqT=Math.min(1,k.tqT+dt*3.2);k.tqS[k.tq]=(k.tqS[k.tq]||0)+dt}else if(k.tq){k.tqT-=dt*4.6;if(k.tqT<=0)k.tq=null}
      const wi=k.gira||k.tq?0:k.st;k.roll+=(wi*.95-k.roll)*Math.min(1,dt*5);k.yaw+=(-wi*.55-k.yaw)*Math.min(1,dt*4.500);k.whipM=Math.max(k.whipM||0,Math.abs(k.roll));
      k.x+=fx*k.v*dt;k.z+=fz*k.v*dt;k.Y+=k.vy*dt;k.v*=Math.exp(-.03*dt);const g1=solo(k.x,k.z);
      if(!k.fg&&Math.hypot(k.x-arco.x,k.z-arco.z)<k.v*dt+1.2){k.fg=1;if(Math.hypot(k.Y+1.5-arco.y,(k.x-arco.x)*Math.cos(arco.h)-(k.z-arco.z)*Math.sin(arco.h))<arco.r){nitro(k,.35);k.pts+=100;k.fogoT=.8;FX.emit(k.x,k.Y+1.2,k.z,{n:24,cor:0xffa52e,esp:9,vida:.5,tam:1.4,leve:1});if(k.p){tell(k,'Pelo arco de fogo!');U.narra('moto.fogo',k);U.torcida(.7,1.6);sfx(200,1400,.4,'sawtooth',.08)}}}
      if(k.Y<=g1){k.Y=g1;k.yb=g1;pousa(k,incl(k,.8))}k.y=Math.max(0,k.Y-g1)}
    else{ // no chão
      const fora=Math.abs(k.lat)>W+.6,sl=incl(k,1),cos=naCostela(k),agua=noGelo(k.x,k.z),bk=TER.paredao(k.i+k.fr,k.lat),sb=TER.paredao;
      // empinar e chutar
      if(m&&!b&&k.v>7&&!k.dr){if(!k.emp&&!k.mA&&vizinho(k)&&k.chT<=0){chuta(k)}else if(k.chu<=0){k.emp=Math.min(1,k.emp+dt*3);k.empT+=dt;if(k.emp>.8&&Math.abs(k.st)<.6){nitro(k,dt*(cos?.16:.07));if(FREE)k.pts+=dt*40}if(k.empT>3.6&&!cos){k.emp=0;cai(k,'Empinou demais!')}}}else{k.emp=Math.max(0,k.emp-dt*4);if(!m)k.empT=0}k.mA=m;
      // derrapagem
      if(!k.dr&&d&&Math.abs(k.st)>.2&&k.v>18){k.dr=Math.sign(k.st);k.ch=0}if(k.dr&&(!d||k.v<13||b)){if(k.ch>.55){k.turbo=Math.max(k.turbo,k.ch>1.4?1.15:.6);if(k.p)sfx(250,700,.25,'sawtooth',.07)}k.dr=0;k.ch=0}if(k.dr){k.ch+=dt*(.8+.5*Math.max(0,k.st*k.dr));nitro(k,dt*.13)}
      let max=(b?-5:k.sn>0?62:k.turbo>0?53:39)*tp.v;if(fora)max=Math.min(max,19);if(agua)max=Math.min(max,k.turbo>0?36:28);if(cos&&k.emp<.5)max=Math.min(max,k.turbo>0?38:28);if(k.dr)max*=.95;max-=Math.abs(k.st)*(k.dr?1:5)*(1-Math.min(1,bk*.7));
      // paredão: quem sobe nele ganha embalo
      if(bk>.9&&Math.abs(k.st)>.25&&k.v>20&&!b){k.par+=dt;if(k.par>.75){k.par=-1.2;k.turbo=Math.max(k.turbo,.75);nitro(k,.14);if(k.p){tell(k,'Paredão!');sfx(300,900,.25,'sawtooth',.07)}}}else k.par=Math.max(Math.min(0,k.par+dt),k.par-dt*2);
      if(bot&&!k.done&&!b){const be=Math.max(...humans.map(q=>q.lap*N+q.i)),q=k.lap*N+k.i-be;if(!FREE)max*=[.84,.935,.99][U.level]+k.sk-clamp(q/900,-.08,.09);const c=Math.abs(CU[Math.round(k.i+k.v*.16)%N]);if(c>.033&&k.v>33)max=Math.min(max,33)}
      if(k.done)max*=.62;k.v+=clamp(max-k.v,-(b?52:fora||agua?34:16)*dt,(k.turbo>0?62:19*tp.a*(1-mol*.12))*dt);k.v-=clamp(sl,-.5,.5)*9*dt*(k.v>0?1:0);
      const tr=k.dr?k.dr*1.12+k.st*.82:k.st*(1.38+Math.min(.45,bk*.3));k.h-=tr*(1-mol*.14)*tp.c*clamp(k.v/15,-1,1)*(1-k.emp*.35)*dt;
      const mv=k.h+(k.dr?k.dr*.16:0);k.x+=Math.sin(mv)*k.v*dt+(k.emx||0)*dt;k.z+=Math.cos(mv)*k.v*dt+(k.emz||0)*dt;if(k.emx||k.emz){const q=Math.exp(-5*dt);k.emx*=q;k.emz*=q}
      const g1=solo(k.x,k.z),sl2=incl(k,1),y=k.Y+k.vy*dt-grav()*.5*dt*dt;
      // a rampa acabou e a moto continua subindo: voou
      if(k.v>9&&k.vy>2.4&&y-g1>.03+k.v*.0012&&k.vy-sl2*k.v>3.2){k.ar=true;k.vy=Math.min(20.5,k.vy*(k.emp>.5?1.05:1));k.Y=Math.max(y,g1);k.tar=0;k.rot=0;k.om=k.om*0;k.tqS={};k.whipM=0;k.fg=0;k.tq=null;k.emp=0;k.empT=0;k.dr=0;k.ch=0;k.gira=0;k.mA=true;k.pre=!bot&&m;if(k.p){sfx(180,700,.35,'triangle',.10);if(k.vy>14)U.torcida(.3,1)}FX.emit(k.x,g1+.3,k.z,{n:8,cor:0x6a3a1e,esp:4,v:[0,4,0],vida:.6,tam:.4,grav:15,lama:1})}
      else{const nv=clamp(sl2*k.v,-30,24)*.88;k.vy+=(nv-k.vy)*(nv>k.vy?Math.min(1,dt*30):Math.min(1,dt*9));k.Y=g1}k.y=0;
      k.agit=Math.abs(sl)+(cos?.6:0)+(fora?.3:0);if(agua){if(!k.ag){k.ag=1;if(k.p)U.hiss(.5,.3,1600)}suja(k,dt*.8)}else k.ag=0;
      const e=Math.hypot(k.emx||0,k.emz||0);if(k.bal>=1&&e>0)cai(k);
      // barro que a roda de trás joga em quem vem colado
      if((k.dr||k.turbo>0||agua)&&k.v>16)for(const q of humans)if(q!==k&&q.cai<=0&&!q.ar){const dx=q.x-k.x,dz=q.z-k.z,l=Math.hypot(dx,dz);if(l<11&&l>1.5&&(dx*fx+dz*fz)/l<-.9){suja(q,dt*2.6);if(q.lama>1.2&&!q.avL){q.avL=1;tell(q,'Lama na cara! Sacuda')}}}if(k.lama<=0)k.avL=0}
    for(const q of quebra)if(!q.solto&&(q.x-k.x)**2+(q.z-k.z)**2<(q.t==='fardo'?3:1.6)&&k.y<1.4){q.solto=12;const f=k.v*.7+4;q.vx=Math.sin(k.h)*f+rand(-3,3);q.vz=Math.cos(k.h)*f+rand(-3,3);q.vy=rand(6,11);q.wx=rand(-7,7);q.wz=rand(-7,7);k.v*=q.t==='fardo'?.86:.97;k.roll+=rand(-.3,.3);if(q.t==='fardo')k.bal=Math.min(.95,k.bal+.25);FX.emit(q.x,q.y+1,q.z,{n:12,cor:q.t==='fardo'?0xe0b04a:0xff7a2a,esp:6,vida:.6,tam:.35,grav:14,palha:1});if(k.p){U.hiss(.12,.2,900);buzz(k,1)}}
    for(const q of coins)if(q.t<=0&&(q.x-k.x)**2+(q.z-k.z)**2+(q.y-k.Y-1.3)**2<(q.ar?12:6)){q.t=7;nitro(k,q.ar?.05:.07);k.pts+=10;if(k.p)sfx(900,1400,.1,'triangle',.1)}
    progresso(k)}
  const incl=(k,d)=>{const s=Math.sin(k.h)*d,c=Math.cos(k.h)*d,e=.9;const x=k.x+s-Math.sin(k.h)*1,z=k.z+c-Math.cos(k.h)*1;return(solo(x+Math.sin(k.h)*e,z+Math.cos(k.h)*e)-solo(x-Math.sin(k.h)*e,z-Math.cos(k.h)*e))/(2*e)};
  function progresso(k){
    let m=1e9,j=k.i;for(let o=-9;o<12;o++){const n=(k.i+o+N)%N,q=(P[n].x-k.x)**2+(P[n].z-k.z)**2;if(q<m){m=q;j=n}}
    if(j-k.i<-N/2){k.lap++;if(!FREE&&k.lap>1&&k.lap<=LAPS&&k.p){tell(k,k.lap===LAPS?'Última volta!':'Volta '+k.lap);if(k.lap===LAPS)U.fala('Última volta!',false);sfx(600,900,.2)}}else if(j-k.i>N/2)k.lap--;
    k.i=j;const dx=k.x-P[j].x,dz=k.z-P[j].z;k.fr=clamp((dx*D[j].x+dz*D[j].z)/DS,-.5,.5);k.lat=dx*D[j].z-dz*D[j].x;
    const LL=W+4.2;if(Math.abs(k.lat)>LL){const f=k.lat-Math.sign(k.lat)*LL;k.x-=D[j].z*f;k.z+=D[j].x*f;k.lat-=f;if(k.cai<=0){k.h+=clamp(wr(Math.atan2(D[j].x,D[j].z)-k.h),-2.6*dtA,2.6*dtA);k.v*=Math.exp(-1.5*dtA)}}
    if(!FREE&&k.lap>LAPS&&!k.done){k.done=clock;k.ven=k.rank<=3;if(k.p){U.torcida(k.rank===1?1:.6,2.4);U.fala(k.name+' chegou em '+k.rank+'º lugar!');tell(k,k.rank+'º lugar!',4);buzz(k,1);sfx(500,1200,.6,'triangle')}}}
  let dtA=.016;
  // corpo da moto no mundo: molas, inclinação, giro das rodas. O mesmo para os dois visuais
  function corpo(k,dt,t){
    const es=E*(U.regra==='gigante'?1.4:1),s=Math.sin(k.h),c=Math.cos(k.h),b=.735*es;let pit,y,cf=0,ct=0;
    if(k.cai>0){y=k.Y;pit=k.pit;k.ce=1}
    else if(k.ar){y=k.Y;pit=k.pit;k.ce=Math.min(1,(k.ce||0)+dt*5);cf=ct=-.10}
    else{const a=alt(k.x+s*b,k.z+c*b),d=alt(k.x-s*b,k.z-c*b),m=Math.min(1,dt*(k.v<2?60:24));k.yf=(k.yf??a)+(a-(k.yf??a))*m;k.yt=(k.yt??d)+(d-(k.yt??d))*m;if(Math.abs(k.yf-a)>1.2)k.yf=a;if(Math.abs(k.yt-d)>1.2)k.yt=d;y=(k.yf+k.yt)/2;const g=Math.atan2(k.yf-k.yt,2*b);cf=clamp((a-k.yf)/es,-.10,.16);ct=clamp((d-k.yt)/es,-.10,.16);const w=k.emp*k.emp*(3-2*k.emp)*(.62+.06*Math.sin(t*5+k.c));pit=g+w;y+=Math.sin(w)*b*Math.cos(g);if(w>.05)cf=-.10;k.ce=Math.max(0,(k.ce||0)-dt*6);k.pit=pit;k.yawG=0;
      const le=clamp(k.v/26,0,1),al=k.st*(k.dr?.70:.70)*le+(k.dr||0)*.12+k.bal*Math.sin(t*13)*.22;k.roll+=(al-k.roll)*Math.min(1,dt*9);k.yaw+=(-(k.dr||0)*(.42+.18*k.st*k.dr)-k.yaw)*Math.min(1,dt*7)}
    if(k.ar){k.yf=k.yt=undefined}
    k.susV+=(-k.sus*210-k.susV*15)*dt;k.sus=clamp(k.sus+k.susV*dt,-.20,.12);const sg=k.ar?.045:-.02+k.sus*.75;k.cf=(k.cf||0)+((k.ar?-.10:cf-k.sus*.7)-(k.cf||0))*Math.min(1,dt*30);k.ct=(k.ct||0)+((k.ar?-.10:ct-k.sus*.7)-(k.ct||0))*Math.min(1,dt*30);
    k.di=-k.st*(k.ar?.15:.30)*(1-clamp(k.v/70,0,.6))+(k.dr?k.dr*.42:0)+(k.bal>.3?Math.sin(t*17)*.12:0);k.rf+=k.v*dt/(C.RF*es);k.rt+=(k.v*(k.dr||k.turbo>0?1.35:1)+(k.ar?6:0)+(k.parado&&k.gas?9:0))*dt/(C.RT*es);
    e1.set(-pit,k.h+k.yaw,k.roll);q1.setFromEuler(e1);s1.setScalar(es);const ce=.72*es*k.ce;v3.set(0,-ce,0).applyQuaternion(q1);k.mb.compose(v3.set(k.x+v3.x,y+ce+v3.y+(k.cai>0?.22*Math.abs(Math.sin(k.roll))*es:sg*es*(1-k.ce*.5)),k.z+v3.z),q1,s1);
    if(k.cai>0&&k.co){const o=k.co;e1.set(o.rx,o.ry,o.rz);q1.setFromEuler(e1);k.mp.compose(v3.set(o.x,o.y,o.z),q1,s1).multiply(m1.makeTranslation(0,-1.25,0))}else k.mp.copy(k.mb);
    k.po=C.pose(k,dt,t)}

  function soltos(dt){for(const q of quebra)if(q.solto>0){q.solto-=dt;if(q.solto<=0)poeQ(q);else{q.vy-=24*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;q.rx+=q.wx*dt;q.rz+=q.wz*dt;const g=alt(q.x,q.z)+.2;if(q.y<g){q.y=g;q.vy=Math.abs(q.vy)>3?-q.vy*.38:0;const f=Math.exp(-(q.vy?1:5)*dt);q.vx*=f;q.vz*=f;q.wx*=f;q.wz*=f}}}}
  function step(dt){dtA=dt;FXD.step(dt);if(real)real.FX.step(dt);soltos(dt);for(const c of coins)c.t-=dt;
    if(U.state==='count'){const o=Math.ceil(cd);cd-=dt;const n=Math.ceil(cd);if(n!==o)n>0?sfx(440,430,.2):sfx(880,870,.5);U.big(cd>0?n:'Vai!');for(const k of karts)k.gas=k.p?performance.now()-k.ant<400:Math.sin(clock+performance.now()/300+k.c*2)>.4;
      if(cd<=0){U.state='race';for(const k of karts){k.parado=false;const p=k.p?performance.now()-k.ant<450:Math.random()<.2+U.level*.2;if(p){k.turbo=1.1;if(k.p){tell(k,'Largada perfeita!');setTimeout(()=>U.narra('kart.perfeita',k),1500)}}}setTimeout(()=>U.big(''),700)}return}
    if(U.state!=='race')return;clock+=dt;festa=Math.max(0,festa-dt);
    for(const k of karts)drive(k,dt);
    if(!climaOn&&!FREE&&karts.some(k=>k.lap>=2)&&!U.regra){climaOn=true;U.fala('Começou a chover!',false);for(const q of humans)tell(q,'Começou a chover! Mais lama!',2.6);sfx(90,40,1.2,'sawtooth',.14);U.hiss(1.6,.2,700)}if(climaOn)clima=Math.min(1,clima+dt/6);
    for(let a=0;a<karts.length;a++)for(let b=a+1;b<karts.length;b++){const p=karts[a],q=karts[b];if(p.cai>0||q.cai>0||Math.abs(p.Y-q.Y)>1.6)continue;const dx=q.x-p.x,dz=q.z-p.z,f=dx*Math.sin(p.h)+dz*Math.cos(p.h),l=dx*Math.cos(p.h)-dz*Math.sin(p.h),d=Math.hypot(f/2.6,l/1.15);if(d<1&&d>.001){const o=(1-d)*.5,X=Math.cos(p.h)*Math.sign(l||1),Z=-Math.sin(p.h)*Math.sign(l||1);p.x-=X*o;p.z-=Z*o;q.x+=X*o;q.z+=Z*o;const r=p.v-q.v;if(Math.abs(f)>1.1&&Math.abs(r)>2){const t=f>0?p:q,g=f>0?q:p;t.v-=Math.abs(r)*.5*Math.min(1,dt*12);g.v+=4*dt;if(t.sn>0&&g.safe<=0&&Math.abs(l)<.9)cai(g,'Atropelado!',t)}p.roll-=Math.sign(l)*-.04;q.roll+=Math.sign(l)*-.04}}
    if(FREE){[...karts].sort((a,b)=>b.pts-a.pts).forEach((k,i)=>k.rank=i+1);if(tFim-clock<30.05&&tFim-clock>30.05-dt)U.fala('Faltam 30 segundos!');if(clock>=tFim){for(const k of karts)k.done=k.done||clock;if(!endAt)endAt=clock+2.2}}
    else{[...karts].sort((a,b)=>(a.done||1e9)-(b.done||1e9)||(b.lap*N+b.i+(b.fr||0))-(a.lap*N+a.i+(a.fr||0))).forEach((k,i)=>{k.rank=i+1;if(i===0&&!k.done&&clock>7&&lid!==k){lid!==null&&k.p&&U.narra('kart.lider',k);lid=k}});
      if(!endAt&&humans.every(k=>k.done))endAt=clock+4;if(!endAt&&humans.some(k=>k.done))endAt=clock+45;if(endAt&&humans.every(k=>k.done))endAt=Math.min(endAt,clock+4)}
    if(endAt&&clock>=endAt)finish()}

  /* ---------- começo e fim ---------- */
  const V=n=>n<2?[[0,0,1,1]]:n===2?[[0,0,.5,1],[.5,0,.5,1]]:[[0,0,.5,.5],[.5,0,.5,.5],[0,.5,.5,.5],[.5,.5,.5,.5]].slice(0,n);
  function begin(players){FREE=ME.on2===1;LAPS=U.noite?2:3;clima=0;climaOn=false;endAt=0;clock=0;cd=3.6;tFim=U.noite?75:100;lid=null;festa=0;quebra.forEach(poeQ);coins.forEach(c=>c.t=0);FXD.clear();U.state='count';
    const hu=players.map(p=>p.k=mk(p.c,nameOf(p),p)),fr=COL.map((_,i)=>i).filter(i=>!players.some(p=>p.c===i));karts=[...fr.slice(0,TOTAL-hu.length).map(c=>mk(c,BOT[c],null)),...hu];humans=hu;
    const o=karts.map((_,i)=>i).sort(()=>Math.random()-.5);karts.forEach((k,n)=>{const[x,z,h]=at(N-3.2,(o[n]-2.5)*2.15);k.x=x;k.z=z;k.h=h;k.i=N-3;k.lat=(o[n]-2.5)*2.15;k.fr=0;k.Y=solo(x,z);k.rank=n+1;k.cx=x-Math.sin(h)*6;k.cz=z-Math.cos(h)*6;k.cy=k.Y});
    $('hud').replaceChildren(...hu.map((k,i)=>{const[x,y,w,h]=V(hu.length)[i],e=document.createElement('div');e.className='v'+(hu.length>1?' m':'');e.style.cssText=`left:${x*100}%;top:${y*100}%;width:${w*100}%;height:${h*100}%`;e.innerHTML='<div class="pos"></div><div class="who"><i></i><span></span></div><div class="inf"><b></b><span></span></div><div class="say"></div><div class="man"></div><div class="nit"><i></i><b>TURBO</b></div><div class="lam"></div>';e.querySelector('i').style.background=COL[k.c];e.querySelector('.who span').textContent=k.name;k.el=['.pos','.inf b','.inf span','.say','.man','.nit','.lam'].map(s=>e.querySelector(s));return e}));layout()}
  const fmt=t=>`${Math.floor(t/60)}:${(t%60).toFixed(1).padStart(4,'0').replace('.',',')}`;
  const manchas=()=>{let t='';for(let c=0;c<7;c++){const X=Math.random()*100,Y=Math.random()*90;for(let i=0;i<9;i++){const x=X+(Math.random()-.5)*(i<3?10:34),y=Y+(Math.random()-.5)*(i<3?12:40),q=i<3?8+Math.random()*8:1+Math.random()*3.5;t+=`<i style="left:${x-q/2}%;top:${y-q/2}%;width:${q}%;height:${q*1.3}%;border-radius:${[0,0,0,0].map(()=>30+Math.random()*50+'%').join(' ')}"></i>`}}return t};
  function finish(){$('again').textContent='Jogar de novo';const o=[...karts].sort((a,b)=>a.rank-b.rank);U.finish(o[0].name+' venceu!',o.map(k=>({c:k.c,name:k.name,val:FREE?(k.pts|0)+' pontos':(k.done?fmt(k.done):'–')+' · '+(k.pts|0)+' pts',me:!!k.p})))}

  /* ================= VISUAL DE DESENHO ================= */
  let DES=null;const desenho=()=>DES||(DES=MOTODES(U,{TER,C,S,coins,quebra,arco,get karts(){return karts},get clima(){return clima}}));
  const cam=new T.PerspectiveCamera(65,1,.3,1100);S.add(cam);let KS=null;
  const engine=()=>{if(!U.AC)return;KS||(KS=KARTSOM(U,'moto',at));KS.quadro({st:U.state,humans,karts,clima,W})};
  const mc=$('map').getContext('2d'),xs=P.map(p=>p.x),zs=P.map(p=>p.z),x0=Math.min(...xs),z0=Math.min(...zs),ms=300/Math.max(Math.max(...xs)-x0,Math.max(...zs)-z0),MX=x=>340-(20+(x-x0)*ms),MZ=z=>340-(20+(z-z0)*ms),path=new Path2D();P.forEach((p,i)=>i?path.lineTo(MX(p.x),MZ(p.z)):path.moveTo(MX(p.x),MZ(p.z)));path.closePath();
  function layout(){const n=humans.length,m=$('map').style,s=Math.round(Math.min(innerWidth,innerHeight)*(n===3?.4:n>1?.22:.26));m.width=m.height=s+'px';[m.left,m.top]=n===3?[innerWidth*.75-s/2+'px',innerHeight*.75-s/2+'px']:n===4||n===2?[innerWidth/2-s/2+'px',innerHeight-s-8+'px']:['14px',innerHeight-s-14+'px']}
  layout();
  function view(x,y,w,h){const A=innerWidth,B=innerHeight,a=[x*A,(1-y-h)*B,w*A,h*B];R.setViewport(...a);R.setScissor(...a);cam.aspect=a[2]/a[3]}
  const olho=new T.Vector3(),tgt=new T.Vector3(),up=new T.Vector3();let hud=0;
  function draw(now,dt){const t=now/1000,live=U.state==='race'||U.state==='count';if(!real)desenho();
    for(const k of karts)corpo(k,dt,t);poeira(dt);
    if(real){real.liga(true);real.quadro(now,dt,live)}else DES.quadro(now,dt,live);
    const rend=(m,k)=>real?real.ver(cam,m,k,dt):R.render(S,cam);
    if(!live){view(0,0,1,1);const f=now/95%N,[x,z]=at(f,Math.sin(t*.14)*3),[a,b]=at(f+11,0);cam.fov=62;cam.up.set(0,1,0);cam.position.set(x,Math.max(alt(x,z),TER.altT(x,z))+4+Math.sin(t*.2)*1.2,z);cam.lookAt(a,alt(a,b)+2,b);cam.updateProjectionMatrix();rend('volta')}
    else{const vs=V(humans.length);if(humans.length===3){R.setRenderTarget(null);R.setViewport(0,0,innerWidth,innerHeight);R.setScissor(innerWidth/2,0,innerWidth/2,innerHeight/2);R.setClearColor(0x3a1a12);R.clear()}
      humans.forEach((k,i)=>{view(...vs[i]);const la=cam.aspect>1.2;k.bat=Math.max(0,(k.bat||0)-dt);k.fv=(k.fv||0)+((k.sn>0?15:k.turbo>0?9:0)+(k.ar?5:0)-(k.fv||0))*(1-Math.exp(-dt*6));cam.fov=(la?62:Math.min(82,2*Math.atan(.72/cam.aspect)*57.3))+k.fv+clamp(k.v/45,0,1)*5;
        if(k.p.vol&&k.cai<=0){v3.set(0,1.82,.10).applyMatrix4(k.mp);cam.position.copy(v3);up.set(0,1,0).transformDirection(k.mb);const a=up.y;up.lerp(v3.set(0,1,0),k.gira||k.rot>.5?0:.55).normalize();cam.up.copy(up);tgt.set(-k.st*1.2,.35,5.5).applyMatrix4(k.mb);cam.lookAt(tgt);cam.up.set(0,1,0);cam.fov+=8;cam.near=.12;cam.updateProjectionMatrix();rend('dentro',k);cam.near=.3;return}
        // câmera de perseguição: fica atrás do caminho, desce no ar e mostra a manobra
        const o=k.cai>0?k.co:null,X=o?o.x:k.x,Z=o?o.z:k.z,Yv=o?o.y-1:k.Y,s=Math.sin(k.h),c=Math.cos(k.h),di=(la?4.7:5.5)+(k.ar?1.1:0),kf=1-Math.exp(-dt*(k.ar?5:8));k.cx+=(X-s*di-k.cx)*kf;k.cz+=(Z-c*di-k.cz)*kf;{const dx=k.cx-X,dz=k.cz-Z,l=Math.hypot(dx,dz)||1,m=clamp(l,di*.85,di*1.16);k.cx=X+dx/l*m;k.cz=Z+dz/l*m}
        k.cy+=(Yv-k.cy)*(1-Math.exp(-dt*(k.ar?9:11)));const tr=(k.sn>0?.05:k.turbo>0?.02:0)+k.bat*k.bat*1.4+(naCostela(k)&&!k.ar?.03:0);const ch=Math.max(alt(k.cx,k.cz),TER.altT(k.cx,k.cz))+.9;cam.position.set(k.cx+rand(-tr,tr),Math.max(ch,k.cy+2.6+(k.ar?-.3:0))+rand(-tr,tr),k.cz);cam.up.set(0,1,0);const q=k.ar?3:6.5;tgt.set(X+s*q,k.cy+1.35+(k.ar?.25:0),Z+c*q);cam.lookAt(tgt);cam.rotateZ(-k.st*.045-(k.dr||0)*.03);cam.updateProjectionMatrix();rend('atras',k)})}
    $('map').hidden=!live;
    if(live&&now-hud>66){hud=now;mc.clearRect(0,0,340,340);mc.lineJoin='round';mc.lineWidth=20;mc.strokeStyle='#3a1a12';mc.stroke(path);mc.lineWidth=11;mc.strokeStyle='#fff';mc.stroke(path);for(const k of karts){mc.beginPath();mc.arc(MX(k.x),MZ(k.z),k.p?14:9,0,7);mc.fillStyle=COL[k.c];mc.fill();mc.lineWidth=3;mc.strokeStyle='#3a1a12';mc.stroke()}
      const set=(e,v)=>{if(e._v!==v){e._v=v;e.textContent=v}};for(const k of humans){const[a,c,d,e,f,g,h]=k.el;g.firstChild.style.transform=`scaleX(${k.nt.toFixed(2)})`;g.classList.toggle('on',k.nt>=1);{const o=Math.min(1,k.lama/1.6).toFixed(2);if(h._o!==o){if((h._o===undefined||h._o==='0.00')&&k.lama>0)h.innerHTML=manchas();h._o=o;h.style.opacity=o}}
        set(a,k.rank+'º');set(c,FREE?`${Math.max(0,Math.ceil(tFim-clock))}s · ${k.pts|0} pontos`:`Volta ${clamp(k.lap,1,LAPS)}/${LAPS} · ${k.pts|0} pts`);const r=[...k.p.rtt].sort((x,y)=>x-y);set(d,`${Math.abs(Math.round(k.v*2.9))} km/h`+(r.length?` · ${Math.round(r[r.length>>1]/2)} ms`:''));set(e,k.p.id!=='kb'&&!k.p.conn&&!k.p.fix?'Celular desconectado':k.mt>0?k.msg:'');set(f,k.sgT>0?k.sg:k.ar&&k.rot>1?'Mortal'+(k.rot>7?' x'+(1+Math.floor((k.rot+1.5)/6.283)):'')+'…':k.ar&&k.tq?C.TRUQUE[k.tq]+'…':'')}}
    engine()}
  // rastros de terra, água e fogo do escape
  function poeira(dt){if(U.state!=='race'||real)return;for(const k of karts){if(k.cai>0)continue;const s=Math.sin(k.h+k.yaw),c=Math.cos(k.h+k.yaw),b=1.1,x=k.x-s*b,z=k.z-c*b;
      if(!k.ar&&k.v>6&&Math.random()<dt*(k.dr||k.turbo>0?70:26)){const ag=noGelo(k.x,k.z);FXD.emit(x,k.Y+.3,z,ag?{n:3,cor:0xcfe6f0,esp:2.4,v:[s*k.v*.3,4,c*k.v*.3],vida:.5,tam:.5,grav:14}:{n:k.dr?3:1,cor:pick([0x8a4a26,0x6a3518,0xa05a30]),esp:1.8,v:[-s*2+(k.dr?c*k.dr*7:0),4+(k.dr?2:0),-c*2-(k.dr?s*k.dr*7:0)],vida:.55,tam:.42,grav:15})}
      if(!k.ar&&k.v>10&&Math.random()<dt*16)FXD.emit(x,k.Y+.5,z,{cor:0xc89a6a,esp:.8,v:[0,1,0],vida:.6,tam:.9,cresce:2,alfa:.45});
      if(k.turbo>0)FXD.emit(x+c*-.25,k.Y+1.3,z+s*.25,{cor:k.sn>0?pick([0x5bd0ff,0xffffff]):pick([0xffb02e,0xff6a2a,0xffe27a]),esp:1.2,v:[s*k.v*.6,0,c*k.v*.6],vida:.18,tam:.6})}
    if(clima>.1)for(const k of humans)for(let i=0;i<4;i++){const a=rand(0,6.28),l=rand(5,26);FXD.emit(k.x+Math.sin(k.h)*12+Math.cos(a)*l,k.Y+15,k.z+Math.cos(k.h)*12+Math.sin(a)*l,{cor:0xa8d0ff,v:[0,-44,0],esp:1,vida:.34,tam:.26,alfa:.8})}}

  let vez=0;async function poeReal(av){const n=++vez;if(!RL)RL=KMOTO(U,{TER,C,coins,quebra,arco,tipo:TIPO,get karts(){return karts},get humans(){return humans},get clima(){return clima},get festa(){return festa},get cd(){return cd},get clock(){return clock}});await RL.carrega(av||(()=>{}));if(n===vez&&quer!=='desenho'){real=RL}}
  return{begin,step,draw,layout,async visual(n,av,qr='real'){if(n==='pre'){quer=qr;if(!RL)await poeReal(av);return}quer=n;if(n==='desenho'){vez++;real=null;RL?.liga(false)}else await poeReal(av)},set aviso(f){aviso=f},get real(){return real},get trilha(){return'kart0'},get tensao(){return U.state==='race'&&(FREE?tFim-clock<20:humans.some(k=>k.lap===LAPS&&!k.done))},
    press(p,i){const k=p.k;if(!k)return;if(i===2)k.ant=performance.now();if(k.lama>0&&(i===1||i===4))k.lama=Math.max(0,k.lama-.9);if(i===4&&U.state==='race')soltaNitro(k);if(i===3){p.vol=!p.vol;sfx(500,800,.08)}},
    stop(){$('map').hidden=true;humans=[];engine();real?.liga(false)},
    info:({k})=>k?{t1:k.rank+'º',t2:FREE?(k.pts|0)+' pontos':`Volta ${clamp(k.lap,1,LAPS)} de ${LAPS}`,sp:k.nt>=.999&&!k.done,sn:'TURBO!',l1:k.ar?'Mortal':U.state==='race'&&vizinho(k)&&k.chT<=0?'Chute!':'Empina',l2:k.ar?'Pose':'Drift'}:null,
    get karts(){return karts},get humans(){return humans},arco,TER,h:{get clock(){return clock},cai,pousa,nitro,get KS(){return KS},set clima(v){clima=v;climaOn=true}},S}};
