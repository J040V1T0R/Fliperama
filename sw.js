// guarda o jogo no aparelho para funcionar sem internet
const C='fliperama-v32',V='fliperama-real-1',F=["./", "index.html", "manifest.webmanifest", "icone-192.png", "icone-512.png", "gfx.js", "narrador.js", "som.js", "gente.js", "avatar.js", "base.js", "base3d.js", "kart-real.js", "kart-ultra.js", "kart-neve.js", "kart-duna.js", "kart-lava.js", "kart-mata.js", "kart-som.js", "kart.js", "moto-terra.js", "moto-corpo.js", "moto-desenho.js", "moto-real.js", "moto.js", "moles.js", "tanque.js", "corrida.js", "dupla-real.js", "dupla.js", "luta-fera.js", "luta-real.js", "luta.js", "ps1.js", "sinuca.js", "tenis.js", "boliche.js", "tiro.js", "zumbi-mapas.js", "real-mapas.js", "zumbi.js", "real.js", "assalto.js", "cozinha.js", "podio.js", "mini.js", "https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js", "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js", "https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('fliperama')&&n!==C&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;
  const meu=new URL(q.url).origin===location.origin;
  if(!meu&&!/cdn|fonts\.g/.test(q.url))return;
  // visual realista dos Zumbis: guarda na primeira vez que alguém usa
  if(meu&&/\/(?:[kdl]?real|voz)\//.test(q.url))return e.respondWith(caches.open(V).then(async c=>await c.match(q)||fetch(q).then(r=>{if(r.ok)c.put(q,r.clone());return r})));
  e.respondWith(caches.open(C).then(async c=>{
    const g=await c.match(q,{ignoreSearch:meu,ignoreVary:true});
    if(g&&!meu)return g; // bibliotecas têm versão fixa
    const rede=fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone());return r});
    if(!g)return rede;
    // com internet usa o mais novo; sem internet (ou muito lenta) usa o guardado
    return Promise.race([rede.catch(()=>g),new Promise(ok=>setTimeout(ok,3000,g))]);
  }));
});
