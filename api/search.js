const https = require('https');

module.exports = function handler(req, res) {
  const q = req.query.query || '';
  const key = '4O77iVtK4tq6bhdAUvYY6wKQZjDq3RAnKpF8reYm-fg';
  const path = '/search/photos?query=' + encodeURIComponent(q) + '&per_page=12&orientation=squarish&client_id=' + key;
  const options = {
    hostname: 'api.unsplash.com',
    path: path,
    headers: { 'Accept-Version': 'v1' }
  };
  https.get(options, function(r) {
    let data = '';
    r.on('data', function(c) { data += c; });
    r.on('end', function() {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.status(200).json(JSON.parse(data));
    });
  }).on('error', function(e) {
    res.status(500).json({ error: e.message });
  });
};
