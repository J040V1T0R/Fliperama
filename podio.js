// Pódio da Noite de jogos
GAMES.podio=U=>{
  const{T,R,VM,flat,mg,rb,ball,cyl,egg,glow,out,boneco,sky,tex,spots,parts,rand,pick,sfx,COL}=U,S=new T.Scene(),FX=parts(S,900),cam=new T.PerspectiveCamera(46,1,.1,400),H=Math.PI/2;
  sky(S,{a:0x241048,b:0x8a3f9a,sol:0,nuvem:.5,nc:0x5a2f7e,nb:0x45246a,estrela:320,dir:[20,60,60],luz:.6,amb:.75,chao:0x8a5aa8});
  const L=[[cyl(15,16,1.4,40),0x5a2f8a,0,-.7,-1],[cyl(15.4,15.4,.4,40),glow(0xff4fa3),0,-.2,-1],[cyl(14.6,14.6,.5,40),0x7a45b0,0,-.1,-1],[rb(6,5,5,.4),0xffc531,0,2.5,0],[rb(5.6,3.4,5,.4),0xc8d0dc,-6,1.7,0],[rb(5.6,2.4,5,.4),0xd98a4a,6,1.2,0],[rb(4.4,1.3,4,.4),0x8a5ac0,11.2,.65,1]];
  for(let i=0;i<13;i++){const a=Math.PI*(1.08+i/12*.84),x=Math.cos(a)*19,z=Math.sin(a)*14;L.push([cyl(.35,.5,12),0x3a1f60,x,5,z],[ball(.9),glow([0xffd23a,0xff4fa3,0x4fe0ff][i%3]),x,11.6,z]);if(i<12)for(let k=1;k<5;k++){const b=a+k/5*Math.PI*.07;L.push([ball(.28,8,6),glow(k%2?0xffd23a:0xffffff),Math.cos(b)*19,10.6-Math.sin(k/5*Math.PI)*1.2,Math.sin(b)*14])}}
  for(let i=0;i<70;i++){const x=(i%14-6.5)*3.2+(i/14&1)*1.6,z=16+Math.floor(i/14)*3.4;L.push([egg(1,1.3,.8,10,8),[0x4a2f7a,0x5a3a8a,0x3a2a6a][i%3],x,.6,z],[ball(.7,10,8),[0x6a4a8a,0x7a5a9a][i%2],x,2.4,z])}
  L.push([cyl(200,200,1,30),0x3a1f60,0,-2,0]);S.add(new T.Mesh(mg(L),VM));
  const taca=out(new T.Mesh(mg([[cyl(.75,.35,1.1,18),glow(0xffd23a),0,1.3,0],[cyl(.13,.13,.6),0xffc531,0,.5,0],[cyl(.5,.6,.35,18),0x8a5a2e,0,.15,0],[new T.TorusGeometry(.4,.1,8,16),0xffc531,.7,1.4,0],[new T.TorusGeometry(.4,.1,8,16),0xffc531,-.7,1.4,0]]),VM));
  let l=[],pl=[];const placa=(t,p,x,h,z)=>{const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');g.textAlign='center';g.fillStyle='#2a1450';g.font='800 84px Sora, sans-serif';g.fillText(t,256,110,490);g.font='800 70px Sora, sans-serif';g.fillText(p+' pts',256,210);const m=new T.Mesh(new T.PlaneGeometry(4.6,2.3),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true}));m.position.set(x,h/2,z);S.add(m);return m};
  return{
    begin(r){for(const q of l){S.remove(q.m.g);q.m.livre()}pl.forEach(m=>S.remove(m));pl=[];FX.clear();const P=[[0,5,0,2.56],[-6,3.4,0,2.56],[6,2.4,0,2.56],[11.2,1.3,1,2.06]];
      l=r.slice(0,4).map((q,i)=>{const m=boneco(U.meu(q,{pele:[0xf0b48a,0xb87748,0xf2c39a,0x8d5a3b][q.c],cab:['bone','rabo','espeto','black'][q.c],cabelo:[COL[q.c],0x2b1712,0xd97a2a,0x1c1410][q.c],blusa:new T.Color(COL[q.c]).getHex(),calca:0x2b3048,sapato:0xffffff})),[x,y,z,f]=P[i];m.g.position.set(x,y,z);S.add(m.g);pl.push(placa(q.nm,q.t,x,y,z+f));if(!i){taca.position.set(0,-1,0);taca.rotation.x=Math.PI;m.j[1].add(taca)}return{m,i,y,av:q.av}});
      [0,.18,.36,.54,.9].forEach((t,i)=>setTimeout(()=>sfx([523,659,784,1046,1046][i],[523,659,784,1046,1046][i]*1.01,i===4?.9:.2,'triangle',.25),t*1000))},
    step(dt){FX.step(dt);if(Math.random()<dt*50)FX.emit(rand(-14,14),19,rand(-6,9),{cor:pick([0xffd23a,0xff4fa3,0x4fe0ff,0x7dff9a,0xffffff]),v:[0,-3.5,0],esp:1.4,vida:6,tam:.42});if(Math.random()<dt*.9){const x=rand(-16,16),y=rand(13,19),c=pick([0xffd23a,0xff4fa3,0x4fe0ff,0x7dff9a]);FX.emit(x,y,-22,{n:40,cor:c,esp:8,vida:1.2,tam:.6,grav:5});sfx(180,60,.25,'sawtooth',.05)}},
    draw(now){const a=U.full(),k=Math.max(1,1.55/a),t=now/1000;cam.aspect=a;cam.position.set(Math.sin(t*.25)*7,8.5,25*k);cam.lookAt(1.2,6,0);cam.updateProjectionMatrix();
      for(const{m,i,y,av}of l){const s=Math.sin(t*(i?5:7)+i),p=i?0:Math.max(0,Math.sin(t*7))*.7;m.g.position.y=y+p;m.g.rotation.y=Math.sin(t*2+i)*.18;m.t.rotation.z=s*.07;m.hd.rotation.z=-s*.1;const v=i===0?[-2.9+s*.15,-.1,-2.6-s*.3,-.3]:i===3?[-.2+s*.2,-.4,-.2-s*.2,-.4]:[-1.6+s*.5,-1.4+s*.4,-1.6-s*.5,-1.4-s*.4];const da=i<3&&av?AVA.danca(av,t):null;if(da){m.g.position.y=y+da.y;m.g.rotation.y=da.g}(da?da.j:[...v,s*.12,.1,-s*.12,.1]).forEach((q,j)=>m.j[j].rotation.x=q)}
      R.render(S,cam)},
    stop(){},info:()=>null};
};
