
'use strict';
// SPRESIANO CARD 2027 - solo navigazione della propria APP DEMO.
// Nessuna scrittura in Cache Storage, localStorage o IndexedDB.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url),scope=new URL(self.registration.scope);
  if(request.method!=='GET'||request.mode!=='navigate'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
  event.respondWith(fetch(request,{cache:'no-store'}).catch(()=>new Response(
    '<!doctype html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SPRESIANO CARD</title><body style="font:16px system-ui;background:#fbf8f0;color:#193d32;padding:2rem"><h1>Connessione non disponibile</h1><p>Serve una connessione Internet per aprire SPRESIANO CARD. Riprova quando sei online.</p><p><a href="./index.html">Riprova</a></p></body></html>',
    {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})));
});
