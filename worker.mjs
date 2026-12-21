const headers={
 'Content-Security-Policy':"default-src 'none'; img-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
 'Referrer-Policy':'strict-origin-when-cross-origin','X-Content-Type-Options':'nosniff','X-LeAzen-Portfolio':'luxury-5','X-Robots-Tag':'index, follow'
};
export default {
 async fetch(request,env){
  const url=new URL(request.url);
  if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405,headers:{Allow:'GET, HEAD'}});
  if(url.pathname==='/'||url.pathname==='/portfolio'){url.pathname='/portfolio/';return Response.redirect(url,308)}
  if(!url.pathname.startsWith('/portfolio/'))return new Response('Not found',{status:404});
  const result=await env.ASSETS.fetch(request);const out=new Headers(result.headers);for(const [key,value] of Object.entries(headers))out.set(key,value);
  if(result.headers.get('content-type')?.includes('text/html'))out.set('Cache-Control','public,max-age=60');
  return new Response(request.method==='HEAD'?null:result.body,{status:result.status,statusText:result.statusText,headers:out})
 }
}
