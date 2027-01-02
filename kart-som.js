// Sons do Kart: motor de cada carro feito explosão por explosão, marchas, terreno, rivais passando e o ambiente de cada mapa.
const KARTSOM=(U,tema,at)=>{
  const TAU=6.28318,cl=(v,a,b)=>v<a?a:v>b?b:v,rd=(a,b)=>a+Math.random()*(b-a),fraco=matchMedia('(pointer:coarse)').matches;
  /* ---------- os motores ----------
     c: cilindros; i: ritmo desigual das explosões; R: ressonâncias do escape [Hz, duração, força]; ru: sopro; bt: batida seca do diesel
     ml/mx: giro parado e máximo; g: marchas; tu: assobio do turbo; po: estouros no escape; v: volume; e: barulhos extras */
  const PAD=[0,0,0,0,0,0,0,0,0,0,0,0],V8=[0,-.10,.06,.12,-.08,.10,-.05,-.12],
    MT={
      l4:{c:4,i:PAD,R:[[118,.016,1],[265,.009,.7],[610,.004,.42],[1650,.0016,.2]],ru:.10,ml:950,mx:7400,g:5,v:.9},
      l4t:{c:4,i:[0,.03,-.02,.02],R:[[105,.018,1],[240,.010,.85],[720,.004,.5],[1900,.0015,.26]],ru:.16,ml:1300,mx:7600,g:6,tu:.9,po:1,v:1},
      l5t:{c:5,i:[0,.10,-.06,.08,-.09],R:[[128,.017,1],[330,.010,.95],[820,.004,.5],[2100,.0014,.22]],ru:.14,ml:1250,mx:7800,g:5,tu:1,po:1,v:1},
      f6:{c:6,i:[0,.05,0,.05,0,.05],R:[[165,.013,.9],[420,.008,1],[1050,.0035,.55],[2600,.0012,.26]],ru:.09,ml:1150,mx:8600,g:6,po:.5,v:.92},
      v6t:{c:6,i:[0,-.12,.03,-.09,.05,-.12],R:[[112,.018,1],[285,.010,.9],[690,.004,.5],[1750,.0015,.24]],ru:.13,ml:1050,mx:7600,g:6,tu:.8,po:.6,v:.98},
      l6:{c:6,i:PAD,R:[[92,.020,1],[215,.012,.75],[540,.005,.36],[1300,.002,.16]],ru:.10,ml:800,mx:5600,g:5,v:.95},
      v8:{c:8,i:V8,R:[[84,.024,1.1],[178,.015,1],[420,.006,.6],[1150,.002,.3]],ru:.14,ml:820,mx:7000,g:4,po:.5,v:1.05},
      v8g:{c:8,i:V8.map(x=>x*1.7),R:[[66,.030,1.2],[142,.018,1],[360,.007,.62],[980,.0022,.3]],ru:.18,ml:720,mx:6200,g:4,po:.7,v:1.1},
      v10:{c:10,i:[0,.06,0,.06,0,.06,0,.06,0,.06],R:[[190,.011,.8],[520,.007,1],[1250,.003,.62],[3000,.0011,.3]],ru:.08,ml:1300,mx:9400,g:7,po:.4,v:.88},
      d3:{c:3,i:[0,.04,-.03],R:[[58,.034,1.2],[132,.018,.9],[330,.006,.4],[2100,.0011,.55]],ru:.16,bt:.8,ml:560,mx:2500,g:4,v:1.15,e:['ar']},
      d4:{c:4,i:[0,.02,0,-.02],R:[[78,.026,1.1],[170,.014,.85],[430,.005,.4],[2350,.001,.5]],ru:.14,bt:.7,ml:750,mx:3900,g:5,tu:.5,v:1.05},
      d6:{c:6,i:PAD,R:[[62,.032,1.2],[138,.018,.9],[350,.006,.42],[1950,.0011,.45]],ru:.16,bt:.6,ml:600,mx:2700,g:6,tu:.75,v:1.12,e:['ar']},
      d8:{c:8,i:V8.map(x=>x*.6),R:[[70,.028,1.2],[155,.016,.95],[390,.006,.45],[2050,.0011,.42]],ru:.16,bt:.55,ml:680,mx:3400,g:5,tu:.7,v:1.1},
      d12:{c:12,i:PAD.map((_,k)=>k%2*.10),R:[[44,.045,1.4],[96,.026,1.1],[240,.008,.45],[1500,.0014,.35]],ru:.2,bt:.5,ml:480,mx:2000,g:6,tu:.9,v:1.25,e:['ar']},
      m2:{c:1,i:PAD,R:[[150,.013,1],[390,.007,.9],[980,.003,.62],[2500,.0012,.34]],ru:.16,ml:2100,mx:13500,g:5,po:.7,v:.92},
      m4:{c:1,i:PAD,R:[[92,.019,1.15],[235,.010,.9],[640,.004,.5],[1750,.0015,.28]],ru:.18,ml:1700,mx:10500,g:5,po:.9,v:1.05},
      mr:{c:2,i:[0,.42],R:[[78,.022,1.2],[190,.012,.85],[520,.005,.42],[1350,.0018,.22]],ru:.15,ml:1150,mx:7800,g:5,po:.8,v:1.05},
      jato:{jato:1,ml:.28,mx:1,g:1,v:1}},
    GAR={moto:['m2','m4','mr','m4'],neve:['l5t','f6','d6','d4'],duna:['v8','v6t','v8g','d6'],lava:['l6','jato','d3','d12'],mata:['l4','l4t','d8','d6'],neon:['v6t','v10','v8','v8g'],arena:['l4','f6','v8','d4']},
    EX={neve:[[],[],['corrente','lamina'],['esteira']]},
    base=MT[GAR[tema]?0:0],gar=GAR[tema]||GAR.arena,ficha=f=>({...MT[gar[f]],n:gar[f],e:[...(MT[gar[f]].e||[]),...(EX[tema]?.[f]||[])]});
  // chão de cada mapa: [faixa do chiado, largura, volume, grãos por metro, tom dos grãos, volume dos grãos, som da derrapada]
  const ML=tema==='mata'||tema==='moto',CH={moto:[460,.6,.14,1.0,900,.22,1.1],neve:[900,.5,.10,1.0,2600,.20,.9],duna:[1500,.45,.15,.55,3400,.08,1.1],lava:[700,.5,.12,1.2,1500,.24,1.1],mata:[480,.6,.15,.8,950,.22,1.0],neon:[1100,.7,.07,0,0,0,'pneu'],arena:[900,.6,.06,.3,1800,.05,'pneu']}[tema];
  const BUF=KARTSOM.buf||(KARTSOM.buf={});let C=null,M,eco,vz=[],riv=[],am=null,t0=0,lixo=0;
  // uma volta de várias explosões que se repete sem emenda
  function rolo(m,rpm,car){const k=m.n+rpm+car+C.sampleRate;if(BUF[k])return BUF[k];const sr=C.sampleRate,cic=Math.max(6,Math.round(rpm/120*.55)),n=Math.round(cic*120/rpm*sr),d=new Float32Array(n),per=n/cic,R=m.R;let q=m.c*97+rpm|0;const r=()=>(q=(q*9301+49297)%233280)/233280,am_=Array.from({length:m.c},()=>.82+r()*.36);
    for(let c=0;c<cic;c++)for(let y=0;y<m.c;y++){const p0=(c+(y+(m.i[y]||0)*(car?.8:1.15))/m.c+(r()-.5)*.012)*per,A=am_[y]*(.88+r()*.24);for(const[f0,tau,a]of R){const f=f0*(.97+r()*.06),w=TAU*f/sr,dc=Math.exp(-1/(tau*sr*(car?1:.8))),L=Math.min(n,tau*sr*7|0),hi=f0>600?(car?1.25:.55):1;let e=A*a*hi,s0=0,c0=1;const cw=Math.cos(w),sw=Math.sin(w);for(let i=0;i<L;i++){d[(p0+i|0)%n]+=e*s0;e*=dc;const x=s0*cw+c0*sw;c0=c0*cw-s0*sw;s0=x}}
      {const L=(.004+.004*r())*sr|0,a=m.ru*A*(car?1.3:.7);for(let i=0,e=a;i<L;i++,e*=.985)d[(p0+i|0)%n]+=(r()*2-1)*e}
      if(m.bt){const L=.0035*sr|0,a=m.bt*A*(car?.55:.9);for(let i=0;i<L;i++)d[(p0+i|0)%n]+=(r()*2-1)*a*(1-i/L)**3}}
    let me=0,pk=0;for(const x of d)me+=x;me/=n;for(let i=0;i<n;i++){d[i]-=me;pk=Math.max(pk,Math.abs(d[i]))}let s=0;for(let i=0;i<n;i++){d[i]=Math.tanh(d[i]/pk*(car?2.6:1.9));s+=d[i]*d[i]}s=.26/Math.sqrt(s/n);const b=C.createBuffer(1,n,sr),z=b.getChannelData(0);for(let i=0;i<n;i++)z[i]=d[i]*s;return BUF[k]=b}
  // chiado, estalos e turbina
  function pano(t){const k=t+C.sampleRate;if(BUF[k])return BUF[k];const sr=C.sampleRate,n=sr*3|0,b=C.createBuffer(1,n,sr),d=b.getChannelData(0);
    if(t==='chi')for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
    if(t==='mar'){let a=0;for(let i=0;i<n;i++){a=(a+(Math.random()*2-1)*.02)/1.02;d[i]=a*3.4}const f=sr*.2|0;for(let i=0;i<f;i++){const u=i/f;d[i]=d[i]*u+d[n-f+i]*(1-u)}const c=C.createBuffer(1,n-f,sr);c.getChannelData(0).set(d.subarray(0,n-f));return BUF[k]=c}
    if(t==='grao')for(let g=0;g<150;g++){const p=Math.random()*n|0,a=Math.random()**2,L=(.002+Math.random()*.012)*sr|0;for(let i=0;i<L;i++)d[(p+i)%n]+=(Math.random()*2-1)*a*(1-i/L)**2}
    if(t==='elo')for(let g=0;g<24;g++){const p=(g+Math.random()*.25)/24*n|0,f=rd(2400,4200),L=.05*sr|0;for(let i=0;i<L;i++)d[(p+i)%n]+=Math.sin(TAU*f*i/sr)*Math.exp(-i/(.007*sr))*.7+(Math.random()*2-1)*Math.exp(-i/(.0015*sr))*.5}
    if(t==='est')for(let g=0;g<30;g++){const p=g/30*n|0,L=.045*sr|0;for(let i=0;i<L;i++)d[(p+i)%n]+=(Math.sin(TAU*160*i/sr)*.8+(Math.random()*2-1)*.7)*Math.exp(-i/(.009*sr))}
    return BUF[k]=b}
  const no=(t,o={})=>{const n=C['create'+t]();for(const k in o)n[k]&&typeof n[k]==='object'&&'value'in n[k]?n[k].value=o[k]:n[k]=o[k];return n},liga=(...l)=>{for(let i=0;i<l.length-1;i++)l[i].connect(l[i+1]);return l[l.length-1]},
    laco=(b,r=1,des=0)=>{const s=no('BufferSource',{buffer:b,loop:true,playbackRate:r});s.start(0,des*b.duration);return s},vai=(p,v,k=.05)=>p.setTargetAtTime(v,C.currentTime,k),
    pan=v=>C.createStereoPanner?no('StereoPanner',{pan:v}):no('Gain');
  // barulho solto: f ruído filtrado, t tom
  function solto(o){const t=C.currentTime+(o.em||0),g=no('Gain',{gain:0}),p=pan(o.p||0),d=o.d;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(o.v,t+(o.a||.004));g.gain.exponentialRampToValueAtTime(.0001,t+(o.a||.004)+d);liga(g,p,M);if(o.eco)liga(p,no('Gain',{gain:o.eco}),eco);let s;if(o.f){const q=no('BiquadFilter',{type:o.tp||'bandpass',Q:o.q||.8});q.frequency.setValueAtTime(o.f,t);if(o.fe)q.frequency.exponentialRampToValueAtTime(o.fe,t+d);s=no('BufferSource',{buffer:pano('chi'),loop:true});liga(s,q,g);s.start(t,Math.random()*2)}else{s=no('Oscillator',{type:o.on||'sine'});const l=o.t;s.frequency.setValueAtTime(l[0],t);for(let i=1;i<l.length;i++)s.frequency.exponentialRampToValueAtTime(l[i],t+(o.a||.004)+d*i/(l.length-1)*.95);if(o.fm){const m=no('Oscillator',{frequency:o.fm[0]}),mg=no('Gain',{gain:o.fm[1]});liga(m,mg);mg.connect(s.frequency);m.start(t);m.stop(t+d+.1)}s.connect(g);s.start(t)}s.stop(t+(o.a||.004)+d+.05);s.onended=()=>{g.disconnect();p.disconnect()}}
  const estouro=(p,v=.3)=>{solto({f:rd(500,1100),fe:180,d:rd(.05,.10),v:v*.9,p,q:.6,eco:.5});solto({t:[rd(120,170),48],d:.07,v:v*.7,p})};
  /* ---------- um motor tocando ---------- */
  function voz(f,p,simples){const m=ficha(f),g=no('Gain',{gain:0}),lp=no('BiquadFilter',{type:'lowpass',frequency:900,Q:.5}),pn=pan(p),v={m,f,g,lp,pn,fon:[],rpm:0,mar:0,cor:0,ex:{},ac:0,vo:0};liga(lp,g,pn,M);v.ec=no('Gain',{gain:.0});liga(pn,v.ec,eco);
    const f_=s=>(v.fon.push(s),s);if(m.jato){v.o1=f_(no('Oscillator',{type:'sawtooth',frequency:400}));v.o2=f_(no('Oscillator',{type:'triangle',frequency:900}));v.o1.start();v.o2.start();v.g1=no('Gain',{gain:.05});v.g2=no('Gain',{gain:.10});v.s1=f_(laco(pano('chi'),1));v.q1=no('BiquadFilter',{type:'bandpass',frequency:600,Q:.5});v.gs=no('Gain',{gain:.3});v.s2=f_(laco(pano('mar'),1.6));v.gr=no('Gain',{gain:.4});liga(v.o1,v.g1,lp);liga(v.o2,v.g2,lp);liga(v.s1,v.q1,v.gs,lp);liga(v.s2,v.gr,lp)}
    else{const lo=m.mx*.24,hi=m.mx*.72;v.lo=lo;v.hi=hi;v.a=f_(laco(rolo(m,lo,0)));v.ga=no('Gain',{gain:1});liga(v.a,v.ga,lp);v.b=f_(laco(rolo(m,hi,1)));v.gb=no('Gain',{gain:0});liga(v.b,v.gb,lp);if(m.tu&&!simples){v.t=f_(no('Oscillator',{type:'sine',frequency:3000}));v.t.start();v.gt=no('Gain',{gain:0});liga(v.t,v.gt,g)}}
    if(!simples){const ex=(b,fq,q,tp='bandpass')=>{const s=f_(laco(pano(b),1,Math.random())),fi=no('BiquadFilter',{type:tp,frequency:fq,Q:q}),h=no('Gain',{gain:0});liga(s,fi,h,pn);return{s,fi,h}};v.chi=ex('chi',CH[0],CH[1]);v.ven=ex('mar',260,.4,'lowpass');if(CH[3])v.gra=ex('grao',CH[4],.5);v.der=CH[6]==='pneu'?ex('chi',1150,7):null;if(m.e.includes('corrente'))v.ex.elo=ex('elo',3000,.6);if(m.e.includes('esteira'))v.ex.est=ex('est',700,.3,'lowpass');if(m.e.includes('lamina'))v.ex.lam=ex('chi',2100,2.2);v.nit=ex('chi',700,.5)}
    return v}
  const solta=(v,q=.08)=>{if(!v)return;vai(v.g.gain,0,q);for(const k of['chi','ven','gra','der','nit'])if(v[k])vai(v[k].h.gain,0,q);for(const k in v.ex)vai(v.ex[k].h.gain,0,q);const t=C.currentTime+q*6;for(const s of v.fon)try{s.stop(t)}catch{}const p=v.pn;v.fon[0].onended=()=>{p.disconnect();v.ec.disconnect()}};
  // marcha, giro e carga do motor a partir da velocidade
  function giro(v,k,dt,cont){const m=v.m,sp=Math.abs(k.v),VM=52,ar=k.y>.3;let al,carga;const dv=(sp-(v.sp??sp))/Math.max(dt,.008);v.sp=sp;v.ac+=(dv-v.ac)*Math.min(1,dt*9);
    const freia=k.in?.b||k.spin>0||v.ac<-9;
    if(cont){const b=k.p?performance.now()-(k.ant||-1e4)<380:Math.sin(C.currentTime*2.3+k.c*1.7)>.55;al=m.ml+(m.mx-m.ml)*(b?.62:0);carga=b?.95:.12}
    else if(m.jato){al=.30+.62*cl(sp/VM,0,1.15)+(k.turbo>0?.12:0);carga=freia?.25:.75}
    else{const G=m.g,top=i=>VM*1.17*((i+1)/G)**.95;v.cor=Math.max(0,v.cor-dt);if(v.cor<=0){if(v.mar<G-1&&sp>top(v.mar)*.965){v.mar++;v.cor=m.c>5&&m.mx<3500?.26:.13;v.troca=1}else if(v.mar>0&&sp<top(v.mar-1)*.70){v.mar--;v.cor=.09;v.troca=-1}}
      al=m.ml+(m.mx-m.ml)*cl(sp/top(v.mar),0,1.12)*.96;if(ar)al=Math.min(m.mx*1.06,al+(m.mx-m.ml)*.22);if(k.dr)al+=(m.mx-m.ml)*.09;if(k.turbo>0)al+=(m.mx-m.ml)*.07;al=cl(al,m.ml,m.mx*1.08);carga=v.cor>0?.15:freia?.12:v.ac>1.5||k.turbo>0||k.dr?1:.66}
    v.rpm+=(al-(v.rpm||m.ml))*(1-Math.exp(-dt*(cont?9:v.cor>0?16:m.mx<3000?7:13)));if(!v.rpm)v.rpm=m.ml;v.vo+=(carga-v.vo)*(1-Math.exp(-dt*14));return freia}
  function soa(v,vol,dentro,dop=1){const m=v.m,x=cl((v.rpm-m.ml)/(m.mx-m.ml),0,1.1),q=v.vo;
    if(m.jato){vai(v.o1.frequency,(520+1500*v.rpm)*dop);vai(v.o2.frequency,(1450+4300*v.rpm)*dop);vai(v.q1.frequency,380+1500*v.rpm);vai(v.gs.gain,.10+.55*v.rpm*v.rpm);vai(v.gr.gain,.25+.9*q*v.rpm);vai(v.g1.gain,.035+.03*x);vai(v.g2.gain,.045+.05*x);vai(v.lp.frequency,dentro?1500:2600+6500*x)}
    else{const mi=cl((v.rpm-v.lo*1.05)/(v.hi*.9-v.lo*1.05),0,1);vai(v.a.playbackRate,v.rpm/v.lo*dop,.03);vai(v.b.playbackRate,v.rpm/v.hi*dop,.03);vai(v.ga.gain,Math.cos(mi*1.5708));vai(v.gb.gain,Math.sin(mi*1.5708));vai(v.lp.frequency,Math.min(dentro?1250:9000,(500+2600*x+3000*q*(.35+x))));if(v.t){vai(v.t.frequency,2600+(5200*x+900*q));vai(v.gt.gain,m.tu*.030*q*x*x,.12)}}
    vai(v.g.gain,vol*m.v*(.42+.36*q+.30*x)*(dentro?1.12:1),.04)}
  /* ---------- ambiente ---------- */
  const amb=()=>{const a={g:no('Gain',{gain:0}),fon:[],l:{},ev:{}};a.g.connect(M);const f=(n,b,tp,fq,q,r=1,p=0)=>{const s=laco(pano(b),r,Math.random()),fi=no('BiquadFilter',{type:tp,frequency:fq,Q:q}),h=no('Gain',{gain:0}),pn=pan(p);liga(s,fi,h,pn,a.g);a.fon.push(s);a.l[n]={fi,h}};
    f('vento','mar','lowpass',420,.4);f('uivo','chi','bandpass',620,9,1,-.3);f('uivo2','chi','bandpass',940,12,.9,.35);
    if(ML){f('agua','chi','bandpass',1250,.35,.8);f('queda','mar','lowpass',900,.3,2);f('grilo','chi','bandpass',5200,14,1,.4)}
    if(ML||tema==='neon'){f('chuva','chi','highpass',2600,.3);f('gota','grao','bandpass',2100,.5,2.2)}
    if(tema==='lava'){f('ronco','mar','lowpass',85,.8,.5);f('fogo','grao','bandpass',1400,.4,1.1)}if(tema==='duna')f('areia','chi','highpass',3600,.3);if(tema==='neon')f('rua','mar','lowpass',190,.7);return a};
  const sorte=(n,seg,fn,dt)=>{am.ev[n]=(am.ev[n]??rd(.2,1)*seg)-dt;if(am.ev[n]<0){am.ev[n]=seg*rd(.5,1.6);fn(rd(-.8,.8))}};
  const PAS=[p=>{const f=rd(2600,3600);for(let i=0;i<3+Math.random()*3;i++)solto({t:[f,f*1.35,f*.9],d:.07,v:.035,p,em:i*.13,eco:.5})},p=>{const f=rd(1500,1900);solto({t:[f,f*1.5],d:.28,a:.03,v:.04,p,eco:.7});solto({t:[f*1.5,f*.95],d:.35,a:.03,v:.04,p,em:.38,eco:.7})},p=>{for(let i=0;i<7;i++)solto({t:[4300,3500],d:.03,v:.022,p,em:i*.065})},p=>{for(let i=0;i<4;i++)solto({t:[rd(900,1100),640],on:'sawtooth',d:.11,a:.01,v:.018,p,em:i*.2,eco:.5,fm:[70,190]})}];
  function clima_(s,dt,cl_,perto,lado){const L=am.l,t=C.currentTime,ra=.5+.5*Math.sin(t*.31)*Math.sin(t*.13+2),V=(n,v,k=.4)=>L[n]&&vai(L[n].h.gain,v,k);
    const ve={moto:[.08,0],neve:[.20,.02],duna:[.16,.016],lava:[.12,0],mata:[.09,0],neon:[.07,0],arena:[.05,0]}[tema];V('vento',ve[0]*(.6+.6*ra)+cl_*(tema==='neve'||tema==='duna'?.55:.18));vai(L.vento.fi.frequency,320+300*ra+cl_*500,.6);const ui=ve[1]*ra+cl_*(tema==='neve'?.16:tema==='duna'?.09:0)*(.5+.6*ra);V('uivo',ui);V('uivo2',ui*.7);vai(L.uivo.fi.frequency,480+380*ra+cl_*160,.5);vai(L.uivo2.fi.frequency,760+520*(1-ra)+cl_*220,.5);
    if(tema==='neve'){if(cl_<.4)sorte('corvo',13,p=>{for(let i=0;i<2+Math.random()*2;i++)solto({t:[620,480],on:'sawtooth',d:.17,a:.02,v:.016,p,em:i*.3,eco:.9,fm:[95,160]})},dt);sorte('galho',9,p=>{solto({f:900,fe:260,d:.5,a:.05,v:.05,p,tp:'lowpass'});solto({t:[95,55],d:.2,v:.06,p,em:.28})},dt);if(perto('gelo')>.2)sorte('gelo',3.2,p=>{solto({t:[1500,220],d:.5,v:.05,p,eco:1});solto({f:2600,fe:700,d:.07,v:.06,p,eco:.8})},dt)}
    if(tema==='duna'){V('areia',cl_*.075*(.6+.6*ra));if(cl_<.4)sorte('gaviao',15,p=>solto({t:[2500,2950,1750],d:.9,a:.05,v:.022,p,eco:1,fm:[28,60]}),dt);if(perto('posto')>.3)sorte('ferro',4,p=>solto({t:[rd(420,520),rd(610,700),rd(380,450)],d:.8,a:.12,v:.016,p,fm:[23,40],on:'triangle'}),dt)}
    if(tema==='lava'){const q=perto('lava');V('ronco',.42+.25*ra+cl_*.35);V('fogo',.04+q*.30,.25);sorte('bolha',.55-.40*q,p=>{const f=rd(70,170);solto({t:[f,f*rd(1.8,2.8)],d:rd(.07,.16),v:.03+q*.10,p})},dt);sorte('boom',cl_>.3?4.5:11,p=>{solto({t:[70,26],d:1.5,a:.03,v:.30,p:p*.4,eco:.6});solto({f:380,fe:60,d:2.0,a:.03,v:.26,p:p*.4,tp:'lowpass',eco:.6})},dt);sorte('vapor',7,p=>solto({f:4200,fe:2600,d:1.1,a:.2,v:.03,p,tp:'highpass'}),dt)}
    if(ML){const q=perto('agua'),h=perto('queda');V('agua',.012+q*.16,.25);V('queda',h*.55,.25);V('grilo',.014*(1-cl_)*(.5+.5*Math.sin(t*33)),.02);V('chuva',cl_*.085);V('gota',cl_*.16);if(cl_<.5){sorte('p0',2.6,PAS[0],dt);sorte('p1',4.2,PAS[1],dt);sorte('p2',5,PAS[2],dt);sorte('p3',12,PAS[3],dt)}else sorte('trovao',10,p=>{solto({f:240,fe:55,d:3.0,a:.12,v:.42,p:p*.5,tp:'lowpass',eco:.7});solto({f:900,fe:120,d:.7,a:.02,v:.12,p:p*.5,tp:'lowpass',eco:.5})},dt)}
    if(tema==='neon'){V('rua',.32);V('chuva',cl_*.09);V('gota',cl_*.10);sorte('buzina',12,p=>{const f=rd(330,420);for(let i=0;i<2;i++){solto({t:[f,f],on:'square',d:.18,v:.007,p,em:i*.26,eco:1});solto({t:[f*1.26,f*1.26],on:'square',d:.18,v:.006,p,em:i*.26,eco:1})}},dt);sorte('sirene',26,p=>{for(let i=0;i<4;i++)solto({t:[620,930,620],d:1.0,a:.06,v:.010,p,em:i*1.0,eco:1})},dt);if(cl_>.5)sorte('trovao',14,p=>solto({f:220,fe:50,d:2.8,a:.1,v:.36,p:p*.5,tp:'lowpass',eco:.7}),dt)}}
  // lugares que têm som próprio, pela posição na pista
  const LUG={moto:{agua:[266],queda:[266]},mata:{agua:[118,262],queda:[118]},lava:{lava:[84,95,105,115,126,158,300,312,324,336,346]},duna:{posto:[]},neve:{gelo:[200,215,230]}}[tema]||{},ECO={duna:[212,286],lava:[194,262]}[tema],PT={};for(const n in LUG)PT[n]=LUG[n].map(i=>at(i,0));
  function abre(){C=U.AC;M=no('Gain',{gain:0});M.connect(U.vol);eco=no('Gain',{gain:1});const d=no('Delay',{delayTime:.19}),d2=no('Delay',{delayTime:.31}),fb=no('Gain',{gain:.36}),f=no('BiquadFilter',{type:'lowpass',frequency:1900});liga(eco,d,f,fb,d2,d);f.connect(M);am=amb();t0=C.currentTime}
  function fecha(){if(!M)return;const m=M,q=C.currentTime+.8;vai(M.gain,0,.12);for(const v of[...vz,...riv.map(r=>r.v)])solta(v,.1);for(const s of am.fon)try{s.stop(q)}catch{}clearTimeout(lixo);setTimeout(()=>{m.disconnect()},1300);vz=[];riv=[];am=null;M=null}
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&M)vai(M.gain,0,.05)});
  /* ---------- a cada quadro ---------- */
  function quadro(s){if(!U.AC||U.AC.state==='closed'||!U.vol)return;const corre=s.st==='race',cont=s.st==='count',H=s.humans;if(!H.length||!(corre||cont||s.st==='end')){fecha();return}
    if(M&&C!==U.AC)fecha();if(!M)abre();const dt=cl(C.currentTime-t0,0,.1);t0=C.currentTime;if(dt<=0)return;const n=H.length;vai(M.gain,document.hidden?0:s.st==='end'?.35:1,.15);
    const perto=q=>{let m=0;for(const[x,z]of PT[q]||[])for(const k of H)m=Math.max(m,1-Math.hypot(k.x-x,k.z-z)/46);return cl(m,0,1)};
    if(!s.mudo){vai(am.g.gain,1,.4);clima_(s,dt,s.clima||0,perto)}
    H.forEach((k,i)=>{let v=vz[i];if(!v||v.f!==k.f){solta(v);v=vz[i]=voz(k.f,n>1?(i/(n-1)-.5)*1.0:0)}const p=n>1?(i/(n-1)-.5):0,vol=.30/Math.sqrt(n),sp=Math.abs(k.v),viva=(corre&&!k.fora||cont)?1:0,de=!!k.p?.vol,m=v.m;const fr=giro(v,k,dt,cont),y0=v.y||0;v.y=k.y;
      soa(v,k.fora?0:s.st==='end'?vol*.4:vol,de);const cn=ECO&&k.i>ECO[0]&&k.i<ECO[1]?.75:tema==='neon'?.22:.08;vai(v.ec.gain,cn,.3);
      if(v.troca&&corre){if(m.po&&v.troca>0&&Math.random()<m.po)estouro(p,.22);if(m.po>.6&&v.troca<0){estouro(p,.16);setTimeout(()=>M&&estouro(p,.13),70+Math.random()*60)}if(m.tu&&v.troca>0)solto({f:3300,fe:1500,d:.16,v:.05*m.tu,p,tp:'highpass'});if(m.e.includes('ar')&&Math.random()<.5)solto({f:5200,fe:2600,d:.28,v:.07,p,tp:'highpass'});v.troca=0}
      if(m.po&&fr&&!v.fr&&sp>24&&corre)for(let e=0;e<1+Math.random()*3;e++)setTimeout(()=>M&&estouro(p,.14),e*rd(60,110));if(m.e.includes('ar')&&!fr&&v.fr&&sp>6)solto({f:4600,fe:2200,d:.4,v:.08,p,tp:'highpass'});v.fr=fr;
      const q=viva&&k.y<=.05?cl(sp/45,0,1.3):0,fo=Math.abs(k.lat||0)>s.W?1.6:1,cu=k.dr?1:cl(Math.abs(k.st||0)*sp/60,0,.5),a=n>1?.75:1;vai(v.chi.h.gain,CH[2]*q*fo*a*(1+cu*(CH[6]==='pneu'?.3:CH[6])),.06);vai(v.chi.fi.frequency,CH[0]*(.7+.55*q)*(k.dr?1.25:1),.08);if(v.gra){vai(v.gra.h.gain,CH[5]*cl(q*1.6,0,1)*fo*a*(1+cu*.6),.06);vai(v.gra.s.playbackRate,.35+q*1.9,.08)}if(v.der){vai(v.der.h.gain,q*cu*(k.dr?.22:.05)*a,.05);vai(v.der.fi.frequency,980+260*Math.sin(C.currentTime*9+i)+300*q,.04)}vai(v.ven.h.gain,(viva?cl((sp-14)/50,0,1)**2:0)*(de?.10:.34)*a,.1);vai(v.ven.fi.frequency,200+620*cl(sp/60,0,1.2),.1);
      vai(v.nit.h.gain,viva&&(k.sn>0||k.turbo>.05)?(k.sn>0?.24:.09)*a:0,.07);vai(v.nit.fi.frequency,k.sn>0?900:1500,.1);
      const X=v.ex;if(X.elo){vai(X.elo.h.gain,.13*cl(q*2,0,1)*a,.06);vai(X.elo.s.playbackRate,.25+sp/26,.06)}if(X.est){vai(X.est.h.gain,.42*cl(q*2.2,0,1)*a,.06);vai(X.est.s.playbackRate,.2+sp/24,.06)}if(X.lam)vai(X.lam.h.gain,.10*q*a,.06);
      if(corre&&y0>.35&&k.y<=.05){solto({t:[105,38],d:.24,v:.42*a,p});solto({f:700,fe:160,d:.22,v:.22*a,p,tp:'lowpass'});if(tema!=='neon')solto({f:CH[0]*1.6,fe:CH[0]*.6,d:.35,v:.14*a,p})}
      if(ML&&corre){const w=k.y<=.05&&sp>5&&LUG.agua.some(b=>Math.abs(k.i-b)<4);if(w){v.ag=(v.ag||0)-dt;if(v.ag<=0){const g=v.mo?.6:1;v.ag=.09;solto({f:rd(900,1700),fe:420,d:.38*g+.1,a:.01,v:.26*g*a,p:p+rd(-.4,.4),q:.4});solto({f:3800,fe:1800,d:.3,v:.07*a,p,tp:'highpass'})}}v.mo=w}});
    while(vz.length>n)solta(vz.pop());
    // rivais mais próximos, com efeito de passagem
    const nr=fraco?1:n>2?1:2,l=corre&&!s.mudo?s.karts.filter(k=>!k.p&&!k.fora&&!k.done).map(k=>{let d=1e9,o=null;for(const h of H){const e=Math.hypot(k.x-h.x,k.z-h.z);if(e<d){d=e;o=h}}return{k,d,o}}).filter(e=>e.d<44).sort((a,b)=>a.d-b.d).slice(0,nr):[];
    riv=riv.filter(r=>{const e=l.find(e=>e.k===r.k);if(!e){solta(r.v,.15);return false}r.e=e;return true});for(const e of l)if(!riv.some(r=>r.k===e.k)&&riv.length<nr)riv.push({k:e.k,e,v:voz(e.k.f,0,true)});
    for(const r of riv){const{k,o,d}=r.e,dx=k.x-o.x,dz=k.z-o.z,vr=-((Math.sin(k.h)*k.v-Math.sin(o.h)*o.v)*dx+(Math.cos(k.h)*k.v-Math.cos(o.h)*o.v)*dz)/Math.max(d,2);giro(r.v,k,dt,false);const f=cl(1-d/46,0,1);soa(r.v,.24*f*f/Math.sqrt(n),false,1+cl(vr/330*2,-.16,.16));if(r.v.pn.pan)vai(r.v.pn.pan,cl(-(dx*Math.cos(o.h)-dz*Math.sin(o.h))/14,-1,1)*(n>1?.5:.9),.06)}}
  return{quadro,fecha,ficha,get vozes(){return vz},get rivais(){return riv}}};
