// Tênis: raquete no celular ou joystick. Golpes diferentes, mergulho, super golpe e tela dividida
GAMES.tenis=U=>{
  const{$,T,R,VM,mg,rb,ball:bola,egg,cyl,out,glow,parts,flat,clamp,rand,pick,sfx,hiss,COL,nameOf}=U,B=BASE(U),{H,PO,txt,joy}=B,ME=U.CAT.find(g=>g.id==='tenis'),S=new T.Scene(),G=30;
  U.sky(S,{a:0x3d9be8,b:0xd8f2ff,dir:[40,70,30],nuvem:1});const FX=parts(S,400),box=U.box,pub=[];
  {const L=[[rb(150,1,190,.1),0x5ab86a,0,-.62,0],[box(50,.1,96),0x2f9a7a,0,-.08,0],[box(34,.1,70),0x2f78c8,0,0,0]];
    for(const z of[-35,-18,18,35])L.push([box(34.400,.04,.4),0xffffff,0,.07,z]);for(const x of[-17,-13,13,17])L.push([box(.4,.04,70),0xffffff,x,.07,0]);L.push([box(.4,.04,36),0xffffff,0,.07,0]);
    L.push([rb(37,.35,.3,.1),0xffffff,0,3.300,0],...[-1,1].map(d=>[cyl(.35,.4,3.900,12),0x2f3448,d*18.700,1.800,0]));for(let i=0;i<24;i++)L.push([box(.07,3,.07),0xf4f6fa,-18+i*1.565,1.700,0]);for(let i=0;i<5;i++)L.push([box(36.500,.07,.07),0xf4f6fa,0,.5+i*.62,0]);
    for(const d of[-1,1]){L.push([rb(60,3,1,.3),0x23507a,0,1.500,d*52]);for(let r=0;r<4;r++)L.push([rb(64,1.600,3,.2),r%2?0xc8d0e0:0xe8ecf4,0,.8+r*1.700,d*(56+r*3)],[rb(3,1.600,100,.2),r%2?0xc8d0e0:0xe8ecf4,d*(33+r*3),.8+r*1.700,0])}
    L.push([rb(.4,6,.4,.1),0xffffff,-21.500,3,-1],[rb(.4,6,.4,.1),0xffffff,-21.500,3,1],[rb(2.400,.3,2.600,.1),0xe85a3a,-21.500,6,0]);U.mesh(S,L).geometry;
    // torcida em duas malhas que pulam
    for(let g=0;g<3;g++){const q=[];U.leve.on=true;for(const d of[-1,1])for(let r=0;r<4;r++)for(let i=0;i<20;i++){if((i+r)%3!==g)continue;const c=pick([0xe23b2e,0xffc531,0xffffff,0x9b5de0,0x3fae49,0xf07fb0,0x2f7fe0]),p=pick([0xf0b48a,0xb87748,0x8d5a3b]);const a=[(i-9.500)*3+rand(-.4,.4),2.200+r*1.700,d*(56+r*3)],b=[d*(33+r*3),2.200+r*1.700,(i-9.500)*4.600];for(const v of[a,b])q.push([egg(.75,.9,.6),c,...v],[bola(.55,8,6),p,v[0],v[1]+1.200,v[2]])}U.leve.on=false;const m=new T.Mesh(mg(q),VM);S.add(m);pub.push(m)}}
  const raq=mg([[cyl(.09,.09,.7,8),0x2b2f3a,0,-.9,0],[cyl(.05,.07,.5,8),0xe8ecf4,0,-1.400,0],[new T.TorusGeometry(.5,.07,8,20).scale(1,1.200,1),0xe23b2e,0,-2.150,0],...[-.3,-.1,.1,.3].map(x=>[box(.025,1.050,.025),0xffffff,x,-2.150,0]),...[-.4,-.15,.1,.35].map(y=>[box(.9,.025,.025),0xffffff,0,-2.150+y,0])]);
  const ball=out(new T.Mesh(bola(.62,16,12),new T.MeshToonMaterial({color:0xd6f23a,gradientMap:VM.gradientMap}))),sh=B.sombra(S,.7),alv=new T.Mesh(new T.RingGeometry(1.100,1.500,26),flat(0xffffff,{transparent:true,opacity:.8,depthWrite:false}));alv.rotation.x=-H;S.add(ball,alv);
  const cam=new T.PerspectiveCamera(46,1,1,500);
  let pl=[],b={x:0,y:4,z:30,vx:0,vy:0,vz:0,ax:0},live=false,last=0,bounces=0,wait=0,pts=[0,0],games=[0,0],sv=0,V=[],J=0,troca=0,len=0,t=0,VIT=2,fest=0;
  const dir=s=>s?-1:1,isBot=k=>!k.p||!U.live(k.p),name=s=>pl.filter(k=>k.side===s).map(k=>k.name).join(' e '),jog=()=>U.solo||ME.on===1;
  const mine=k=>{const q=pl.filter(q=>q.side===k.side);return q.length<2||q.reduce((a,q)=>Math.abs(q.x-b.x)<Math.abs(a.x-b.x)?q:a)===k};
  function hit(k,tx,tz,time,ef=0,tp=''){
    last=k.side;bounces=0;live=true;b.ax=ef;b.vx=(tx-b.x)/time-.5*ef*time;b.vz=(tz-b.z)/time;b.vy=(-b.y+.7+.5*G*time*time)/time;b.tp=tp;b.alvo=[tx,tz];
    const tn=-b.z/b.vz;if(tn>0){const y=b.y+b.vy*tn-.5*G*tn*tn;if(y<4.100)b.vy+=(4.100-y)/tn}
    k.sw=.34;k.arm=null;troca++;sfx(tp==='super'?160:tp==='lob'?380:520,tp==='super'?60:200,tp==='super'?.3:.09,'triangle',.32);U.impacto(tp==='super'?.9:.3,tp==='super'?.09:.022);FX.emit(b.x,b.y,b.z,{n:tp==='super'?26:7,cor:tp==='super'?0xff8a2a:0xffffff,esp:tp==='super'?12:6,vida:.35,tam:.7});if(k.p)k.p.bz++}
  function serve(k,dx=0,pw=.6){const d=dir(k.side);b.x=k.x;b.y=7;b.z=k.z-d*1.500;troca=0;hit(k,clamp(dx*11+rand(-3,3),-12,12),-d*rand(20,30),1.250-pw*.45);k.z-=d;wait=0}
  // resolve um golpe: tp = forte, efeito, lob ou super; dx = para onde (-1 a 1, já na visão do mundo)
  function golpe(k,pw,tp,dx,fundo=0){
    const d=dir(k.side),front=(k.z-b.z)*d,at=Math.hypot(b.x-k.x,front-1.500),perf=front>.5&&front<4.200&&Math.abs(b.x-k.x)<4;let time=1.300-pw*.5,tx=dx*13+rand(-1.500,1.500),tz=-d*(15+pw*14),ef=0;
    if(k.mer>0){time=1.600;tx=rand(-5,5);tz=-d*20;tp='salvou'}
    else if(tp==='super'){k.sup=0;time=.62;tz=-d*29;U.torcida(.5,1.200);J=1}
    else if(tp==='lob'){time=2.050;tz=-d*30}
    else if(tp==='efeito'){ef=(dx>=0?-1:1)*26;time=1.200;if(fundo<-.4){tz=-d*7;time=1.350;ef=0}}
    else if(b.y>7.500&&front<9){tp='smash';time=.7;tz=-d*26;U.torcida(.3,1)}
    if(perf&&tp!=='salvou'&&tp!=='lob'){time*=.9;k.fala='Perfeito!';k.ft=.8;k.sup=Math.min(1,k.sup+.22)}else k.sup=Math.min(1,k.sup+.1);
    if(!perf&&pw>.9&&Math.random()<.1)tx=Math.sign(tx||1)*rand(15,20);const lim=pl.length>2?16:12.300;if(Math.abs(tx)<15)tx=clamp(tx,-lim,lim);hit(k,tx,tz,time,ef,tp)}
  const alcanca=(k,r)=>{const f=(k.z-b.z)*dir(k.side);return live&&last!==k.side&&f<r&&f>-3.500&&Math.abs(b.x-k.x)<r&&b.y<11.500};
  function bate(k,pw,tp,dx,fundo){ // botão ou balanço
    if(U.state!=='race'||fest>0)return;if(!live){if(k===pl[sv]&&wait<=0){k.sw=.34;serve(k,dx,pw)}return}
    if(tp==='super'&&k.sup<1)return;if(k.arm||k.er>0)return;
    if(!jog()||k.p?.id!=='kb'&&!jog()){const f=(k.z-b.z)*dir(k.side);k.sw=.34;if(last===k.side||!mine(k)||f>13||f<-5||Math.abs(b.x-k.x)>9||b.y>13)return;const tm=clamp((f-3)/8,-1,1);return golpe(k,pw,k.sup>=1&&pw>.75?'super':b.y>8?'forte':pw<.18?'lob':'forte',-tm*dir(k.side))}
    k.arm={pw,tp,t:.42};k.adx=dx;k.afd=fundo}
  function point(s,why){
    if(!live)return;live=false;pts[s]++;wait=2.200;U.torcida(clamp(.4+troca*.06,.4,1),1.800);sfx(700,1100,.3,'triangle');const rl=troca;U.narra(rl>7?'festa.troca':'festa.ponto');if(rl>7)why=(why||'')+` ${rl} trocas!`;fest=1.300;pl.forEach(k=>k.hu=k.side===s?1:-1);
    if(pts[s]>=4&&pts[s]-pts[1-s]>=2){games[s]++;pts=[0,0];sv=(sv+1)%pl.length;why='Game de '+name(s);U.fala(why)}
    U.hint(why||'Ponto de '+name(s));
    if(games[s]>=VIT){const o=[...pl].sort((a,c)=>games[c.side]-games[a.side]);return U.finish(name(s)+' venceu!',o.map(k=>({c:k.c,name:k.name,val:games[k.side]+(games[k.side]===1?' game':' games'),me:!!k.p})))}}
  const score=s=>{const a=pts[s],o=pts[1-s];if(a>=3&&o>=3)return a>o?'Vant.':'40';return['0','15','30','40'][a]||'40'};
  function chegada(z){ // onde a bola passa na altura boa, perto da linha z
    let x=b.x,y=b.y,Z=b.z,vx=b.vx,vy=b.vy,vz=b.vz,q=bounces;for(let i=0;i<160;i++){vy-=G*.03;vx+=b.ax*.03;x+=vx*.03;y+=vy*.03;Z+=vz*.03;if(y<.7){y=.7;q++;vy=Math.abs(vy)*.72;vx*=.85;vz*=.85;if(q>1)break}if(q===1&&(Math.abs(Z)>Math.abs(z)-1||vy<0&&y<4))break}return[x,Z]}
  return{
    begin(ps){for(const k of pl){S.remove(k.m.g,k.so);k.m.livre()}$('hud').replaceChildren();VIT=U.noite?1:2;
      pl=ps.map(p=>p.k={p,c:p.c,name:nameOf(p)});const free=[0,1,2,3].filter(c=>!ps.some(p=>p.c===c)),need=pl.length===1?1:pl.length%2;for(let i=0;i<need;i++)pl.push({c:free[i],name:B.NOMES[free[i]]});
      pl.forEach((k,i)=>{k.side=i%2;const two=pl.length>2;k.home=two?(i<2?-7:7):0;Object.assign(k,{x:k.home,z:dir(k.side)*32,vx:0,vz:0,sw:0,sup:0,arm:null,er:0,mer:0,wk:0,ft:0,hu:0,seg:0});k.m=B.pessoa(k.c,1.250,{calca:0xffffff,bermuda:1},k.p);k.m.j[1].add(out(new T.Mesh(raq,VM)));k.so=B.sombra(S,1.300);S.add(k.m.g)});
      V=B.telas(Math.min(2,ps.length)===2?2:1);pts=[0,0];games=[0,0];sv=0;live=false;wait=2;troca=0;fest=0;t=0;J=0;U.state='race';U.hint('')},
    layout(){if(U.state==='race')V=B.telas(pl.filter(k=>k.p).length>1?2:1)},
    shot(p){if(p.k)bate(p.k,p.inp.pw,'forte',0,0)},
    press(p,i){const k=p.k;if(!k)return;const d=dir(k.side),dx=p.inp.mx*d;if(p.id==='kb'&&!jog())return bate(k,.55,'forte',0,0);if(!jog()&&p.id!=='kb')return;bate(k,i===0?.85:.5,['forte','efeito','lob','super'][i]||'forte',dx,p.inp.my)},
    step(dt){FX.step(dt);if(U.state!=='race')return;t+=dt;fest=Math.max(0,fest-dt);J=Math.max(0,J-dt*1.500);wait-=dt;
      for(const k of pl){for(const q of['sw','er','mer','ft'])k[q]=Math.max(0,k[q]-dt);if(k.mer>0||k.mz>0){}
        const d=dir(k.side),bt=isBot(k),man=!bt&&jog();let tx=k.home,tz=d*32,sp=bt?[21,25,30][U.level]:30;const ox=k.x,oz=k.z;
        if(!live&&k===pl[sv]){tx=k.home+4*d*((pts[0]+pts[1])%2?-1:1);tz=d*35.500}
        if(live&&last!==k.side&&mine(k)){const[a,c]=chegada(k.z);tx=a-1.800*d;tz=clamp(Math.abs(c)+1.500,7,46)*d}
        if(man&&(live||k!==pl[sv])){const i=k.p.inp,l=Math.hypot(i.mx,i.my);if(k.mer<=0){k.vx+=((l>.18?i.mx*d*22:0)-k.vx)*Math.min(1,dt*14);k.vz+=((l>.18?-i.my*d*22:0)-k.vz)*Math.min(1,dt*14)}else{k.vx*=1-dt*2;k.vz*=1-dt*2}k.x+=k.vx*dt;k.z+=k.vz*dt}
        else if(fest<=0&&k.er<=0){const x=clamp(tx-k.x,-1e9,1e9),z=tz-k.z,l=Math.hypot(x,z);if(l>.05){const s=Math.min(l,sp*dt);k.x+=x/l*s;k.z+=z/l*s}}
        k.x=clamp(k.x,-24,24);k.z=clamp(k.z*d,3,48)*d;k.v=Math.hypot(k.x-ox,k.z-oz)/dt;k.wk+=k.v*dt*.5;
        // golpe armado: espera a bola chegar; se estiver longe, mergulha
        if(k.arm){k.arm.t-=dt;if(k.p&&U.live(k.p)){const mx=k.p.inp.mx*d;if(Math.abs(mx)>.2)k.adx=mx;k.afd=k.p.inp.my}const f=(k.z-b.z)*d;if(alcanca(k,6.500)&&f<4.200){const{pw,tp}=k.arm;golpe(k,pw,tp,k.adx||0,k.afd)}else if(k.arm.t<=0){if(alcanca(k,11)&&k.mer<=0){k.mer=.8;k.er=.9;const x=b.x+b.vx*.12-k.x,z=b.z+b.vz*.12-k.z,l=Math.hypot(x,z)||1;k.vx=x/l*30;k.vz=z/l*30;k.dv=Math.atan2(x,z);k.arm={pw:.3,tp:'forte',t:.3};sfx(420,200,.18,'triangle',.14)}else{k.arm=null;k.er=.25;k.sw=.34;hiss(.1,.1,2500)}}}
        if(bt&&U.state==='race'){if(!live&&k===pl[sv]&&wait<=-.9)serve(k,rand(-.8,.8),rand(.3,.5+U.level*.2));else if(live&&last!==k.side&&mine(k)&&alcanca(k,7)&&(k.z-b.z)*d<4&&b.y<10.500){if(!k.jt||k.jt!==troca){k.jt=troca;k.ok=Math.random()<[.8,.9,.96][U.level]-(b.tp==='super'?.3:b.tp==='efeito'?.08:0)}if(k.ok){const ot=pl.find(q=>q.side!==k.side),dx=clamp(-Math.sign(ot.x||rand(-1,1))*rand(.2,[.6,.85,1][U.level]),-1,1),r=Math.random();golpe(k,rand(.25,.45+U.level*.22),k.sup>=1&&r<.5?'super':ot.z*dir(ot.side)<18&&r<.5?'lob':r<.22?'efeito':'forte',dx,r<.06?-1:0)}}}}
      const s=pl[sv];if(!live){b.x=s.x+1.800*dir(s.side);b.z=s.z-1.800*dir(s.side);b.y=wait>0?4.500:4.500+Math.abs(Math.sin(wait*3.500))*2.500;b.ax=0;if(wait<=0){U.hint(isBot(s)?s.name+' vai sacar':s.name+': '+(jog()?'aperte para sacar':'balance para sacar'));if(!isBot(s)&&wait<-12)serve(s)}return}
      if(fest<=0&&$('hud').querySelector(':scope>.hint')?.textContent)U.hint('');
      const n=b.tp==='super'||J>0?2:1;b.vy-=G*dt;b.vx+=b.ax*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;if(b.tp==='super'||b.tp==='smash')FX.emit(b.x,b.y,b.z,{n:2,cor:b.tp==='super'?pick([0xff8a2a,0xffd23a,0xff4a2a]):0xffffff,esp:1,vida:.35,tam:1});else if(Math.random()<dt*40)FX.emit(b.x,b.y,b.z,{cor:b.tp==='efeito'?0x7de8ff:0xf4ffb0,esp:.2,vida:.3,tam:.6,alfa:.7});
      if(b.y<.7){b.y=.7;const lx=pl.length>2?17.500:13.500,ou=Math.abs(b.x)>lx||Math.abs(b.z)>35.500,wrong=(b.z>0?0:1)===last;bounces++;FX.emit(b.x,.3,b.z,{n:6,cor:0xffffff,esp:4,vida:.3,tam:.5});
        if(bounces===1&&(ou||wrong))return point(1-last,ou?'Fora!':'Na rede!');if(bounces===2)return point(last,b.tp==='super'?'SUPER GOLPE!':troca<=1?'ACE!':b.tp==='smash'?'Que cortada!':'');
        b.vy=Math.abs(b.vy)*(b.tp==='efeito'?.62:.72);b.vx*=.85;b.vz*=.85;b.ax*=.3;sfx(250,120,.05,'sine',.2)}
      if(Math.abs(b.z)>54)point(bounces?last:1-last,bounces?'':'Fora!')},
    draw(now,dt){
      pub.forEach((m,i)=>m.position.y=fest>0?Math.abs(Math.sin(now/110+i*1.500))*.8:Math.abs(Math.sin(now/600+i*2))*.12);
      for(const k of pl){const m=k.m,d=dir(k.side);m.g.position.set(k.x,0,k.z);k.so.position.set(k.x,.1,k.z);let da=null,p=k.v>3?B.anda(k.wk,Math.min(1,k.v/18)):[...PO.parado];const f=1-k.sw/.34;if(k.mer>0)p=PO.mergulho;else if(fest>0&&k.hu>0)p=(da=k.p?.av?AVA.danca(k.p.av,now/1000):null)?da.j:PO.vit;else if(fest>0)p=PO.tonto;else{p=[...p];if(k.sw>0){p[0]=-1.600+Math.sin(f*Math.PI)*-.7;p[1]=-.1}else if(k.arm||live&&last!==k.side&&mine(k)&&Math.abs(k.z-b.z)<16){p[0]=-1.100;p[1]=-.4}}
        B.pose(m,p,dt,k.sw>0?40:16);const br=m.j[0],alvY=k.sw>0?1.500-f*2.900:k.arm?1.500:.35;br.rotation.y+=(alvY-br.rotation.y)*Math.min(1,dt*(k.sw>0?45:12));m.t.rotation.y+=((k.sw>0?.7-f*1.500:k.arm?.6:0)-m.t.rotation.y)*Math.min(1,dt*25);
        const ab=k.side?0:Math.PI;m.g.rotation.y=k.mer>0?k.dv??ab:ab+(k.v>6?clamp((k.x-(k.lx??k.x))/dt*.03*d,-.6,.6):0);k.lx=k.x;m.b.rotation.x+=((k.mer>0?1.400:0)-m.b.rotation.x)*Math.min(1,dt*14);m.b.position.y=k.mer>0?.7:1.520;if(fest>0&&k.hu>0){m.g.position.y=da?da.y*1.250:Math.abs(Math.sin(now/130))*1.400;if(da)m.g.rotation.y+=da.g}}
      ball.position.set(b.x,b.y,b.z);ball.scale.setScalar(b.tp==='super'&&live?1.500:1);ball.rotation.x+=dt*9;sh.position.set(b.x,.12,b.z);alv.visible=U.state==='race'&&live&&bounces===0&&!!b.alvo;if(alv.visible){alv.position.set(clamp(b.alvo[0],-30,30),.13,b.alvo[1]);alv.scale.setScalar(1+Math.sin(now/90)*.12);alv.material.color.setHex(b.tp==='super'?0xff5a2a:0xffffff)}
      if(U.state!=='race'){const a=U.full();cam.aspect=a;cam.position.set(Math.sin(now/7000)*50,24,Math.cos(now/7000)*62);cam.lookAt(0,2,0);cam.updateProjectionMatrix();R.render(S,cam);return}
      const hs=pl.filter(k=>k.p),q=J*.7;V.forEach((v,i)=>{const s=V.length>1?i:hs[0]?.side||0,d=dir(s),k=hs.find(k=>k.side===s)||hs[0],e=Math.max(1,1.250/(v.w/v.h));cam.fov=46;const cx=(k?.x||0)*.35;cam.position.set(cx+rand(-q,q),19*e+3,d*(63*(.55+e*.45)));cam.lookAt(cx*.5,0,d*3);
        txt(v.L,name(s),score(s),'Games: '+games[s]);txt(v.R,name(1-s),score(1-s),'Games: '+games[1-s]);txt(v.C,'',k?.ft>0?k.fala:'',k&&k.sup>=1?(jog()?'Super golpe pronto!':'Super pronto: balance com força!'):'');B.ve(v,S,cam)})},
    stop(){B.semTelas();for(const k of pl){S.remove(k.m.g,k.so);k.m.livre()}pl=[]},
    info:({k})=>{if(!k||!pl.includes(k))return null;const sq=!live&&pl[sv]===k,t1=sq?'Seu saque!':`${score(k.side)} a ${score(1-k.side)}`;return jog()?joy(['Forte','Efeito','Lob',k.sup>=1?'SUPER':''],t1,'Corra até a bola e aponte para onde quer mandar'):{mode:'swing',t1,t2:k.sup>=1?'Super pronto! Balance com força!':'Balance na hora certa: cedo cruza, tarde abre.'}},
    get st(){return{pts,games,live,troca}},get pl(){return pl},get b(){return b},get tensao(){return Math.max(...games)===VIT-1&&Math.max(...pts)>=3}
  };
};
