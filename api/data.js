import { db } from './_db.js';
export default async function handler(req, res) {
  try {
    if (req.method !== 'GET') return res.status(405).end();
    if (req.query.img) {
      const b = await db('GET', 'img:' + req.query.img);
      if (!b) return res.status(404).end();
      res.setHeader('Content-Type', 'image/jpeg');
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      return res.send(Buffer.from(b, 'base64'));
    }
    res.setHeader('Cache-Control', 'no-store');
    res.json(JSON.parse((await db('GET', 'site')) || '{}'));
  } catch (e) { res.status(500).json({ error: 'No se pudo conectar con la base de datos' }); }
}
