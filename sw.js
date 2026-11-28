self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method==='POST'&&u.pathname.endsWith('/share')){
    e.respondWith((async()=>{
      const fd=await e.request.formData();
      const c=await caches.open('shared');let i=0;
      for(const f of fd.getAll('files')){
        await c.put('/shared-'+Date.now()+'-'+(i++),new Response(f,{headers:{'x-name':encodeURIComponent(f.name||'file'),'content-type':f.type}}));
      }
      return Response.redirect('./index.html',303);
    })());
  }
});
