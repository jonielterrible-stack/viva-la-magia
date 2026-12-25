import { get, put } from '@vercel/blob';
const fails = new Map();
const path = k => 'db/' + k.replace(':', '_');
export async function db(cmd, key, val) {
  if (key.startsWith('fail:')) {
    const f = fails.get(key);
    const n = f && f.t > Date.now() ? f.n : 0;
    if (cmd === 'INCR') fails.set(key, { n: n + 1, t: Date.now() + 900000 });
    return n;
  }
  if (cmd === 'SET') return put(path(key), val, { access: 'private', addRandomSuffix: false, allowOverwrite: true, contentType: 'text/plain' });
  const r = await get(path(key), { access: 'private', useCache: false });
  return r && r.stream ? new Response(r.stream).text() : null;
}
