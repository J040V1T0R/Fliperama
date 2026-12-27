// Tiro: arena em primeira pessoa, cada um com sua visão, todos contra todos
GAMES.tiro=U=>{
  const{$,T,R,VM,flat,mg,box,rb,ball,cyl,egg,limb,glow,out,boneco,arma,maos,tex,spots,parts,FINA,clamp,rand,pick,sfx,COL,nameOf}=U,S=new T.Scene(),FX=U.parts(S,300),A=40,GOAL=8,TIME=180,EYE=4.2;
  U.sky(S,{dir:[-40,50,-50],nuvem:1.3});S.fog=new T.Fog(0xcdeefc,70,190);const H=Math.PI/2;
  // blocos: x, z, largura, altura, fundo
  const B=[[0,0,10,7,10],[-22,-20,12,6,3],[22,20,12,6,3],[-20,18,3,6,14],[20,-18,3,6,14],[0,-27,14,3,3],[0,27,14,3,3],[-30,0,6,8,6],[30,0,6,8,6],[-11,12,4,3,4],[11,-12,4,3,4]];
  const cor=[0xe8784a,0x4a8fd0,0x5fb85a,0xe0b04a];
  {const L=[];B.forEach(([x,z,w,h,d],i)=>{const c=cor[i%4];if(i===0){L.push([rb(w,h,d,.5),0xf2e2c4,x,h/2,z],[rb(w+1,.9,d+1,.4),0xe8584a,x,h,z],[cyl(1.6,1.8,2.4),0xf2e2c4,x,h+1.4,z],[new T.ConeGeometry(2.4,2,16),0xe8584a,x,h+3.5,z]);for(const s of[-1,1])L.push([rb(3,4,.3,.3),0x8a5a34,x,2,z+s*d/2],[rb(.3,2,3,.2),0x7fd0f5,x+s*w/2,4,z])}
      else{L.push([rb(w,h,d,.3),c,x,h/2,z]);const v=w>=d,n=Math.max(2,Math.round((v?w:d)/2));for(let k=0;k<n;k++){const o=((k+.5)/n-.5)*(v?w:d)*.94;for(const s of[-1,1])L.push([rb(v?.4:.2,h*.8,v?.2:.4,.09),c,x+(v?o:s*w/2),h/2,z+(v?s*d/2:o)])}}});
    for(const s of[-1,1])for(const e of[0,1]){for(let i=0;i<10;i++){const p=-A+4+i*8,q=s*(A+1);L.push([rb(e?2:7.8,9,e?7.8:2,.4),i%2?0xf6ead0:0xffd98a,e?q:p,4.5,e?p:q],[rb(e?2.6:8,.9,e?8:2.6,.3),0xe8584a,e?q:p,9,e?p:q])}for(let i=0;i<9;i++){const p=-A+8+i*8+(i%3),q=s*(A+9+i%4*2),k=1+i%3*.3;L.push([cyl(.6*k,.9*k,9*k),0x9a6238,e?q:p,4*k,e?p:q],[ball(4*k),i%2?0x4fb848:0x74c84a,e?q:p,11*k,e?p:q],[ball(3*k),0x64cc58,e?q:p+2,13*k,e?p+1:q])}}
    S.add(new T.Mesh(mg(L),VM));const g=new T.Mesh(new T.PlaneGeometry(A*2,A*2),new T.MeshBasicMaterial({map:tex(512,(x,n)=>{spots('#e9d2a0',['#efdcb0','#e2c890'],50,16)(x,n);x.strokeStyle='#d0b47a';x.lineWidth=4;for(let i=0;i<4;i++)for(let j=0;j<4;j++)x.strokeRect(i*n/4+(j%2)*n/8,j*n/4,n/4,n/4)},5,5)}));g.rotation.x=-H;S.add(g);const f=new T.Mesh(new T.PlaneGeometry(500,500),new T.MeshBasicMaterial({color:0x7ed159}));f.rotation.x=-H;f.position.y=-.2;S.add(f)}
  const man=(c,i,p)=>{const m=boneco(U.meu(p,{pele:[0xf0b48a,0xb87748,0xf2c39a,0x8d5a3b][i%4],cab:['bone','rabo','espeto','black'][i%4],cabelo:[c,0x2b1712,0xd97a2a,0x1c1410][i%4],blusa:c,calca:0x3a4560,sapato:0x2b2430,cinto:0x5a4630,tr:[[rb(1.16,.7,.82,.25),0x3f4a5a,0,.75,0]]})),g=m.g;g.arm=out(new T.Mesh(arma('pistola'),VM));g.arm.rotation.x=H;g.arm.position.set(0,-.7,.05);g.arm.scale.setScalar(1.35);m.j[1].add(g.arm);m.b.rotation.y=Math.PI;g.mm=m;S.add(g);return g};
  // armas da arena: a pistola tem bala de sobra; as outras ficam no chão e acabam
  const AW={pistola:{n:'Pistola',d:25,r:.3,m:8,e:0},escopeta:{n:'Escopeta',d:13,b:7,r:.8,m:5,e:.06},smg:{n:'Submetralhadora',d:11,r:.09,m:30,e:.03,auto:1},fuzil:{n:'Fuzil',d:34,r:.45,m:8,e:0}},PKS=[[-12,-8],[12,8],[-33,26],[33,-26],[0,-34],[0,34],[26,33],[-26,-33]].map(([x,z],i)=>({x,z,t:['escopeta','smg','fuzil','kit'][i%4],v:0,m:null}));
  const kitG=mg([[rb(1.7,1.3,1,.25),0xffffff],[rb(.3,.9,.1,.04),0xe8352c,0,0,.5],[rb(.9,.3,.1,.04),0xe8352c,0,0,.5]]);PKS.forEach(p=>{p.m=out(new T.Mesh(p.t==='kit'?kitG:arma(p.t),VM));if(p.t!=='kit')p.m.scale.setScalar(2);S.add(p.m);S.add(new T.Mesh(mg([[cyl(1.4,1.6,.3,20),0x7a8aa8,p.x,.15,p.z],[cyl(1.1,1.1,.34,20),glow(0x7fe0ff),p.x,.16,p.z]]),VM))});
  const tracers=[],tg=mg([[box(.08,.08,1),glow(0xffe890),0,0,.5]]);
  const views=[0,1,2,3].map(()=>{const c=new T.PerspectiveCamera(70,1,.1,300),gun=new T.Group();gun.m=out(new T.Mesh(arma('pistola'),VM),FINA);gun.add(gun.m,gun.mao=out(new T.Mesh(maos('pistola'),VM),FINA));c.rotation.order='YXZ';gun.position.set(.52,-.5,-1.05);gun.scale.setScalar(.72);c.add(gun);S.add(c);return{c,gun}});
  const SPAWN=[[-33,-33],[33,33],[-33,33],[33,-33],[0,-35],[0,35]];
  let pl=[],humans=[],els=[],clock=TIME;
  const isBot=k=>!k.p||!U.live(k.p),inBox=(x,z,m)=>B.some(([bx,bz,w,,d])=>Math.abs(x-bx)<w/2+m&&Math.abs(z-bz)<d/2+m);
  function spawn(k){const o=SPAWN.slice().sort((a,b)=>Math.min(...pl.map(q=>q===k||q.dead>0?999:Math.hypot(q.x-b[0],q.z-b[1])))-Math.min(...pl.map(q=>q===k||q.dead>0?999:Math.hypot(q.x-a[0],q.z-a[1]))))[0];
    Object.assign(k,{x:o[0],z:o[1],yaw:Math.atan2(o[0],o[1]),pitch:0,hp:100,ammo:8,w:'pistola',dead:0,reload:0,cool:0,flash:0,hurt:0,shield:1.5,kick:0,wx:rand(-30,30),wz:rand(-30,30),think:0,see:0,strafe:1})}
  // distância até a primeira parede na direção do tiro
  function wall(o,d){let best=200;const P=[o.x,o.y,o.z],D=[d.x,d.y,d.z];
    for(const[x,z,w,h,dd]of B){let lo=0,hi=best,ok=true;const mn=[x-w/2,0,z-dd/2],mx=[x+w/2,h,z+dd/2];for(let i=0;i<3&&ok;i++){if(Math.abs(D[i])<1e-6){ok=P[i]>mn[i]&&P[i]<mx[i];continue}let a=(mn[i]-P[i])/D[i],b=(mx[i]-P[i])/D[i];if(a>b)[a,b]=[b,a];lo=Math.max(lo,a);hi=Math.min(hi,b);ok=lo<=hi}if(ok)best=lo}
    for(const i of[0,2])if(D[i])best=Math.min(best,((D[i]>0?A:-A)-P[i])/D[i]);if(d.y<0)best=Math.min(best,-o.y/d.y);return best}
  const eye=k=>new T.Vector3(k.x,EYE,k.z);
  const reload=k=>{if(k.w!=='pistola'){if(k.ammo<=0){k.w='pistola';k.ammo=8}return}if(!k.reload&&k.ammo<8&&!k.dead){k.reload=1.2;if(k.p)sfx(200,400,.15,'square',.08)}};
  function shoot(k){
    if(U.state!=='race'||k.dead>0||k.cool>0||k.reload>0)return;if(k.ammo<=0)return reload(k);
    const a=AW[k.w];k.ammo--;k.cool=a.r;k.kick=1;k.flash=.06;sfx(k.w==='escopeta'?150:220,40,.18,'sawtooth',k.p?.2:.08);
    const o=eye(k),d0=new T.Vector3(0,0,-1).applyEuler(new T.Euler(k.pitch,k.yaw,0,'YXZ'));
    // ajuda leve de mira: puxa o tiro para quem está quase no centro
    if(!isBot(k))for(const q of pl){if(q===k||q.dead>0)continue;const v=new T.Vector3(q.x-o.x,3-o.y,q.z-o.z),l=v.length();v.normalize();if(d0.angleTo(v)<.05&&wall(o,v)>l){d0.copy(v);break}}
    const boca=o.clone().addScaledVector(d0,1.6);boca.y-=.55;boca.x+=Math.cos(k.yaw)*.45;boca.z-=Math.sin(k.yaw)*.45;FX.emit(boca.x,boca.y,boca.z,{n:3,cor:0xffd97a,esp:1.5,vida:.07,tam:.35});
    for(let b=0;b<(a.b||1);b++){
      const d=d0.clone();if(a.e){d.x+=rand(-a.e,a.e);d.y+=rand(-a.e,a.e)*.6;d.z+=rand(-a.e,a.e);d.normalize()}
      let dist=wall(o,d),vic=null,head=false;
      for(const q of pl){if(q===k||q.dead>0)continue;const dx=q.x-o.x,dz=q.z-o.z,h2=d.x*d.x+d.z*d.z,t=(dx*d.x+dz*d.z)/h2;if(t<=0||t>=dist)continue;const y=o.y+d.y*t,off=Math.hypot(o.x+d.x*t-q.x,o.z+d.z*t-q.z);
        if(off<1.05&&y>0&&y<4.5){dist=t;vic=q;head=y>3}}
      const end=o.clone().addScaledVector(d,dist),l=new T.Mesh(tg,VM);l.position.copy(boca);l.lookAt(end);l.scale.z=boca.distanceTo(end);S.add(l);tracers.push({l,t:.05});FX.emit(end.x,end.y,end.z,{n:vic?5:3,cor:vic?0xffd23a:0xe8e0d0,esp:3,vida:.3,tam:.4,grav:10});
      if(vic&&!vic.shield&&vic.hp>0){vic.hp-=a.d*(head?2:1)*(U.regra==='vidro'?2:1);vic.hurt=.35;vic.from=k;k.hit=.12;if(vic.p)vic.p.bz++;if(k.p)U.acertou(head,vic.hp<=0);
        if(vic.hp<=0){vic.dead=2.5;vic.killer=k.name;k.kills++;if(k.p)k.p.bz++;U.impacto(.7,.05);FX.emit(vic.x,2.5,vic.z,{n:20,cor:new T.Color(COL[vic.c]).getHex(),esp:7,vida:.7,tam:.8,grav:12});if(k.p){k.msg='Você acertou '+vic.name+'!';k.mt=1.5;U.fala(k.name+' acertou '+vic.name+'!',false)}sfx(500,80,.4,'sawtooth',.2);if(k.kills>=GOAL){end_();return}}}}
    if(k.ammo<=0)reload(k)
  }
  function end_(){const o=[...pl].sort((a,b)=>b.kills-a.kills);U.finish(o[0].kills===o[1].kills?'Empate!':o[0].name+' venceu!',o.map(k=>({c:k.c,name:k.name,val:k.kills+(k.kills===1?' acerto':' acertos'),me:!!k.p})))}
  function walk(k,fx,fz,dt){const nx=clamp(k.x+fx*dt,-A+1.5,A-1.5),nz=clamp(k.z+fz*dt,-A+1.5,A-1.5);if(!inBox(nx,k.z,1.1))k.x=nx;if(!inBox(k.x,nz,1.1))k.z=nz}
  function bot(k,dt){
    const L=U.level,o=eye(k);let tgt=null,best=1e9;for(const q of pl){if(q===k||q.dead>0)continue;const v=new T.Vector3(q.x-k.x,3-EYE,q.z-k.z),l=v.length();if(l<best&&wall(o,v.normalize())>l){best=l;tgt=q}}
    k.think-=dt;if(k.think<0){k.think=rand(.8,2.5);k.strafe=Math.random()<.5?-1:1;if(Math.hypot(k.wx-k.x,k.wz-k.z)<6||Math.random()<.4){const q=pick(pl.filter(q=>q!==k));k.wx=q.x+rand(-12,12);k.wz=q.z+rand(-12,12)}}
    const face=(x,z,sp)=>{let d=Math.atan2(k.x-x,k.z-z)-k.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));k.yaw+=clamp(d,-sp*dt,sp*dt);return Math.abs(d)};
    if(tgt){k.see+=dt;const d=face(tgt.x,tgt.z,[2,3.2,4.5][L]);k.pitch=Math.atan2(3-EYE,best)+rand(-.02,.02);
      walk(k,Math.cos(k.yaw)*k.strafe*7,-Math.sin(k.yaw)*k.strafe*7,dt);
      if(k.see>[.9,.55,.3][L]&&d<.2&&k.cool<=0){const e=[.09,.055,.025][L];const y=k.yaw;k.yaw+=rand(-e,e);shoot(k);k.yaw=y;k.cool=Math.max(AW[k.w].r,AW[k.w].auto?.14:[.9,.6,.45][L])}}
    else{k.see=0;face(k.wx,k.wz,3);k.pitch=0;const px=k.x,pz=k.z;walk(k,-Math.sin(k.yaw)*11,-Math.cos(k.yaw)*11,dt);if(Math.hypot(k.x-px,k.z-pz)<4*dt){walk(k,Math.cos(k.yaw)*11*k.strafe,-Math.sin(k.yaw)*11*k.strafe,dt)}}
    if(!k.ammo)reload(k);
  }
  const rects=n=>n<2?[[0,0,1,1]]:n===2?[[0,0,.5,1],[.5,0,.5,1]]:[[0,0,.5,.5],[.5,0,.5,.5],[0,.5,.5,.5],[.5,.5,.5,.5]].slice(0,n);
  const K={};addEventListener('keydown',e=>K[e.key.toLowerCase()]=1);addEventListener('keyup',e=>K[e.key.toLowerCase()]=0);
  return{
    begin(ps){pl.forEach(k=>S.remove(k.m));
      humans=ps.map(p=>p.k={p,c:p.c,name:nameOf(p),ax:p.inp.ax,rl:p.inp.rl});pl=[...humans];
      if(pl.length<2)for(const c of[0,1,2,3].filter(c=>c!==ps[0].c).slice(0,2))pl.push({c,name:'Robô '+(pl.length)});
      pl.forEach((k,i)=>{k.m=man(new T.Color(COL[k.c]).getHex(),i,k.p);k.kills=0;k.msg='';k.mt=0;k.dead=1;});pl.forEach(spawn);clock=TIME;U.state='race';
      $('hud').replaceChildren(...humans.map((k,i)=>{const[x,y,w,h]=rects(humans.length)[i],e=document.createElement('div');e.className='v'+(humans.length>1?' m':'');e.style.cssText=`left:${x*100}%;top:${y*100}%;width:${w*100}%;height:${h*100}%`;
        e.innerHTML='<div class="cross"></div><div class="pos"></div><div class="who"></div><div class="inf"><b></b><span></span></div><div class="say"></div>';e.querySelector('.who').textContent=k.name;e.querySelector('.who').style.color=COL[k.c];k.el=['.pos','.inf b','.inf span','.say'].map(s=>e.querySelector(s));k.box=e;return e}))},
    shot(p){const k=p.k;if(!k)return;const y=k.yaw,pt=k.pitch;if(p.id!=='kb'){k.yaw+=(k.ax-p.inp.sx)*Math.PI/180*2;k.pitch=clamp(p.inp.sy*Math.PI/180*1.2,-.7,.7)}shoot(k);k.yaw=y;k.pitch=pt},
    mouse(p,type,e){const k=p.k;if(!k)return;if(type==='up')k.seg=0;if(type==='down'){k.seg=1;$('cv').requestPointerLock?.()?.catch?.(()=>{});shoot(k)}if(type==='move'&&document.pointerLockElement){k.yaw-=e.movementX*.003;k.pitch=clamp(k.pitch-e.movementY*.003,-.7,.7)}},
    step(dt){if(U.state!=='race')return;clock-=dt;if(clock<=0)return end_();
      for(let i=tracers.length-1;i>=0;i--){const t=tracers[i];if((t.t-=dt)<0){S.remove(t.l);tracers.splice(i,1)}}
      FX.step(dt);for(const p of PKS){p.v-=dt;p.m.visible=p.v<=0;p.m.position.set(p.x,2.2+Math.sin(clock*3)*.25,p.z);p.m.rotation.y+=dt*2;if(p.v<=0)for(const k of pl)if(k.dead<=0&&Math.hypot(k.x-p.x,k.z-p.z)<2.4&&(p.t!=='kit'||k.hp<100)){p.v=14;if(p.t==='kit')k.hp=100;else{k.w=p.t;k.ammo=AW[p.t].m;k.reload=0}if(k.p){k.msg=p.t==='kit'?'Vida cheia!':AW[p.t].n+'!';k.mt=1.2;sfx(500,1000,.2,'triangle')}break}}
      for(const k of pl){k.hit=Math.max(0,(k.hit||0)-dt);
        for(const n of['cool','flash','hurt','shield','mt'])k[n]=Math.max(0,k[n]-dt);k.kick=Math.max(0,k.kick-dt*7);
        if(k.dead>0){k.dead-=dt;if(k.dead<=0)spawn(k);continue}
        if(k.reload>0){k.reload-=dt;if(k.reload<=0){k.reload=0;k.ammo=8}}
        if(isBot(k)){bot(k,dt);continue}
        const i=k.p.inp;let mx=i.mx,my=i.my;
        if(k.p.id==='kb'){mx=(K.d?1:0)-(K.a?1:0);my=(K.w?1:0)-(K.s?1:0);if(K.r)reload(k);if(k.seg&&AW[k.w].auto)shoot(k);if(document.pointerLockElement==null){k.yaw-=((K.arrowright?1:0)-(K.arrowleft?1:0))*2.2*dt}}
        else{if(i.h[0]&&AW[k.w].auto)shoot(k);const d=i.ax-k.ax;k.ax=i.ax;if(Math.abs(d)<60)k.yaw-=d*Math.PI/180*2;k.pitch=clamp(i.ay*Math.PI/180*1.2,-.7,.7);if(i.ay<-35)reload(k);if(i.rl!==k.rl){k.rl=i.rl;reload(k)}}
        const sn=Math.sin(k.yaw),cs=Math.cos(k.yaw);walk(k,(-sn*my+cs*mx)*13,(-cs*my-sn*mx)*13,dt);
      }
    },
    draw(){
      for(const k of pl){const j=k.m.mm.j,an=Math.hypot(k.x-(k.ox||0),k.z-(k.oz||0));k.ps=(k.ps||0)+Math.min(an,.6)*.9;const s=Math.sin(k.ps),r=an>.02;k.ox=k.x;k.oz=k.z;[-1.45-k.pitch,-.15,-1.3-k.pitch,-.5,r?s*.8:.05,r?.3+Math.max(0,-s)*.7:.05,r?-s*.8:-.05,r?.3+Math.max(0,s)*.7:.05].forEach((v,i)=>j[i].rotation.x=v);j[2].rotation.y=-.5;k.m.mm.t.rotation.y=.3;k.m.mm.hd.rotation.y=-.3;if(k.m.a!==k.w){k.m.a=k.w;k.m.arm.geometry=k.m.arm.out.geometry=arma(k.w)}
        k.m.position.set(k.x,0,k.z);k.m.rotation.set(k.dead>0?-1.5:0,k.yaw,0);k.m.visible=k.dead<=0||k.dead>1.4;if(k.shield>0&&k.dead<=0)k.m.visible=(performance.now()%200)<130}
      if(U.state!=='race'){const a=U.full(),v=views[0];v.gun.visible=false;const t=performance.now()/9000;v.c.aspect=a;v.c.fov=55;v.c.position.set(Math.cos(t)*62,38,Math.sin(t)*62);v.c.lookAt(0,0,0);v.c.updateProjectionMatrix();R.render(S,v.c);return}
      const rs=rects(humans.length),W=innerWidth,H=innerHeight;if(humans.length===3){R.setViewport(0,0,W,H);R.setScissor(W/2,0,W/2,H/2);R.setClearColor(0x15171f);R.clear()}
      humans.forEach((k,i)=>{const[x,y,w,h]=rs[i],v=views[i],r=[x*W,(1-y-h)*H,w*W,h*H];R.setViewport(...r);R.setScissor(...r);v.c.aspect=r[2]/r[3];v.c.fov=v.c.aspect>1.2?70:Math.min(90,2*Math.atan(.8/v.c.aspect)*57.3);v.c.updateProjectionMatrix();
        v.c.position.set(k.x,k.dead>0?1.5:EYE,k.z);v.c.rotation.set(k.pitch+k.kick*.04,k.yaw,k.dead>0?.5:0);v.gun.visible=!k.dead;if(v.a!==k.w){v.a=k.w;v.gun.m.geometry=v.gun.m.out.geometry=arma(k.w);v.gun.mao.geometry=v.gun.mao.out.geometry=maos(k.w,0x5a6a88)}v.gun.position.z=-1.05+k.kick*.18;v.gun.rotation.x=k.kick*.3-(k.reload>0?1:0);
        k.m.visible=false;const others=views.map(q=>q.gun);others.forEach(g=>{if(g!==v.gun)g.visible=false});R.render(S,v.c);k.m.visible=k.dead<=0||k.dead>1.4});
      for(const k of humans){const[a,b,c,d]=k.el,set=(e,v)=>{if(e._v!==v){e._v=v;e.textContent=v}};set(a,String(Math.max(0,k.hp)));set(b,`${k.kills}/${GOAL} acertos`);set(c,AW[k.w].n+': '+(k.reload>0?'recarregando':k.ammo)+` · ${Math.floor(clock/60)}:${String(Math.floor(clock%60)).padStart(2,'0')}`);
        set(d,k.dead>0?k.killer+' te acertou':k.p.id!=='kb'&&!k.p.conn?'Celular desconectado':k.mt>0?k.msg:'');k.box.firstChild.style.borderColor=k.hit>0?'#ff5a4a':'#fff';k.box.firstChild.style.transform=k.hit>0?'scale(1.4)':'';k.box.style.boxShadow=k.hurt>0?`inset 0 0 90px rgba(230,30,30,${k.hurt*2})`:''}
    },
    stop(){document.exitPointerLock?.();tracers.forEach(t=>S.remove(t.l));tracers.length=0},
    info:({k})=>k?{mode:'gun',t1:k.dead>0?'Você caiu!':`Vida ${Math.max(0,k.hp)} · Balas ${k.reload>0?'…':k.ammo}`,t2:''}:null,
    get st(){return{kills:pl.map(k=>k.kills),clock}},get pl(){return pl}
  };
};
