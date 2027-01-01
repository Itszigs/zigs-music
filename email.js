// Public project settings only. Leave empty until the email sender is ready.
const EmailProfile=(()=>{
 const origin='https://exznnfgaiqsleybvuzpc.supabase.co',publishableKey='sb_publishable_m4LWf3SBJZrDPbB6QLJJiQ_0FhgYyQc';
 const enabled=/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(origin)&&publishableKey.startsWith('sb_publishable_');
 async function request(path,data,token){
  if(!enabled)throw Error('Email sign-in is not connected yet.');
  const headers={'Content-Type':'application/json',apikey:publishableKey};
  if(token)headers.Authorization='Bearer '+token;
  let response;
  try{
   response=await fetch(origin+'/auth/v1/'+path,{method:path==='user'?'PUT':'POST',headers,body:JSON.stringify(data),cache:'no-store',credentials:'omit',redirect:'error'});
  }catch{throw Error('Couldn’t reach the email service. Check your connection.')}
  if(path==='otp'&&response.status===422)throw Error('Use your project team email. For sign-in, link the address from the original profile first.');
  if(!response.ok)throw Error(response.status===429?'Wait before requesting another code.':path==='verify'?'That code is invalid or expired.':'Email sign-in could not be completed.');
  return response.json();
 }
 async function send(email,link){
  await request('otp',{email,create_user:link});
 }
 async function confirm(email,token,record,password){
  const session=await request('verify',{email,token,type:'email'});
  const user=session.user;
  if(!session.access_token||!user?.email_confirmed_at||user.email.toLowerCase()!==email.toLowerCase())throw Error('Email confirmation failed.');
  const backup=user.user_metadata?.zigs_v1;
  if(record){
   if(backup&&backup.salt!==record.salt&&(!record.profileId||record.profileId!==backup.profileId))throw Error('This email already has another profile.');
   const {box,iv,salt}=record;
   const profileId=record.profileId||salt;
   await request('user',{data:{zigs_v1:{box,iv,salt,profileId}}},session.access_token);
   return;
  }
  if(!backup)throw Error('Link your profile from the original browser first.');
  const {box,iv,salt}=backup;
  if(![box,iv,salt].every(x=>typeof x==='string'&&x.length<4096))throw Error('Couldn’t read this profile.');
  const restored={box,iv,salt,profileId:backup.profileId||salt};
  let result;
  try{result=await Vault.unlock(restored,password)}catch{throw Error('Check your Zigs password and request a new code.')}
  if(typeof result.data.name!=='string'||!/^\d$/.test(result.data.avatar)||Number(result.data.avatar)>5)throw Error('Invalid profile.');
  return {...result,record:restored};
 }
 return {enabled,send,confirm};
})();
