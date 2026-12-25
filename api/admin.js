import { db } from './_db.js';
export default async function handler(req, res) {
  try {
    if (req.method !== 'POST') return res.status(405).end();
    const ip = 'fail:' + String(req.headers['x-forwarded-for'] || '').split(',')[0];
    if (Number(await db('GET', ip)) >= 8) return res.status(429).json({ error: 'Demasiados intentos. Espera 15 minutos.' });
    const pass = process.env.ADMIN_PASSWORD;
    if (!pass || decodeURIComponent(req.headers['x-clave'] || '') !== pass) {
      await db('INCR', ip); await db('EXPIRE', ip, 900);
      return res.status(401).json({ error: 'Contraseña incorrecta' });
    }
    const { site, image } = req.body || {};
    if (image) {
      const id = Date.now().toString(36);
      await db('SET', 'img:' + id, String(image).split(',')[1]);
      return res.json({ url: '/api/data?img=' + id });
    }
    if (site) await db('SET', 'site', JSON.stringify(site));
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: 'No se pudo conectar con la base de datos' }); }
}
