export default async function handler(req, res) {
  const q = req.query.query || '';
  const key = '4O77iVtK4tq6bhdAUvYY6wKQZjDq3RAnKpF8reYm-fg';
  const url = 'https://api.unsplash.com/search/photos?query=' + encodeURIComponent(q) + '&per_page=12&orientation=squarish&client_id=' + key;
  try {
    const r = await fetch(url);
    const data = await r.json();
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(200).json(data);
  } catch (e) {
    res.status(500).json({ error: 'Search failed' });
  }
}
