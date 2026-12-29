// Moles: briga de bonecos de borracha com física. Agarre, erga e jogue para fora
GAMES.moles=U=>{
  const{$,T,R,VM,mg,rb,ball,egg,cyl,limb,out,glow,leve,parts,flat,clamp,rand,pick,sfx,hiss,COL,nameOf}=U,B=BASE(U),{H,joy}=B,ME=U.CAT.find(g=>g.id==='moles');
  const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),RP=[.5,.55,.56,.24,.24,.26,.26],LIM=[[0,1,.82],[1,2,.92]];
  let S=null,FX,A,F=[],sol=[],t=0,fase='luta',ft=0,round=0,onda=0,gangue=false,cx=0,cz=0,cd=20,hit=0,VIT=3;
  const cam=new T.PerspectiveCamera(46,1,.5,500);
  /* ---- cenários ---- */
  const caixa=(x,y,z,w,h,d,o={})=>{const s={x,y:y-h/2,z,w,h,d,vx:0,vz:0,vy:0,...o};sol.push(s);return s},malha=(l,x=0,y=0,z=0)=>{const m=out(new T.Mesh(mg(l),VM));m.position.set(x,y,z);S.add(m);return m};
  const janelas=(x,y,z,w,h,d,c)=>{const l=[[rb(w,h,d,.3),c,x,y-h/2,z],[rb(w+.5,.7,d+.5,.15),0x3a3048,x,y-.4,z]];for(let i=0;i<w/3-1;i++)for(let j=0;j<h/4-1;j++)l.push([U.box(1.400,2,.1),Math.random()<.4?glow(0xffd98a):0x2a3358,x-w/2+2.500+i*3,y-3-j*4,z+d/2+.04]);return l};
  const AR=[
    ()=>{U.sky(S,{a:0x5a4ad0,b:0xffb27a,sol:0xffe08a,dir:[30,40,-70],frente:1,nuvem:1,nc:0xffd9c0,nb:0xe8a8b0,luz:.65,amb:.65});const L=[];
      caixa(0,0,0,27,30,18);L.push(...janelas(0,0,0,27,30,18,0xb86a5a),[rb(26.500,.12,17.500,.05),0x8a90a8,0,.02,0]);
      for(const[x,z,w,d]of[[-9,-8.700,9,.6],[9,-8.700,9,.6],[-9,8.700,9,.6],[9,8.700,9,.6],[-13.200,-4.500,.6,8],[13.200,4.500,.6,8]]){caixa(x,.8,z,w,.8,d);L.push([rb(w,.8,d,.15),0xd98a6a,x,.4,z])}
      caixa(-7,1.500,-4,3,1.500,2.400);L.push([rb(3,1.500,2.400,.2),0xc9d0dd,-7,.75,-4],...[-.8,.8].map(x=>[cyl(.6,.6,.1,16),0x4a5266,-7+x,1.500,-4]));
      caixa(8,1.200,4.500,2.600,1.200,2.600);L.push([rb(2.600,1.200,2.600,.2),0xf0a03a,8,.6,4.500],[rb(2.700,.2,.5,.08),0x8a5a2e,8,1.200,4.500]);
      L.push([cyl(1.700,1.700,.3,22),0x3a4056,3.500,.12,-3.500]);for(let i=0;i<9;i++)L.push(...janelas(rand(-1,1)*4+(i-4)*22,-rand(4,16),-34-rand(0,22),rand(12,18),46,12,pick([0x6a5a9a,0x8a5a7a,0x4a6a9a,0x9a6a5a])));
      malha(L);const h=malha([0,1,2,3].map(i=>[rb(2.900,.1,.5,.04),0xaab4c4,0,0,0,0,i*.785,0]),3.500,.32,-3.500);let v=0;
      return{lim:-9,borda:(x,z)=>[13.500-Math.abs(x),9-Math.abs(z)],nasce:[[-8,4],[8,-4],[-8,-1],[9,1],[0,5.500],[0,-6]],passo(dt){v=(t*.16%1);const l=v>.55;h.rotation.y+=dt*(l?26:3);if(l){if(Math.random()<dt*40)FX.emit(3.500+rand(-1.300,1.300),.5,-3.500+rand(-1.300,1.300),{cor:0xffffff,v:[0,13,0],esp:1,vida:.6,tam:.35,alfa:.7});for(const k of F)for(const p of k.P)if(Math.hypot(p.x-3.500,p.z+3.500)<1.900&&p.y<7)p.vy+=62*dt}},
        dica:'O ventilador joga para cima!'}},
    ()=>{U.sky(S,{a:0x3d9be8,b:0xffe9c4,nuvem:1.2,dir:[-30,60,40]});S.fog=new T.Fog(0xffe9c4,70,190);const cor=[0xe8503a,0x2f8fe0],tr=[];
      for(const i of[0,1]){const z=i?4.300:-4.300,s=caixa(0,0,z,22,3,6.500),l=[[rb(22,2.900,6.500,.3),cor[i],0,-1.500,0],[rb(21.600,.12,6.100,.05),0xe8ecf4,0,.02,0],[rb(20,.6,.1,.04),0xffffff,0,-1.500,3.270],[rb(4.500,3.400,5.800,.5),0xffffff,14,-2.200,0],[rb(1,1.400,5,.2),0x2a3358,15.900,-1.700,0],[rb(3,.5,1.500,.2),0x3a4056,11.500,-3.200,0],...[-8.500,-6,6,13.500].flatMap(x=>[-1,1].map(q=>[cyl(1,1,.8,18),0x23262f,x,-3.600,q*2.600,H,0,0]))];tr.push({s,m:malha(l,0,0,z),z,i})}
      const as=new T.Mesh(new T.PlaneGeometry(400,34),new T.MeshBasicMaterial({map:U.tex(256,(x,n)=>{x.fillStyle='#5a6072';x.fillRect(0,0,n,n);x.fillStyle='#fff';x.fillRect(20,n/2-4,110,8);x.fillStyle='#ffd23a';x.fillRect(0,6,n,6);x.fillRect(0,n-12,n,6)},16,1)}));as.rotation.x=-H;as.position.y=-4.600;S.add(as);const gr=new T.Mesh(new T.PlaneGeometry(500,400),flat(0xe8c27a));gr.rotation.x=-H;gr.position.y=-4.700;S.add(gr);
      const cac=[];for(let i=0;i<14;i++)cac.push(malha([[limb(.7,.8,4.500),0x4a9a4a,0,4.500,0],[limb(.4,.45,1.500),0x4a9a4a,1.300,3.600,0],[limb(.35,.35,.9),0x4a9a4a,.4,2.200,0,0,0,H]],i*16-112,-4.700,i%2?-24-rand(0,16):26+rand(0,8)));
      const pl=malha([[rb(.5,3.400,6.200,.15),0x2f9a5a],[rb(.6,2.600,5.400,.1),0xffffff],[rb(.66,2.200,5,.1),0x2f9a5a],[cyl(.2,.2,8,8),0x8b95a5,0,-2,3.300]]);let px=99,pz=0,av=0,pr=6;pl.visible=false;
      return{lim:-3.500,borda:(x,z)=>[11-Math.abs(x),7.500-Math.abs(z)],nasce:[[-6,-4.300],[6,4.300],[-6,4.300],[6,-4.300],[0,-4.300],[0,4.300]],gap:1,passo(dt){as.material.map.offset.x+=dt*1.150;for(const c of cac){c.position.x-=dt*29;if(c.position.x<-112)c.position.x+=224}
          for(const q of tr){const o=q.s.x,z=q.s.z;q.s.x=Math.sin(t*.5+q.i*2.200)*1.500;q.s.z=q.z+Math.sin(t*.7+q.i*3)*.25;q.s.vx=(q.s.x-o)/dt;q.s.vz=(q.s.z-z)/dt;q.m.position.set(q.s.x,0,q.s.z);q.m.rotation.x=Math.sin(t*23+q.i)*.003}
          pr-=dt;if(pr<=0&&px>=99&&fase==='luta'&&t>2){px=95;pz=Math.random()<.5?-4.300:4.300;pr=rand(7,11);pl.visible=true;U.big('PLACA!',13);setTimeout(()=>{if(U.state==='race'&&fase==='luta')U.big('')},900);sfx(900,900,.3,'square',.12)}
          if(px<99){px-=dt*(px>50?28:34);pl.position.set(px,1.900,pz);if(px<-60){px=99;pl.visible=false}for(const k of F)if(!k.fora&&Math.abs(k.P[2].x-px)<1.200&&Math.abs(k.P[2].z-pz)<3.300&&k.P[2].y>.7&&k.P[2].y<4&&!(k.placa>t)){k.placa=t+1;dano(k,45,V(-15,7,0),null);U.ohh(.6)}}},dica:'Troque de caminhão quando a placa vier!',get pz(){return px<70?pz:null}}},
    ()=>{U.sky(S,{a:0x2a2440,b:0x6a4a5a,sol:0,nuvem:0,dir:[20,70,50],luz:.7,amb:.7});S.fog=new T.Fog(0x4a3448,50,130);const L=[];
      caixa(0,0,0,13,4,13);L.push([rb(13,4,13,.3),0x6a7288,0,-2,0],[rb(12.500,.12,12.500,.05),0x9aa3b8,0,.02,0],[rb(5,.06,5,.02),0xffc531,0,.1,0],[rb(4.300,.07,4.300,.02),0x9aa3b8,0,.11,0]);
      for(const[x,z,w,d,ex,ez]of[[9.500,0,6,6,2.600,0],[-9.500,0,6,6,-2.600,0],[0,9.500,6,6,0,2.600],[0,-9.500,6,6,0,-2.600]]){caixa(x,0,z,w,1.200,d,{ev:[ex,ez]});L.push([rb(w,1.200,d,.3),0x2f3444,x,-.6,z])}
      for(const[x,z]of[[-5.600,-5.600],[5.600,5.600]]){caixa(x,1.300,z,1.800,1.300,1.800);L.push([rb(1.800,1.300,1.800,.2),0xe8803a,x,.65,z],[rb(1.900,.2,1.900,.08),0x4a5266,x,1.250,z])}
      for(let i=0;i<8;i++)L.push([cyl(1.400,1.400,40,14),0x4a4258,(i-3.500)*13,-4,-26],[cyl(1.700,1.700,.8,14),0xc98a4b,(i-3.500)*13,4+i%3*4,-26]);malha(L);
      const lava=new T.Mesh(new T.PlaneGeometry(200,200),new T.MeshBasicMaterial({map:U.tex(256,U.spots('#ff6a1e',['#ffc53a','#ff8a2a','#e8401a'],50,18),14,14)}));lava.rotation.x=-H;lava.position.y=-7;S.add(lava);
      const st=[];for(const[x,z,r]of[[9.500,0,0],[-9.500,0,Math.PI],[0,9.500,-H],[0,-9.500,H]])for(let i=0;i<3;i++){const g=new T.Group(),m=out(new T.Mesh(mg([[new T.ConeGeometry(.6,1.200,3).scale(1,1,.12),0xffc531,0,0,0,-H,0,-H]]),VM),U.FINA);g.position.set(x,.08,z);g.rotation.y=r;g.add(m);S.add(g);st.push([m,i])}
      const pr=malha([[rb(4.600,2,4.600,.2),0xc93a3a],[rb(4.700,.4,4.700,.1),0xffc531,0,-.8,0],[cyl(.9,.9,16,14),0x8b95a5,0,9,0]],0,12,0),sb=new T.Mesh(new T.CircleGeometry(2.600,24),flat(0xd01010,{transparent:true,opacity:.35}));sb.rotation.x=-H;sb.position.y=.2;S.add(sb);let u=0,caiu=false;
      return{lim:-6,borda:(x,z)=>Math.abs(x)<3&&Math.abs(z)<12.500?[9,12.500-Math.abs(z)]:Math.abs(z)<3?[12.500-Math.abs(x),9]:[6.500-Math.abs(x),6.500-Math.abs(z)],nasce:[[-4.500,4],[4.500,-4],[4.500,0],[-4.500,0],[0,4.800],[0,-4.800]],passo(dt){lava.material.map.offset.x=t*.02;for(const[m,i]of st)m.position.x=((i*2+t*2.600)%6)-3;u=(t*.13)%1;const y=u<.62?9:u<.8?9:u<.83?9-(u-.8)/.03*7.900:u<.9?1.100:1.100+(u-.9)/.1*7.900;pr.position.y=y;sb.material.opacity=u>.55&&u<.84?.25+.25*Math.sin(t*22):0;
          if(u>.8&&u<.84){if(!caiu){caiu=true;setTimeout(()=>{hit=.5;sfx(90,30,.5,'sawtooth',.25)},200)}for(const k of F)if(!k.fora&&Math.abs(k.P[1].x)<2.500&&Math.abs(k.P[1].z)<2.500&&!(k.placa>t)){k.placa=t+1.500;const d=Math.hypot(k.P[1].x,k.P[1].z)||1;dano(k,60,V(k.P[1].x/d*8,5,k.P[1].z/d*8),null)}}else caiu=false},dica:'Cuidado com a prensa e com as esteiras!',get prensa(){return u>.5&&u<.84}}}];
  /* ---- bonecos ---- */
  const malhas={},VIS=[c=>[[new T.ConeGeometry(.3,.75,12),0xff4fa3,0,.82,0],[ball(.1),0xffffff,0,1.200,0]],c=>[-1,1].map(d=>[new T.ConeGeometry(.17,.55,8),0xf2ecd8,d*.42,.55,0,0,0,-d*.6]),c=>[[egg(.12,.22,.16),0xff3a3a,0,.66,.12],[egg(.12,.26,.16),0xff3a3a,0,.7,-.1],[new T.ConeGeometry(.13,.32,8),0xffa030,0,-.02,.62,H,0,0]],c=>[-1,1].flatMap(d=>[[egg(.2,.24,.1),c,d*.36,.52,0],[egg(.11,.14,.1),0xffc0d8,d*.36,.52,.04]]),c=>[[cyl(.62,.62,.1,18),0x3a3048,0,.36,0],[cyl(.4,.42,.55,18),0x3a3048,0,.66,0],[cyl(.43,.43,.12,18),0xe23b2e,0,.46,0]],c=>[[cyl(.45,.5,.4,16),0xaab4c4,0,.52,0],[limb(.06,.06,.5),0x4a5266,.4,.55,0,0,0,H]]];
  const veste=(c,v,av)=>malhas[c+'.'+v+(av||'')]||=(()=>{leve.on=true;const e=new T.Color(c).lerp(new T.Color(0),.22).getHex(),cl=new T.Color(c).lerp(new T.Color(0xffffff),.35).getHex();
    const q={corpo:mg([[limb(.6,.68,.82,14),c,0,.82,0],[egg(.5,.6,.3),cl,0,.35,.42]]),cab:mg([[egg(.6,.58,.58),c],...[-1,1].flatMap(d=>[[egg(.15,.2,.08),0xffffff,d*.21,.06,.52],[ball(.08,8,6),0x15121c,d*.2,.05,.6]]),[egg(.13,.07,.06),0x5a1a2a,0,-.2,.55],...VIS[v%6](c)]),braco:mg([[limb(.21,.19,1,8),c]]),mao:mg([[ball(.27,10,8),e],[ball(.1,6,5),e,.16,.1,.1]]),perna:mg([[limb(.26,.23,1,8),e]]),pe:mg([[egg(.24,.2,.36),0x2b2f3a,0,0,.1]])};
    if(av){const o=U.meu({av},{blusa:c},{costas:false}),b=o.blusa,cl=new T.Color(b).lerp(new T.Color(0xffffff),.3).getHex();Object.values(q).forEach(g=>g.dispose());
      Object.assign(q,{corpo:mg([[limb(.6,.68,.82,14),b,0,.82,0],[egg(.5,.6,.3),cl,0,.35,.42],[egg(.67,.3,.67),o.calca,0,-.12,0]]),cab:mg([[egg(.6,.58,.58),o.pele],...[-1,1].flatMap(d=>[[egg(.1,.16,.11),o.pele,d*.6,-.02,0],[egg(.15,.2,.08),0xffffff,d*.21,.06,.52],[ball(.08,8,6),o.olho,d*.2,.05,.6],[rb(.26,.07,.08,.03),o.sobr,d*.22,.32,.51,0,0,-d*.15]]),[egg(.13,.07,.06),0x5a1a2a,0,-.2,.55],...AVA.leva(o.hd,1.13,0,-.43,.03)]),braco:mg([[limb(.21,.19,1,8),o.manga>0?b:o.pele]]),mao:mg([[ball(.27,10,8),o.pele],[ball(.1,6,5),o.pele,.16,.1,.1]]),perna:mg([[limb(.26,.23,1,8),o.bermuda?o.pele:o.calca]]),pe:mg([[egg(.24,.2,.36),o.sapato,0,0,.1]])})}
    leve.on=false;return q})();
  const boneco=(c,v,av)=>{const q=veste(c,v,av),g=new T.Group(),m=n=>{const o=out(new T.Mesh(q[n],VM));g.add(o);return o};S.add(g);return{g,co:m('corpo'),ca:m('cab'),br:[m('braco'),m('braco')],ma:[m('mao'),m('mao')],pe:[m('perna'),m('perna')],ps:[m('pe'),m('pe')]}};
  function novo(o){const e=o.e||1,k={e,P:RP.map((r,i)=>({r:r*e,m:[1,1,.9,.5,.5,.6,.6][i]*(e>1?2.200:1)})),L:LIM.map(([a,b,l])=>[a,b,l*e]),ry:0,fz:V(0,0,1),vida:100,max:100,ko:0,soco:0,so:0,cb:0,cc:0,pega:null,fix:null,erg:0,pego:null,esc:0,wk:rand(0,6),chao:0,buf:0,fora:false,pts:0,ac:0,reg:0,quer:0,tag:0,ai:rand(.2,.8),des:0,tk:0,...o};k.m=boneco(o.cor,o.v,o.p?.av);return k}
  function poe(k,x,z,y=1.2){k.P.forEach((p,i)=>{const e=k.e;Object.assign(p,{x:x+[0,0,0,-.7,.7,-.3,.3][i]*e,y:y+[0,.8,1.700,.4,.4,-.8,-.8][i]*e,z,vx:0,vy:0,vz:0})});Object.assign(k,{vida:k.max,ko:0,pega:null,fix:null,pego:null,erg:0,fora:false,ry:Math.atan2(-x,-z),des:0,so:0,cb:0,tk:0});k.m.g.visible=true}
  const imp=(k,v,f=1)=>{for(const p of k.P){p.vx+=v.x*f;p.vy+=v.y*f;p.vz+=v.z*f}},fr=k=>V(Math.sin(k.ry),0,Math.cos(k.ry));
  function solta(k,joga){const q=k.pega;k.fix=null;if(!q)return;k.pega=null;q.pego=null;const er=k.erg;k.erg=0;if(joga){const f=fr(k),v=er>.5?V(f.x*11.500,6,f.z*11.500):V(f.x*5.500,2.500,f.z*5.500);for(const p of q.P){p.vx=v.x;p.vy=v.y;p.vz=v.z}q.des=er>.5?.8:.35;q.quem=k;q.qt=t+4;sfx(200,500,.2,'triangle',.18)}k.tag=.5}
  function dano(k,d,v,src){if(k.fora||fase!=='luta')return;if(src&&gangue&&src.p&&k.p)d=0;k.reg=3;const e=k.e>1?.5:1;imp(k,v,e);k.vida-=d*(U.regra==='vidro'?2:1);hit=Math.min(.5,hit+d*.012);const c=k.P[1];FX.emit(c.x,c.y+.4,c.z,{n:5+d*.3|0,cor:d>20?0xffd23a:0xffffff,esp:7,vida:.35,tam:.5});U.impacto(Math.min(1,d/28),d>8?.02+Math.min(.09,d*.0032):0);if(src){k.quem=src;k.qt=t+5}if(k.p)k.p.bz++;if(d>12)solta(k);
    if(k.vida<=0&&!k.ko){k.vida=0;k.ko=2.600+Math.min(2.500,k.tk*.7);k.tk++;solta(k);k.esc=0;U.torcida(.4,1.2);sfx(600,120,.5,'triangle',.2);for(let i=0;i<5;i++)FX.emit(k.P[2].x,k.P[2].y+.6,k.P[2].z,{cor:0xffd23a,esp:3,vida:1,tam:.45})}}
  const inimigo=(k,q)=>q!==k&&!q.fora&&!(gangue&&!!k.time===!!q.time);
  /* ---- controles ---- */
  function aperta(k,i){if(k.fora||fase==='intro')return;if(k.ko){k.ko-=.12;return}if(k.pego){k.esc++;return}
    if(i===0)k.buf=.15;
    if(i===1){if(k.pega){if(!k.erg){k.erg=.01;sfx(200,420,.25,'triangle',.12)}}else if(k.so<=0){k.so=.36;k.mao=1-(k.mao||0);k.bt=new Set();sfx(420,240,.07,'triangle',.1);if(!k.chao){k.voa=1;const f=fr(k);imp(k,V(f.x*4.500,1.500,f.z*4.500))}else k.voa=0}}
    if(i===3&&!k.pega&&k.cc<=0){k.cc=1.100;k.cb=.34;k.bt=new Set();const f=fr(k);for(const n of[1,2]){k.P[n].vx+=f.x*9;k.P[n].vz+=f.z*9}sfx(260,140,.12,'triangle',.12)}}
  function pensa(k,dt){ // robôs
    const p=k.P[0];let mx=0,mz=0;k.quer=0;if(k.ko||k.pego){k.ai-=dt;if(k.ai<0){k.ai=.3-U.level*.06;aperta(k,0)}return[0,0]}
    const[bx,bz]=A.borda(p.x,p.z),b=Math.min(bx,bz);
    if(k.pega){k.quer=1;if(!k.erg&&Math.random()<dt*3)aperta(k,1);k.carr=(k.carr||0)+dt;if(b<2.600&&k.erg>.6||k.carr>4){const ex=bx<bz;k.ry=ex?Math.sign(p.x)*H:p.z>0?0:Math.PI;k.quer=0;k.carr=0;return[0,0]}return bx<bz?[Math.sign(p.x)||1,0]:[0,Math.sign(p.z)||1]}k.carr=0;
    if(A.pz!=null&&Math.sign(p.z)===Math.sign(A.pz)&&U.level){if(Math.abs(p.z)<2.200)k.buf=.1;return[0,-Math.sign(p.z)]}
    if(A.prensa&&Math.abs(p.x)<3.200&&Math.abs(p.z)<3.200&&U.level)return[Math.sign(p.x)||1,Math.sign(p.z)*.5];
    let al=null,md=1e9;for(const q of F)if(inimigo(k,q)){let d=Math.hypot(q.P[0].x-p.x,q.P[0].z-p.z)-(q.ko?2:0)+(q.pego?3:0)+(q===k.ult?1.200:0);if(d<md){md=d;al=q}}
    if(!al)return[0,0];const x=al.P[0].x-p.x,z=al.P[0].z-p.z,d=Math.hypot(x,z)||1;mx=x/d;mz=z/d;k.ai-=dt;
    if(d<2.300*k.e){k.ry=Math.atan2(x,z);if(al.ko||k.vont>0){k.quer=1;k.vont-=dt}else if(k.ai<0){k.ai=rand(.35,1.100)*[1.700,1,.6][U.level];const r=Math.random();if(r<.62)aperta(k,1);else if(r<.8)aperta(k,3);else if(al.vida<50||Math.random()<.25){k.vont=1;k.ult=al}else aperta(k,1)}if(d<1.300*k.e)mx=mz=0}
    else{if(Math.random()<dt*.25)k.buf=.1;if(A.gap&&Math.sign(p.z)!==Math.sign(al.P[0].z)&&Math.abs(p.z)<2.600)k.buf=.1}
    if(b<1.700&&!(A.gap&&Math.abs(p.z)<6)){if(bx<bz&&Math.sign(mx)===Math.sign(p.x))mx=-Math.sign(p.x)*.6;if(bz<=bx&&Math.sign(mz)===Math.sign(p.z))mz=-Math.sign(p.z)*.6}
    if(k.chao&&Math.hypot(p.vx,p.vz)<.7&&d>3&&Math.random()<dt*3)k.buf=.1;return[mx,mz]}
  /* ---- física ---- */
  const chaoY=(x,z,y)=>{let b=-99,q=null;for(const s of sol){const tp=s.y+s.h/2;if(tp<=y+.5&&tp>b&&Math.abs(x-s.x)<s.w/2+.12&&Math.abs(z-s.z)<s.d/2+.12){b=tp;q=s}}return[b,q]};
  function forcas(k,dt){
    const P=k.P,[q,c,cb,ml,mr,pl,pr]=P,e=k.e,G=-27*(U.regra==='lua'?.45:1);for(const p of P)p.vy+=G*dt*(k.pego?.erg?.12:1);
    const ac=!k.ko&&k.des<=0&&!k.pego?.erg,f=fr(k),lx=f.z,lz=-f.x,[gy,gs]=chaoY(q.x,q.z,q.y),alt=q.y-gy;k.chao=ac&&alt<1.450*e&&q.vy<5?1:0;const puxa=(p,x,y,z,g,a,bv,re=1)=>{const ax=((x-p.x)*g-(p.vx-bv.vx)*a)*dt,ay=((y-p.y)*g-(p.vy-bv.vy)*a)*dt,az=((z-p.z)*g-(p.vz-bv.vz)*a)*dt,w=re*p.m/bv.m;p.vx+=ax;p.vy+=ay;p.vz+=az;bv.vx-=ax*w;bv.vy-=ay*w;bv.vz-=az*w},sus=k.chao?1:0; // toda força da postura tem reação no corpo
    if(!ac){if(k.pego?.erg){const o=k.pego,h=o.P[1],u=Math.min(1,o.erg);puxa(c,h.x+f.x*0,h.y+(.6+u*1.500)*o.e,h.z,170,20,h);puxa(q,h.x-Math.cos(o.ry)*.7,h.y+(.6+u*1.500)*o.e,h.z+Math.sin(o.ry)*.7,150,20,h)}return}
    const v=(k.pega?4:6.300)*(k.p?1:[.82,.92,1][U.level])*(e>1?.75:1),bx=gs?.vx||0,bz=gs?.vz||0,am=Math.min(1,Math.hypot(k.mx,k.mz)),ax=k.chao?15:4;
    for(const p of[q,c]){p.vx+=clamp(k.mx*v+(k.chao?bx:0)-p.vx,-9,9)*ax*dt*(p===c?.8:1)*(k.chao||am?1:0);p.vz+=clamp(k.mz*v+(k.chao?bz:0)-p.vz,-9,9)*ax*dt*(p===c?.8:1)*(k.chao||am?1:0)}
    if(gs?.ev&&k.chao)for(const p of[q,c]){p.vx+=gs.ev[0]*7*dt;p.vz+=gs.ev[1]*7*dt}
    if(k.chao){const y=(1.100+Math.abs(Math.sin(k.wk))*.09*am)*e;q.vy+=((gy+y-q.y)*260-q.vy*24+27)*dt}
    const lean=.22*am+(k.cb>0?.5:0)+(k.pega&&!k.erg?.15:0);puxa(c,q.x+f.x*lean*e,q.y+.8*e,q.z+f.z*lean*e,k.fix?40:260,20,q);c.vy+=24*sus*dt;puxa(cb,c.x+f.x*lean*.6*e,c.y+.9*e,c.z+f.z*lean*.6*e,240,18,c);cb.vy+=24*sus*dt;
    k.wk+=dt*(3+am*9.500);const s=Math.sin(k.wk),co=Math.cos(k.wk);
    [[pl,-1,s,co],[pr,1,-s,-co]].forEach(([p,d,a,b])=>{const st=k.voa&&k.so>0?1.300:a*.5*am;if(k.chao)puxa(p,q.x+lx*d*.3*e+f.x*st*e,gy+(.26+Math.max(0,b)*.36*am)*e,q.z+lz*d*.3*e+f.z*st*e,420,30,q,0);else puxa(p,q.x+lx*d*.3*e+f.x*(k.voa&&k.so>0?1:.1),q.y-(k.voa&&k.so>0?.1:.8)*e,q.z+lz*d*.3*e+f.z*(k.voa&&k.so>0?1:.1),160,16,q)});
    [[ml,-1,0],[mr,1,1]].forEach(([p,d,n])=>{if(k.fix)return;let F1=.12+(d<0?s:-s)*.45*am,L1=.78,Y=-.45,g=160;if(k.quer){F1=1.200;L1=.34;Y=.05;g=300}if(k.pega)if(k.erg){F1=.12;L1=.45;Y=1.250;g=300}if(k.so>0&&!k.voa&&k.mao===n){const w=k.so>.26?-1:1;F1=w>0?1.750:-.5;L1=.15;Y=.2;g=w>0?900:300}
      puxa(p,c.x+(lx*d*L1+f.x*F1)*e,c.y+Y*e,c.z+(lz*d*L1+f.z*F1)*e,g,26,c,g>500?.25:1);p.vy+=24*sus*dt})}
  function colide(p,k,dt){for(const s of sol){const x=p.x-s.x,y=p.y-s.y,z=p.z-s.z,hx=s.w/2,hy=s.h/2,hz=s.d/2;if(Math.abs(x)>hx+p.r||Math.abs(y)>hy+p.r||Math.abs(z)>hz+p.r)continue;let nx,ny,nz,d;const cxx=clamp(x,-hx,hx),cy=clamp(y,-hy,hy),cz=clamp(z,-hz,hz),dx=x-cxx,dy=y-cy,dz=z-cz,l=Math.hypot(dx,dy,dz);
      if(l>1e-5){if(l>=p.r)continue;nx=dx/l;ny=dy/l;nz=dz/l;d=p.r-l}else{const a=hx-Math.abs(x),b=hy-Math.abs(y),c=hz-Math.abs(z);if(b<=a+.5&&b<=c+.5&&y>0){nx=nz=0;ny=1;d=b+p.r}else if(a<c){nx=Math.sign(x);ny=nz=0;d=a+p.r}else{nz=Math.sign(z);nx=ny=0;d=c+p.r}}
      p.x+=nx*d;p.y+=ny*d;p.z+=nz*d;p.ct=s;if(ny>.6){const ca=k.chao?.02:Math.min(1,dt*9);p.ax=(p.ax||0);p.fr=[ca,s.vx+(s.ev?s.ev[0]*.6:0),s.vz+(s.ev?s.ev[1]*.6:0)]}}}
  const lig=(a,b,l,r=1,max)=>{const x=b.x-a.x,y=b.y-a.y,z=b.z-a.z,d=Math.hypot(x,y,z)||.001;if(max&&d<l)return;const wa=1/a.m,wb=1/b.m,o=(d-l)/d*r/(wa+wb);a.x+=x*o*wa;a.y+=y*o*wa;a.z+=z*o*wa;b.x-=x*o*wb;b.y-=y*o*wb;b.z-=z*o*wb};
  function fisica(dt){
    const at=F.filter(k=>!k.fora);for(const k of at)forcas(k,dt);
    for(const k of at)for(const p of k.P){const v=Math.hypot(p.vx,p.vy,p.vz);if(v>32){p.vx*=32/v;p.vy*=32/v;p.vz*=32/v}p.ox=p.x;p.oy=p.y;p.oz=p.z;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.fr=null}
    for(let n=0;n<4;n++){for(const k of at){const P=k.P,e=k.e;for(const[a,b,l]of k.L)lig(P[a],P[b],l);lig(P[0],P[2],1.350*e,.5);if(Math.hypot(P[0].x-P[2].x,P[0].y-P[2].y,P[0].z-P[2].z)>1.750*e)lig(P[0],P[2],1.750*e);lig(P[1],P[3],1.350*e,1,1);lig(P[1],P[4],1.350*e,1,1);lig(P[0],P[5],1.050*e,1,1);lig(P[0],P[6],1.050*e,1,1);
        if(k.pega){const c=k.pega.P[1];lig(P[3],c,.55,.6);lig(P[4],c,.55,.6)}if(k.fix){const s=k.fix.s,x=s.x+k.fix.x,y=s.y+k.fix.y,z=s.z+k.fix.z;for(const i of[3,4]){const d=i===3?-1:1;P[i].x=x+Math.cos(k.ry)*d*.35;P[i].y=y;P[i].z=z-Math.sin(k.ry)*d*.35}}}
      for(let i=0;i<at.length;i++)for(let j=i+1;j<at.length;j++){const a=at[i],b=at[j];if(a.pega===b||b.pega===a){continue}for(let x=0;x<3;x++)for(let y=0;y<3;y++){const p=a.P[x],q=b.P[y],d=Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z);if(d<p.r+q.r)lig(p,q,p.r+q.r,.6)}}
      for(const k of at)k.P.forEach((p,i)=>{if(!(k.fix&&(i===3||i===4)))colide(p,k,dt)})}
    for(const k of at){k.P.forEach(p=>{p.vx=(p.x-p.ox)/dt;p.vy=(p.y-p.oy)/dt;p.vz=(p.z-p.oz)/dt;if(p.fr){const[c,a,b]=p.fr;p.vx+=(a-p.vx)*c;p.vz+=(b-p.vz)*c}});if(k.ko||k.des>0)for(const p of k.P){p.vx*=1-dt*.4;p.vz*=1-dt*.4}}}
  function logica(k,dt){
    for(const q of['so','cb','cc','buf','des','tag','reg'])k[q]=Math.max(0,k[q]-dt);const P=k.P;
    if(k.ko){k.ko-=dt;if(k.ko<=0){k.ko=0;k.vida=k.max*.6;solta2(k)}}else if(!k.reg)k.vida=Math.min(k.max,k.vida+dt*7);
    const hu=k.p&&U.live(k.p);if(fase==='intro'){k.mx=k.mz=0;return}
    if(hu){const i=k.p.inp;k.mx=Math.hypot(i.mx,i.my)<.18?0:i.mx;k.mz=k.mx===0&&Math.hypot(i.mx,i.my)<.18?0:-i.my;k.quer=i.h[2]?1:0}else[k.mx,k.mz]=pensa(k,dt);
    if(k.ko||k.des>0){k.mx=k.mz=0;return}
    if(Math.hypot(k.mx,k.mz)>.2){let d=Math.atan2(k.mx,k.mz)-k.ry;d=Math.atan2(Math.sin(d),Math.cos(d));k.ry+=d*Math.min(1,dt*(k.pega?6:11))}
    if(k.pego){const o=k.pego;if(k.esc>=(o.erg?7:5)||t-k.pt>4){solta(o);for(const p of k.P)p.vy+=4;k.des=0;dano(o,4,V(-Math.sin(o.ry)*6,2,-Math.cos(o.ry)*6),k);k.esc=0;sfx(300,800,.15,'triangle',.18)}return}
    if(k.buf>0){if(k.fix){k.fix=null;k.buf=0;k.tag=.5;for(const p of P)p.vy=11.500;const f=fr(k);imp(k,V(f.x*3.5,0,f.z*3.5));sfx(320,560,.12,'triangle',.1)}else if(k.chao&&!(k.pj>t)){k.buf=0;k.pj=t+.25;for(const p of P)p.vy=k.pega?7:10.500;k.chao=0;sfx(300,520,.12,'triangle',.1)}}
    if(k.erg&&k.pega)k.erg=Math.min(1,k.erg+dt*2.600);
    if(k.quer&&!k.pega&&!k.fix&&k.tag<=0&&k.so<=0){const f=fr(k);let b=null,md=1.050*k.e;for(const q of F)if(inimigo(k,q)&&!q.pego&&q.e<=k.e*1.300)for(const i of[0,1,2])for(const h of[3,4]){const d=Math.hypot(P[h].x-q.P[i].x,P[h].y-q.P[i].y,P[h].z-q.P[i].z)-q.P[i].r;if(d<md){md=d;b=q}}
      if(b&&md<.55){solta(b);b.fix=null;k.pega=b;b.pego=k;b.esc=0;b.pt=t;k.erg=0;sfx(160,220,.1,'square',.14);if(b.p)b.p.bz++}
      else if(!k.chao)for(const s of sol){const h=P[3],y=s.y+s.h/2;if(Math.abs(h.x-s.x)<s.w/2+.55&&Math.abs(h.z-s.z)<s.d/2+.55&&h.y<y+.6&&h.y>y-1.300&&P[1].y<y+.9){k.fix={s,x:clamp(h.x-s.x,-s.w/2-.1,s.w/2+.1),y:s.h/2+.1,z:clamp(h.z-s.z,-s.d/2-.1,s.d/2+.1)};sfx(220,260,.08,'square',.12);break}}}
    if(!k.quer){if(k.pega)solta(k,true);k.fix=null}
    if(k.so>0&&k.so<.26||k.cb>0){const f=fr(k),pt=k.cb>0?[P[2]]:k.voa?[P[5],P[6]]:[P[3+k.mao]];for(const q of F)if(inimigo(k,q)&&!k.bt.has(q))for(const p of pt)for(const i of[2,1,0]){const b=q.P[i];if(Math.hypot(p.x-b.x,p.y-b.y,p.z-b.z)<p.r+b.r+.18*k.e){k.bt.add(q);const pw=k.e>1?1.500:1;if(k.cb>0)dano(q,26*pw,V(f.x*6*pw,3,f.z*6*pw),k);else if(k.voa)dano(q,20*pw,V(f.x*7.500*pw,3.500,f.z*7.500*pw),k);else dano(q,(i===2?15:11)*pw,V(f.x*3.600*pw,1.300,f.z*3.600*pw),k);break}}}}
  const solta2=k=>{if(k.pego)solta(k.pego)};
  /* ---- partida ---- */
  function limpa(){if(!S)return;S.traverse(o=>{if(o.isMesh&&!Object.values(malhas).some(m=>Object.values(m).includes(o.geometry)))o.geometry.dispose()});S=null;sol=[];F=[]}
  function cena(i){limpa();S=new T.Scene();gangue=i===3;FX=parts(S,400);A=AR[i%3===0?0:i]();cx=cz=0}
  function begin(ps){$('hud').replaceChildren();cena(ME.on||0);round=0;onda=0;t=0;VIT=U.noite?2:3;
    F=ps.map(p=>p.k=novo({p,c:p.c,name:nameOf(p),cor:B.cor(p.c),v:p.c,time:0}));const li=[0,1,2,3,4,5].filter(c=>!ps.some(p=>p.c===c));
    if(gangue&&F.length===1){F.push(novo({c:li[0],name:B.NOMES[2],cor:B.cor(li[0]),v:li[0],time:0}))}
    if(!gangue)while(F.length<4){const c=li.shift();F.push(novo({c,name:B.NOMES[c+1],cor:B.cor(c),v:c}))}
    U.state='race';novoRound()}
  function novoRound(){round++;fase='intro';ft=2.200;t=Math.max(t,0);
    if(gangue){for(const k of F.filter(k=>k.time)){S.remove(k.m.g)}F=F.filter(k=>!k.time);onda=round;const n=Math.min(6,[2,3,3,2,3][round-1]+(F.length>2?1:0)),ch=round===5;
      for(let i=0;i<n;i++){const g=ch&&i===0||round===4&&i===0;const k=novo({c:2,name:g?'Grandão':'Capanga',cor:g?0x8a3ad0:pick([0x5a6072,0x4a5266,0x6a5a6a]),v:g?1:4,time:1,e:g?(ch?1.750:1.450):1,max:g?(ch?420:220):[45,60,75][U.level]});F.push(k);poe(k,rand(4,11),(i-(n-1)/2)*3,1.500+i*2)}F.filter(k=>!k.time).forEach((k,i)=>poe(k,-8,(i-.5)*3))}
    else F.forEach((k,i)=>{const[x,z]=A.nasce[i];poe(k,x,z)});
    U.big(gangue?(round===5?'Chefão!':'Onda '+round):'Round '+round,14);if(round===1)U.hint(A.dica)}
  function cai(k){k.fora=true;U.narra('festa.queda',k);solta(k);solta2(k);k.m.g.visible=false;const p=k.P[0];FX.emit(p.x,p.y+1,p.z,{n:26,cor:A.gap?0xe8c27a:0xffffff,v:[0,11,0],esp:7,vida:.8,tam:.8,grav:16});sfx(600,70,.6,'sawtooth',.18);U.torcida(.6,1.600);if(k.p)k.p.bz++;if(k.quem&&k.qt>t&&k.quem!==k){k.quem.des2=1;U.hint(k.quem.name+' derrubou '+k.name+'!')}else U.hint(k.name+' caiu!')}
  function step(dt){if(!S)return;FX.step(dt);hit=Math.max(0,hit-dt*1.600);if(U.state!=='race')return;t+=dt;A.passo(dt);
    if(fase==='intro'){ft-=dt;if(ft<=0){fase='luta';U.big('Briga!',14);sfx(700,1000,.3,'square',.16);setTimeout(()=>{if(U.state==='race'&&fase==='luta')U.big('')},700)}}
    for(const k of F)if(!k.fora)logica(k,dt);const n=Math.max(1,Math.ceil(dt/.0085));for(let i=0;i<n;i++)fisica(dt/n);
    for(const k of F)if(!k.fora&&k.P[0].y<A.lim){if(fase==='fim'){k.fora=true;k.m.g.visible=false}else cai(k)}
    if(fase==='luta'){
      if(gangue){const h=F.filter(k=>!k.time),e=F.filter(k=>k.time&&!k.fora);for(const k of e)if(k.ko&&k.vida<=0&&k.e>1&&k.tk>=1&&!k.fim){k.fim=1}
        for(const k of e)if(k.ko&&(k.e>1?k.tk>=2:k.tk>=2)){k.fora=true;solta2(k);k.m.g.visible=false;FX.emit(k.P[1].x,k.P[1].y,k.P[1].z,{n:24,cor:0xffd23a,esp:9,vida:.6,tam:.7})}
        if(h.every(k=>k.fora))return U.finish(`A gangue venceu na onda ${onda}`,h.map(k=>({c:k.c,name:k.name,val:'Onda '+onda,me:!!k.p})));
        if(!e.length){if(round>=5){U.torcida(1,3);return U.finish('Vocês acabaram com a gangue!',h.map(k=>({c:k.c,name:k.name,val:'5 ondas',me:!!k.p})))}fase='fim';ft=2;U.big('Limpo!',14);U.torcida(.8,2)}}
      else{const v=F.filter(k=>!k.fora);if(v.length<=1){fase='fim';ft=2.600;const g=v[0];if(g){g.pts++;U.big(g.name+' venceu o round!',9);U.torcida(.9,2.500)}else U.big('Empate!',14)}}}
    else if(fase==='fim'){ft-=dt;if(ft<=0){U.hint('');const o=[...F].sort((a,b)=>b.pts-a.pts);if(!gangue&&o[0].pts>=VIT)return U.finish(o[0].name+' venceu!',o.map(k=>({c:k.c,name:k.name,val:k.pts+(k.pts===1?' round':' rounds'),me:!!k.p})));novoRound()}}}
  /* ---- desenho ---- */
  const X=V(),Y=V(),Z=V(),M=new T.Matrix4(),YY=V(0,1,0),Q=new T.Quaternion();
  const tubo=(m,ax,ay,az,p,e)=>{Y.set(ax-p.x,ay-p.y,az-p.z);const l=Y.length()||.01;m.position.set(ax,ay,az);m.quaternion.setFromUnitVectors(YY,Y.multiplyScalar(1/l));m.scale.set(e,l,e)};
  function monta(k,now){const P=k.P,m=k.m,e=k.e,[q,c,h]=P;Y.set(c.x-q.x,c.y-q.y,c.z-q.z).normalize();if(!k.ko&&k.des<=0)k.fz.set(Math.sin(k.ry),0,Math.cos(k.ry));Z.copy(k.fz).addScaledVector(Y,-k.fz.dot(Y));if(Z.lengthSq()<.01)Z.set(Y.y,-Y.x,0).cross(Y);Z.normalize();if(k.ko)k.fz.copy(Z);X.crossVectors(Y,Z);M.makeBasis(X,Y,Z);m.co.position.set(q.x,q.y,q.z);m.co.quaternion.setFromRotationMatrix(M);m.co.scale.setScalar(e);
    m.ca.position.set(h.x,h.y,h.z);m.ca.quaternion.copy(m.co.quaternion);if(!k.ko)m.ca.rotateZ(Math.sin(now/300+k.c)*.07);m.ca.scale.setScalar(e*(k.p||1?1:1));
    [[0,-1,3],[1,1,4]].forEach(([i,d,n])=>{const p=P[n],x=c.x+X.x*d*.45*e+Y.x*.15*e,y=c.y+X.y*d*.45*e+Y.y*.15*e,z=c.z+X.z*d*.45*e+Y.z*.15*e;tubo(m.br[i],x,y,z,p,e);m.ma[i].position.set(p.x,p.y,p.z);m.ma[i].scale.setScalar(e*(k.so>0&&k.mao===i&&!k.voa?1.350:1));m.ma[i].quaternion.copy(m.co.quaternion)});
    [[0,-1,5],[1,1,6]].forEach(([i,d,n])=>{const p=P[n];tubo(m.pe[i],q.x+X.x*d*.27*e,q.y-Y.y*.1,q.z+X.z*d*.27*e,p,e);m.ps[i].position.set(p.x,p.y,p.z);m.ps[i].scale.setScalar(e);m.ps[i].rotation.set(0,Math.atan2(k.fz.x,k.fz.z),0)});
    if(k.ko&&Math.random()<.12)FX.emit(h.x+Math.cos(now/150)*.7,h.y+.8,h.z+Math.sin(now/150)*.7,{cor:0xffd23a,esp:.3,vida:.35,tam:.35})}
  function draw(now,dt){if(!S)cena(ME.on||0);for(const k of F)if(!k.fora)monta(k,now);const a=U.full(),v=F.filter(k=>!k.fora&&k.P[0].y>-3);let x=0,z=0,s=A.gap?8.5:6.5;if(v.length){for(const k of v){x+=k.P[0].x/v.length;z+=k.P[0].z/v.length}for(const k of v)s=Math.max(s,Math.abs(k.P[0].x-x)*1.050,Math.abs(k.P[0].z-z)*1.500)}else s=11;
    const f=1-Math.exp(-dt*3);cx+=(x*.8-cx)*f;cz+=(z*.7-cz)*f;cd+=((U.state==='race'?11+s*1.150:26)*Math.max(1,1.35/a)-cd)*f;cam.aspect=a;const q=hit*.45;cam.position.set(cx+Math.sin(now*.075)*q,cd*.62+1+Math.sin(now*.097+1)*q,cz+cd*.9);cam.lookAt(cx,.6,cz);cam.updateProjectionMatrix();
    if(U.state==='race')U.board(F.filter(k=>!k.time||k.e>1).map(k=>({c:k.c,name:k.name,val:gangue?Math.max(0,Math.ceil(k.vida)):'★'.repeat(k.pts)||'–',sub:k.fora?'Fora':k.ko?'Apagou':gangue?'':Math.ceil(k.vida)+'%',on:!!k.p&&!k.fora})));R.render(S,cam)}
  return{begin,step,draw,press(p,i){if(p.k&&F.includes(p.k))aperta(p.k,i)},option(i){if(U.state!=='race')cena(i)},stop(){limpa()},get trilha(){return'moles'},get tensao(){return F.filter(k=>!k.fora).length<3},
    info:({k})=>k&&F.includes(k)?joy(k.fora?[]:k.ko?['Acordar!']:k.pego?['Escapar!','Escapar!']:k.pega?['Pular',k.erg?'':'Erguer','Solte para jogar']:k.fix?['Subir','','Agarrar']:['Pular','Soco','Agarrar','Cabeçada'],k.fora?'Caiu!':k.ko?'Aperte rápido para acordar!':k.pego?'Te pegaram! Aperte rápido!':gangue?'Onda '+onda:'★'.repeat(k.pts)||'Round '+round,k.fora?'Espere o próximo round.':''):null,
    get F(){return F},get fase(){return fase},get t(){return t}};
};
