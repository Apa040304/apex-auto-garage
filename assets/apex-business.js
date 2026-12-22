/* Apex Garage · local design storage and WhatsApp enquiry helpers.
   The browser never sends a message automatically. */
(function(){
 'use strict';
 const PHONE='919405457873', DB='apex-studio-designs-v3', STORE='designs';
 const wa=text=>'https://wa.me/'+PHONE+'?text='+encodeURIComponent(text);
 function openChat(text){window.open(wa(text),'_blank','noopener,noreferrer')}
 function download(url,name){
   const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();
 }
 function safeName(s){return String(s||'apex-design').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,70)||'apex-design'}
 function dataFile(data,name){const i=data.indexOf(','),type=data.slice(5,i).split(';')[0],raw=atob(data.slice(i+1)),bytes=new Uint8Array(raw.length);for(let k=0;k<raw.length;k++)bytes[k]=raw.charCodeAt(k);return new File([bytes],name,{type})}
 async function shareFile(file,text){
   if(navigator.share&&navigator.canShare?.({files:[file]})){
      try{await navigator.share({files:[file],text,title:'Apex Auto Garage enquiry'});return true}catch(err){if(err.name==='AbortError')return null}
   }
   return false;
 }
 function readDB(){
   return new Promise((resolve,reject)=>{if(!window.indexedDB)return reject(Error('Local storage is not available in this browser.'));const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(STORE))r.result.createObjectStore(STORE,{keyPath:'id'})};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('Close other studio tabs and retry.'))})
 }
 async function transaction(mode,action){
   const db=await readDB();
   return new Promise((resolve,reject)=>{let value;const tx=db.transaction(STORE,mode);const req=action(tx.objectStore(STORE));req.onsuccess=()=>{value=req.result};tx.oncomplete=()=>{db.close();resolve(value)};tx.onerror=()=>{db.close();reject(tx.error||req.error)};tx.onabort=()=>{db.close();reject(tx.error||Error('Local save was interrupted.'))}})
 }
 const list=async()=>{const results=await transaction('readonly',s=>s.getAll());return results.sort((a,b)=>b.created-a.created)};
 const put=d=>transaction('readwrite',s=>s.put(d));
 const remove=id=>transaction('readwrite',s=>s.delete(id));
 function summary(c){
   const lines=['Hello Apex Auto Garage!','I designed a car in your 3D Custom Studio and would like a quote.','','Design: '+(c.name||'My custom build'),'Vehicle: '+c.model,'Paint: '+c.body+' ('+c.finish+')','Wheels: '+c.rimStyleLabel+' / '+c.rimColor,'Calipers: '+c.caliper,'Glass: '+c.tintLabel+' | Headlights: '+(c.lights?'On':'Off')];
   if(c.guard?.enabled)lines.push('Bonnet deflector: '+c.guard.style+' / '+c.guard.color);
   if(c.spoiler?.enabled)lines.push('Rear spoiler: '+c.spoiler.type+' / '+c.spoiler.style+' / '+c.spoiler.color);
   if(c.cut?.enabled)lines.push('Cutaway concept: '+c.cut.preset+' / '+c.cut.mode+' (visual concept only)');
   if(c.decals?.length)lines.push('Sticker layers: '+c.decals.length+' ('+c.decals.map(d=>d.kind==='image'?'uploaded logo':d.kind+' @ '+d.surface).join(', ')+')');
   try{
     if(window.ApexBuild){lines.push('','BUILD CODE — paste this entire message into Apex Studio > Restore build:',window.ApexBuild.encode(c));if(window.ApexBuild.needsPackage(c))lines.push('IMPORTANT: custom uploaded assets in this design require the separate .apex build file. Please request it if not attached.')}
   }catch(e){lines.push('','Build code unavailable. Please request the original .apex build file.')}
   lines.push('','Please advise on fitment, estimated cost and availability. Thank you!');
   return lines.join('\n');
 }
 async function preparePhoto(file){
   if(!file||!/^image\/(jpeg|png|webp)$/.test(file.type))throw Error('Choose a JPG, PNG or WebP photo.');
   if(file.size>20*1024*1024)throw Error('Photo must be under 20 MB.');
   const im=await createImageBitmap(file),c=document.createElement('canvas'),s=Math.min(1,1600/Math.max(im.width,im.height));c.width=Math.max(1,Math.round(im.width*s));c.height=Math.max(1,Math.round(im.height*s));const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(im,0,0,c.width,c.height);im.close();const data=c.toDataURL('image/jpeg',.88);return {data,file:dataFile(data,'vehicle-condition.jpg')};
 }
 window.ApexBusiness={PHONE,wa,openChat,download,safeName,dataFile,shareFile,list,put,remove,summary,preparePhoto};
})();
