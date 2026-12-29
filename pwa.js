(() => {
  if(!window.isSecureContext||!('serviceWorker' in navigator))return;
  const status=(text,lasting=false)=>{
    let el=document.getElementById('metropolisPwaStatus');
    if(!el){el=document.createElement('div');el.id='metropolisPwaStatus';el.setAttribute('role','status');Object.assign(el.style,{position:'fixed',top:'calc(env(safe-area-inset-top, 0px) + 8px)',left:'50%',transform:'translateX(-50%)',zIndex:'2147483647',padding:'8px 12px',borderRadius:'10px',background:'#12293a',color:'#fff',font:'12px system-ui,sans-serif',textAlign:'center',maxWidth:'80vw',pointerEvents:'none'});document.body.append(el);}
    el.textContent=text;clearTimeout(el.hideTimer);if(!lasting)el.hideTimer=setTimeout(()=>el.remove(),5500);
  };
  window.metropolisPWA={offlineReady:false,version:'1.2'};
  const check=async()=>{
    const controller=navigator.serviceWorker.controller;if(!controller)return;
    const channel=new MessageChannel();
    const result=await new Promise(resolve=>{const t=setTimeout(()=>resolve(null),5000);channel.port1.onmessage=e=>{clearTimeout(t);resolve(e.data);};controller.postMessage('METROPOLIS_CACHE_STATUS',[channel.port2]);});
    channel.port1.close();
    if(result?.ready){window.metropolisPWA.offlineReady=true;status('Offline ready · PWA '+result.version);}
    else {window.metropolisPWA.offlineReady=false;status('Offline setup incomplete. Reopen online.');}
  };
  navigator.serviceWorker.addEventListener('controllerchange',()=>{check().catch(console.warn);});
  navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(async reg=>{
    if(!navigator.serviceWorker.controller)status('Preparing offline files…',true);
    if(navigator.onLine)reg.update().catch(console.warn);
    if(navigator.serviceWorker.controller)await check();
    else {await navigator.serviceWorker.ready;if(navigator.serviceWorker.controller)await check();}
  }).catch(err=>{console.warn('Metropolis offline setup:',err);status('Offline setup failed. Reopen online.',true);});
})();
