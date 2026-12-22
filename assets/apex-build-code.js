/* Apex Studio V4: portable, deterministic design codes and local build packages.
   No server, network request, AI model or remote asset loading is used here. */
(function(){
 'use strict';
 const VERSION=4,PREFIX='APX4',MAGIC='APX4PKG1',MAX_GLTF=150*1024*1024,MAX_META=52*1024*1024;
 const models={porsche:'Porsche 918',bmw:'BMW M4 Competition',supra:'Toyota GR Supra',laferrari:'Ferrari LaFerrari',ferrari458:'Ferrari 458 Italia',tesla:'Tesla Model 3','bmw-e30':'BMW M3 E30',bmwx6:'BMW X6 M',bugatti:'Bugatti Bolide',dodge:'Dodge Challenger R/T',f50:'Ferrari F50',fordgt:'Ford GT40 Mark II',lancia:'Lancia 037 Stradale',roadster:'Tesla Roadster',mclarenp1:'McLaren P1 GTR','lambo-svj':'Lamborghini Aventador'};
 const rims={factory:'Factory',sport:'Forged 5 spoke',forged:'Y-spoke',split:'Split 5',multi:'10-spoke',mesh:'Cross mesh',turbine:'Turbine',deep:'Deep dish',aero:'Aero sport'};
 const tints=['Clear','Light smoke','Dark smoke','Midnight','Blue shade'];
 const guardDefault={enabled:false,style:'smoke',color:'#171c25',width:78,length:5,position:89,lift:7};
 const spoilerDefault={enabled:false,type:'roof',style:'smoke',color:'#171c25',width:82,length:15,position:50,height:7,angle:18};
 const cutDefault={enabled:false,preset:'roof',mode:'shell',x:50,z:50,width:60,length:32,depth:28};
 const roles=['body','rim','glass','caliper','light'], encoder=new TextEncoder(),decoder=new TextDecoder('utf-8',{fatal:true});
 const finishes=['gloss','satin'],styles=['smoke','carbon','satin'],kinds=['race','stripe','motorsport','chevron','text','image'],surfaces=['hood','roof','left','right','front','rear'];
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 function bad(label){throw new Error('Invalid build: '+label+'. Ask the customer to send the complete code or build file again.')}
 function one(v,allowed,label){if(!allowed.includes(v))bad(label);return v}
 function number(v,min,max,label,integer=true){if(typeof v!=='number'||!Number.isFinite(v)||v<min||v>max||(integer&&!Number.isInteger(v)))bad(label);return v}
 function string(v,max,label){if(typeof v!=='string'||v.length>max)bad(label);return v}
 function color(v,label){if(typeof v!=='string'||!/^#[a-f0-9]{6}$/i.test(v))bad(label);return v.toLowerCase()}
 function bool(v,label){if(v===true||v===1)return true;if(v===false||v===0)return false;bad(label)}
 function array(v,n,label){if(!Array.isArray(v)||v.length!==n)bad(label);return v}
 function checksum(bytes){let h=0x811c9dc5;for(const b of bytes){h^=b;h=Math.imul(h,0x01000193)}return (h>>>0).toString(16).padStart(8,'0')}
 function b64(bytes){let str='';for(let i=0;i<bytes.length;i+=8192)str+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(str).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
 function unb64(str){if(str.length>50000)bad('code too long');let raw=atob(str.replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(raw,c=>c.charCodeAt(0))}
 function normalizedGuard(a){a=array(a,7,'bonnet deflector');return {enabled:bool(a[0],'deflector active'),style:one(a[1],styles,'deflector finish'),color:color(a[2],'deflector colour'),width:number(a[3],35,96,'deflector width'),length:number(a[4],3,15,'deflector length'),position:number(a[5],48,93,'deflector position'),lift:number(a[6],1,15,'deflector height')}}
 function normalizedSpoiler(a){a=array(a,9,'spoiler');return {enabled:bool(a[0],'spoiler active'),type:one(a[1],['roof','ducktail','gt'],'spoiler type'),style:one(a[2],styles,'spoiler finish'),color:color(a[3],'spoiler colour'),width:number(a[4],40,110,'spoiler width'),length:number(a[5],6,34,'spoiler length'),position:number(a[6],0,100,'spoiler position'),height:number(a[7],1,38,'spoiler height'),angle:number(a[8],-30,45,'spoiler angle')}}
 function normalizedCut(a){a=array(a,8,'cutaway');return {enabled:bool(a[0],'cutaway active'),preset:one(a[1],['roof','bonnet','rear','custom'],'cutaway region'),mode:one(a[2],['shell','section'],'cutaway method'),x:number(a[3],0,100,'cut x'),z:number(a[4],0,100,'cut z'),width:number(a[5],5,100,'cut width'),length:number(a[6],5,100,'cut length'),depth:number(a[7],5,98,'cut depth')}}
 function compact(c){
   const g={...guardDefault,...c.guard},s={...spoilerDefault,...c.spoiler},t={...cutDefault,...c.cut};
   return [VERSION,c.vehicle,String(c.name||'My custom build').slice(0,70),c.vehicle==='custom'?String(c.model||'Imported GLB').slice(0,100):'',c.body,c.caliper,c.finish,+!!c.lights,c.rimColor,c.rimStyle,c.tintIndex,roles.map(k=>c.manual?.[k]||''),c.rotationOffset||0,
    [+g.enabled,g.style,g.color,g.width,g.length,g.position,g.lift],
    [+s.enabled,s.type,s.style,s.color,s.width,s.length,s.position,s.height,s.angle],
    [+t.enabled,t.preset,t.mode,t.x,t.z,t.width,t.length,t.depth],
    (c.decals||[]).map(d=>[d.kind,d.surface,d.color,d.text||'',d.x,d.y,d.size,d.rotation,d.opacity,+!!d.flipX,+!!d.flipY])];
 }
 function unpack(a){
   array(a,17,'configuration');one(a[0],[VERSION],'code version');
   const vehicle=one(a[1],[...Object.keys(models),'custom'],'car model'),name=string(a[2],70,'build name')||'Imported build',model=vehicle==='custom'?string(a[3],100,'model name'):models[vehicle];
   const m=array(a[11],5,'material assignments'),manual={};roles.forEach((r,i)=>{const x=string(m[i],300,'material name');if(x)manual[r]=x});
   const rimStyle=one(a[9],Object.keys(rims),'alloy style'),tintIndex=number(a[10],0,4,'window tint'),orientation=number(a[12],0,Math.PI,'orientation',false);
   if(![0,Math.PI/2,Math.PI].includes(orientation))bad('orientation');
   if(!Array.isArray(a[16])||a[16].length>8)bad('sticker layers');
   const decals=a[16].map((x,i)=>{
     array(x,11,'sticker layer');
     return {id:'restored-'+i,kind:one(x[0],kinds,'sticker type'),surface:one(x[1],surfaces,'sticker surface'),color:color(x[2],'sticker colour'),text:string(x[3],24,'sticker text'),x:number(x[4],0,100,'sticker x'),y:number(x[5],0,100,'sticker y'),size:number(x[6],10,140,'sticker scale'),rotation:number(x[7],-180,180,'sticker rotation'),opacity:number(x[8],10,100,'sticker opacity'),flipX:bool(x[9],'sticker mirror'),flipY:bool(x[10],'sticker mirror'),src:''}
   });
   return {version:VERSION,vehicle,name,model,body:color(a[4],'body paint'),caliper:color(a[5],'caliper paint'),finish:one(a[6],finishes,'paint finish'),lights:bool(a[7],'headlights'),rimColor:color(a[8],'rim colour'),rimStyle,rimStyleLabel:rims[rimStyle],tintIndex,tintLabel:tints[tintIndex],manual,rotationOffset:orientation,guard:normalizedGuard(a[13]),spoiler:normalizedSpoiler(a[14]),cut:normalizedCut(a[15]),decals};
 }
 function needsPackage(c){return c.vehicle==='custom'||(c.decals||[]).some(d=>d.kind==='image')}
 function encode(c){const a=compact(c);unpack(a);const bytes=encoder.encode(JSON.stringify(a));return PREFIX+'.'+b64(bytes)+'.'+checksum(bytes)}
 function decode(text,{allowMissingAssets=false}={}){
   const match=String(text||'').match(/APX4\.([a-zA-Z0-9_-]+)\.([a-f0-9]{8})(?![a-f0-9])/i);
   if(!match)throw Error('No complete APX4 build code found. Paste the entire WhatsApp message or the full APX4 code.');
   let bytes,raw;try{bytes=unb64(match[1]);if(checksum(bytes)!==match[2].toLowerCase())throw Error();raw=JSON.parse(decoder.decode(bytes))}catch(e){throw Error('Build code is incomplete or damaged. Ask the customer to copy the full code again.')}
   const c=unpack(raw);if(!allowMissingAssets&&needsPackage(c))throw Error('This build includes an uploaded sticker/logo or imported GLB. Ask the customer for the .apex build file and use Import build file to restore it exactly.');
   return c;
 }
 function checkedImage(s){if(typeof s!=='string'||s.length>7200000||!/^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/.test(s)||!s.startsWith('data:image/png;base64,iVBORw0KGgo'))throw Error('Build file contains a missing or invalid uploaded sticker.');return s}
 async function checkGLB(blob){
   if(!blob||blob.size<12||blob.size>MAX_GLTF)throw Error('Missing or unsupported imported GLB (maximum 150 MB).');
   const header=new Uint8Array(await blob.slice(0,12).arrayBuffer()),v=new DataView(header.buffer);
   if(String.fromCharCode(...header.subarray(0,4))!=='glTF'||v.getUint32(4,true)!==2||v.getUint32(8,true)!==blob.size)throw Error('Build file contains an invalid GLB.');
   return blob;
 }
 async function makeFile(config,importFile=null){
   const code=encode(config),imgs=(config.decals||[]).map(d=>d.kind==='image'?checkedImage(d.src):null);
   const meta=encoder.encode(JSON.stringify({version:4,code,images:imgs}));
   if(meta.length>MAX_META)throw Error('Build package is too large. Reduce the number of uploaded images.');
   let glb=null;if(config.vehicle==='custom')glb=await checkGLB(importFile);
   const header=new Uint8Array(12);header.set(encoder.encode(MAGIC));new DataView(header.buffer).setUint32(8,meta.length,true);
   const filename=(window.ApexBusiness?.safeName(config.name)||'apex-build')+'.apex';
   return new File(glb?[header,meta,glb]:[header,meta],filename,{type:'application/octet-stream'});
 }
 async function readFile(file){
   if(!file||file.size<13||file.size>MAX_GLTF+MAX_META+12)throw Error('Choose a valid .apex build file.');
   const bytes=new Uint8Array(await file.slice(0,12).arrayBuffer());
   if(decoder.decode(bytes.subarray(0,8))!==MAGIC)throw Error('Not an Apex V4 build file. Select a .apex export from the studio.');
   const length=new DataView(bytes.buffer).getUint32(8,true);
   if(length<1||length>MAX_META||12+length>file.size)throw Error('Build file is truncated.');
   let m;try{m=JSON.parse(decoder.decode(await file.slice(12,12+length).arrayBuffer()))}catch(e){throw Error('Unable to read build package metadata.')}
   if(!m||m.version!==4||!Array.isArray(m.images))throw Error('Unsupported build file version.');
   const c=decode(m.code,{allowMissingAssets:true});if(m.images.length!==c.decals.length)throw Error('Sticker data is incomplete.');
   c.decals=c.decals.map((d,i)=>d.kind==='image'?{...d,src:checkedImage(m.images[i])}:d);
   const remaining=file.size-12-length;let importFile=null;
   if(c.vehicle==='custom'){const glb=await checkGLB(file.slice(12+length));importFile=new File([glb],c.model+'.glb',{type:'model/gltf-binary'})}else if(remaining!==0)throw Error('Unexpected additional build data.');
   return {id:'import-'+Date.now(),name:c.name,config:c,importFile};
 }
 function downloadFile(file){const url=URL.createObjectURL(file);window.ApexBusiness.download(url,file.name);setTimeout(()=>URL.revokeObjectURL(url),30000)}
 async function copy(text){
   if(navigator.clipboard&&window.isSecureContext){try{await navigator.clipboard.writeText(text);return true}catch(e){}}
   const el=document.createElement('textarea');el.value=text;el.setAttribute('readonly','');el.style.cssText='position:fixed;left:-9999px;top:0';document.body.appendChild(el);el.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}el.remove();return ok;
 }
 window.ApexBuild={encode,decode,needsPackage,makeFile,readFile,downloadFile,copy};
})();
