import {accountTab} from './account-tabs.js';
export const managedAuth = (() => {
  const OAUTH_COOKIE = '__Host-bagdar-pkce';
  const validHash = (x) => typeof x === 'string' && /^[a-zA-Z0-9_-]{20,512}$/.test(x);
  const emailOf = (x) => typeof x === 'string' && x.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.trim()) ? x.trim().toLowerCase() : '';
  const validPassword = (x) => typeof x === 'string' && x.length >= 8 && new TextEncoder().encode(x).length <= 72;
  const cookie = (value, age = 600) => `${OAUTH_COOKIE}=${value}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=${age}`;
  const b64 = (x) => btoa(String.fromCharCode(...x)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

  function configured(env) {
    try {
      const url = new URL(env.SUPABASE_URL);
      const key = env.SUPABASE_PUBLISHABLE_KEY;
      if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash ||
          typeof key !== 'string' || !/^(sb_publishable_[a-zA-Z0-9_-]+|eyJ[a-zA-Z0-9_.-]+)$/.test(key)) return null;
      // Legacy keys may be JWTs: explicitly reject server/service-role keys.
      if (key.startsWith('eyJ')) {
        const claims = JSON.parse(atob(key.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
        if (claims.role !== 'anon') return null;
      }
      return { url: url.origin, key };
    } catch { return null; }
  }

  function safe(response, clear = false) {
    const headers = new Headers(response.headers);
    headers.set('Cache-Control', 'no-store');
    if (!headers.has('Referrer-Policy')) headers.set('Referrer-Policy', 'no-referrer');
    if (clear) headers.append('Set-Cookie', cookie('', 0));
    return new Response(response.body, {status: response.status, headers});
  }
  const redirect = (where, setCookie) => new Response(null, {
    status: 303,
    headers: {Location: where, 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', ...(setCookie ? {'Set-Cookie': setCookie} : {})}
  });

  async function authFetch(c, endpoint, {method = 'GET', body, access} = {}) {
    try {
      const r = await fetch(c.url + '/auth/v1/' + endpoint, {
        method, redirect: 'manual', signal: AbortSignal.timeout(8000),
        headers: {'apikey': c.key, 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...(access ? {'Authorization': 'Bearer ' + access} : {})},
        ...(body ? {body: JSON.stringify(body)} : {})
      });
      if(r.status>=500||r.status<200||(r.status>=300&&r.status<400)) console.warn('bagdar auth upstream',endpoint.split('?')[0],r.status);
      const data = await r.json();
      return {ok: r.ok, status: r.status, data};
    } catch(e) { console.warn('bagdar auth response unavailable',endpoint.split('?')[0],e?.name||'Error'); return {ok: false, status: 503}; }
  }

  async function verified(c, result) {
    const access = result?.data?.access_token;
    if (!result.ok || typeof access !== 'string' || access.length > 8192) return null;
    const r = await authFetch(c, 'user', {access});
    const u = r.data;
    if (!r.ok || !u || !/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(u.id) || !u.email_confirmed_at || !emailOf(u.email)) return null;
    const value = u.user_metadata?.full_name || u.user_metadata?.name;
    const name = typeof value === 'string' ? value.replace(/[\x00-\x1f\x7f]/g, '').trim().slice(0,100) : '';
    return {access, identity: {id: u.id, email: emailOf(u.email), name: name || emailOf(u.email).split('@')[0].slice(0, 100), emailVerified: true}};
  }

  async function read(req, form = false) {
    const kind = (req.headers.get('content-type') || '').split(';')[0].trim();
    if (kind !== (form ? 'application/x-www-form-urlencoded' : 'application/json')) return {};
    const stream = req.body?.getReader();
    if (!stream) return {};
    const decoded = new TextDecoder();
    let bytes = 0, raw = '';
    try {
      for (;;) {
        const {done, value} = await stream.read();
        if (done) break;
        bytes += value.length;
        if (bytes > 8192) { await stream.cancel(); return {}; }
        raw += decoded.decode(value, {stream: true});
      }
      raw += decoded.decode();
      return form ? Object.fromEntries(new URLSearchParams(raw)) : JSON.parse(raw) || {};
    } catch { return {}; }
    finally { stream.releaseLock(); }
  }

  function emailForm(path, hash, recovery) {
    const title = recovery ? 'Жаңа құпиясөз' : 'Электрондық поштаны растау';
    const html = `<!doctype html><html lang="kk"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="referrer" content="strict-origin"><title>${title}</title><main><h1>${title}</h1><form action="${path}" method="post"><input name="token_hash" type="hidden" value="${hash}">${recovery ? '<label>Жаңа құпиясөз <input name="password" type="password" minlength="8" maxlength="72" autocomplete="new-password" required></label>' : ''} <button type="submit">${recovery ? 'Сақтау' : 'Растау'}</button></form><p><a href="/">Бағдарға оралу</a></p></main></html>`;
    return new Response(html, {headers: {'Content-Type':'text/html; charset=utf-8','Referrer-Policy':'strict-origin','Content-Security-Policy':"default-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'"}});
  }

  return async function managedAuth(req, env, {json, error, start, revoke}) {
    const url = new URL(req.url);
    const path = url.pathname, tab = accountTab(url);
    if (!['/api/account/providers','/api/account/register','/api/account/login','/api/account/recover','/auth/google','/auth/apple','/auth/callback','/auth/confirm','/auth/reset'].includes(path)) return null;
    const isEmailLink = path === '/auth/confirm' || path === '/auth/reset';
    const isApiWrite = path.startsWith('/api/account/') && path !== '/api/account/providers';
    const fail = (message, status, clear) => safe(error(message, status), clear);
    if (!(isApiWrite ? req.method === 'POST' : req.method === 'GET' || isEmailLink && req.method === 'POST'))
      return fail('Бұл сұрау қолдау таппайды.', 405);
    if (req.method === 'POST' && (req.headers.get('origin') !== url.origin || req.headers.get('sec-fetch-site') === 'cross-site'))
      return fail('Бұл сұрауға рұқсат жоқ.', 403);

    const c = configured(env);
    const usable = !!c && url.protocol === 'https:' && (!env.APP_ORIGIN || env.APP_ORIGIN === url.origin);
    const providers = {email: usable, google: usable && env.ENABLE_GOOGLE === 'true', apple: usable && env.ENABLE_APPLE === 'true', demo: tab === '1' && (env.LOCAL_DEMO === true || env.BAGDAR_ALLOW_DEMO === 'true')};
    if (env.BAGDAR_PAUSE_EMAIL_REGISTRATION === 'true') providers.registrationPaused = true;
    if (env.BAGDAR_PAUSE_PASSWORD_RECOVERY === 'true') providers.recoveryPaused = true;
    if (path === '/api/account/providers') return safe(json(providers));
    if (providers.recoveryPaused && ['/api/account/recover','/auth/reset'].includes(path))
      return fail('Құпиясөзді қалпына келтіру әзірге қолжетімді емес.',503);
    if (providers.registrationPaused && ['/api/account/register','/api/account/recover'].includes(path))
      return fail('Растау хаттары әлі бапталуда. Тіркелу әзірге ашық емес.', 503);
    if (!usable) return fail('Кіру қызметі әлі бапталмаған.', 503);

    if (path === '/auth/google' || path === '/auth/apple') {
      const provider = path.split('/').pop();
      if (!providers[provider]) return fail('Бұл кіру тәсілі әлі қосылмаған.', 503);
      const verifier = b64(crypto.getRandomValues(new Uint8Array(48)));
      const challenge = b64(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))));
      const query = new URLSearchParams({provider,redirect_to:url.origin + '/auth/callback',code_challenge:challenge,code_challenge_method:'s256'});
      if(provider === 'google' && tab !== '1') query.set('prompt','select_account');
      // The callback URL remains the exact URL allowlisted by Supabase. The
      // verifier identifies the initiating tab; callback query values do not.
      return redirect(c.url + '/auth/v1/authorize?' + query, cookie(tab === '1' ? verifier : verifier+'.'+tab));
    }

    if (path === '/auth/callback') {
      const code = url.searchParams.get('code');
      const flow = req.headers.get('cookie')?.split(';').map(x=>x.trim()).find(x=>x.startsWith(OAUTH_COOKIE+'='))?.slice(OAUTH_COOKIE.length+1);
      const [verifier, startTab='1', ...rest] = (flow || '').split('.');
      if (!validHash(code) || !validHash(verifier) || !['1','2','3'].includes(startTab) || rest.length) return fail('Кіру сілтемесі жарамсыз. Қайта кіріп көріңіз.', 400);
      const result = await authFetch(c, 'token?grant_type=pkce', {method:'POST',body:{auth_code:code,code_verifier:verifier}});
      const account = await verified(c, result);
      if (!account) return fail('Кіру мүмкін болмады. Қайта кіріп көріңіз.', 401);
      return safe(await start(account.identity,{redirect:true,tab:startTab}), true);
    }

    if (isEmailLink) {
      const recovery = path === '/auth/reset';
      const data = req.method === 'POST' ? await read(req, true) : {};
      const hash = data.token_hash || url.searchParams.get('token_hash');
      // Default Supabase links verify the email before returning here.
      // Never consume browser-fragment bearer tokens; start a normal login.
      if (!hash && !recovery && req.method === 'GET') {
        const page = '<!doctype html><html lang="kk"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Бағдар · Электрондық пошта</title><main><h1>Бағдарға кіру</h1><p>Электрондық пошта расталған болса, тіркелген поштаңыз бен құпиясөзіңізді енгізіңіз.</p><p><a href="/">Кіру бетіне өту</a></p></main></html>';
        return safe(new Response(page,{headers:{'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; base-uri 'none'; frame-ancestors 'none'"}}));
      }
      if (!validHash(hash)) return fail('Сілтеме жарамсыз немесе мерзімі өткен.', 400);
      if (req.method === 'GET') return safe(emailForm(path, hash, recovery));
      if (recovery && !validPassword(data.password)) return fail('Құпиясөз кемінде 8 таңбадан тұруы керек.', 400);
      const result = await authFetch(c, 'verify', {method:'POST',body:{token_hash:hash,type:recovery ? 'recovery' : 'email'}});
      const account = await verified(c,result);
      if (!account) return fail('Сілтеме жарамсыз немесе мерзімі өткен.', 400);
      if (!recovery) return redirect('/?email=confirmed');
      const update = await authFetch(c, 'user', {method:'PUT',access:account.access,body:{password:data.password}});
      if (!update.ok) return fail('Құпиясөзді өзгерту мүмкін болмады. Жаңа сілтеме сұраңыз.', 400);
      // Bagdar sessions are independent from the provider. Revoke them on reset.
      if (typeof revoke === 'function') await revoke(account.identity);
      return redirect('/?password=changed');
    }

    const {email: input, password, name} = await read(req);
    const email = emailOf(input);
    if (!email || path !== '/api/account/recover' && !validPassword(password))
      return fail('Электрондық пошта мен құпиясөзді тексеріңіз.', 400);

    if (path === '/api/account/recover') {
      const result = await authFetch(c, 'recover?redirect_to=' + encodeURIComponent(url.origin + '/auth/reset'), {method:'POST',body:{email}});
      if (result.status >= 500) return fail('Кіру қызметі уақытша қолжетімсіз.', 503);
      return safe(json({ok:true,checkEmail:true}));
    }
    if (path === '/api/account/register') {
      const display = typeof name === 'string' ? name.replace(/[\x00-\x1f\x7f]/g, '').trim().slice(0,100) : '';
      const result = await authFetch(c, 'signup?redirect_to=' + encodeURIComponent(url.origin + '/auth/confirm'), {method:'POST',body:{email,password,data:{full_name:display}}});
      if (result.status >= 500) return fail('Кіру қызметі уақытша қолжетімсіз.', 503);
      if (!result.ok && ![422,429].includes(result.status)) return fail('Тіркелу мүмкін болмады. Қайта көріңіз.', 400);
      return safe(json({ok:true,checkEmail:true}));
    }
    const result = await authFetch(c, 'token?grant_type=password', {method:'POST',body:{email,password}});
    if (result.status >= 500) return fail('Кіру қызметі уақытша қолжетімсіз.', 503);
    const account = await verified(c,result);
    if (!account) return fail('Пошта, құпиясөз немесе растауды тексеріңіз.', 401);
    return safe(await start(account.identity));
  }
})();
