// Demonstration only. No network interception and no push subscription.
self.addEventListener('notificationclick',event=>{
 const topic=event.notification.data?.topic;
 event.notification.close();
 if(topic!=='ph'&&topic!=='orp')return;
 event.waitUntil((async()=>{
  const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  for(const client of windows){
   const url=new URL(client.url);
   if(url.origin===self.location.origin&&/\/(?:demo|index|premium|technologie)?(?:\.html)?$/.test(url.pathname)){
    try{await client.focus();client.postMessage({type:'senspool-demo',topic});return}catch(_){}
   }
  }
  await self.clients.openWindow(new URL('demo.html#zprava-'+topic,self.registration.scope).href);
 })());
});
