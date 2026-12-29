// Obstáculos: corrida de bonecos com pista sorteada, e a arena Último de pé
GAMES.corrida=U=>{
  const{$,T,R,VM,mg,rb,ball,egg,cyl,out,glow,parts,flat,clamp,rand,pick,sfx,hiss,COL,nameOf}=U,B=BASE(U),{H,PO,topo,chaoEm,fis,corre,txt}=B,ME=U.CAT.find(g=>g.id==='corrida');
  const TEMA=[
    {n:'Doces',ceu:{a:0x63b8ff,b:0xffe3f3,nuvem:1.2},mar:0xff8ec4,p:[0xffb8dc,0xfff0a8,0xa8ecff,0xc9f5b0],t:0xe0559a,o:0xff4f8b,e:0x7a4fd0},
    {n:'Gelo',ceu:{a:0x3f7fd8,b:0xe3f6ff,nuvem:.8},mar:0x2f6fc0,p:[0xe8f8ff,0xbfe4ff,0xd8ecff,0xaad4ff],t:0x6fa8e0,o:0xff8a3a,e:0x3a5fc0,gelo:1},
    {n:'Vulcão',ceu:{a:0x4a1a3a,b:0xff8a4a,nuvem:.7,nc:0x7a3a4a,nb:0x5a2a3a,sol:0xffb050},mar:0xff5a1e,p:[0x8a5a6a,0xa86a5a,0x7a5a80,0xb87a5a],t:0x4a2a3a,o:0xffc531,e:0xe83a2a},
    {n:'Último de pé',ceu:{a:0x4a3ad0,b:0xffb8e8,nuvem:1.2},mar:0xff6ab0,p:[0xffc531,0x5bc8ff,0xff7ab8],t:0x6a3ac0,o:0xff4f8b,e:0x7a4fd0}];
  let S=null,FX,tm,sol=[],mov=[],hz=[],segs=[],K=[],V=[],t=0,fimZ=0,ult=false,primeiro=0,cont=0,acabou=0,chegou=0,inst=[],mar;
  const cam=new T.PerspectiveCamera(58,1,.3,420),V3=new T.Vector3();
  const pal=(i)=>tm.p[i%tm.p.length];

  /* ---- construção da pista ---- */
  let L; // peças paradas, viram uma malha só
  const add=(x,y,z,w,h,d,o={})=>{const s={x,y:y-h/2,z,w,h,d,...o};sol.push(s);
    const c=o.c??pal(segs.length);if(o.mov||o.solta){s.m=out(new T.Mesh(mg(o.L||[[rb(w,h,d,.25),c]]),VM));s.m.position.set(s.x,s.y,s.z);S.add(s.m);if(o.mov)mov.push(s)}
    else if(!o.oco){L.push([rb(w,h,d,.25),c,x,s.y,z]);if(!o.liso)L.push([rb(w-.5,.06,d-.5,.03),new T.Color(c).lerp(new T.Color(0xffffff),.35).getHex(),x,y+.01,z])}return s};
  const disco=(x,y,z,r,h,o={})=>{const s={disco:1,x,y:y-h/2,z,r,h,...o};sol.push(s);const c=o.c??pal(segs.length);s.m=out(new T.Mesh(mg([[cyl(r,r*.92,h,28),c],...Array.from({length:6},(_,i)=>[rb(r*.5,.06,.5,.03),0xffffff,Math.cos(i*1.047)*r*.66,h/2+.01,-Math.sin(i*1.047)*r*.66,0,i*1.047,0])]),VM));s.m.position.set(x,s.y,z);S.add(s.m);if(o.vel||o.mov)mov.push(s);return s};
  const malha=(l,x=0,y=0,z=0)=>{const m=out(new T.Mesh(mg(l),VM));m.position.set(x,y,z);S.add(m);return m};
  const TR={
    pendulos(z,y){add(0,y,z-13,5.4,1.2,26);const q=[];for(let i=0;i<3;i++){const g=malha([[cyl(.16,.16,7,8),0x8b95a5,0,-3.5,0],[ball(1.55,16,12),tm.o,0,-7.2,0],[cyl(.75,.75,3.3,14),0xffffff,0,-7.2,0,H,0,0]],0,y+9,z-5-i*7.5);L.push([rb(.6,10.5,.6),tm.e,-6.5,y+4.6,z-5-i*7.5],[rb(.6,10.5,.6),tm.e,6.5,y+4.6,z-5-i*7.5],[rb(14,.7,.8),tm.e,0,y+9.7,z-5-i*7.5]);const h={r:1.6,z:z-5-i*7.5,x:0,y:0,f:15};hz.push(h);q.push({g,h,i})}
      return{len:26,upd(){for(const{g,h,i}of q){const a=1.15*Math.sin(t*1.9+i*1.9);g.rotation.z=a;h.vx=Math.cos(t*1.9+i*1.9)*1.15*1.9*7;h.x=Math.sin(a)*7.2;h.y=y+9-Math.cos(a)*7.2}},ia(k){for(const{h}of q){const d=k.z-h.z;if(d>1.7&&d<3.600)if(Math.abs(h.x+h.vx*.25-k.x)<2.700)return{esp:1}}return{x:k.pista*.35}}}},
    giros(z,y,n){const v=(1.35+n*.12)*pick([-1,1]);disco(0,y,z-9,8.4,1.2);disco(0,y+2.200,z-9,1.1,2.200,{c:tm.e});const g=malha([[cyl(.42,.42,15.400,12),tm.o,0,0,0,0,0,H],...[-6,-3.6,3.6,6].map(x=>[cyl(.45,.45,.8,12),0xffffff,x,0,0,0,0,H])],0,y+.62,z-9),b={bar:1,x:0,y:y+.62,z:z-9,L:7.700,a:0,w:v,r:.42};hz.push(b);
      return{len:18,upd(dt){b.a=t*v;g.rotation.y=b.a},ia(k){const x=k.x,Z=k.z-(z-9),d=Math.hypot(x,Z);if(d<8&&d>1.2){let a=Math.atan2(-Z,x)-b.a;a=((a%Math.PI)+Math.PI)%Math.PI;const q=v>0?a:Math.PI-a;if(q*d<Math.abs(v)*d*.3+.5&&k.chao)return{x:k.pista>0?3:-3,pula:1}}return{x:k.pista>0?3.200:-3.200}}}},
    moveis(z,y){for(let i=0;i<5;i++)add(0,y,z-3.4-i*5.100,4.400,1,3.900,{mov:(s)=>{s.x=Math.sin(t*1.15+i*1.4)*3.700}});return{len:26.500,ia:mira}},
    caem(z,y){for(let i=0;i<7;i++)for(let j=0;j<5;j++)add((j-2)*2.350,y,z-1.8-i*2.350,2.200,.7,2.200,{solta:1,cai:1,c:pal(i+j)});return{len:17.800}},
    portas(z,y){add(0,y,z-12,12.500,1.2,24);for(let r=0;r<3;r++){const zz=z-5-r*7,ok=[0,1,2,3].sort(()=>Math.random()-.5).slice(0,2);for(let i=0;i<4;i++){const f=ok.includes(i);add((i-1.5)*3.050,y+3.6,zz,2.800,3.600,.5,{solta:1,porta:f?1:2,L:[[rb(2.800,3.6,.5,.12),tm.o],[rb(2,2.700,.56,.1),0xffffff],[ball(.18),0xffc531,.8,0,.3],[ball(.18),0xffc531,.8,0,-.3]]})}for(let i=0;i<5;i++)L.push([rb(.4,4.200,.8,.1),tm.e,(i-2)*3.050,y+2.100,zz]);L.push([rb(12.800,.5,.9,.1),tm.e,0,y+4.200,zz])}
      return{len:24,ia(k){const f=sol.filter(s=>s.porta&&!s.off&&s.z<k.z-.3&&s.z>k.z-7);if(!f.length)return null;const a=sol.filter(s=>s.porta&&s.off&&s.z<k.z-.3&&s.z>k.z-7);if(a.length)return{x:a[0].x};if(!f.includes(k.pt)||k.bate===k.pt&&k.pt.porta===2){const o=f.filter(s=>s!==k.pt&&!(k.erradas||=new Set).has(s));if(k.pt)k.erradas.add(k.pt);k.pt=pick(o.length?o:f)}return{x:k.pt.x}}}},
    bolas(z,y){for(let i=0;i<6;i++)add(0,y+(i+1)*.95,z-2.2-i*4,9,1.400+i*.95,4.100,{c:pal(i)});let pr=.4;const topoZ=z-24,vivas=[];
      return{len:24.200,sobe:5.700,upd(dt){pr-=dt;if(pr<=0&&t>-1){pr=1.5;const h={r:1.15,x:pick([-2.9,0,2.9])+rand(-.4,.4),y:y+8,z:topoZ,f:13,vz:8.500,vy:0,m:malha([[ball(1.15,16,12),tm.o],[cyl(1.170,1.170,.5,18),0xffffff]])};hz.push(h);vivas.push(h)}
        for(const h of[...vivas]){h.z+=h.vz*dt;h.vy-=30*dt;h.y+=h.vy*dt;const c=chaoEm(sol,h.x,h.z,h.y);if(c&&h.y<topo(c)+h.r&&h.y>topo(c)-1.5){h.y=topo(c)+h.r;h.vy=Math.max(2,-h.vy*.35)}h.m.position.set(h.x,h.y,h.z);h.m.rotation.x+=h.vz/h.r*dt;if(h.z>z+3){hz.splice(hz.indexOf(h),1);vivas.splice(vivas.indexOf(h),1);S.remove(h.m);h.m.geometry.dispose()}}},
        ia(k){for(const h of vivas)if(h.z<k.z&&k.z-h.z<8&&Math.abs(h.x-k.x)<1.9)return{x:h.x>0?h.x-3:h.x+3};return{x:k.pista*.8}}}},
    esteiras(z,y){for(let i=0;i<3;i++){const d=i%2?-1:1,s=add(0,y,z-3.7-i*7.400,10,1.200,7.300,{est:[d*5.5,0],c:0x4a5266,liso:1});const m=malha([-4,-2,0,2,4].flatMap(x=>[-2,1].map(q=>[new T.ConeGeometry(.45,.9,3).scale(1,1,.1),0xffc531,x,.08,q,-H,0,-d*H])),0,y,z-3.700-i*7.400);s.setas=m;s.dir=d;(segEst||=[]).push(s);if(i<2)add(0,y+1.150,z-7.400-i*7.400,10,1.150,.9,{c:tm.o})}
      const meus=segEst;segEst=null;return{len:22.200,upd(){for(const s of meus)s.setas.position.x=((t*s.dir*2.750)%2)},ia:()=>({x:0})}},
    molas(z,y){add(0,y,z-3.300,12,1.200,6.600);for(const x of[-3.700,0,3.700]){const s=add(x,y+.3,z-4.600,3,.3,2.800,{mola:21,solta:1,c:tm.o,L:[[cyl(1.500,1.600,.3,20),tm.o],[cyl(1,1,.36,20),0xffffff]]})}add(0,y+5,z-12.200,12,6.200,11,{c:pal(2)});return{len:17.700,sobe:5,ia:k=>{if(k.y>y+4.4)return null;const x=clamp(Math.round(k.pista/3.700),-1,1)*3.700,o=Math.abs(k.x-x)>.9;return k.chao?{x,mz:k.z<z-5.200?1:o&&k.z<z-2.500?0:-1}:{x,mz:k.vy>4||k.y>y+4?-1:-.4}}}},
    discos(z,y){for(let i=0;i<4;i++)disco((i%2?1:-1)*1.900,y,z-3.300-i*6,2.800,.9,{vel:(i%2?1:-1)*1.500,c:pal(i)});return{len:24.500,ia:mira}},
    pistoes(z,y){add(0,y,z-13,7,1.200,26);for(let i=0;i<5;i++){const d=i%2?1:-1,zz=z-3.500-i*4.800;add(d*8,y+2.100,zz,7,2,2.500,{emp:1,c:tm.o,L:[[rb(7,2,2.500,.2),tm.o],[rb(.5,2.200,2.700,.1),0xffffff,-d*3.400]],mov:s=>{const u=(t*.55+i*.37)%1,q=u<.12?u/.12:u<.4?1:u<.75?1-(u-.4)/.35:0;s.x=d*(7.300-q*5.700)}})}
      return{len:26,ia(k){for(const s of sol)if(s.emp&&k.z-s.z>1.600&&k.z-s.z<2.900){const e=Math.abs(s.x);if((s.dx||0)*Math.sign(s.x)<0&&e<7||e<4.500)return{esp:1,x:-Math.sign(s.x)*2}}return{x:k.pista*.4}}}},
    vento(z,y){for(const x of[-3.600,0,3.600])add(x,y,z-11,2,1,22,{c:pal(x+5|0)});const f=malha([[cyl(1.8,1.8,1,20),tm.e,0,0,0,0,0,H],[cyl(1.500,1.500,1.100,20),0x23263a,0,0,0,0,0,H]],-9,y+2,z-11),h=malha([0,1,2,3].map(i=>[rb(.2,2.800,.5,.08),0xffffff,0,0,0,i*.785,0,0]),-8.400,y+2,z-11);
      const s={len:22,upd(dt){s.f=Math.max(0,Math.sin(t*.9))*15;h.rotation.x+=dt*(3+s.f*1.500);if(s.f>3&&Math.random()<dt*50)FX.emit(-8,y+rand(.5,3),z-rand(1,21),{cor:0xffffff,v:[20,0,0],esp:1,vida:.7,tam:.25,alfa:.6});for(const k of K)if(!k.fim&&k.z<z&&k.z>z-22&&k.y>y-2)k.vx+=s.f*dt},ia:k=>({x:clamp(Math.round((k.pista)/3.600),-1,1)*3.600-(s.f>5?.5:0)})};return s}};
  let segEst=null;
  // mira a próxima plataforma que se mexe
  const mira=k=>{let b=null;for(const s of sol)if(s!==k.chao&&s.z<k.z-1.600&&s.z>k.z-7.500&&Math.abs(topo(s)-k.y)<2.500&&(!b||s.z>b.z))b=s;return b?{x:b.x+(b.dx||0)*30,alvo:b}:null};

  function limpa(){if(!S)return;for(const k of K){S.remove(k.m.g);k.m.livre()}S.traverse(o=>{if(o.geometry&&!o.isPoints)o.geometry.dispose();if(o.material?.map)o.material.map.dispose()});S=null;sol=[];mov=[];hz=[];segs=[];inst=[];K=[]}
  function cena(i){limpa();tm=TEMA[i];ult=i===3;S=new T.Scene();U.sky(S,{seed:i*7+3,...tm.ceu,dir:[40,70,30]});S.fog=new T.Fog(tm.ceu.b,70,230);FX=parts(S,500);
    mar=new T.Mesh(new T.PlaneGeometry(900,900),new T.MeshBasicMaterial({color:0xffffff,map:U.tex(256,U.spots('#'+new T.Color(tm.mar).getHexString(),['#'+new T.Color(tm.mar).lerp(new T.Color(0xffffff),.25).getHexString(),'#'+new T.Color(tm.mar).lerp(new T.Color(0),.12).getHexString()],26,16),60,60)}));mar.rotation.x=-H;mar.position.y=-15;S.add(mar);L=[];
    if(ult)return arena();
    let z=0,y=0;const piso=(d,c,o)=>add(0,y,z-d/2,13,1.400,d,{c,...o});
    z=6;piso(14,pal(0));z-=14;L.push([rb(13,.05,1,.02),0xffffff,0,y+.05,-1.500]);
    const nomes=Object.keys(TR).sort(()=>Math.random()-.5).slice(0,U.noite?5:7);
    // decoração ao lado da pista
    const deco=(z,y)=>{for(const d of[-1,1]){const x=d*rand(14,24),h=rand(3,8);if(i===0)L.push([cyl(.35,.35,h+6,10),0xffffff,x,y+h/2-6,z],[ball(rand(1.600,2.800),14,10),pick([0xff5fa8,0x5bc8ff,0xffd23a,0x7de08a]),x,y+h-2,z]);else if(i===1)L.push([new T.ConeGeometry(rand(2.500,4),h+12,6),pick([0xffffff,0xcfeaff,0x9fd0ff]),x,y+h/2-8,z]);else L.push([new T.ConeGeometry(rand(3,5),h+12,7),pick([0x4a2a3a,0x5a3040]),x,y+h/2-8,z],[ball(.9,8,6),glow(0xff8a2a),x,y+h-2.300,z])}};
    nomes.forEach((n,j)=>{const s=TR[n](z,y,j);s.z0=z;s.nome=n;s.y0=y;segs.push(s);for(let q=z;q>z-s.len;q-=11)deco(q,y);z-=s.len;y+=s.sobe||0;s.z1=z;
      s.cp=[0,y,z-2.500];piso(5.500,tm.p[(j+1)%tm.p.length]);for(const d of[-1,1])L.push([cyl(.14,.14,3.600,8),0xffffff,d*6,y+1.800,z-1],[rb(1.300,.8,.1,.04),j%2?tm.o:tm.e,d*6-d*.65,y+3.200,z-1]);z-=5.500});
    fimZ=z-4;piso(22,pal(1));for(let q=0;q<13;q++)for(let w=0;w<2;w++)L.push([U.box(1,.04,1),(q+w)%2?0x22242c:0xffffff,q-6,y+.05,fimZ-w]);
    L.push([rb(1,8,1,.3),tm.e,-6.800,y+4,fimZ],[rb(1,8,1,.3),tm.e,6.800,y+4,fimZ],[rb(15,2,1.200,.3),tm.o,0,y+8.300,fimZ],...Array.from({length:7},(_,q)=>[ball(.45),glow([0xffd23a,0x5bffb0,0xff5fa8][q%3]),-5.400+q*1.800,y+8.300,fimZ+.7]));
    S.add(out(new T.Mesh(mg(L),VM)));L=[]}
  function arena(){fimZ=0;const g=mg([[rb(2.250,.6,2.250,.18),0xffffff],[rb(1.700,.06,1.700,.03),0xffffff,0,.3,0]]);
    for(let c=0;c<3;c++){const l=[];for(let i=0;i<9;i++)for(let j=0;j<9;j++){if(Math.hypot(i-4,j-4)>4.700)continue;const s={x:(i-4)*2.400,z:(j-4)*2.400,y:-c*7.500-.3,w:2.360,h:.6,d:2.360,cai:2,c};sol.push(s);l.push(s)}
      const q=new T.InstancedMesh(g,new T.MeshToonMaterial({color:tm.p[c],gradientMap:VM.gradientMap}),l.length);q.frustumCulled=false;const co=new T.Color();l.forEach((s,i)=>{q.setColorAt(i,co.setHex(((s.x+s.z)/2.400&1)?0xffffff:0xd8d8e8));s.i=i;s.q=q});S.add(q);inst.push([q,l])}}
  const M4=new T.Matrix4(),sai=new T.Matrix4().makeScale(0,0,0);

  /* ---- acontecimentos ---- */
  const vivo=k=>!k.fim&&!k.fora;
  function pancada(k,x,y,z,st=.55){if(k.inv>0||!vivo(k)||t<0)return;k.vx=x;k.vy=y;k.vz=z;k.chao=null;k.tonto=st;k.inv=st+.45;k.mer=0;FX.emit(k.x,k.y+1.200,k.z,{n:10,cor:0xffffff,esp:6,vida:.4,tam:.5});if(k.p){U.impacto(.35,.035);k.p.bz++}else sfx(260,70,.2,'square',.1)}
  function volta(k){const c=segs.filter(s=>s.z1>=k.zmin-0&&k.zmin<=s.z1-.5).pop(),q=c?c.cp:[0,0,2];k.x=q[0]+rand(-3,3);k.y=q[1]+3;k.z=q[2];k.vx=k.vy=k.vz=0;k.tonto=0;k.mer=0;k.inv=1.200;k.ry=Math.PI;k.chao=null;k.cam=0;FX.emit(k.x,k.y,k.z,{n:14,cor:pick(tm.p),esp:4,vida:.5,tam:.6})}
  function pular(k){if(k.tonto>0||k.mer>0)return;k.buf=.13}
  function mergulha(k){if(k.tonto>0||k.mer>0||t<0||k.dm>0)return;k.mer=.9;k.dm=.9;const s=Math.sin(k.ry),c=Math.cos(k.ry);k.vx=s*13;k.vz=c*13;k.vy=k.chao?6:Math.max(k.vy,3.500);k.chao=null;sfx(420,200,.18,'triangle',.12)}
  function empurra(k){if(k.tonto>0||k.mer>0||k.de>0||t<0)return;k.de=.8;k.em=.28;sfx(300,180,.1,'triangle',.12);const s=Math.sin(k.ry),c=Math.cos(k.ry);for(const q of K){if(q===k||!vivo(q))continue;const x=q.x-k.x,z=q.z-k.z,d=Math.hypot(x,z);if(d<2.200&&Math.abs(q.y-k.y)<1.500&&(x*s+z*c)/(d||1)>.3){pancada(q,s*11,5.500,c*11,.5);k.vx*=.3;k.vz*=.3}}}
  /* ---- robôs ---- */
  function ia(k,dt){
    const no=k.no;let x=k.pista,pula=false,esp=false;
    if(ult){k.pn-=dt;const c=k.chao;if(!k.al||k.al.off||k.al.tq||k.pn<=0){const o=sol.filter(s=>!s.off&&!s.tq&&s!==c&&Math.abs(topo(s)-k.y)<1.500&&Math.hypot(s.x-k.x,s.z-k.z)<5);k.al=o.length?o.sort((a,b)=>Math.hypot(a.x-k.x,a.z-k.z)+Math.hypot(a.x,a.z)*.15+Math.random()*2-Math.hypot(b.x-k.x,b.z-k.z)-Math.hypot(b.x,b.z)*.15)[0]:null;k.pn=rand(.3,.8)}
      if(!k.al)return[0,0];const a=k.al.x-k.x,b=k.al.z-k.z,d=Math.hypot(a,b)||1;if(k.chao&&c?.tq&&d>1.600&&Math.random()<no*.4)k.buf=.1;if(Math.random()<dt*.4)empurra(k);return[a/d*Math.min(1,d),b/d*Math.min(1,d)]}
    const s=segs.find(s=>k.z<=s.z0+1.500&&k.z>s.z1),r=s?.ia?.(k);
    if(r){x=r.x??x;if(r.mz!==undefined)return[clamp(x-k.x,-1,1),r.mz];pula=r.pula&&Math.random()<no;esp=r.esp&&Math.random()<no+.05}
    if(k.chao){const y=k.y,f=chaoEm(sol,k.x,k.z-1.150,y);if(!f){let ok=null;for(let d=3;d<=6;d+=.75){const q=sol.find(q=>!q.off&&Math.abs(topo(q)-y)<1.900&&B.dentro(q,k.x+clamp(x-k.x,-2,2)*.7-(q.dx||0)*32,k.z-d,.3));if(q){ok=q;break}}if(ok)pula=true;else esp=true}
      if(k.bate&&topo(k.bate)-y<2.300&&topo(k.bate)-y>.3)pula=true}
    if(pula&&k.chao)k.buf=.1;if(Math.random()<dt*.25*no)empurra(k);if(!k.chao&&k.vy<-7&&Math.random()<dt*2*no&&!chaoEm(sol,k.x,k.z,k.y))mergulha(k);
    return[clamp((x-k.x)*.7,-.8,.8),esp?(k.chao?.0:-.6):-1]}
  /* ---- partida ---- */
  function begin(ps){$('hud').replaceChildren();cena(ME.on||0);t=-3.400;cont=4;chegou=0;acabou=0;primeiro=0;
    const cs=ps.map(p=>p.c),li=[...ps];for(let c=0;li.length<6;c++)if(!cs.includes(c))li.push({c,bot:1});
    K=li.map((p,i)=>{const h=!p.bot,k={p:h?p:null,c:p.c,name:h?nameOf(p):B.NOMES[(p.c+i)%8],x:(i-2.500)*1.900,y:.02,z:1.500,vx:0,vy:0,vz:0,ry:Math.PI,r:.45,h:1.900,tonto:0,inv:0,mer:0,dm:0,de:0,em:0,buf:0,coy:0,wk:0,zmin:2,pista:(i-2.500)*1.300+rand(-.5,.5),no:[.55,.78,.95][U.level]*rand(.92,1.04),pn:0,vel:h?1:[.84,.93,1][U.level]*rand(.95,1.03),cam:0,cy:0,chao:null};
      if(ult){const a=i/6*6.283;k.x=Math.sin(a)*7;k.z=Math.cos(a)*7;k.ry=a+Math.PI;k.y=.1}k.m=B.pessoa(p.c,.5,{},h?p:null);k.so=B.sombra(S,.55);S.add(k.m.g);if(h)p.k=k;return k});
    V=B.telas(ps.length);U.state='race';mov.forEach(s=>mexe(s,0))}
  function mexe(s,dt){const x=s.x,y=s.y,z=s.z;s.mov?.(s);if(dt){s.dx=s.x-x;s.dy=s.y-y;s.dz=s.z-z;s.giro=(s.vel||0)*dt}s.m.position.set(s.x,s.y,s.z);if(s.vel)s.m.rotation.y+=s.vel*dt}
  function termina(){const o=[...K].sort((a,b)=>(a.pos||99)-(b.pos||99)||(ult?b.vida-a.vida:a.z-b.z));o.forEach((k,i)=>k.pos||=i+1);U.finish(o[0].name+(ult?' ficou de pé!':' venceu!'),o.map(k=>({c:k.c,name:k.name,val:ult?(k.fora?Math.round(k.vida)+' s':'Até o fim'):k.fim?k.tf.toFixed(1)+' s':'Não chegou',me:!!k.p})))}
  function step(dt){
    if(!S)return;FX.step(dt);if(U.state!=='race'){return}
    t+=dt;const c=Math.ceil(-t);if(t<0&&c!==cont&&c<=3){cont=c;U.big(c);sfx(500,500,.12,'square',.12)}else if(t>=0&&cont>0){cont=0;U.big('Já!');sfx(900,900,.3,'square',.14);setTimeout(()=>{if(U.state==='race')U.big('')},700)}
    for(const s of mov)mexe(s,dt);for(const s of segs)s.upd?.(dt);
    for(const s of sol)if(s.cai){if(s.tq>0){s.tq-=dt;if(s.tq<=0){s.off=1;s.vt=s.cai===1?3.500:1e9;s.qy=0;sfx(300,120,.08,'triangle',.05)}}else if(s.off){s.qy-=(s.qv=(s.qv||0)+30*dt)*dt;s.vt-=dt;if(s.vt<=0){s.off=0;s.qv=0;s.tq=0;s.qy=0}}if(s.m){s.m.visible=!(s.off&&s.qy<-14);s.m.position.y=s.y+(s.off?s.qy:s.tq>0?Math.sin(t*60)*.05:0)}}
    if(ult&&t>50&&Math.random()<dt*(t-45)*.25){const s=pick(sol);if(!s.off&&!s.tq)s.tq=.8}
    for(const k of K){
      for(const q of['tonto','inv','dm','de','em','buf'])k[q]=Math.max(0,k[q]-dt);
      if(k.fora)continue;let mx=0,mz=0;const hu=k.p&&U.live(k.p);
      if(t>=0&&!k.fim){if(hu){mx=k.p.inp.mx;mz=-k.p.inp.my;const l=Math.hypot(mx,mz);if(l<.18)mx=mz=0}else[mx,mz]=ia(k,dt)}
      if(k.fim&&!ult){k.vit=(k.vit||0)+dt;mz=k.vit<.5?-.7:0}
      const gl=tm.gelo&&k.chao&&!k.chao.disco;
      if(k.mer>0){if(k.chao){k.mer=Math.min(k.mer-dt,.32);k.vx*=1-dt*7;k.vz*=1-dt*7}else k.mer=Math.max(k.mer-dt,.05);if(k.mer<=.0)k.mer=0}
      else if(k.tonto<=0)corre(k,mx,mz,8.700*k.vel,dt,gl);else if(k.chao){k.vx*=1-dt*3;k.vz*=1-dt*3}
      if(k.buf>0&&(k.chao||k.coy>0)&&k.tonto<=0&&k.mer<=0&&t>=0){k.vy=13.200;k.chao=null;k.coy=0;k.buf=0;k.seg=1;sfx(320,560,.12,'triangle',.08);FX.emit(k.x,k.y+.1,k.z,{n:4,cor:0xffffff,esp:2,vida:.3,tam:.4})}
      if(hu&&k.seg&&k.vy>4&&!k.p.inp.h[0]&&k.p.id!=='x'){k.vy*=1-dt*9}if(k.vy<=0)k.seg=0;
      k.leve=U.regra==='lua'?.5:1;const ant=k.chao,ch=fis(k,dt,sol);
      if(ch){if(!ant&&k.queda>9){FX.emit(k.x,k.y+.1,k.z,{n:5,cor:0xffffff,esp:3,vida:.3,tam:.5})}
        if(ch.mola){k.vy=ch.mola;k.chao=null;k.y+=.1;sfx(200,900,.3,'triangle',.2);k.mer=0;ch.m.scale.y=1.800;setTimeout(()=>ch.m&&(ch.m.scale.y=1),160)}
        if(ch.cai&&!ch.tq&&t>0)ch.tq=ult?.7:.55;if(!tm.gelo||k.queda)k.zs=k.z}
      const b=k.bate;if(b){if(b.porta===1&&!b.off){b.off=1;b.m.visible=false;FX.emit(b.x,b.y,b.z,{n:22,cor:tm.o,esp:9,vida:.7,tam:.7,grav:20});sfx(200,60,.25,'square',.2);hiss(.2,.2,1500)}else if(b.porta===2&&k.inv<=0&&k.mer>0)pancada(k,0,4,8,.4);if(b.emp&&Math.abs(b.dx||0)>dt*7)pancada(k,Math.sign(b.dx)*16,6,0,.7)}
      if(vivo(k))for(const h of hz){if(h.bar){const x=k.x-h.x,z=k.z-h.z,ca=Math.cos(h.a),sa=-Math.sin(h.a),l=x*ca+z*sa,p=x*-sa+z*ca;if(Math.abs(l)<h.L&&Math.abs(p)<h.r+k.r&&k.y<h.y+h.r-.1&&k.y+k.h>h.y-h.r){const v=-h.w*l;pancada(k,-sa*v*1.100+x*.3,7,ca*v*1.100+z*.3,.5)}}
        else{const x=k.x-h.x,y=k.y+.9-h.y,z=k.z-h.z,d=Math.hypot(x,y,z);if(d<h.r+.65){const s=h.vx?Math.sign(h.vx):Math.sign(x);pancada(k,h.vx?s*h.f:x*5,7,h.vz?h.vz*1.100:z*2,.7)}}}
      k.zmin=Math.min(k.zmin,k.z);const lim=ult?-24:(segs.filter(s=>k.z<s.z0).pop()?.y0||0)-9;
      if(k.y<lim){if(ult){U.narra('festa.queda',k);k.fora=1;k.vida=t;k.m.g.visible=k.so.visible=false;k.pos=K.filter(q=>!q.fora).length+1;FX.emit(k.x,-14.500,k.z,{n:30,cor:tm.mar,v:[0,12,0],esp:7,vida:.8,tam:1,grav:20});sfx(500,60,.6,'sawtooth',.15);U.ohh(.5);if(k.p)k.p.bz++}
        else{FX.emit(k.x,-14.500,k.z,{n:20,cor:tm.mar,v:[0,12,0],esp:6,vida:.8,tam:1,grav:20});sfx(400,80,.4,'triangle',.12);volta(k)}}
      if(!ult&&!k.fim&&k.z<fimZ){k.fim=1;k.tf=t;k.pos=++chegou;if(k.p||chegou===1){U.torcida(.7,2);sfx(500,1200,.4,'triangle',.2)}for(const q of[0xffd23a,0xff4fa3,0x4fe0ff,0x7dff9a])FX.emit(k.x,k.y+4,k.z,{n:12,cor:q,esp:8,vida:1.300,tam:.4,grav:9});if(!acabou&&k.p)acabou=t+18}
    }
    // corpos se empurram de leve
    for(let i=0;i<K.length;i++)for(let j=i+1;j<K.length;j++){const a=K[i],b=K[j];if(a.fora||b.fora||a.fim||b.fim||Math.abs(a.y-b.y)>1.500)continue;const x=b.x-a.x,z=b.z-a.z,d=Math.hypot(x,z)||.01;if(d<.85){const o=(.85-d)/2/d;a.x-=x*o;a.z-=z*o;b.x+=x*o;b.z+=z*o}}
    if(t<0)return;
    if(ult){const v=K.filter(k=>!k.fora),h=v.filter(k=>k.p);if(v.length<=1||!h.length&&(acabou+=dt)>4){v.forEach(k=>{k.vida=t});if(v.length===1)v[0].pos=1;termina()}}
    else{const h=K.filter(k=>k.p&&U.live(k.p));if(h.length&&h.every(k=>k.fim)){if((primeiro+=dt)>2.500)termina()}else if(acabou&&t>acabou||t>240)termina()}
  }
  function draw(now,dt){
    if(!S){cena(ME.on||0)}mar.material.map.offset.y=now/90000;
    if(inst.length)for(const[q,l]of inst){for(const s of l){if(s.off&&s.qy<-12)q.setMatrixAt(s.i,sai);else q.setMatrixAt(s.i,M4.makeTranslation(s.x,s.y+(s.off?s.qy:s.tq>0?Math.sin(now/14)*.06-.12:0),s.z))}q.instanceMatrix.needsUpdate=true}
    for(const k of K){const m=k.m,v=Math.hypot(k.vx,k.vz);m.g.position.set(k.x,k.y,k.z);m.g.rotation.y=k.ry;k.wk+=v*dt*1.250;let p;
      if(k.fim&&k.vit>.5){const da=k.p?.av?AVA.danca(k.p.av,now/1000):null;p=da?da.j:PO.vit;m.g.position.y+=da?da.y*.5:Math.abs(Math.sin(now/160+k.c))*.5;m.g.rotation.y=da?da.g:0}else if(k.tonto>0)p=PO.tonto;else if(k.mer>0)p=PO.mergulho;else if(k.em>0)p=PO.empurra;else if(!k.chao)p=k.vy>-6?PO.ar:PO.cai;else p=v>.8?B.anda(k.wk,Math.min(1,v/7)):PO.parado;
      {const e=1+(k.esm||0),l=1/Math.sqrt(e);m.g.scale.set(l,e,l)}B.pose(m,p,dt,k.mer>0?30:18);const tr=k.mer>0?H*.92:k.tonto>0?-.9:Math.min(.22,v*.022);m.b.rotation.x+=(tr-m.b.rotation.x)*Math.min(1,dt*14);m.b.rotation.z=k.tonto>0?Math.sin(now/60)*.25:0;m.b.position.y=k.mer>0&&k.chao?.7:1.520;
      m.g.visible=!k.fora&&!(k.inv>0&&k.tonto<=0&&(now/80|0)%2&&!k.fim);const c=!k.fora&&chaoEm(sol,k.x,k.z,k.y,.1);k.so.visible=!!c;if(c)k.so.position.set(k.x,topo(c)+.07,k.z)}
    if(U.state!=='race'){const a=U.full();cam.aspect=a;cam.fov=52;cam.updateProjectionMatrix();if(ult){cam.position.set(Math.sin(now/6000)*26,11,Math.cos(now/6000)*26);cam.lookAt(0,-3,0)}else{const z=((now/260)%Math.max(30,-fimZ-10)),s=segs.find(s=>-z<=s.z0&&-z>s.z1-6);cam.position.set(13,15+(s?.y0||0),-z+13);cam.lookAt(0,(s?.y0||0),-z-4)}R.render(S,cam);return}
    const hs=K.filter(k=>k.p),ord=[...K].sort((a,b)=>(a.pos||99)-(b.pos||99)||a.z-b.z);
    V.forEach((v,i)=>{const k=hs[i];if(!k)return;let q=k;if(k.fora)q=K.find(q=>!q.fora)||k;const es=v.w<v.h*1.050?1.250:1;cam.fov=v.w<v.h?66:56;
      if(!k.cam){k.cam=1;k.cx=q.x;k.cy=q.y;k.cz=q.z}const f=1-Math.exp(-dt*7);k.cx+=(q.x-k.cx)*f;k.cz+=(q.z-k.cz)*(1-Math.exp(-dt*12));k.cy+=((q.chao||q.y<k.cy?q.y:k.cy)-k.cy)*(1-Math.exp(-dt*5));
      const ay=ult?1.500:0;cam.position.set(k.cx*.75,k.cy+(6.400+ay*2)*es,k.cz+(9.300+ay)*es);cam.lookAt(k.cx*.88,k.cy+.9-ay,k.cz-(5.500-ay*3));
      const n=ord.indexOf(k)+1,r=K.filter(k=>!k.fora).length;
      txt(v.L,k.name,ult?r+' de pé':n+'º');txt(v.R,ult?'Tempo':'Percurso',ult?Math.max(0,t|0)+' s':Math.round(clamp((2-k.z)/(2-fimZ),0,1)*100)+'%');
      txt(v.C,'',k.fim?`Chegou em ${k.pos}º!`:k.fora?`Ficou em ${k.pos}º`:'');B.ve(v,S,cam)})}
  return{begin,step,draw,layout(){if(U.state==='race')V=B.telas(K.filter(k=>k.p).length)},
    press(p,i){const k=p.k;if(!k||!K.includes(k)||!vivo(k))return;if(i===0)pular(k);if(i===1)mergulha(k);if(i===2)empurra(k)},
    option(i){if(U.state!=='race')cena(i)},stop(){B.semTelas();limpa()},get trilha(){return'corrida'},get tensao(){return ult?K.filter(k=>!k.fora).length<4:K.some(k=>k.p&&!k.fim&&k.z<fimZ*.8)},
    info:({k})=>k&&K.includes(k)?B.joy(['Pular','Mergulhar','Empurrar'],k.fim||k.fora?(k.pos+'º lugar'):ult?K.filter(q=>!q.fora).length+' de pé':([...K].sort((a,b)=>(a.pos||99)-(b.pos||99)||a.z-b.z).indexOf(k)+1)+'º',k.fora?'Espere a próxima.':''):null,
    get K(){return K},get segs(){return segs},get t(){return t},get sol(){return sol},forca(n){Object.keys(TR).forEach(q=>{if(q!==n)delete TR[q]})}};
};
