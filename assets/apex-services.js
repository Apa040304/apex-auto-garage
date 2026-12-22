/* Shared photo-based enquiry form on service pages. */
(function(){
 const B=window.ApexBusiness;
 function boot(){
   const form=document.querySelector('[data-service-form]');if(!form)return;
   const photo=form.querySelector('[name=photo]'),preview=form.querySelector('[data-preview]'),status=form.querySelector('[data-status]'),share=form.querySelector('[data-share]'),download=form.querySelector('[data-download]');
   let current=null,busy=false;
   function msg(){const d=new FormData(form);return ['Hello Apex Auto Garage!','I would like an estimate for '+form.dataset.service+'.','','Name: '+d.get('name'),'Car model: '+d.get('model'),'Service: '+form.dataset.service,'Issue: '+d.get('message'),current?'I am attaching a photo of my vehicle/issue.':'','Please let me know the next steps and availability. Thank you!'].filter(Boolean).join('\n')}
   photo.addEventListener('change',async()=>{current=null;preview.hidden=true;share.disabled=true;download.disabled=true;busy=!!photo.files[0];status.textContent=busy?'Preparing photo…':'';if(!busy)return;try{current=await B.preparePhoto(photo.files[0]);preview.src=current.data;preview.hidden=false;share.disabled=false;download.disabled=false;status.textContent='Photo ready. Open the chat and attach the downloaded photo, or use Share photo + message.'}catch(e){photo.value='';status.textContent=e.message}finally{busy=false}});
   form.addEventListener('submit',e=>{e.preventDefault();if(busy||!form.reportValidity())return;B.openChat(msg());status.textContent=current?'WhatsApp opened with your message. Download your photo below and attach it in the chat.':'Your message is ready in WhatsApp. Tap Send there to submit.'});
   download.addEventListener('click',()=>{if(current){B.download(current.data,'vehicle-condition.jpg');status.textContent='Photo downloaded. Attach vehicle-condition.jpg in the WhatsApp chat.'}});
   share.addEventListener('click',async()=>{if(!current||!form.reportValidity())return;try{const ok=await B.shareFile(current.file,msg());if(ok===false){B.download(current.data,'vehicle-condition.jpg');status.textContent='Photo downloaded. Use Open WhatsApp to send the message, then attach the photo.'}else if(ok===true)status.textContent='Select WhatsApp and recipient +91 94054 57873 in the share menu.'}catch(e){status.textContent='Sharing is unavailable. Download the photo and attach it manually.'}});
 }
 document.addEventListener('DOMContentLoaded',boot);
})();
