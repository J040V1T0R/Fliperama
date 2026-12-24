// PlayStation: o emulador roda num quadro à parte; o celular vira o controle
GAMES.ps1=U=>{
  const{$,T,R}=U;
  // bits do controle -> botões do emulador: ✕ □ Select Start cima baixo esq dir ○ △ L1 R1 L2 R2
  let pads=[],last=[0,0],since=[[],[]],el=null,frame=null,bios=null;
  const core=()=>{const g=frame?.contentWindow?.EJS_emulator?.gameManager;return g&&frame.contentWindow.EJS_emulator.started?g:null};
  const save=()=>{try{core()?.saveSaveFiles()}catch{}};
  addEventListener('pagehide',save);
  function send(now){
    const g=core();if(!g)return;
    pads.forEach((p,n)=>{
      const want=p.id==='kb'||!p.conn?0:p.inp.k;
      for(let i=0;i<14;i++){
        const bit=1<<i,on=want&bit,was=last[n]&bit;
        if(on&&!was){g.simulateInput(n,i,1);since[n][i]=now;last[n]|=bit}
        else if(!on&&was&&now-since[n][i]>60){g.simulateInput(n,i,0);last[n]&=~bit} // toque rápido dura pelo menos 60 ms
      }
    });
  }
  setInterval(()=>{if(frame)send(performance.now())},8);
  function close(){save();el?.remove();el=frame=null;last=[0,0];$('snd').hidden=false}
  function play(file){
    window.PS1={game:file,bios};last=[0,0];
    el.querySelector('.panel').remove();
    frame=document.createElement('iframe');frame.src='ps1.html';frame.allow='autoplay; fullscreen; gamepad';frame.title='Emulador';
    el.prepend(frame);
  }
  function begin(players){
    close();pads=players.slice(0,2);U.state='race';U.big('');$('snd').hidden=true;
    el=document.createElement('div');el.id='ps1';
    el.innerHTML=`<div class="panel"><h1>PlayStation</h1><p>Abra a cópia de um disco seu. O arquivo fica no seu PC e não é enviado para lugar nenhum.</p>
      <p>Formatos: <b>.chd</b>, <b>.pbp</b> ou um <b>.zip</b> com o .cue e o .bin juntos.</p>
      <div class="row"><label class="btn">Escolher o jogo<input type="file" id="rom" accept=".chd,.pbp,.zip,.7z,.iso,.m3u" hidden></label><label class="btn alt">BIOS (opcional)<input type="file" id="bios" accept=".bin,.zip" hidden></label></div>
      <p id="info"></p></div><button id="out">Menu</button>`;
    document.body.append(el);
    const q=s=>el.querySelector(s);
    q('#info').textContent=bios?'BIOS escolhida: '+bios.name:players.length>2?'O PlayStation é para 2: só os dois primeiros controlam.':'';
    q('#rom').onchange=e=>{const f=e.target.files[0];if(f)play(f)};
    q('#bios').onchange=e=>{bios=e.target.files[0]||null;q('#info').textContent=bios?'BIOS escolhida: '+bios.name:''};
    let armed=0;const out=q('#out');
    out.onclick=()=>{if(frame&&Date.now()-armed>3000){armed=Date.now();out.textContent='Clique de novo para sair';setTimeout(()=>{out.textContent='Menu'},3000);return}close();U.menu()};
  }
  return{begin,press(){},stop:close,step(){},
    draw(){R.setViewport(0,0,innerWidth,innerHeight);R.setScissor(0,0,innerWidth,innerHeight);R.setClearColor(0x1d1030);R.clear()},
    info:p=>{const n=pads.indexOf(p);return{n:n<0?0:n+1,on:!!core()}},send};
};
