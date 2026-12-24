// Boliche: 5 jogadas por pessoa, pontuação de verdade (strike e spare)
GAMES.boliche=U=>{
  const{$,T,R,VM,flat,mg,box,clamp,rand,sfx,COL,nameOf}=U,S=U.world(0x151826),N=5,HW=5,PZ=-60,RB=1.15,RP=.62;
  U.mesh(S,[[box(HW*2,.4,84),0xd9a760,0,-.2,-32],...[-1,1].flatMap(s=>[[box(2.2,.2,84),0x2a2a33,s*(HW+1.1),-.7,-32],[box(.8,1.4,84),0x3b4a8c,s*(HW+2.6),0,-32]]),[box(16,8,1),0x26243f,0,3,-76],[box(14,.6,.4),0xe23b2e,0,7,-75.4],
    ...[-3,0,3].map(x=>[box(.5,.03,1.6),0x7a4a20,x,.02,-16]),[box(HW*2,.03,.3),0x7a4a20,0,.02,0]]);
  const pinG=mg([[new T.CylinderGeometry(.34,.55,1.5,12),0xffffff,0,.75,0],[new T.SphereGeometry(.34,10,8),0xffffff,0,2.35,0],[new T.CylinderGeometry(.22,.34,.8,10),0xffffff,0,1.85,0],[new T.CylinderGeometry(.3,.3,.25,10),0xd8342a,0,1.85,0]]);
  const SPOT=[[0,0],[-1,1],[1,1],[-2,2],[0,2],[2,2],[-3,3],[-1,3],[1,3],[3,3]];
  const pins=SPOT.map(()=>{const m=new T.Mesh(pinG,VM);S.add(m);return{m,x:0,z:0,vx:0,vz:0,down:false,gone:false,f:0,a:0}});
  const ball=new T.Mesh(new T.SphereGeometry(RB,20,16),new T.MeshLambertMaterial({color:0x2f7fe0}));ball.add(new T.Mesh(new T.SphereGeometry(.22,8,6),flat(0x111111)));ball.children[0].position.y=1.05;S.add(ball);
  const guide=new T.Mesh(box(.15,.02,26),flat(0xffffff,{transparent:true,opacity:.6}));S.add(guide);
  const cam=new T.PerspectiveCamera(46,1,.5,300);
  let pl=[],turn=0,frame=0,b=null,x=0,ang=0,t=0,wait=0,charge=0,cz=14;
  const me=()=>pl[turn],isBot=k=>!k.p||!U.live(k.p);
  const rack=()=>pins.forEach((p,i)=>Object.assign(p,{x:SPOT[i][0]*1.45,z:PZ-SPOT[i][1]*2.3,vx:0,vz:0,down:false,gone:false,f:0}));
  function score(fr){const all=fr.flat();let s=0,i=0;for(let f=0;f<N;f++){const r=fr[f];if(!r)break;if(f===N-1){s+=r.reduce((a,c)=>a+c,0);break}
      s+=r.reduce((a,c)=>a+c,0);if(r[0]===10)s+=(all[i+1]||0)+(all[i+2]||0);else if(r[0]+(r[1]||0)===10)s+=all[i+2]||0;i+=r.length}return s}
  function ready(){b=null;t=0;charge=0;wait=isBot(me())?1.4:0;x=0;ang=0;cz=14;U.hint('Vez de '+me().name)}
  function roll(pw,spin){if(b||U.state!=='race')return;const v=28+pw*38;b={x,z:2,vx:Math.sin(ang)*v,vz:-v*Math.cos(ang),spin};t=0;sfx(90,60,.9,'sawtooth',.08);U.hint('')}
  function phys(dt){
    if(b){const gut=Math.abs(b.x)>HW-.2;if(gut){b.x=Math.sign(b.x)*(HW+1.1);b.vx=0}else if(b.z<-14)b.vx+=b.spin*dt;b.x+=b.vx*dt;b.z+=b.vz*dt}
    for(const p of pins){if(p.gone)continue;p.x+=p.vx*dt;p.z+=p.vz*dt;const v=Math.hypot(p.vx,p.vz);if(v){const f=Math.max(0,v-14*dt)/v;p.vx*=f;p.vz*=f}
      if(Math.abs(p.x)>HW){p.x=Math.sign(p.x)*HW;p.vx*=-.5}if(p.z<PZ-12)p.vz=Math.abs(p.vz)*.3}
    const col=(a,c,d,ma,mc)=>{let dx=c.x-a.x,dz=c.z-a.z;const l=Math.hypot(dx,dz);if(l>=d||!l)return;dx/=l;dz/=l;const o=d-l;c.x+=dx*o;c.z+=dz*o;const rel=(a.vx-c.vx)*dx+(a.vz-c.vz)*dz;if(rel<=0)return;const j=1.75*rel/(1/ma+1/mc);a.vx-=j/ma*dx;a.vz-=j/ma*dz;c.vx+=j/mc*dx;c.vz+=j/mc*dz;
      if(rel>4){for(const q of[a,c])if(q!==b&&!q.down){q.down=true;q.a=Math.atan2(c.vx-a.vx+dx*rel,c.vz-a.vz+dz*rel);sfx(rand(500,900),200,.06,'square',.1)}}};
    for(const p of pins){if(p.gone)continue;if(b)col(b,p,RB+RP,5,1);for(const q of pins)if(q!==p&&!q.gone&&(p.vx||p.vz))col(p,q,RP*2.5,1,1)}
  }
  function after(){
    const k=me(),down=pins.filter(p=>p.down&&!p.gone).length,fr=k.fr[frame]||(k.fr[frame]=[]);fr.push(down);pins.forEach(p=>{if(p.down)p.gone=true;p.vx=p.vz=0});
    const left=pins.filter(p=>!p.gone).length,last=frame===N-1,strike=down===10&&(fr.length===1||last),spare=!strike&&!left;
    let done=last?fr.length===3||(fr.length===2&&fr[0]+fr[1]<10):strike||fr.length===2;
    U.hint(strike?'STRIKE!':spare?'Spare!':down+(down===1?' pino':' pinos'));if(strike||spare){sfx(600,1300,.5,'triangle');U.torcida(strike?1:.6,2);U.fala(strike?'Strike!':'Spare!')}else if(!down)U.ohh(.6);
    if(done){turn++;if(turn>=pl.length){turn=0;frame++}if(frame>=N){const o=[...pl].sort((a,c)=>score(c.fr)-score(a.fr));return U.finish(o[0].name+' venceu!',o.map(q=>({c:q.c,name:q.name,val:score(q.fr)+' pts',me:!!q.p})))}rack()}
    else if(!left)rack();
    const h=$('hud').querySelector(':scope>.hint').textContent;ready();U.hint(h+'  Vez de '+me().name);
  }
  return{
    begin(ps){pl=ps.map(p=>p.k={p,c:p.c,name:nameOf(p),fr:[]});if(pl.length<2)pl.push({c:[2,1,0,3].find(c=>c!==ps[0].c),name:'Computador',fr:[]});turn=0;frame=0;rack();U.state='race';$('hud').replaceChildren();ready()},
    shot(p){if(p.k&&p.k===me())roll(p.inp.pw,clamp(p.inp.tw,-60,60)*.18)},
    mouse(p,type,e){if(p.k!==me()||b)return;if(type==='move'){x=clamp((e.clientX/innerWidth*2-1)*8,-HW+1,HW-1)}if(type==='down')charge=performance.now();if(type==='up'&&charge){roll(clamp((performance.now()-charge)/1400,.1,1),0);charge=0}},
    step(dt){if(U.state!=='race')return;
      if(b){t+=dt;for(let i=0;i<6;i++)phys(dt/6);if(t>6||(b.z<PZ-9&&pins.every(p=>p.gone||Math.hypot(p.vx,p.vz)<.6))||(b.z<PZ-14&&t>1))after();return}
      const k=me();if(isBot(k)){wait-=dt;if(wait<0){const e=[2.2,1.3,.5][U.level];x=(Math.random()<.5?-.6:.6)+rand(-e,e);ang=rand(-e,e)*.004;roll(rand(.5,.9),0)}}
      else if(k.p.id!=='kb'){x=clamp(k.p.inp.ax/22,-1,1)*(HW-1);ang=clamp(k.p.inp.ax,-30,30)*.0006}},
    draw(now,dt){
      const a=U.full();cam.aspect=a;cam.fov=a<1.3?64:46;const tz=b?Math.max(PZ+20,b.z+13):14;cz+=(tz-cz)*Math.min(1,dt*6);cam.position.set(0,7.5,cz);cam.lookAt(0,0,cz-24);cam.updateProjectionMatrix();
      for(const p of pins){p.f+=((p.down?1.5:0)-p.f)*Math.min(1,dt*10);p.m.visible=!p.gone;p.m.position.set(p.x,0,p.z);p.m.rotation.set(Math.cos(p.a)*p.f,0,-Math.sin(p.a)*p.f)}
      ball.position.set(b?b.x:x,RB,b?b.z:2);if(b){ball.rotation.x+=b.vz*dt/RB}else ball.rotation.set(0,0,0);if(pl.length)ball.material.color.set(COL[me()?.c??0]);
      guide.visible=!b;guide.position.set(x-Math.sin(ang)*-13,.05,-12);guide.rotation.y=-ang;
      if(U.state==='race')U.board(pl.map((k,i)=>({c:k.c,name:k.name,val:score(k.fr),sub:k.fr.map(f=>f[0]===10?'X':f.join(' ')).join(' | ')||'—',on:i===turn})));
      R.render(S,cam)},
    stop(){},info:({k})=>k?{mode:'bowl',turn:k===me()&&!b,t1:k===me()?`Sua vez! Jogada ${frame+1} de ${N}`:'Vez de '+me().name,t2:k===me()?'Aponte para posicionar. Segure, balance e solte.':`Seus pontos: ${score(k.fr)}`}:null,
    get st(){return{frame,turn,pts:pl.map(k=>score(k.fr)),rolling:!!b}},score
  };
};
