import { createClient } from 'npm:@supabase/supabase-js@2';
const headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'apikey, content-type, authorization, x-client-info','Access-Control-Allow-Methods':'POST, OPTIONS','Cache-Control':'no-store'};
Deno.serve(async req=>{
 const reply=(body:unknown,status=200)=>Response.json(body,{status,headers});
 if(req.method==='OPTIONS')return new Response(null,{headers});
 if(req.method!=='POST')return reply({error:'Method not allowed'},405);
 try{
 const {token}=await req.json();
 if(typeof token!=='string'||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(token))return reply({error:'Invalid token'},400);
 const db=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
 const {data:lot,error}=await db.from('plot_crops').select('id,user_id').eq('passport_token',token).maybeSingle();
 if(error)throw error;if(!lot)return reply({photos:[]},404);
 const {data:events,error:e}=await db.from('crop_events').select('photo_path,details,event_date').eq('plot_crop_id',lot.id).not('photo_path','is',null).order('event_date',{ascending:false}).limit(100);
 if(e)throw e;
 const photos=[];for(const row of events??[]){if(!row.photo_path.startsWith(lot.user_id+'/')||!Array.isArray(row.details)||!row.details.some((x:any)=>x.label==='public_photo'&&x.value===true))continue;
 const {data}=await db.storage.from('crop-photos').createSignedUrl(row.photo_path,600);if(data?.signedUrl)photos.push({url:data.signedUrl,date:row.event_date});}
 return reply({photos});
 }catch{return reply({error:'Service unavailable'},500)}
});
