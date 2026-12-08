import {test, before, after} from 'node:test';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {managedAuth} from './managed-auth.js';
if (!globalThis.crypto) globalThis.crypto = webcrypto;
const base = 'https://bagdar.invalid';
const vendor = 'https://auth.invalid';
const env = {APP_ORIGIN:base,SUPABASE_URL:vendor,SUPABASE_PUBLISHABLE_KEY:'sb_publishable_test',ENABLE_GOOGLE:'true'};
const id = '00000000-0000-4000-8000-000000000001';
const verified = {id,email:'test@example.org',email_confirmed_at:'2026-01-01T00:00:00Z',user_metadata:{name:'Test',role:'admin'}};
const json = (body,status) => Response.json(body,{status});
const error = (message,status) => json({error:message},status);
let calls, starts, revocations, fetchImpl;
const helpers = {json,error,start: async (identity,opt) => {
  starts.push(identity);
  const headers = {'Set-Cookie':'bagdar=opaque'};
  return opt ? new Response(null,{status:303,headers:{...headers,location:opt.redirect}}) : json(identity);
},revoke:async identity => revocations.push(identity.id)};
const request = (path,init={}) => managedAuth(new Request(base+path,init),env,helpers);
const post = (path,body,headers={}) => request(path,{method:'POST',headers:{origin:base,'content-type':'application/json',...headers},body:JSON.stringify(body)});
const form = (path,body) => request(path,{method:'POST',headers:{origin:base,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams(body)});
const originalFetch=globalThis.fetch;
before(()=> {globalThis.fetch=async (url,opts)=>{
  assert(new URL(url.toString()).origin===vendor);
  calls.push({url,opts});
  return fetchImpl(url,opts);
};});
after(()=> {globalThis.fetch=originalFetch;});
function reset() {calls=[]; starts=[]; revocations=[]; fetchImpl=()=>{throw Error('unexpected provider call')};}
const password='a_good_password';
const tokenHash='good_hash_000000000000000';
const grant = url => url.endsWith('/user') ? json(verified) : json({access_token:'secret_access',refresh_token:'secret_refresh',provider_token:'secret_provider'});
test('inactive config disables managed methods but allows explicit demo',async()=>{
  reset(); const r=await managedAuth(new Request(base+'/api/account/providers'),{LOCAL_DEMO:true},helpers);
  assert.deepEqual(await r.json(),{email:false,google:false,apple:false,demo:true});
  const mismatch=await managedAuth(new Request(base+'/api/account/providers'),{...env,APP_ORIGIN:'https://other.invalid'},helpers);
  assert.equal((await mismatch.json()).email,false); assert.equal(calls.length,0);
});
test('cross-origin password submits and user-selected roles do not reach Supabase',async()=>{
  reset(); const r=await post('/api/account/login',{email:verified.email,password},{origin:'https://other.invalid'});
  assert.equal(r.status,403); assert.equal(calls.length,0);
});
test('email registration never returns tokens or creates an application session before confirmation',async()=>{
  reset(); fetchImpl=grant;
  const r=await post('/api/account/register',{email:verified.email,password,name:'A Student',role:'admin'});
  assert.deepEqual(await r.json(),{ok:true,checkEmail:true});
  assert.match(calls[0].url,/\/signup\?redirect_to=/);
  assert.deepEqual(JSON.parse(calls[0].opts.body),{email:verified.email,password,data:{full_name:'A Student'}});
  assert.deepEqual(starts,[]);
});
test('password login authenticates with /user, rejects unverified email and ignores role metadata',async()=>{
  reset(); fetchImpl=grant; const r=await post('/api/account/login',{email:verified.email,password});
  assert.deepEqual(await r.json(),{id,email:verified.email,name:'Test',emailVerified:true});
  assert.equal(calls[1].opts.headers.Authorization,'Bearer secret_access');
  assert.equal(r.headers.get('cache-control'),'no-store');
  reset(); fetchImpl=url=>url.endsWith('/user') ? json({...verified,email_confirmed_at:null}) : grant(url);
  assert.equal((await post('/api/account/login',{email:verified.email,password})).status,401);
  assert.deepEqual(starts,[]);
});
test('email links require a user POST to consume the token',async()=>{
  reset(); fetchImpl=grant;
  const r=await request('/auth/confirm?token_hash='+tokenHash);
  assert.equal(r.headers.get("Referrer-Policy"),"strict-origin");
  assert.match(await r.text(),/method="post"/); assert.equal(calls.length,0);
  const confirmed=await form('/auth/confirm',{token_hash:tokenHash});
  assert.equal(confirmed.status,303); assert.equal(confirmed.headers.get('location'),'/?email=confirmed'); assert.deepEqual(starts,[]); assert.equal(confirmed.headers.get('set-cookie'),null);
  assert.deepEqual(JSON.parse(calls[0].opts.body),{token_hash:tokenHash,type:'email'});
});
test('Google uses PKCE bound to secure cookie; disabled Apple does not redirect',async()=>{
  reset(); fetchImpl=grant;
  const off=await request('/auth/apple'); assert.equal(off.status,503);
  const on=await request('/auth/google'); const link=new URL(on.headers.get('location'));
  assert.equal(link.origin,vendor); assert.equal(link.searchParams.get('provider'),'google');
  assert.equal(link.searchParams.get('code_challenge_method'),'s256');
  const set=on.headers.get('set-cookie'); assert.match(set,/Secure; HttpOnly; SameSite=Lax/);
  const cookie=set.split(';')[0];
  assert.notEqual(link.searchParams.get('code_challenge'),cookie.split('=')[1]);
  assert.equal((await request('/auth/callback?code='+tokenHash)).status,400); assert.equal(calls.length,0);
  const r=await request('/auth/callback?code='+tokenHash,{headers:{cookie}});
  assert.equal(r.status,303); assert.match(r.headers.get('set-cookie'),/bagdar=opaque/);
  assert.match(r.headers.get('set-cookie'),/Max-Age=0/);
  assert.equal(calls[0].url,vendor+'/auth/v1/token?grant_type=pkce');
  assert.deepEqual(JSON.parse(calls[0].opts.body),{auth_code:tokenHash,code_verifier:cookie.split('=')[1]});
});
test('reset validates recovery code and changes password server-side without signing in',async()=>{
  reset();
  fetchImpl=(url,opts)=>opts.method==='GET' || opts.method==='PUT' ? json(verified) : grant(url);
  assert.deepEqual(await (await post('/api/account/recover',{email:verified.email})).json(),{ok:true,checkEmail:true});
  assert.match(calls[0].url,/\/recover\?redirect_to=/);
  const p=await form('/auth/reset',{token_hash:tokenHash,password});
  assert.equal(p.headers.get('location'),'/?password=changed');
  assert.deepEqual(JSON.parse(calls[1].opts.body),{token_hash:tokenHash,type:'recovery'});
  assert.equal(calls[3].opts.method,'PUT');
  assert.deepEqual(JSON.parse(calls[3].opts.body),{password});
  assert.deepEqual(starts,[]); assert.deepEqual(revocations,[id]);
});
test('Apple uses the same server-side PKCE flow when explicitly enabled',async()=>{
  reset();
  const apple=await managedAuth(new Request(base+'/auth/apple'),{...env,ENABLE_APPLE:'true'},helpers);
  assert.equal(apple.status,303);
  const link=new URL(apple.headers.get('location'));
  assert.equal(link.searchParams.get('provider'),'apple');
  assert.equal(link.searchParams.get('redirect_to'),base+'/auth/callback');
  assert.equal(calls.length,0);
});
