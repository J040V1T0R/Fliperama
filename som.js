// Som: músicas originais tocadas por sintetizador, efeitos encorpados, torcida e narrador
const SOM=()=>{
  let C=null,bus,musG,rev,out,nz,tocando=null,passo=0,prox=0,vel=1,falando=0,modo=0,voz=null,am=null;const mtof=m=>440*2**((m-69)/12);
  const ESC={maior:[0,2,4,5,7,9,11],menor:[0,2,3,5,7,8,10],dorico:[0,2,3,5,7,9,10],frigio:[0,1,3,5,7,8,10],blues:[0,2,3,5,6,7,10]};
  // ton: tom; ac: grau de cada compasso; A e B: melodia em graus (. = pausa, - = segura); bx: baixo; k s h: bateria em 16 passos
  const TR={
    menu:{bpm:112,ton:60,esc:'maior',ac:[0,5,3,4,0,5,3,4],A:'4.2.4.5.4...2...',B:'0.2.4.2.1...4...',bx:'0..0..0.4..4..2.',k:'x...x...x...x...',s:'....x.......x...',h:'..x...x...x...x.',ld:'triangle',bs:'triangle',g:.9,arp:1},
    noite:{bpm:124,ton:57,esc:'menor',ac:[0,5,2,6,0,5,3,4],A:'0.0.4.3.2.0.2.3.',B:'4...6.4.3.2.0...',bx:'0.0.0.0.0.0.4.6.',k:'x...x...x...x...',s:'....x.......x..x',h:'x.x.x.x.x.x.x.x.',ld:'sawtooth',bs:'sawtooth',arp:1},
    kart0:{bpm:148,ton:62,esc:'maior',ac:[0,0,3,4,0,5,3,4],A:'4.4.6.4.7.6.4.2.',B:'3.3.4.2.1.2.4...',bx:'0.4.0.4.0.4.2.4.',k:'x..x..x.x..x..x.',s:'....x.......x...',h:'x.xxx.xxx.xxx.xx',ld:'square',bs:'triangle',arp:1},
    kart1:{bpm:140,ton:64,esc:'frigio',ac:[0,1,0,1,3,1,0,0],A:'0.1.2.1.0..-4.2.',B:'4.3.2.1.2.1.0...',bx:'0..0..0.0..0.4..',k:'x..x....x..x....',s:'....x..x....x...',h:'x.x.xxx.x.x.xxx.',ld:'sawtooth',bs:'sawtooth',arp:0},
    kart2:{bpm:154,ton:57,esc:'menor',ac:[0,0,5,6,0,0,3,4],A:'7.4.2.4.7.8.9.7.',B:'6.4.2.4.6...4...',bx:'0.00.00.0.00.00.',k:'x...x...x...x...',s:'....x.......x...',h:'..x...x...x...xx',ld:'sawtooth',bs:'sawtooth',arp:2},
    kart3:{bpm:150,ton:59,esc:'dorico',ac:[0,0,3,3,0,0,6,4],A:'0.0.2.3.4.3.2.0.',B:'4.4.6.4.3.2.3...',bx:'00.0.00.00.0.4.6',k:'x..x..x...x.x...',s:'....x.......x..x',h:'xxx.xxx.xxx.xxx.',ld:'square',bs:'sawtooth',arp:2},
    luta:{bpm:132,ton:52,esc:'menor',ac:[0,0,5,6,0,0,3,4],A:'7..7.6.7.9.7.6.4',B:'5..5.4.5.7.-.4..',bx:'0.0.00.00.0.00.4',k:'x..x..x.x.x...x.',s:'....x.......x...',h:'x.x.x.x.x.x.x.xx',ld:'sawtooth',bs:'sawtooth',arp:0,amb:1},
    chefe:{bpm:146,ton:50,esc:'frigio',ac:[0,0,1,0,0,0,5,1],A:'7.8.7.4.7.8.9.8.',B:'4.4.5.4.1...0...',bx:'000.000.000.0.1.',k:'x.x...x.x.x...x.',s:'....x.......x.xx',h:'xxxxxxxxxxxxxxxx',ld:'sawtooth',bs:'sawtooth',arp:2,amb:1},
    zumbi:{bpm:96,ton:48,esc:'frigio',ac:[0,0,1,1,0,0,5,4],A:'7.....8...7.4...',B:'4...5...4.1.0...',bx:'0.......0.0.....',k:'x.......x.x.....',s:'........x.......',h:'....x.......x...',ld:'triangle',bs:'sawtooth',arp:0,pad:1.6},
    assalto:{bpm:108,ton:53,esc:'dorico',ac:[0,0,3,3,0,0,4,3],A:'0..2..3.4...3.2.',B:'6..4..3.2.0.....',bx:'0..0.0.4..6.7.0.',k:'x..x....x.x.....',s:'....x..x.x..x...',h:'x.xxx.xxx.xxx.xx',ld:'square',bs:'sawtooth',arp:0},
    fuga:{bpm:156,ton:53,esc:'menor',ac:[0,0,5,6,3,3,4,4],A:'0.2.4.7.6.4.2.4.',B:'3.5.7.9.8.6.4...',bx:'0.0.0.0.0.0.0.4.',k:'x...x...x...x.x.',s:'....x.......x..x',h:'x.x.x.x.x.x.x.x.',ld:'sawtooth',bs:'sawtooth',arp:2},
    tiro:{bpm:136,ton:55,esc:'dorico',ac:[0,0,3,3,5,5,4,4],A:'0...3.2.0...4.3.',B:'4.4...3.2.3.0...',bx:'0.0..0.00.0..04.',k:'x..x..x.x..x....',s:'....x.......x...',h:'x.xxx.xxx.xxx.xx',ld:'square',bs:'sawtooth',arp:1},
    sinuca:{bpm:100,ton:58,esc:'dorico',ac:[1,4,0,0,1,4,0,5],A:'4..5..6.4..2....',B:'..6..4..2..1.2..',bx:'0...2...4...5...',k:'x.......x.......',s:'....x.......x...',h:'x..xx..xx..xx..x',ld:'triangle',bs:'triangle',arp:0,pad:1.3,swing:.33,leve:1,amb:1},
    cozinha:{bpm:138,ton:60,esc:'maior',ac:[0,0,3,4,0,5,1,4],A:'0.2.4.2.5.4.2.4.',B:'7.6.5.4.3.2.1.4.',bx:'0..4..0.0..4.2..',k:'x...x...x...x...',s:'..x...x...x...x.',h:'x.x.x.xxx.x.x.xx',ld:'triangle',bs:'triangle',arp:1},
    moles:{bpm:126,ton:55,esc:'blues',ac:[0,0,3,0,0,4,3,0],A:'0..2..3.4..3.2.0',B:'6..4..3.2.0.....',bx:'0..0..2.3..0..4.',k:'x..x....x..x....',s:'....x.......x..x',h:'x.xxx.xxx.xxx.xx',ld:'square',bs:'sawtooth',arp:0,swing:.25,amb:1},
    tanque:{bpm:128,ton:50,esc:'menor',ac:[0,0,3,3,5,5,4,4],A:'0.0.4.4.3.2.0...',B:'7.7.6.4.5.4.2...',bx:'0.000.000.000.4.',k:'x...x...x...x.x.',s:'..x.x.xx..x.x.xx',h:'x...x...x...x...',ld:'square',bs:'sawtooth',arp:0},
    corrida:{bpm:158,ton:64,esc:'maior',ac:[0,3,4,0,5,3,1,4],A:'0.4.7.4.5.4.2.4.',B:'7.7.9.7.5...4.2.',bx:'0.4.0.4.0.4.0.4.',k:'x...x...x...x...',s:'..x...x...x...x.',h:'x.x.xxx.x.x.xxx.',ld:'square',bs:'triangle',arp:2},
    dupla:{bpm:104,ton:62,esc:'maior',ac:[0,5,3,4,0,2,3,4],A:'4...2.4.5...4...',B:'7..6..4.5.4.2...',bx:'0...4...0...4.2.',k:'x.......x.......',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',ld:'triangle',bs:'triangle',arp:1,pad:1.2},
    esporte:{bpm:120,ton:60,esc:'maior',ac:[0,3,0,4,0,3,4,0],A:'0.2.4...4.5.4.2.',B:'1.2.3.1.0.......',bx:'0...4...0...4...',k:'x...x...x...x...',s:'....x.......x...',h:'..x...x...x...x.',ld:'triangle',bs:'triangle',arp:1,amb:1},
    mini:{bpm:168,ton:65,esc:'maior',ac:[0,4,0,4,3,4,0,0],A:'7.7.4.7.9.7.4.2.',B:'3.4.5.6.7...7...',bx:'0.4.0.4.0.4.0.4.',k:'x...x...x...x...',s:'..x...x...x...x.',h:'x.x.x.x.x.x.x.x.',ld:'square',bs:'triangle',arp:2},
    podio:{bpm:126,ton:60,esc:'maior',ac:[0,3,4,0,5,3,4,0],A:'4.4.4...7...9.8.',B:'7...4...5.6.7...',bx:'0...0...4...4...',k:'x...x...x...x...',s:'....x.......x.xx',h:'x.x.x.x.x.x.x.x.',ld:'sawtooth',bs:'triangle',arp:1,amb:1}};
  function monta(ctx,dest){
    C=ctx;const cp=C.createDynamicsCompressor();cp.threshold.value=-16;cp.ratio.value=5;cp.attack.value=.004;cp.release.value=.18;out=C.createGain();out.gain.value=.9;cp.connect(out);out.connect(dest);
    bus=C.createGain();bus.connect(cp);musG=C.createGain();musG.gain.value=.5;musG.connect(cp);
    const n=C.sampleRate*1.1|0,b=C.createBuffer(2,n,C.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3}rev=C.createConvolver();rev.buffer=b;const rg=C.createGain();rg.gain.value=.22;rev.connect(rg).connect(cp);const rs=C.createGain();rs.gain.value=.5;bus.connect(rs).connect(rev);
    nz=C.createBuffer(1,C.sampleRate*2,C.sampleRate);const z=nz.getChannelData(0);for(let i=0;i<z.length;i++)z[i]=Math.random()*2-1;return bus}
  const env=(g,t,a,v,d)=>{g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
  function nota(m,t,d,tp,v,o={}){const g=C.createGain(),f=C.createBiquadFilter(),dt=o.dual?[-7,7]:[0];f.type='lowpass';f.frequency.setValueAtTime(o.fc||4000,t);if(o.fe)f.frequency.exponentialRampToValueAtTime(o.fe,t+d);f.Q.value=o.q||.8;env(g,t,o.a||.006,v,d);for(const c of dt){const s=C.createOscillator();s.type=tp;s.frequency.value=mtof(m);s.detune.value=c;if(o.vib){const l=C.createOscillator(),lg=C.createGain();l.frequency.value=5.5;lg.gain.value=9;l.connect(lg).connect(s.detune);l.start(t);l.stop(t+d+.05)}s.connect(f);s.start(t);s.stop(t+d+(o.a||0)+.05)}f.connect(g);g.connect(o.dest||musG);if(o.rev){const r=C.createGain();r.gain.value=o.rev;g.connect(r).connect(rev)}}
  function ruido(t,d,v,tp,fc,dest=musG,q=.8,fe){const s=C.createBufferSource(),f=C.createBiquadFilter(),g=C.createGain();s.buffer=nz;s.loop=true;f.type=tp;f.frequency.setValueAtTime(fc,t);if(fe)f.frequency.exponentialRampToValueAtTime(fe,t+d);f.Q.value=q;env(g,t,.002,v,d);s.connect(f).connect(g).connect(dest);s.start(t,Math.random());s.stop(t+d+.05)}
  function bumbo(t,v,dest=musG){const o=C.createOscillator(),g=C.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+.11);env(g,t,.002,v,.2);o.connect(g).connect(dest);o.start(t);o.stop(t+.3)}
  // um passo (semicolcheia) da música
  function toca(q,p,t,sp){
    const e=ESC[q.esc],bar=(p>>4)%8,i=p&15,vz=(p>>7)%4,gr=n=>q.ton+e[((n%7)+7)%7]+12*Math.floor(n/7),ac=q.ac[bar],lv=q.leve?.6:1;
    if(q.k[i]==='x')bumbo(t,.75*lv);if(q.s[i]==='x'){ruido(t,.14,.46*lv,'bandpass',q.leve?3200:1900);if(!q.leve)nota(50,t,.09,'triangle',.25)}if(q.h[i]==='x')ruido(t,i%4===2?.07:.035,(i%4===0?.26:.18)*lv,'highpass',7500);
    if(i===0&&bar===0)ruido(t,.9,.12,'highpass',5200);if(bar===7&&i>11&&!q.leve)ruido(t,.09,.22,'bandpass',1300+i*90);
    const bx=q.bx[i];if(bx>='0'&&bx<='9')nota(gr(ac+ +bx)-24,t,sp*1.7,q.bs,q.bs==='triangle'?.55:.3,{fc:q.bs==='triangle'?1200:900,fe:220,q:3});
    if(i===0)for(const n of[0,2,4])nota(gr(ac+n)-(gr(ac+n)>q.ton+9?12:0),t,sp*15,'sawtooth',.055*(q.pad||1),{fc:900,a:.08,dual:1,rev:.5});
    if(q.arp&&vz!==3&&i%(q.arp===2?1:2)===0)nota(gr(ac+[0,2,4,7,4,2][(p/(q.arp===2?1:2)|0)%6])+(q.arp===2?0:12),t,sp*1.1,'square',.05,{fc:2600});
    // melodia: frase A, A, B, A com respiro na primeira volta
    if(vz!==0||q.pad){const M=bar%4===2||bar===7?q.B:q.A,c=M[i];if(c>='0'&&c<='9'){let l=1;while(i+l<16&&(M[i+l]==='-'||M[i+l]==='.')&&l<6)l++;const o=vz===3?12:0,m=gr(+c+(bar%4===2?0:ac>3?ac-7:ac)),h=m+o>84?m:m+o;nota(h,t,sp*Math.max(1.4,l*.95),q.ld,{triangle:.36,square:.14,sawtooth:.15}[q.ld],{fc:q.ld==='triangle'?5000:2900,rev:.35,vib:l>2,dual:q.ld==='sawtooth'});if(vz===2)nota(h-12,t,sp*1.4,'triangle',.14)}}}
  function agenda(ate){const q=TR[tocando];if(!q)return;while(prox<ate){const sp=60/(q.bpm*vel)/4;toca(q,passo,prox+(passo&1?sp*(q.swing||0):0),sp);passo++;prox+=sp}}
  setInterval(()=>{if(!C||C.state!=='running'||!tocando||modo>1)return;if(prox<C.currentTime-.3)prox=C.currentTime+.05;agenda(C.currentTime+.25)},60);
  function musica(n,v=1){vel=v;if(n===tocando)return;tocando=TR[n]?n:null;if(!C)return;passo=0;const t=C.currentTime;prox=t+.12;musG.gain.cancelScheduledValues(t);musG.gain.setValueAtTime(.0001,t);musG.gain.linearRampToValueAtTime(vol(),t+.5);amb(TR[n]?.amb)}
  const vol=()=>modo>1?0:falando?.2:.5,nivel=()=>{if(C)musG.gain.setTargetAtTime(vol(),C.currentTime,.12)};
  // murmúrio de plateia ao fundo
  function amb(l){if(am){am.g.gain.setTargetAtTime(0,C.currentTime,.3);const a=am;setTimeout(()=>a.s.stop(),1500);am=null}if(!l||modo>2)return;const s=C.createBufferSource(),f=C.createBiquadFilter(),g=C.createGain(),o=C.createOscillator(),og=C.createGain();s.buffer=nz;s.loop=true;f.type='bandpass';f.frequency.value=520;f.Q.value=.7;g.gain.value=.045;o.frequency.value=.23;og.gain.value=.018;o.connect(og).connect(g.gain);s.connect(f).connect(g).connect(bus);s.start();o.start();am={s,g}}
  // torcida: vozes de ruído com assobios e palmas; f de 0 a 1
  function torcida(f=.6,d=1.8){if(!C||C.state==='suspended'||modo>2)return;const t=C.currentTime;for(const[fc,q,v]of[[600,1.6,.5],[1050,2.2,.42],[1700,2.6,.26],[2700,3,.12]]){const s=C.createBufferSource(),b=C.createBiquadFilter(),g=C.createGain();s.buffer=nz;s.loop=true;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(fc*.8,t);b.frequency.linearRampToValueAtTime(fc*1.12,t+.35);b.frequency.linearRampToValueAtTime(fc*.92,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*f*.6,t+.18);g.gain.setValueAtTime(v*f*.55,t+d*.5);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b).connect(g).connect(bus);s.start(t,Math.random());s.stop(t+d+.1)}
    for(let i=0;i<d*26*f;i++)ruido(t+.15+Math.random()*d*.85,.03,.09*f,'bandpass',1200+Math.random()*1400,bus,1.4);if(f>.7)for(let i=0;i<2;i++){const o=C.createOscillator(),g=C.createGain(),a=t+.2+Math.random()*.7;o.type='sine';o.frequency.setValueAtTime(1500,a);o.frequency.linearRampToValueAtTime(2400,a+.16);o.frequency.linearRampToValueAtTime(1700,a+.42);env(g,a,.03,.045,.42);o.connect(g).connect(bus);o.start(a);o.stop(a+.6)}}
  function ohh(f=.6){if(!C||C.state==='suspended'||modo>2)return;const t=C.currentTime;for(let i=0;i<9;i++){const o=C.createOscillator(),b=C.createBiquadFilter(),g=C.createGain(),h=150+Math.random()*130;o.type='sawtooth';o.frequency.setValueAtTime(h*1.12,t);o.frequency.exponentialRampToValueAtTime(h*.8,t+.9);b.type='bandpass';b.frequency.value=560;b.Q.value=2.4;env(g,t+Math.random()*.08,.08,.05*f,.85);o.connect(b).connect(g).connect(bus);o.start(t);o.stop(t+1.2)}}
  // efeito: mesmo comando de antes, com camadas de impacto e ruído
  function sfx(a,b,d,tp='square',g=.12){if(!C||C.state==='suspended'||modo>2)return;const t=C.currentTime,o=C.createOscillator(),v=C.createGain(),f=C.createBiquadFilter();f.type='lowpass';f.frequency.value=tp==='square'?2600:tp==='sawtooth'?3000:9000;o.type=tp;o.frequency.setValueAtTime(Math.max(20,a),t);o.frequency.exponentialRampToValueAtTime(Math.max(20,b),t+d);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(f).connect(v).connect(bus);o.start();o.stop(t+d+.02);
    if(b<=60&&d>=.35){ruido(t,d*1.3,g*2.2,'lowpass',2200,bus,.6,110);bumbo(t,g*3.2,bus);ruido(t,.05,g*1.6,'highpass',2500,bus)}
    else if(b<=60&&tp!=='triangle'){bumbo(t,g*2.4,bus);ruido(t,.06,g*1.8,'bandpass',1500,bus)}
    else if(tp==='triangle'&&b>a*1.5&&d>.15){const h=C.createOscillator(),q=C.createGain();h.type='sine';h.frequency.setValueAtTime(b*1.5,t+d*.55);env(q,t+d*.55,.005,g*.7,.28);h.connect(q).connect(bus);h.start(t+d*.55);h.stop(t+d+.4)}}
  // narrador em português, com a voz do próprio aparelho
  const acha=()=>{const v=window.speechSynthesis?.getVoices?.()||[];voz=v.find(x=>/pt[-_]BR/i.test(x.lang)&&/natural|google|francisca|antonio|luciana/i.test(x.name))||v.find(x=>/pt[-_]BR/i.test(x.lang))||v.find(x=>/^pt/i.test(x.lang))||null};
  try{acha();speechSynthesis.onvoiceschanged=acha}catch{}
  let ult='',ut=0;
  function fala(t,fura=true){t=String(t).replace(/\$\s*([\d.]+)/g,'$1 reais').replace(/[·★+]/g,' ').trim();if(!t||modo>0||!window.speechSynthesis)return;if(!voz)acha();if(!voz)return;const n=performance.now();if(t===ult&&n-ut<2500)return;const s=speechSynthesis;if(s.speaking||s.pending){if(!fura)return;s.cancel()}ult=t;ut=n;const u=new SpeechSynthesisUtterance(t);u.voice=voz;u.lang=voz.lang;u.rate=1.2;u.pitch=1.12;u.volume=1;u.onstart=()=>{falando=1;nivel()};u.onend=u.onerror=()=>{falando=0;nivel()};s.speak(u)}
  const NM=['Som: tudo','Som: sem narrador','Som: só efeitos','Som: desligado'];
  function troca(){modo=(modo+1)%4;try{localStorage.som=modo}catch{}aplica();return NM[modo]}
  function aplica(){if(modo>0)try{speechSynthesis.cancel()}catch{}falando=0;if(C){out.gain.value=modo>2?0:.9;nivel();const n=tocando;if(modo<2&&n){tocando=null;musica(n,vel)}else if(modo>2)amb(0)}}
  try{modo=clampM(+localStorage.som||0)}catch{}function clampM(v){return v>=0&&v<4?v:0}
  return{monta:(c,d)=>{const b=monta(c,d);aplica();const n=tocando;tocando=null;if(n)musica(n,vel);return b},musica,torcida,ohh,sfx,fala,troca,nome:()=>NM[modo],faixas:Object.keys(TR),
    // só para conferir as músicas sem alto-falante
    async prova(n,seg){const o=new OfflineAudioContext(1,44100*seg,44100);const s=[C,bus,musG,rev,out,nz,tocando,passo,prox,vel];monta(o,o.destination);tocando=n;passo=128;prox=.05;vel=1;agenda(seg);const r=(await o.startRendering()).getChannelData(0);[C,bus,musG,rev,out,nz,tocando,passo,prox,vel]=s;return r}};
};
