// Tênis: os jogadores correm sozinhos, você balança na hora certa
GAMES.tenis=U=>{
  const{$,T,R,VM,flat,mg,box,clamp,rand,sfx,COL,nameOf}=U,S=U.world(0x8ec9ee),G=30;
  U.mesh(S,[[box(90,1,120),0x3f7d46,0,-.55,0],[box(34,.1,70),0x2f6fb5,0,0,0],
    ...[-35,-18,0,18,35].map(z=>z?[box(34,.02,.35),0xffffff,0,.07,z]:[box(36,2.6,.2),0xeeeeee,0,1.3,0]),...[-17,-13,0,13,17].map(x=>[box(.35,.02,x?70:36),0xffffff,x,.07,0]),
    [box(1,3.4,1),0x333333,-18.5,1.7,0],[box(1,3.4,1),0x333333,18.5,1.7,0],[box(90,9,2),0x26435c,0,4,-52],...Array.from({length:120},(_,i)=>[box(1,1.6,1),[0xe23b2e,0xffc531,0xffffff,0x9b5de0][i%4],-40+(i%40)*2,10+Math.floor(i/40)*2,-53-Math.floor(i/40)*2])]);
  const man=c=>{const g=new T.Group(),b=new T.Mesh(mg([[box(1.8,2.4,1),c,0,3.4,0],[new T.SphereGeometry(.9,10,8),0xd9a577,0,5.5,0],[box(.6,2.2,.7),0x222a3a,-.5,1.1,0],[box(.6,2.2,.7),0x222a3a,.5,1.1,0]]),VM),a=new T.Group();
    a.add(new T.Mesh(mg([[box(2,.35,.35),0xd9a577,1,0,0],[box(1.2,.3,.3),0x333333,2.4,0,0],[new T.TorusGeometry(1.1,.18,6,16),0xe23b2e,3.9,0,0]]),VM));a.position.set(.8,4,0);g.add(b,a);S.add(g);return{g,a}};
  const ball=new T.Mesh(new T.SphereGeometry(.7,14,10),flat(0xd6f23a)),sh=new T.Mesh(new T.CircleGeometry(.8,14),flat(0,{transparent:true,opacity:.35}));sh.rotation.x=-Math.PI/2;S.add(ball,sh);
  const cam=new T.PerspectiveCamera(48,1,1,400);
  let pl=[],b={x:0,y:4,z:30,vx:0,vy:0,vz:0},live=false,server=0,last=0,bounces=0,wait=0,pts=[0,0],games=[0,0],sv=0;
  const side=k=>k.side,dir=s=>s?-1:1,isBot=k=>!k.p||!U.live(k.p),name=s=>pl.filter(k=>k.side===s).map(k=>k.name).join(' e ');
  const mine=k=>{const t=pl.filter(q=>q.side===k.side);if(t.length<2)return true;return t.reduce((a,q)=>Math.abs(q.x-b.x)<Math.abs(a.x-b.x)?q:a)===k};
  function hit(k,tx,tz,time){
    last=k.side;bounces=0;live=true;b.vx=(tx-b.x)/time;b.vz=(tz-b.z)/time;b.vy=(-b.y+.7+.5*G*time*time)/time;
    // garante que passa por cima da rede
    const tn=-b.z/b.vz;if(tn>0){const y=b.y+b.vy*tn-.5*G*tn*tn;if(y<3.6)b.vy+=(3.6-y)/tn}
    k.swing=.3;sfx(500,200,.08,'triangle',.3);
  }
  function serve(k){const d=dir(k.side);b.x=k.x;b.y=6;b.z=k.z-d*1.5;hit(k,rand(-9,9),-d*rand(12,22),1.25);U.hint('')}
  function swing(k,pw){
    k.swing=.3;if(U.state!=='race')return;
    if(!live){if(k===pl[sv]&&wait<=0)serve(k);return}
    if(last===k.side||!mine(k))return;const d=dir(k.side),front=(k.z-b.z)*d; // >0 a bola ainda não chegou
    if(front>13||front<-5||Math.abs(b.x-k.x)>9||b.y>13)return;
    const t=clamp((front-3)/8,-1,1),tx=clamp(-t*12*d+rand(-2,2),-16,16),out=Math.abs(t)>.97&&pw>.85&&Math.random()<.4;
    hit(k,out?Math.sign(tx||1)*20:tx,-d*(13+pw*17),1.35-pw*.55);
  }
  function point(s,why){
    live=false;pts[s]++;wait=1.8;U.torcida(.5,1.5);sfx(700,1100,.3,'triangle');
    if(pts[s]>=4&&pts[s]-pts[1-s]>=2){games[s]++;pts=[0,0];sv=(sv+1)%pl.length;why='Game de '+name(s)}
    U.hint(why||'Ponto de '+name(s));
    if(games[s]>=2){const o=[...pl].sort((a,c)=>games[c.side]-games[a.side]);return U.finish(name(s)+' venceu!',o.map(k=>({c:k.c,name:k.name,val:games[k.side]+' games',me:!!k.p})))}
    b.vx=b.vy=b.vz=0;
  }
  const score=s=>{const a=pts[s],o=pts[1-s];if(a>=3&&o>=3)return a>o?'Vant.':'40';return['0','15','30','40'][a]||'40'};
  return{
    begin(ps){pl.forEach(k=>S.remove(k.m.g));
      pl=ps.map(p=>p.k={p,c:p.c,name:nameOf(p)});const free=[0,1,2,3].filter(c=>!ps.some(p=>p.c===c)),need=pl.length===1?1:pl.length%2;
      for(let i=0;i<need;i++)pl.push({c:free[i],name:'Computador'});
      pl.forEach((k,i)=>{k.side=i%2;const two=pl.length>2;k.home=two?(i<2?-7:7):0;k.x=k.home;k.z=dir(k.side)*31;k.swing=0;k.m=man(new T.Color(COL[k.c]).getHex())});
      pts=[0,0];games=[0,0];sv=0;live=false;wait=1.5;U.state='race';$('hud').replaceChildren();U.hint('')},
    shot(p){if(p.k)swing(p.k,p.inp.pw)},
    press(p){if(p.id==='kb'&&p.k)swing(p.k,.55)},
    step(dt){if(U.state!=='race')return;wait-=dt;
      for(const k of pl){k.swing=Math.max(0,k.swing-dt);
        let tx=k.home,tz=dir(k.side)*31;
        if(live&&last!==k.side&&mine(k)){const t=(k.z-b.z)/(b.vz||1);tx=b.x+b.vx*clamp(t,0,2)-1.5*dir(k.side);if(bounces)tz=clamp(b.z+b.vz*.3,-44,44);if(tz*dir(k.side)<8)tz=dir(k.side)*8}
        const sp=(isBot(k)?[17,22,28][U.level]:30)*dt;k.x+=clamp(tx-k.x,-sp,sp);k.z+=clamp(tz-k.z,-sp,sp);
        if(isBot(k)){
          if(!live&&k===pl[sv]&&wait<=-.8)serve(k);
          const front=(k.z-b.z)*dir(k.side);if(live&&last!==k.side&&k.swing<=0&&front<4&&front>-3){if(Math.random()<[.75,.9,.97][U.level])swing(k,rand(.2,.3+U.level*.25));else k.swing=.5}}
      }
      const s=pl[sv];
      if(!live){if(wait<=0){b.x=s.x+2*dir(s.side);b.y=4+Math.abs(Math.sin(wait*4))*2;b.z=s.z-2*dir(s.side);U.hint(s.name+' saca: balance o celular');if(!isBot(s)&&wait<-9)serve(s)}return}
      b.vy-=G*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;
      if(b.y<.7){b.y=.7;const out=Math.abs(b.x)>17.3||Math.abs(b.z)>35.3,wrong=(b.z>0?0:1)===last;bounces++;
        if(bounces===1&&(out||wrong))return point(1-last,'Fora! Ponto de '+name(1-last));if(bounces===2)return point(last);
        b.vy=Math.abs(b.vy)*.68;b.vx*=.8;b.vz*=.8;sfx(250,120,.05,'sine',.2)}
      if(Math.abs(b.z)>52)point(last);
    },
    draw(){
      const a=U.full();cam.aspect=a;const k=Math.max(1,1.5/a);cam.position.set(0,30*k,68*k);cam.lookAt(0,0,3);cam.updateProjectionMatrix();
      for(const q of pl){q.m.g.position.set(q.x,0,q.z);q.m.g.rotation.y=q.side?0:Math.PI;const t=q.swing/.3;q.m.a.rotation.y=(q.side?1:-1)*(t>0?-1.6+(1-t)*3.6:-.5)}
      ball.position.set(b.x,b.y,b.z);sh.position.set(b.x,.12,b.z);
      if(U.state==='race')U.board([0,1].map(s=>({c:pl.find(q=>q.side===s).c,name:name(s),val:score(s),sub:'Games: '+games[s],on:pl[sv].side===s})));
      R.render(S,cam)},
    stop(){},info:({k})=>k?{mode:'swing',t1:!live&&pl[sv]===k?'Seu saque!':`${score(k.side)} a ${score(1-k.side)}`,t2:''}:null,
    get st(){return{pts,games,live}}
  };
};
