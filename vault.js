const Vault=(()=>{
 const encode=bytes=>btoa(String.fromCharCode(...new Uint8Array(bytes)));
 const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 const random=n=>crypto.getRandomValues(new Uint8Array(n));
 async function derive(password,salt){
   const material=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveKey']);
   return crypto.subtle.deriveKey({name:'PBKDF2',salt:decode(salt),iterations:600000,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
 }
 async function seal(data,key,salt){
   const iv=random(12);
   const box=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(data)));
   return {salt,iv:encode(iv),box:encode(box)};
 }
 async function unlock(record,password){
   const key=await derive(password,record.salt);
   return openRecord(record,key);
 }
 async function openRecord(record,key){
   const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(record.iv)},key,decode(record.box));
   return {key,data:JSON.parse(new TextDecoder().decode(plain))};
 }
 // A browser can clone a non-exportable CryptoKey into IndexedDB. Never persist the password.
 function deviceStore(action,value){
   return new Promise((resolve,reject)=>{
     const req=indexedDB.open('zigs-gh-trusted-device',1);
     req.onupgradeneeded=()=>req.result.createObjectStore('access');
     req.onerror=req.onblocked=()=>reject(new Error('Device storage unavailable'));
     req.onsuccess=()=>{
       const db=req.result;
       try{
         const tx=db.transaction('access',action==='get'?'readonly':'readwrite');
         const store=tx.objectStore('access');
         const op=action==='put'?store.put(value,'profile'):store[action]('profile');
         tx.oncomplete=()=>resolve(op.result);
         tx.onabort=()=>reject(tx.error);
       }catch(err){reject(err)}finally{db.close()}
     };
   });
 }
 function trust(record,key){
   if(key.extractable)throw Error('Expected a non-exportable key');
   return deviceStore('put',{salt:record.salt,key,expires:Date.now()+30*86400000});
 }
 function forget(){return deviceStore('delete')}
 async function restore(record){
   const saved=await deviceStore('get');
   if(!saved)return null;
   if(saved.salt!==record.salt||!(saved.expires>Date.now())){await forget();return null}
   try{return await openRecord(record,saved.key)}
   catch{await forget();return null}
 }
 return {unlock,seal,derive,trust,restore,forget,salt:()=>encode(random(16))};
})();
if(typeof module!=='undefined')module.exports=Vault;
