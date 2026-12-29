// Sinuca em primeira pessoa: você fica atrás do taco, dentro do bar
GAMES.sinuca=U=>{
  const{$,T,R,VM,flat,mg,box,rb,ball,cyl,egg,limb,glow,out,boneco,tex,parts,clamp,rand,pick,sfx,hiss,COL,nameOf}=U,W=100,H=50,r=1.4,Y=.5,Q=Math.PI/2,S=new T.Scene(),FX=parts(S,200);
  S.background=new T.Color(0x2a1a22);S.add(new T.HemisphereLight(0xfff0dc,0x7a4a4a,.68));{const l=new T.DirectionalLight(0xffe6c0,.5);l.position.set(30,80,40);S.add(l)}
  /* ---- mesa ---- */
  const PK=[[-50.6,-25.6],[0,-26.8],[50.6,-25.6],[-50.6,25.6],[0,26.8],[50.6,25.6]];
  { const L=[[rb(116,7,66,2.5),0x7a3f22,0,-5.6,0],[box(103,1,53),0x1f9a68,0,-1.4,0]],F=0x178055,M=0x8f4d2a;
    for(const s of[-1,1]){for(const q of[-1,1])L.push([rb(43.5,2.5,3.2,.8),F,q*24.8,.4,s*26.5],[rb(46,2.6,5,1),M,q*25,.6,s*30.4]);L.push([rb(3.2,2.5,43.5,.8),F,s*51.5,.4,0],[rb(5,2.6,46,1),M,s*55.4,.6,0]);for(const q of[-1,1])L.push([rb(7,28,7,1.5),0x5f2f1c,s*48,-20,q*24],[ball(1.1),0xffd98a,s*56,.9,q*12.5],[ball(.5),0xffffff,s*55.4,1.9,q*12]);for(const x of[-37,-25,-12.5,12.5,25,37])L.push([ball(.5,8,6),0xffffff,x,1.9,s*30.4])}
    for(const[x,z]of PK){L.push([cyl(3.7,3.2,5,20),0x0a0a10,x,-3,z],[new T.TorusGeometry(3.9,.8,8,22),0x2b1a18,x,1,z*1.03,Q,0,0])}
    S.add(new T.Mesh(mg(L),VM));for(const[x,z]of PK){const m=new T.Mesh(new T.CircleGeometry(3.3,22),flat(0x05050a));m.rotation.x=-Q;m.position.set(x,-.82,z);S.add(m)}}
  /* ---- bar ---- */
  { const L=[],X=170,Z=130,F=-34;L.push([box(X*2,2,Z*2),0x5a3428,0,F-1,0]);for(let i=0;i<17;i++)L.push([box(X*2,.4,.7),0x482820,0,F+.1,-Z+i*16]);
    for(const s of[-1,1]){L.push([box(X*2,120,3),0x8a3f46,0,F+60,s*Z],[box(3,120,Z*2),0x7a3a48,s*X,F+60,0],[box(X*2,34,2),0x5f3526,0,F+17,s*(Z-2)],[box(2,34,Z*2),0x5f3526,s*(X-2),F+17,0],[box(X*2,2.4,3),0xc98a4b,0,F+35,s*(Z-3)],[box(3,2.4,Z*2),0xc98a4b,s*(X-3),F+35,0]);for(let i=0;i<14;i++)L.push([box(1,30,1),0x48281e,-150+i*23,F+17,s*(Z-3.4)])}L.push([box(X*2,2,Z*2),0x3a2230,0,F+112,0]);
    // balcão com garrafas
    L.push([rb(150,36,16,2),0x7a4426,-40,F+18,-98],[rb(156,3,21,1.2),0xd9a05a,-40,F+37,-97],[box(150,3,8),0x5f3526,-40,F+62,-122],[box(150,3,8),0x5f3526,-40,F+82,-122],[box(156,46,1),0x9fd8ea,-40,F+76,-127.5]);const gc=[0x4fb86a,0xe8a23a,0xc9483e,0x5aa0e8,0xe8e0c0,0x9b5de0];for(let i=0;i<26;i++)for(const y of[63.5,83.5]){const h=9+(i*7+y|0)%5;L.push([cyl(1.7,1.7,h,10),gc[(i*3+(y|0))%6],-110+i*5.6,F+y+h/2,-122],[cyl(.6,.8,3,8),gc[(i*3+(y|0))%6],-110+i*5.6,F+y+h+1.5,-122])}
    for(let i=0;i<6;i++){const x=-100+i*25;L.push([cyl(6,6,2.6,18),0xd8443e,x,F+25,-80],[cyl(1,1,24,8),0x9aa4b8,x,F+12,-80],[cyl(5,6,1.4,18),0x9aa4b8,x,F+.8,-80])}
    // luminária, letreiro, dardos, jukebox, janelas
    L.push([rb(74,5,17,2),0x2f8a5a,0,47,0],[rb(68,1,12,.4),glow(0xfff2c0),0,44.2,0],[cyl(.4,.4,34,6),0x2b2230,-28,64,0],[cyl(.4,.4,34,6),0x2b2230,28,64,0]);
    const N=(x,y,w,h,c,rz=0)=>L.push([rb(w,h,1.4,.6),glow(c),x,y,-126,0,0,rz]);
    L.push([cyl(13,13,2,28),0x20202c,100,20,-127,Q,0,0],[cyl(11,11,2.6,28),0xf0e2c0,100,20,-127,Q,0,0],[cyl(7.5,7.5,3,28),0xc9483e,100,20,-127,Q,0,0],[cyl(4,4,3.4,24),0xf0e2c0,100,20,-127,Q,0,0],[cyl(1.4,1.4,3.8,16),0x2f8a5a,100,20,-127,Q,0,0]);
    L.push([rb(26,46,15,7),0xc9483e,140,F+23,-112],[rb(20,18,16,5),glow(0xffd23a),140,F+32,-111.6],[rb(21,3,17,1.2),glow(0x4fe0ff),140,F+18,-111.6],[rb(21,3,17,1.2),glow(0xff4fa3),140,F+12,-111.6]);
    for(const x of[-110,-35,40,115])L.push([rb(46,44,2,1.5),0x3a2018,x,24,127],[box(41,39,2.4),0x26305e,x,24,126.8],[box(1.6,39,3),0x3a2018,x,24,126.4],[box(41,1.6,3),0x3a2018,x,24,126.4],[ball(3),glow(0xfff2c0),x+10,33,125.8]);
    for(const s of[-1,1])for(let i=0;i<3;i++){const z=-60+i*60,x=s*140;L.push([cyl(15,15,2,24),0xc98a4b,x,F+28,z],[cyl(1.6,2,27,8),0x3a2018,x,F+14,z],[cyl(1.6,1.6,6,10),0xffd98a,x-3,F+32,z+2],[cyl(1.7,1.7,1.4,10),0xffffff,x-3,F+35.6,z+2],[rb(30,20,2,1),[0xe8a23a,0x5aa0e8,0x4fb86a][i],s*166,22,z,0,Q,0],[rb(22,13,2.4,1),0xf0e2c0,s*165.6,22,z,0,Q,0])}
    S.add(new T.Mesh(mg(L),VM));const N2=[];for(const[x,w,c]of[[-86,18,0xff4fa3],[-62,18,0x4fe0ff],[-38,18,0xffd23a],[-14,18,0xff4fa3],[10,18,0x4fe0ff]])N2.push([new T.TorusGeometry(6,1,8,20),glow(c),x+0,F+103,-126]);S.add(new T.Mesh(mg(N2),VM));
    const c=document.createElement('canvas');c.width=512;c.height=96;const x=c.getContext('2d');x.font='800 74px Sora, sans-serif';x.textAlign='center';x.fillStyle='#ffd23a';x.shadowColor='#ff4fa3';x.shadowBlur=18;x.fillText('SINUCA BAR',256,72);const m=new T.Mesh(new T.PlaneGeometry(90,17),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true}));m.position.set(60,56,-127);S.add(m)}
  // quem assiste
  const gente=[[-128,-28,-68,1.2,1],[128,-28,-50,-1.2,1],[124,-28,64,-1.8,1],[-124,-28,52,1.9,1],[-75,-10,-80,0,2],[-25,-10,-80,.3,2],[25,-10,-80,-.2,2]].map(([x,,z,ry,t],i)=>{const m=boneco({pele:[0xf0b48a,0xb87748,0xf2c39a,0x8d5a3b][i%4],cab:['rabo','black','bone','espeto','curto','palha','moicano'][i],cabelo:[0x2b1712,0x1c1410,0xe8453a,0xffb52e,0x5a2f1c,0xe8cf94,0x4fe0ff][i],blusa:[0xe8a23a,0x5aa0e8,0x4fb86a,0xc9483e,0x9b5de0,0xe85d9e,0x3fb8b0][i],calca:0x3a4560,manga:i%2+1},U.FINA);m.g.scale.setScalar(15.5);m.g.position.set(x*1.06,-34+(t===2?14:0),z*.95+(t===2?6:0));m.g.rotation.y=ry;m.sen=t===2;S.add(m.g);return m});
  let feliz=0;const rivais=[];

  /* ---- bolas ---- */
  const BC=['#ffffff','#f5c518','#2766d8','#d8342a','#7b3fbf','#f07c1f','#1f9d55','#8d2f2f','#26262e','#e85d9e'],geo=ball(r,24,18);
  const balls=BC.map((c,i)=>{const t=tex(256,(x,n)=>{x.fillStyle=i===9?'#fff':c;x.fillRect(0,0,n,n);if(i===9){x.fillStyle=c;x.fillRect(0,n*.28,n,n*.44)}if(i)for(const u of[.25,.75]){x.fillStyle='#fff';x.beginPath();x.ellipse(n*u,n/2,n*.085,n*.17,0,0,7);x.fill();x.save();x.translate(n*u,n/2);x.scale(.5,1);x.fillStyle='#15121c';x.font='800 '+n*.24+'px Sora, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(i,0,n*.015);x.restore()}else for(const u of[.1,.35,.6,.85]){x.fillStyle='#e8453a';x.beginPath();x.ellipse(n*u,n/2,n*.018,n*.036,0,0,7);x.fill()}});
    const m=new T.Mesh(geo,new T.MeshPhongMaterial({map:t,shininess:120,specular:0x999999})),s=new T.Mesh(new T.CircleGeometry(r*1.05,18),flat(0,{transparent:true,opacity:.3,depthWrite:false}));s.rotation.x=-Q;S.add(m,s);return{m,s,x:0,z:0,y:0,vx:0,vz:0,out:false}});
  /* ---- taco e mão ---- */
  const cue=new T.Group();cue.add(out(new T.Mesh(mg([[cyl(.36,.62,30),0xe8bd7a,0,0,16,-Q,0,0],[cyl(.62,.95,28),0x4a2230,0,0,45,-Q,0,0],[cyl(.38,.38,1.2),0xffffff,0,0,.9,-Q,0,0],[cyl(.34,.36,.5),0x4a8ad8,0,0,.2,-Q,0,0],[cyl(.66,.66,1.4),0xffd23a,0,0,31,-Q,0,0]]),VM)));S.add(cue);
  const mao=new T.Group(),ms=[];mao.add(out(new T.Mesh(mg([[egg(1.9,1,2.2),0xf0b48a,-.9,-.35,1],[limb(.55,.42,2.4),0xf0b48a,-.7,-.1,-.6,1.35,0,0],[limb(.52,.4,2.3),0xf0b48a,-1.8,-.15,-.5,1.35,0,-.2],[limb(.48,.38,2),0xf0b48a,-2.6,-.3,0,1.35,0,-.35],[limb(.55,.45,1.7),0xf0b48a,.7,.5,.6,1.5,0,.3],[limb(1.35,2.3,20),0x3a4a78,-1.2,.1,3.4,-1.45,0,-.22]]),VM)));S.add(mao);
  const lnM=(c,o)=>{const m=new T.Mesh(new T.PlaneGeometry(1,1),flat(c,{transparent:true,opacity:o,depthWrite:false}));m.rotation.order='YXZ';m.rotation.x=-Q;S.add(m);return m},ln=lnM(0xffffff,.65),l2=lnM(0xffd23a,.8),risca=(m,x,z,a,t,w)=>{m.position.set(x+Math.cos(a)*t/2,-.75,z+Math.sin(a)*t/2);m.scale.set(t,w,1);m.rotation.y=-a};
  const ghost=new T.Mesh(new T.RingGeometry(r*.8,r,24),flat(0xffffff,{side:T.DoubleSide}));ghost.rotation.x=-Q;S.add(ghost);

  const cam=new T.PerspectiveCamera(56,1,.5,700),cp=new T.Vector3(0,60,90),cl=new T.Vector3(),tp=new T.Vector3(),tl=new T.Vector3();
  let pl=[],turn=0,base=0,ang=0,alt=9,moving=false,pot=0,foul=false,wait=0,charge=0,golpe=0,forca=0,t0=0,N=9,ult=null,alvo=null;
  const me=()=>pl[turn],isBot=k=>!k.p||!U.live(k.p);
  function melhor(){const c=balls[0];let best=null;
    for(const b of balls.slice(1))if(!b.out)for(const[px,pz]of PK){const d=Math.hypot(px-b.x,pz-b.z),gx=b.x-(px-b.x)/d*2*r,gz=b.z-(pz-b.z)/d*2*r,dg=Math.hypot(gx-c.x,gz-c.z),a=Math.atan2(gz-c.z,gx-c.x),cut=Math.cos(a-Math.atan2(pz-b.z,px-b.x));
      const livre=(x,z,A,D,ig)=>balls.every(o=>{if(o.out||ig.includes(o))return true;const ox=o.x-x,oz=o.z-z,p=ox*Math.cos(A)+oz*Math.sin(A);return p<0||p>D||Math.hypot(ox-p*Math.cos(A),oz-p*Math.sin(A))>1.9*r});
      const sc=cut*100-d*.4-dg*.3-(cut<.15?200:0)-(livre(c.x,c.z,a,dg,[c,b])?0:120)-(livre(b.x,b.z,Math.atan2(pz-b.z,px-b.x),d,[b])?0:90);if(!best||sc>best.sc)best={sc,a,d:d+dg,b}}
    return best}
  function startTurn(){const c=balls[0],b=melhor();alvo=b?.b;base=alvo?Math.atan2(alvo.z-c.z,alvo.x-c.x):0;ang=base;moving=false;pot=0;foul=false;wait=isBot(me())?2.4:0;charge=0;golpe=0;U.hint('Vez de '+me().name)}
  function shoot(pw){if(moving||golpe||U.state!=='race')return;forca=pw;golpe=.13;charge=0}
  function bate(){const c=balls[0],v=22+forca*165;c.vx=Math.cos(ang)*v;c.vz=Math.sin(ang)*v;moving=true;t0=0;hiss(.05,.5,3500);sfx(700,250,.05,'triangle',.3);FX.emit(c.x-Math.cos(ang)*r,Y+.4,c.z-Math.sin(ang)*r,{n:7,cor:0x8fc0ff,esp:4,vida:.4,tam:.5});U.hint('')}
  function bot(){const b=melhor();if(!b)return;ang=b.a+rand(-1,1)*[.06,.03,.011][U.level];shoot(clamp(b.d/190,.22,.75))}
  function phys(dt){
    for(const b of balls){if(b.out)continue;b.x+=b.vx*dt;b.z+=b.vz*dt;const v=Math.hypot(b.vx,b.vz);if(v){const f=Math.max(0,v-(8+v*.5)*dt)/v;b.vx*=f;b.vz*=f}
      if(PK.some(([x,z],i)=>Math.hypot(x-b.x,z-b.z)<(i%3===1?3.4:3.9))){b.out=true;b.fall=.6;hiss(.25,.45,500);sfx(260,70,.25,'sine',.35);if(b===balls[0]){foul=true;U.narra('festa.branca');U.ohh(.7)}else{pot++;U.narra('festa.bola',me());feliz=1.6;U.torcida(.5,1.6);ult=b}continue}
      for(const[k,l,v2]of[['x',W/2-r,'vx'],['z',H/2-r,'vz']])if(Math.abs(b[k])>l){if(Math.abs(b[v2])>12)hiss(.06,Math.min(.3,Math.abs(b[v2])/250),700);b[k]=Math.sign(b[k])*l;b[v2]*=-.8}}
    for(let i=0;i<balls.length;i++)for(let j=i+1;j<balls.length;j++){const a=balls[i],b=balls[j];if(a.out||b.out)continue;let dx=b.x-a.x,dz=b.z-a.z;const d=Math.hypot(dx,dz);if(d>=2*r||!d)continue;dx/=d;dz/=d;const o=(2*r-d)/2;a.x-=dx*o;a.z-=dz*o;b.x+=dx*o;b.z+=dz*o;const p=(a.vx-b.vx)*dx+(a.vz-b.vz)*dz;if(p>0){const q=p*.97;a.vx-=q*dx;a.vz-=q*dz;b.vx+=q*dx;b.vz+=q*dz;if(p>5){sfx(2300,1500,.03,'triangle',Math.min(.35,p/220));hiss(.02,Math.min(.4,p/220),6000)}}}
  }
  function end(){const o=[...pl].sort((a,b)=>b.pts-a.pts);U.finish(o.length>1&&o[0].pts===o[1].pts?'Empate!':o[0].name+' venceu!',o.map(k=>({c:k.c,name:k.name,val:k.pts+(k.pts===1?' bola':' bolas'),me:!!k.p})))}
  function resolve(){const k=me();k.pts+=pot;if(foul){k.pts=Math.max(0,k.pts-1);const c=balls[0];c.out=false;c.x=-25;c.z=0;while(balls.slice(1).some(b=>!b.out&&Math.hypot(b.x-c.x,b.z-c.z)<2.9))c.x-=1}
    if(balls.slice(1).every(b=>b.out))return end();const d=foul?'Branca caiu: -1. ':pot?'Boa! Joga de novo. ':'';if(foul||!pot)turn=(turn+1)%pl.length;startTurn();U.hint(d+'Vez de '+me().name)}
  const eixo=new T.Vector3(),qq=new T.Quaternion();
  return{
    begin(ps){rivais.forEach(k=>{S.remove(k.g);k.livre()});rivais.length=0;pl=ps.map(p=>p.k={p,c:p.c,name:nameOf(p),pts:0});if(pl.length<2)pl.push({c:[2,1,0,3].find(c=>c!==ps[0].c),name:'Computador',pts:0});turn=0;N=U.noite?5:9;
      pl.forEach((k,i)=>{const m=boneco(U.meu(k.p,{pele:[0xf0b48a,0xb87748,0xf2c39a,0x8d5a3b][i],cab:['bone','rabo','espeto','black'][i],cabelo:[COL[k.c],0x2b1712,0xd97a2a,0x1c1410][i],blusa:new T.Color(COL[k.c]).getHex(),calca:0x2b3048}),U.FINA);m.g.scale.setScalar(15.5);const t=out(new T.Mesh(mg([[cyl(.05,.09,4.2),0xe8bd7a,0,.5,0]]),VM));t.position.set(.95,1.6,.35);m.g.add(t);S.add(m.g);k.m=m;rivais.push(m)});
      const set=[[0,0],[1,-1],[1,1],[2,-2],[2,0],[2,2],[3,-1],[3,1],[4,0]],order=[1,2,3,4,9,5,6,7,8];
      balls.forEach(b=>{b.out=true;b.fall=0;b.vx=b.vz=0});balls[0].out=false;balls[0].x=-25;balls[0].z=rand(-.5,.5);set.slice(0,N===5?6:9).forEach(([i,j],n)=>{if(N===5&&n===3)return;const b=balls[order[n]];b.out=false;b.x=18+i*r*1.76;b.z=j*r*1.02});
      U.state='race';$('hud').replaceChildren();startTurn()},
    shot(p){if(p.k&&p.k===me())shoot(p.inp.pw)},
    mouse(p,type,e){if(p.k!==me()||moving)return;if(type==='move'&&!charge){const x=e.clientX/innerWidth*2-1;ang=base+x*Math.abs(x)*Math.PI;alt=9+(1-e.clientY/innerHeight)*26-6}if(type==='down')charge=performance.now();if(type==='up'&&charge)shoot(clamp((performance.now()-charge)/1400,.05,1))},
    step(dt){FX.step(dt);for(const b of balls)if(b.fall>0)b.fall-=dt;feliz=Math.max(0,feliz-dt);if(U.state!=='race')return;
      if(golpe>0){golpe-=dt;if(golpe<=0){golpe=0;bate()}return}
      if(moving){t0+=dt;for(let i=0;i<10;i++)phys(dt/10);if(balls.every(b=>b.out||Math.hypot(b.vx,b.vz)<.3)&&!balls.some(b=>b.fall>0)){balls.forEach(b=>b.vx=b.vz=0);resolve()}return}
      const k=me();if(isBot(k)){wait-=dt;alt=9;const b=wait<1.6&&melhor();if(b){let d=b.a-ang;d=Math.atan2(Math.sin(d),Math.cos(d));ang+=d*Math.min(1,dt*3)}if(wait<0)bot()}
      else if(k.p.id!=='kb'){const x=k.p.inp.ax,g=x*.5+Math.sign(x)*Math.max(0,Math.abs(x)-10)*2;ang+=(base+g*Math.PI/180-ang)*Math.min(1,dt*14);alt=clamp(9+k.p.inp.ay*.7,4.5,46);if(k.p.inp.h[0]&&!charge)charge=performance.now();if(!k.p.inp.h[0])charge=0}},
    draw(now,dt){
      const a=U.full();cam.aspect=a;cam.fov=a<1?74:54;cam.updateProjectionMatrix();const c=balls[0],dx=Math.cos(ang),dz=Math.sin(ang),jogo=U.state==='race',aimv=jogo&&!moving;
      for(const b of balls){b.m.visible=!b.out||b.fall>0;b.s.visible=!b.out;b.m.position.set(b.x,Y-(b.out?(.6-b.fall)*9:0),b.z);b.s.position.set(b.x,-.84,b.z);const v=Math.hypot(b.vx,b.vz);if(v>.1&&!b.out)b.m.quaternion.premultiply(qq.setFromAxisAngle(eixo.set(b.vz/v,0,-b.vx/v),v*dt/r))}
      cue.visible=mao.visible=aimv;ln.visible=ghost.visible=l2.visible=aimv;
      if(aimv){let t=90,hb=null;for(const b of balls.slice(1)){if(b.out)continue;const ox=b.x-c.x,oz=b.z-c.z,pr=ox*dx+oz*dz,q=4*r*r-(ox*ox+oz*oz-pr*pr);if(pr>0&&q>0){const u=pr-Math.sqrt(q);if(u<t){t=u;hb=b}}}
        for(const[k,l,v]of[['x',W/2-r,dx],['z',H/2-r,dz]])if(v){const u=((v>0?l:-l)-c[k])/v;if(u<t){t=u;hb=null}}
        const gx=c.x+dx*t,gz=c.z+dz*t;risca(ln,c.x,c.z,ang,Math.max(.1,t),.35);ghost.position.set(gx,-.7,gz);l2.visible=!!hb;if(hb)risca(l2,hb.x,hb.z,Math.atan2(hb.z-gz,hb.x-gx),13,.45);
        const puxa=golpe>0?-1.4+golpe/.13*8:charge?4+Math.min(9,(performance.now()-charge)/140)+Math.sin(now/160)*.6:3+Math.sin(now/500)*.7,ry=Math.PI/2-ang+Math.PI;
        cue.position.set(c.x-dx*(r+puxa),Y+.5,c.z-dz*(r+puxa));cue.rotation.set(-.075,ry,0,'YXZ');mao.position.set(c.x-dx*13,.35,c.z-dz*13);mao.rotation.set(0,ry,0)}
      // câmera: atrás do taco; depois da tacada acompanha e sobe
      let v=6;if(!jogo){const t=now/9000;tp.set(Math.cos(t)*92,34,Math.sin(t)*78);tl.set(0,-4,0);v=2}
      else if(aimv){const L=27+alt*.55,m=golpe>0?-2:0;tp.set(c.x-dx*(L+m)+dz*2.4,Y+alt,c.z-dz*(L+m)-dx*2.4);tl.set(c.x+dx*24,Y-1+alt*.05,c.z+dz*24);v=9}
      else{let q=null;for(const b of balls)if(!b.out&&b!==c&&Math.hypot(b.vx,b.vz)>5)for(const[x,z]of PK){const l=Math.hypot(x-b.x,z-b.z);if(l<15&&(b.vx*(x-b.x)+b.vz*(z-b.z))/l/Math.hypot(b.vx,b.vz)>.96)q=[x,z,b]}
        if(q){tp.set(q[0]*1.1-Math.sign(q[0]||dx)*24,15,q[1]*.45);tl.set(q[0],-1,q[1]);v=5}else if(t0<.7){tp.set(c.x-dx*24,12,c.z-dz*24);tl.set(c.x+dx*18,0,c.z+dz*18);v=5}else{tp.set(-dx*62,48,-dz*52);tl.set(0,-2,0);v=2}}
      cp.lerp(tp,1-Math.exp(-v*dt));cl.lerp(tl,1-Math.exp(-(v+1)*dt));cam.position.copy(cp);cam.lookAt(cl);
      // torcida e rivais
      gente.forEach((m,i)=>{const t=now/700+i*1.7,p=feliz>0?1:0;m.t.rotation.set(0,Math.sin(t*.5)*.15,Math.sin(t)*.03);m.hd.rotation.y=Math.sin(t*.4)*.3;[p?-2.7+Math.sin(now/70+i)*.4:-.35,p?-.3:-1.1,p?-2.7+Math.cos(now/70+i)*.4:-.2,p?-.3:-.4,m.sen?-1.5:0,m.sen?1.4:0,m.sen?-1.5:0,m.sen?1.4:0].forEach((v,j)=>{m.j[j].rotation.x+=(v-m.j[j].rotation.x)*Math.min(1,dt*9)})});
      pl.forEach((k,i)=>{const m=k.m;if(!m)return;const s=Math.sign(dz||1);m.g.visible=jogo&&!(aimv&&i===turn);m.g.position.set(-46+i*30+(i===turn?6:0),-34,(i===turn?s:-s)*-62*(i===turn?1:-1)*(i===turn?1:1));m.g.rotation.y=Math.atan2(-m.g.position.x*.3,-m.g.position.z);m.t.rotation.y=Math.sin(now/900+i)*.08;m.hd.rotation.x=.18;[-1.05,-.9,-.15,-.2].forEach((v,j)=>m.j[j].rotation.x=v)});
      if(jogo)U.board(pl.map((k,i)=>({c:k.c,name:k.name,val:k.pts,sub:i===turn?'jogando':'',on:i===turn})));
      R.render(S,cam)},
    stop(){},info:({k})=>k?{mode:'cue',turn:k===me()&&!moving,t1:k===me()?'Sua vez!':'Vez de '+me().name,t2:k===me()?'Gire para mirar. Levante a ponta para ver de cima. Segure e empurre para bater.':`Suas bolas: ${k.pts}`}:null,
    get st(){return{turn,moving,pts:pl.map(k=>k.pts),left:balls.slice(1).filter(b=>!b.out).length}},set dbg(v){ang=v}
  };
};
