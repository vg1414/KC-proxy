export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', '*');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const path = req.query.path;
  if (!path) {
    return res.status(400).json({ error: 'Missing path' });
  }

  const apiUrl = 'https://api.football-data.org/v4/' + path;

  try {
    const response = await fetch(apiUrl, {
      headers: {
        'X-Auth-Token': process.env.FOOTBALL_API_KEY,
        'User-Agent': 'KrokensCopa/1.0'
      }
    });

    const data = await response.text();
    res.status(response.status).setHeader('Content-Type', 'application/json').send(data);
  } catch (e) {
    res.status(502).json({ error: 'Failed to reach football-data.org: ' + e.message });
  }
}
