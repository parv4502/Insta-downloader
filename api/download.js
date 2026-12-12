export default async function handler(req, res) {
  const { url } = req.query;
  if (!url) return res.status(400).json({ error: 'URL missing' });

  const host = process.env.RAPIDAPI_HOST;
  const apiKey = process.env.RAPIDAPI_KEY;

  try {
    const response = await fetch(`https://${host}/get-info-rapidapi?url=${encodeURIComponent(url)}`, {
      method: 'GET',
      headers: {
        'x-rapidapi-host': host,
        'x-rapidapi-key': apiKey
      }
    });
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: 'API request failed' });
  }
}
