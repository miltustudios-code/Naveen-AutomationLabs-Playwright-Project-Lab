export const SCENARIOS = Object.freeze({
 normal: {delay:250,kind:'correct'},
 slow: {delay:1800,kind:'correct'},
 'wrong-total': {delay:250,kind:'application'},
 'server-error': {delay:350,kind:'service'}
});
export async function handleOrder(request, {sleep=ms=>new Promise(r=>setTimeout(r,ms)),requestId=()=>crypto.randomUUID()}={}){
 const headers={'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'};
 const send=(body,status)=>new Response(JSON.stringify(body),{status,headers});
 if(request.method!=='POST')return send({error:'method_not_allowed'},405);
 const length=Number(request.headers.get('content-length')||0);if(length>4096)return send({error:'request_too_large'},413);
 const text=await request.text();if(text.length>4096)return send({error:'request_too_large'},413);
 let data;try{data=JSON.parse(text)}catch{return send({error:'invalid_json'},400)}
 if(!data||typeof data!=='object'||Array.isArray(data))return send({error:'invalid_order'},400);
 const scenario=data.scenario||'normal';if(!Object.hasOwn(SCENARIOS,scenario))return send({error:'unknown_scenario'},400);
 if(data.sku!=='LAMP-01'||data.quantity!==1)return send({error:'invalid_order',message:'This lab accepts one LAMP-01 item.'},422);
 const id=requestId();headers['x-lab-request-id']=id;await sleep(SCENARIOS[scenario].delay);
 if(scenario==='server-error')return send({error:'order_service_unavailable',message:'Order service is temporarily unavailable.',requestId:id},503);
 const total=scenario==='wrong-total'?3900:4900;
 return send({orderId:'LAB-'+id.slice(0,8).toUpperCase(),status:'confirmed',currency:'USD',items:[{sku:'LAMP-01',quantity:1,unitPrice:4900}],total,requestId:id},201);
}
