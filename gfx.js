// Base visual: desenho animado. Formas arredondadas, luz em degraus, contorno, céu e partículas
const GFX=T=>{
  const ramp=new T.DataTexture(new Uint8Array([150,205,255,255]),4,1,T.LuminanceFormat);ramp.needsUpdate=true;
  // cor por vértice; cor acima de 1 vira luz própria (faróis, janelas, olhos)
  const VM=new T.MeshToonMaterial({vertexColors:true,gradientMap:ramp});
  VM.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','float ce=step(1.01,max(vColor.r,max(vColor.g,vColor.b)));diffuseColor.rgb*=vColor*(1.-ce);').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=(vColor-1.)*ce;')};
  const linha=(e)=>{const m=new T.MeshBasicMaterial({color:0x15121c,side:T.BackSide});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normal*'+e+';')};m.customProgramCacheKey=()=>'l'+e;return m},OUT=linha('.045'),FINA=linha('.012');
  const out=(m,mat=OUT)=>{const o=m.isInstancedMesh?new T.InstancedMesh(m.geometry,mat,m.count):new T.Mesh(m.geometry,mat);if(m.isInstancedMesh){o.instanceMatrix=m.instanceMatrix;o.frustumCulled=false}m.out=o;m.isInstancedMesh?0:m.add(o);return m};
  const glow=c=>({glow:c});
  const mg=L=>{const p=[],c=[],n=[],k=new T.Color(),M=new T.Matrix4(),E=new T.Euler();for(const[g,col,x=0,y=0,z=0,rx=0,ry=0,rz=0]of L){const q=g.index?g.toNonIndexed():g.clone();q.applyMatrix4(M.makeRotationFromEuler(E.set(rx,ry,rz)).setPosition(x,y,z));const a=q.attributes.position.array,b=q.attributes.normal.array,e=col?.glow!==undefined;k.set(e?col.glow:col);if(e){k.r+=1.02;k.g+=1.02;k.b+=1.02}
      for(let i=0;i<a.length;i+=3){p.push(a[i],a[i+1],a[i+2]);n.push(b[i],b[i+1],b[i+2]);c.push(k.r,k.g,k.b)}}
    const g=new T.BufferGeometry();for(const[s,v]of[['position',p],['color',c],['normal',n]])g.setAttribute(s,new T.Float32BufferAttribute(v,3));return g};
  // caixa arredondada
  // modo leve: peças pequenas usam menos triângulos (para bonecos repetidos e celular)
  const leve={on:false},seg=(r,a,b)=>{if(!leve.on)return[a,b];const k=r<.06?[5,4]:r<.12?[6,5]:r<.24?[8,6]:r<.42?[10,7]:[12,9];return[Math.min(a,k[0]),Math.min(b,k[1])]};
  const rb=(w,h,d,r=.12,s=3)=>{if(leve.on){const m=[w,h,d].sort((a,b)=>b-a);s=m[1]<.3||m[2]<.1?1:2}r=Math.min(r,w/2,h/2,d/2);const g=new T.BoxGeometry(2,2,2,s,s,s),p=g.attributes.position,n=g.attributes.normal,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const X=Math.sign(v.x)*(w/2-r),Y=Math.sign(v.y)*(h/2-r),Z=Math.sign(v.z)*(d/2-r);v.normalize();n.setXYZ(i,v.x,v.y,v.z);p.setXYZ(i,X+v.x*r,Y+v.y*r,Z+v.z*r)}return g};
  const ball=(r,a=16,b=12)=>new T.SphereGeometry(r,...seg(r,a,b)),cyl=(a,b,h,s=16)=>new T.CylinderGeometry(a,b,h,leve.on?Math.min(s,seg(Math.max(a,b)*.8,16,9)[0]+2):s);
  const egg=(x,y,z,a=16,b=12)=>{const g=new T.SphereGeometry(1,...seg(Math.max(x,y,z)*.85,a,b));g.scale(x,y,z);return g}; // bola esticada
  // membro: tubo com pontas redondas, do ponto 0 para baixo
  const limb=(a,b,h,s=12)=>{const P=[],n=leve.on?2:4;if(leve.on)s=Math.min(s,seg(Math.max(a,b),12,9)[0]);for(let i=0;i<=n;i++){const t=i/n*Math.PI/2;P.push(new T.Vector2(b*Math.sin(t),-h-b*Math.cos(t)))}for(let i=0;i<=n;i++){const t=i/n*Math.PI/2;P.push(new T.Vector2(a*Math.cos(t),a*Math.sin(t)))}const g=new T.LatheGeometry(P,s);return g};
  // céu em degradê com sol ou lua, nuvens e estrelas
  function sky(S,o){o={a:0x3d93e0,b:0xcdeefc,sol:0xfff3c4,dir:[60,70,-60],nuvem:1,estrela:0,luz:.6,amb:.6,chao:0x8a7a6a,...o};
    const c=document.createElement('canvas');c.width=2048;c.height=1024;const x=c.getContext('2d'),h=v=>'#'+v.toString(16).padStart(6,'0'),g=x.createLinearGradient(0,0,0,540);g.addColorStop(0,h(o.a));g.addColorStop(1,h(o.b));x.fillStyle=g;x.fillRect(0,0,2048,1024);let sd=o.seed||5;const r=()=>(sd=sd*16807%2147483647)/2147483647;
    for(let i=0;i<o.estrela;i++){x.fillStyle=`rgba(255,255,255,${.3+r()*.7})`;x.beginPath();x.arc(r()*2048,r()*440,.8+r()*1.6,0,7);x.fill()}
    const d=new T.Vector3(...o.dir).normalize();let sx=(Math.atan2(d.z,-d.x)/(2*Math.PI)+1)%1*2048,sy=Math.acos(d.y)/Math.PI*1024;
    if(o.sol){const q=x.createRadialGradient(sx,sy,20,sx,sy,190);q.addColorStop(0,h(o.sol));q.addColorStop(1,h(o.sol)+'00');x.globalAlpha=.6;x.fillStyle=q;x.fillRect(sx-200,sy-200,400,400);x.globalAlpha=1;x.fillStyle=h(o.sol);x.beginPath();x.arc(sx,sy,38,0,7);x.fill()}
    for(let i=0;i<o.nuvem*16;i++){const X=r()*1900+70,Y=250+r()*190,w=.6+r()*1.1;for(const[cc,dy]of[[o.nb||0xdbe9f5,7],[o.nc||0xffffff,0]]){x.fillStyle=h(cc);x.beginPath();for(const[a,b,q]of[[0,0,26],[30,-12,32],[64,-4,27],[92,4,18],[-26,6,17]]){x.moveTo(X+a*w+q*w,Y+b*w+dy);x.arc(X+a*w,Y+b*w+dy,q*w,0,7)}x.fill()}}
    const t=new T.CanvasTexture(c),m=new T.Mesh(ball(1,32,24),new T.MeshBasicMaterial({map:t,side:T.BackSide,depthWrite:false,fog:false}));m.renderOrder=-9;m.frustumCulled=false;m.material.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>','vec4 mvPosition=viewMatrix*vec4(mat3(modelMatrix)*position,0.);gl_Position=(projectionMatrix*vec4(mvPosition.xyz,1.)).xyww;')};S.add(m);
    S.add(new T.HemisphereLight(0xffffff,o.chao,o.amb));const l=new T.DirectionalLight(o.cor||0xfff4e0,o.luz);l.position.copy(d);if(o.frente)l.position.z=Math.abs(l.position.z);S.add(l);return m}
  // textura desenhada para chão e paredes
  const tex=(n,f,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
  const spots=(a,cs,k=90,z=9)=>(x,n)=>{x.fillStyle=a;x.fillRect(0,0,n,n);for(let i=0;i<k;i++){x.fillStyle=cs[i%cs.length];const X=Math.random()*n,Y=Math.random()*n,r=2+Math.random()*z;for(const u of[-n,0,n])for(const v of[-n,0,n]){x.beginPath();x.ellipse(X+u,Y+v,r*1.6,r,0,0,7);x.fill()}}};
  /* partículas em forma de bolinha */
  const vh={value:600};
  function parts(S,max=400){
    const g=new T.BufferGeometry(),P=new Float32Array(max*3),K=new Float32Array(max*4),Z=new Float32Array(max);let a=[];g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('k',new T.BufferAttribute(K,4));g.setAttribute('z',new T.BufferAttribute(Z,1));
    const m=new T.Points(g,new T.ShaderMaterial({uniforms:{vh},transparent:true,depthWrite:false,vertexShader:'attribute vec4 k;attribute float z;uniform float vh;varying vec4 c;void main(){c=k;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(z*projectionMatrix[1][1]*vh*.5/max(.3,-p.z),vh*.4);}',fragmentShader:'varying vec4 c;void main(){float r=length(gl_PointCoord-.5);if(r>.5)discard;gl_FragColor=vec4(c.rgb*(r>.36?.82:1.),c.a);}'}));m.frustumCulled=false;m.renderOrder=5;S.add(m);const col=new T.Color(),r=q=>(Math.random()*2-1)*q;
    return{emit(x,y,z,o){col.set(o.cor??0xffffff);const v=o.v||[0,0,0],e=o.esp??2,q=o.raio||0;for(let i=0;i<(o.n||1);i++){if(a.length>=max)a.shift();const l=(o.vida||.5)*(.6+Math.random()*.6);a.push({x:x+r(q),y:y+r(q),z:z+r(q),vx:v[0]+r(e),vy:v[1]+r(e),vz:v[2]+r(e),t:l,l,s:(o.tam||.5)*(.6+Math.random()*.7),g:o.grav||0,c:o.cresce||0,r:col.r,q:col.g,b:col.b,al:o.alfa??1})}},
      step(dt){a=a.filter(p=>(p.t-=dt)>0);a.forEach((p,i)=>{p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.g>0&&p.y<.05){p.y=.05;p.vy*=-.35}p.s+=p.c*dt;P.set([p.x,p.y,p.z],i*3);K.set([p.r,p.q,p.b,p.al*Math.min(1,p.t/p.l*2.5)],i*4);Z[i]=p.s*Math.min(1,p.t/p.l*2.5)});g.setDrawRange(0,a.length);for(const n of['position','k','z'])g.attributes[n].needsUpdate=true},clear(){a=[];g.setDrawRange(0,0)}}}
  return{leve,VM,out,OUT,FINA,glow,mg,rb,ball,cyl,egg,limb,sky,tex,spots,parts,vh};
};
