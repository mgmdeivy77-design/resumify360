// Vista previa de TikTok (oEmbed). Solo acepta enlaces https de tiktok.com.
module.exports = async (req, res) => {
  const u = String(req.query.url || '');
  let h;
  try { h = new URL(u).hostname; } catch { return res.status(400).json({ error: 'url' }); }
  if (!/^https:/i.test(u) || !/^(?:[\w-]+\.)?tiktok\.com$/i.test(h)) return res.status(400).json({ error: 'host' });
  try {
    const r = await fetch('https://www.tiktok.com/oembed?url=' + encodeURIComponent(u));
    if (!r.ok) return res.status(502).json({ error: 'tiktok ' + r.status });
    const j = await r.json();
    res.setHeader('Cache-Control', 's-maxage=86400, stale-while-revalidate');
    res.status(200).json({ title: j.title, author: j.author_name, thumbnail_url: j.thumbnail_url });
  } catch { res.status(502).json({ error: 'fetch' }); }
};
