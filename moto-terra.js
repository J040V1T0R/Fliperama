// A pista da moto: traçado, relevo, paredões das curvas, saltos e costelas. O chão da física é o mesmo do desenho.
const MOTOTERRA=U=>{
  const{T,clamp}=U,H=Math.PI/2,N=440,W=7;
  const PTS=[[0,0],[0,66],[0,132],[4,190],[36,224],[78,214],[94,176],[86,136],[104,100],[142,98],[164,132],[176,180],[210,208],[252,194],[266,148],[254,98],[226,60],[218,14],[240,-32],[234,-84],[190,-110],[140,-94],[112,-54],[78,-34],[52,-64],[46,-112],[18,-136],[-6,-112],[0,-58]];
  const curva=new T.CatmullRomCurve3(PTS.map(p=>new T.Vector3(p[0],0,p[1])),true);curva.arcLengthDivisions=1600;
  const P=curva.getSpacedPoints(N).slice(0,N),D=P.map((p,i)=>P[(i+1)%N].clone().sub(P[(i+N-1)%N]).normalize()),DS=curva.getLength()/N;
  const at=(i,l)=>{const a=((Math.floor(i)%N)+N)%N,f=i-Math.floor(i),b=(a+1)%N,x=P[a].x+(P[b].x-P[a].x)*f,z=P[a].z+(P[b].z-P[a].z)*f,dx=D[a].x+(D[b].x-D[a].x)*f,dz=D[a].z+(D[b].z-D[a].z)*f;return[x+dz*l,z-dx*l,Math.atan2(dx,dz)]}; // l>0 = esquerda
  const near=(x,z)=>{let m=1e9;for(const p of P){const q=(p.x-x)**2+(p.z-z)**2;if(q<m)m=q}return Math.sqrt(m)};
  const mx=P.reduce((a,p)=>a+p.x,0)/N,mz=P.reduce((a,p)=>a+p.z,0)/N;
  /* ---- relevo: morros arredondados, vale do riacho, poço da cachoeira ---- */
  const G=matchMedia('(pointer:coarse)').matches?254:390,GL=780,GX=mx-GL/2,GZ=mz-GL/2,GP=GL/G,GR=new Float32Array((G+1)*(G+1)),DT_=new Float32Array((G+1)*(G+1));
  const sst=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
  const hN=(x,z)=>{const n=Math.sin(x*127.1+z*311.7)*43758.5453;return n-Math.floor(n)},vN_=(x,z)=>{const i=Math.floor(x),j=Math.floor(z),u=x-i,v=z-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return (hN(i,j)*(1-a)+hN(i+1,j)*a)*(1-b)+(hN(i,j+1)*(1-a)+hN(i+1,j+1)*a)*b};
  // vaus: a estrada mergulha no riacho em dois pontos
  const YR=-1.1,VAU=[266],cfI=()=>0,vauI=i=>{let m=9e9;for(const b of VAU){const d=Math.abs(((i-b+N*1.5)%N)-N/2);m=Math.min(m,d)}return m};
  const EV=P.map((p,i)=>{const a=i/N*6.2832,l=Math.min(1,Math.min(i,N-i)/26);return l*l*(3-2*l)*(3.1*(1+Math.sin(a*2+.9))+1.5*(1+Math.sin(a*5+.4)))*sst(7,40,vauI(i))});for(let k=0;k<30;k++){const c=EV.slice();for(let i=0;i<N;i++)EV[i]=(c[(i+N-1)%N]+2*c[i]+c[(i+1)%N])/4}for(let i=0;i<N;i++){const d=vauI(i);EV[i]=Math.max(EV[i],0)*(sst(5,12,d))+(YR-.34)*(1-sst(3.2,9,d))}
  // riacho: serpenteia de um lado ao outro do mapa passando pelos vaus
  const RIO=VAU.map((b,n)=>{const p=P[b],d=D[b],l=[];for(let s=-1;s<2;s+=2)for(let t=s<0?1:0;t<70;t++){const u=t*5*s;l.push([p.x+d.z*u+d.x*Math.sin(u*.045+n)*Math.min(1,Math.abs(u)/40)*17,p.z-d.x*u+d.z*Math.sin(u*.045+n)*Math.min(1,Math.abs(u)/40)*17,b])}return l});
  const LG={x:0,z:0,r:19,y:YR,i:VAU[0]};let CAC=null;{const b=LG.i,c=[1,-1].map(s=>{const[x,z]=at(b,s*(W+30));return[x,z,near(x,z),s]}).sort((p,q)=>q[2]-p[2])[0];LG.x=c[0];LG.z=c[1];const p=P[b],l=Math.hypot(LG.x-p.x,LG.z-p.z),nx=(LG.x-p.x)/l,nz=(LG.z-p.z)/l;CAC={nx,nz,x:LG.x+nx*(LG.r+15),z:LG.z+nz*(LG.r+15),r:19,h:25}}
  const lgR=(x,z)=>{const a=Math.atan2(z-LG.z,x-LG.x);return LG.r*(1+.14*Math.sin(a*3+1)+.07*Math.sin(a*7+2)+.08*Math.cos(a*2))};
  const morro=(x,z)=>{const a=vN_(x*.011+3,z*.011+7),b=vN_(x*.029+1,z*.029),c=vN_(x*.09,z*.09+5);return a*a*24+b*6*(.3+a)+c*1.3};
  const POSTO=(()=>{for(let i=4;i<100;i+=2)for(const s of[1,-1]){const[x,z,h]=at(i,s*(W+17));if(near(x,z)>W+14&&vauI(i)>24)return{x,z,h:h+(s>0?-Math.PI/2:Math.PI/2),i,s,y:EV[i]+.1}}})();
  const MI=new Int16Array((G+1)*(G+1));{const pt=[];for(let i=0;i<N;i+=2)pt.push([P[i].x,P[i].z,EV[i]]);
    for(let j=0;j<=G;j++)for(let i=0;i<=G;i++){const x=GX+i*GP,z=GZ+j*GP;let s=0,e=0,m=1e9,mi=0;pt.forEach((q,k)=>{const d=(q[0]-x)**2+(q[1]-z)**2,w=1/((d+22)*(d+22)*(d+22));s+=w;e+=w*q[2];if(d<m){m=d;mi=k*2}});m=Math.sqrt(m);MI[j*(G+1)+i]=mi;const no=vN_(x*.09,z*.09),n2=vN_(x*.24+5,z*.24);
      let y=Math.max(e/s,m<W+2?-9:YR+.8)+sst(W+3,W+26,m)*morro(x,z)*(.45+.55*sst(W+18,W+75,m))+sst(W+1.5,W+7,m)*.7;
      // vale do riacho
      let r=1e9;const pv=vauI(mi)<11;for(const l of RIO)for(const q of l){const d=(q[0]-x)**2+(q[1]-z)**2;if(d<r)r=d}r=Math.sqrt(r)+(n2-.5)*2.4;if(!pv)r=Math.max(r,W+19-m);const lg=4.4+2*no;y+=(YR+.55+.5*no-y)*sst(26,7,r)*.92*(pv?(m<W+1.5?0:1):sst(W+4,W+20,m));if(m>W-.5||pv){const k=1-sst(lg-2.4,lg+1.6,r);if(m>W+.6)y+=(YR-.9-y)*k}
      // poço e paredão da cachoeira
      const l=Math.hypot(x-LG.x,z-LG.z),e_=lgR(x,z);{const q=Math.hypot(x-CAC.x,z-CAC.z)+(no-.5)*5+(n2-.5)*2,f=(x-CAC.x)*-CAC.nx+(z-CAC.z)*-CAC.nz;if(q<CAC.r*2.6)y=Math.max(y,(CAC.h*(1-sst(CAC.r*.86,CAC.r*(f>0?1.04:2.5),q)))*(.9+.16*no))}
      if(l<e_+15&&m>W+1){const k=1-sst(e_-5,e_+2,l);if(y<9||l<e_)y=y*(1-k)+(YR-1.6)*k}
      if(POSTO){const t=sst(20,11,Math.hypot(x-POSTO.x,z-POSTO.z));y+=(POSTO.y-y)*t}
      GR[j*(G+1)+i]=y;DT_[j*(G+1)+i]=m}}
  const altT=(x,z)=>{const u=clamp((x-GX)/GP,0,G-.001),v=clamp((z-GZ)/GP,0,G-.001),i=u|0,j=v|0,a=u-i,b=v-j,o=j*(G+1)+i;return GR[o]*(1-a)*(1-b)+GR[o+1]*a*(1-b)+GR[o+G+1]*(1-a)*b+GR[o+G+2]*a*b};
  const noGelo=(x,z,f=0)=>altT(x,z)<YR+.12+Math.max(0,f)*.10;
  // fundura da água: o raso fica transparente e a margem ganha espuma
  const agM=(()=>{const n=512,d=new Uint8Array(n*n*4);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const f=YR-altT(GX+(i+.5)/n*GL,GZ+(j+.5)/n*GL);d.set([clamp(128+f*80,0,255),0,0,255],(j*n+i)*4)}const t=new T.DataTexture(d,n,n,T.RGBAFormat);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t})();

  /* ---- curvas: o lado de fora sobe como um paredão ---- */
  const wr=a=>Math.atan2(Math.sin(a),Math.cos(a)),CU0=P.map((_,i)=>{const a=D[(i+N-3)%N],b=D[(i+3)%N];return wr(Math.atan2(b.x,b.z)-Math.atan2(a.x,a.z))/(6*DS)}),CU=CU0.map((_,i)=>{let s=0;for(let k=-5;k<6;k++)s+=CU0[(i+k+N)%N];return s/11}); // >0 vira para a esquerda
  /* ---- saltos: d = metros depois do topo da rampa ---- */
  const SAL=[{i:20,t:'gigante',h:5,l:17,fim:80,nome:'Salto do fogo'},{i:107,t:'lombada',h:1.5,l:9,fim:9},{i:151,t:'duplo',h:3.2,l:13,fim:54},{i:213,t:'mesa',h:3,l:13,fim:42},{i:331,t:'duplo',h:3.2,l:13,fim:54},{i:417,t:'mesa',h:3,l:13,fim:42}],COS=[[48,57],[279,289]];
  const face=(q,d)=>{const u=(d+q.l)/q.l;return q.h*u*Math.sqrt(u)};
  const salto=(q,d)=>{if(d<-q.l||d>q.fim)return 0;if(q.t==='lombada')return q.h*Math.cos(d/q.l*H)**2;if(d<=0)return face(q,d);
    if(q.t==='mesa')return d<22?q.h:q.h*(1-sst(22,q.fim,d));
    const[a,b,h]=q.t==='duplo'?[18,30,2.7]:[36,48,3.8];if(d<5)return q.h*(1-sst(0,5,d));if(d<a)return 0;return d<b?h*sst(a,b,d):h*(1-sst(b+1,q.fim,d))};
  const MET=DS,volta=d=>{const c=N*DS;d=(d%c+c)%c;return d>c/2?d-c:d};
  const OB=new Float32Array(N*8),OC=new Float32Array(N*8);for(let k=0;k<N*8;k++){const s=k/8;for(const q of SAL)OB[k]+=salto(q,volta((s-q.i)*DS));for(const[a,b]of COS)if(s>a&&s<b){const d=(s-a)*DS;OC[k]=.40*(1-Math.cos(d/6.4*6.2832))*Math.min(1,(s-a)*1.2,(b-s)*1.2)}}
  const le=(A,s)=>{let u=((s%N)+N)%N*8;const i=Math.floor(u),f=u-i;return A[i%(N*8)]*(1-f)+A[(i+1)%(N*8)]*f};
  // acha a posição na pista: [índice com fração, lado]
  const PR=[0,0];function proj(x,z){const u=clamp(Math.round((x-GX)/GP),0,G),v=clamp(Math.round((z-GZ)/GP),0,G);let b=MI[v*(G+1)+u],m=1e9,j=b;for(let o=-4;o<5;o++){const n=(b+o+N)%N,q=(P[n].x-x)**2+(P[n].z-z)**2;if(q<m){m=q;j=n}}const p=P[j],d=D[j],dx=x-p.x,dz=z-p.z;PR[0]=j+clamp((dx*d.x+dz*d.z)/DS,-.7,.7);PR[1]=dx*d.z-dz*d.x;return PR}
  const longe=(x,z)=>{const u=clamp((x-GX)/GP|0,0,G),v=clamp((z-GZ)/GP|0,0,G);return DT_[v*(G+1)+u]>W+13};
  const paredao=(s,l)=>{const i=((Math.round(s)%N)+N)%N,c=CU[i],o=-l*Math.sign(c),k=clamp((Math.abs(c)-.010)*42,0,1);if(!k||o<W*.1)return 0;return k*(2.6*Math.pow(sst(W*.1,W+1.6,o),1.5))*(1-sst(W+1.8,W+7,o))};
  // fis: nas costelas a física passa quase reta e quem treme é a moto
  const obras=(x,z,fis)=>{if(longe(x,z))return 0;const[s,l]=proj(x,z),a=Math.abs(l);if(a>W+9)return 0;const m=1-sst(W+.3,W+4.4,a);return(le(OB,s)+le(OC,s)*(fis?.18:1))*m+paredao(s,l)};
  const alt=(x,z)=>altT(x,z)+obras(x,z,false);
  const BK=[1,-1].map(s=>P.map((_,i)=>sst(7,13,vauI(i))*(.60+.40*Math.sin(i*.23+s)*Math.sin(i*.11)))),bump=l=>{const t=clamp(1-Math.abs(l-W-2.2)/2.2,0,1);return t*t*(3-2*t)*.5},berma=(l,i)=>{const a=Math.abs(l);return a<W-.4||a>W+5?0:bump(a)*BK[l>0?0:1][((i%N)+N)%N]};
  const solo=(x,z)=>altT(x,z)+obras(x,z,true);
  const moeda=[];for(const q of SAL){if(q.t==='lombada')continue;const g=q.t==='gigante';for(let k=0;k<(g?5:4);k++)moeda.push({i:q.i+(g?4.5:3)+k*(g?2.5:2),l:0,t:0,q,d:(g?4.5:3)*DS+k*(g?2.5:2)*DS})}
  for(const[a,l]of[[66,3],[90,-3],[125,3],[178,-3],[196,3],[240,0],[305,4],[355,-3],[392,4]])for(let k=0;k<4;k++)moeda.push({i:a+k*1.3,l,t:0,d:0});
  return{N,W,P,D,DS,at,near,mx,mz,H,G,GL,GX,GZ,GP,GR,DT_,MI,sst,hN,vN_,YR,VAU,cfI,vauI,EV,RIO,LG,CAC,lgR,morro,POSTO,altT,alt,solo,obras,noGelo,BK,bump,berma,proj,CU,SAL,COS,salto,volta,le,OC,paredao,moeda};
};
