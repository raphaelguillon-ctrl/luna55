export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const body = req.body || (await new Promise((resolve, reject) => {
      let data = ''; req.on('data', c => data += c); req.on('end', () => resolve(JSON.parse(data||'{}'))); req.on('error', reject);
    }));
    const key = process.env.OPENAI_KEY;
    if (!key) return res.status(500).json({ error: 'OPENAI_KEY not configured on server' });
    const fetchResp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...body, stream: false })
    });
    const text = await fetchResp.text();
    res.status(fetchResp.status).send(text);
  } catch (e) {
    res.status(500).json({ error: String(e.message || e) });
  }
}
