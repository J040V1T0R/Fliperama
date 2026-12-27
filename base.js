// Base dos jogos de joystick: bonecos, física de plataforma, telas divididas e placares
const BASE=U=>{
  const{T,R,$,VM,mg,rb,ball,egg,cyl,limb,out,glow,leve,boneco,meu,COL,flat,clamp,nameOf}=U;
  const H=Math.PI/2,cor=c=>new T.Color(COL[c%6]).getHex(),SOL=()=>U.solo;
  const NOMES=['Zeca','Nina','Tutu','Lola','Juca','Mel','Duda','Beto'];
  // boneco de cada cor: roupa e chapéu diferentes
  const VISU=[{pele:0xf0b48a,cab:'bone'},{pele:0xb87748,cab:'rabo',cabelo:0x2b1712},{pele:0xf2c39a,cab:'espeto',cabelo:0xd97a2a},{pele:0x8d5a3b,cab:'black',cabelo:0x1c1410},{pele:0xe8a880,cab:'moicano',cabelo:0x5a2fd0},{pele:0xf6cfae,cab:'curto',cabelo:0x7a3a1a}];
  const pessoa=(c,esc=.5,o={},dono,mo)=>{leve.on=true;const v=VISU[c%6],m=boneco(meu(dono,{cabelo:cor(c),...v,...(c%6===0?{cabelo:cor(0)}:{}),blusa:cor(c),calca:0x2b3048,sapato:0xffffff,...o},mo));leve.on=false;m.g.scale.setScalar(esc);return m};
  
  // poses por juntas: [braço D, cotovelo D, braço E, cotovelo E, perna D, joelho D, perna E, joelho E]
  const PO={parado:[.05,-.25,.05,-.25,0,.04,0,.04],ar:[-2.500,-.3,-2.500,-.3,-.75,1.1,.35,.8],cai:[-2.800,-.2,-2.800,-.2,.2,.3,-.2,.3],mergulho:[-3,0,-3,0,.15,.1,.15,.1],empurra:[-1.500,-.1,-1.500,-.1,.35,.3,-.4,.4],vit:[-2.900,-.3,-2.900,-.3,0,.05,0,.05],tonto:[.5,-.3,-.5,-.3,.3,.5,-.3,.5],poder:[-1.500,0,.2,-.4,0,.04,0,.04],senta:[-.6,-.8,-.6,-.8,-1.500,1.5,-1.500,1.5]};
  const anda=(f,a=1)=>{const s=Math.sin(f)*a,c=Math.cos(f)*a;return[s*1.05,-.5-a*.6,-s*1.05,-.5-a*.6,-s*.95,Math.max(0,c)*1.300*1+.08,s*.95,Math.max(0,-c)*1.300+.08]};
  const pose=(m,v,dt,k=16)=>{const f=1-Math.exp(-dt*k);m.j.forEach((j,i)=>j.rotation.x+=(v[i]-j.rotation.x)*f)};
  // sombra redonda para enxergar onde vai cair
  const shG=new T.CircleGeometry(1,18);shG.rotateX(-H);const shM=flat(0x101018,{transparent:true,opacity:.3,depthWrite:false});
  const sombra=(S,r=.5)=>{const m=new T.Mesh(shG,shM);m.scale.setScalar(r);m.renderOrder=1;S.add(m);return m};
  /* ---- física de plataforma ----
     sólido: {x,y,z = centro, w,h,d} ou {disco:1,r,h}; dx,dy,dz = quanto andou neste quadro; giro = giro no quadro */
  const topo=s=>s.y+s.h/2,dentro=(s,x,z,f=0)=>s.disco?(x-s.x)**2+(z-s.z)**2<(s.r+f)**2:Math.abs(x-s.x)<s.w/2+f&&Math.abs(z-s.z)<s.d/2+f;
  const chaoEm=(sol,x,z,y,f=0)=>{let b=null;for(const s of sol){if(s.off)continue;const t=topo(s);if(t<=y+.4&&dentro(s,x,z,f)&&(!b||t>topo(b)))b=s}return b};
  function fis(k,dt,sol,G=34){
    const r=k.r||.42,h=k.h||1.9;
    const c=k.chao;if(c){k.x+=(c.dx||0);k.z+=(c.dz||0);if(c.giro){const s=Math.sin(c.giro),q=Math.cos(c.giro),x=k.x-c.x,z=k.z-c.z;k.x=c.x+x*q+z*s;k.z=c.z+z*q-x*s;k.ry+=c.giro}if(c.est){k.x+=c.est[0]*dt;k.z+=c.est[1]*dt}}
    k.x+=k.vx*dt;k.z+=k.vz*dt;k.bate=null;
    for(const s of sol){if(s.off)continue;const t=topo(s),b=s.y-s.h/2;if(k.y>t-.36||k.y+h<b+.02)continue;
      if(s.disco){const x=k.x-s.x,z=k.z-s.z,d=Math.hypot(x,z)||1;if(d<s.r+r){k.x=s.x+x/d*(s.r+r);k.z=s.z+z/d*(s.r+r);k.bate=s}continue}
      const px=s.w/2+r-Math.abs(k.x-s.x),pz=s.d/2+r-Math.abs(k.z-s.z);if(px<=0||pz<=0)continue;k.bate=s;
      if(px<pz){const g=Math.sign(k.x-s.x)||1;k.x+=g*px;if(k.vx*g<0)k.vx=0}else{const g=Math.sign(k.z-s.z)||1;k.z+=g*pz;if(k.vz*g<0)k.vz=0}}
    const y0=k.y;k.vy-=G*(k.leve||1)*dt;if(k.vy<-32)k.vy=-32;k.y+=k.vy*dt;let ch=null;
    for(const s of sol){if(s.off||!dentro(s,k.x,k.z,r*.55))continue;const t=topo(s),b=s.y-s.h/2,dy=s.dy||0;
      if(k.vy<=Math.max(0,dy/dt)+.01&&y0>=t-dy-.37&&k.y<=t+(c===s?.12:0)&&(!ch||t>topo(ch)))ch=s;
      else if(k.vy>0&&y0+h<=b+.1&&k.y+h>b){k.y=b-h;k.vy=0}}
    k.esm=k.esm||0;k.esv=(k.esv||0)+(-k.esm*460-(k.esv||0)*20)*dt;k.esm=Math.max(-.32,Math.min(.25,k.esm+k.esv*dt));if(ch&&!k.chao)k.esv-=Math.min(20,-k.vy)*.3;if(!k.noar&&!ch&&k.vy>8)k.esv+=4;k.noar=!ch;if(ch){k.y=topo(ch);k.queda=k.chao?0:-k.vy;k.vy=0;k.coy=.1}else k.coy=(k.coy||0)-dt;k.chao=ch;return ch}
  // correr na direção pedida, com aceleração no chão e no ar
  function corre(k,mx,mz,v,dt,gelo){const a=(k.chao?(gelo?7:46):22)*dt,tx=mx*v,tz=mz*v,dx=tx-k.vx,dz=tz-k.vz,d=Math.hypot(dx,dz);if(d>a){k.vx+=dx/d*a;k.vz+=dz/d*a}else{k.vx=tx;k.vz=tz}
    if(Math.hypot(mx,mz)>.15){const t=Math.atan2(mx,mz);let q=t-k.ry;q=Math.atan2(Math.sin(q),Math.cos(q));k.ry+=q*Math.min(1,dt*13)}}
  /* ---- telas divididas ---- */
  let VS=[];
  const telas=n=>{for(const v of VS)v.e.remove();const w=innerWidth,h=innerHeight,q=n<2?[[0,0,1,1]]:n===2?(w>h*1.15?[[0,0,.5,1],[.5,0,.5,1]]:[[0,0,1,.5],[0,.5,1,.5]]):n===3?[[0,0,.5,.5],[.5,0,.5,.5],[0,.5,1,.5]]:[[0,0,.5,.5],[.5,0,.5,.5],[0,.5,.5,.5],[.5,.5,.5,.5]];
    return VS=q.map(([x,y,a,b])=>{const e=document.createElement('div');e.className='v'+(n>1?' m':'');Object.assign(e.style,{left:x*100+'%',top:y*100+'%',width:a*100+'%',height:b*100+'%'});e.innerHTML='<div class="pl4"></div><div class="pr4"></div><div class="pc4"></div>';$('hud').append(e);return{e,x:x*w,y:y*h,w:a*w,h:b*h,L:e.children[0],R:e.children[1],C:e.children[2]}})};
  const ve=(v,S,cam)=>{R.setViewport(v.x,innerHeight-v.y-v.h,v.w,v.h);R.setScissor(v.x,innerHeight-v.y-v.h,v.w,v.h);cam.aspect=v.w/v.h;cam.updateProjectionMatrix();R.render(S,cam)};
  // escreve só quando muda: [título, texto grande, embaixo]
  const txt=(e,a,b,c)=>{const k=a+'|'+b+'|'+c;if(e._k===k)return;e._k=k;e.replaceChildren();for(const[t,g]of[[a,'span'],[b,'b'],[c,'span']])if(t!==undefined&&t!==''){const q=document.createElement(g);q.textContent=t;if(g==='span')q.style.display='block';e.append(q)}};
  const semTelas=()=>{for(const v of VS)v.e.remove();VS=[]};
  const joy=(b,t1,t2='',o={})=>({mode:'joy',b,t1,t2,...o});
  return{H,cor,NOMES,pessoa,PO,anda,pose,sombra,topo,dentro,chaoEm,fis,corre,telas,ve,txt,semTelas,joy,VISU};
};
