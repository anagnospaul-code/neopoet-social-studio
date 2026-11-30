const https = require('https');

module.exports = function handler(req, res) {
  const q = (req.query && req.query.query) ? req.query.query : '';
  const key = '4O77iVtK4tq6bhdAUvYY6wKQZjDq3RAnKpF8reYm-fg';
  const path = '/search/photos?query=' + encodeURIComponent(q) + '&per_page=12&orientation=squarish&client_id=' + key;
  https.get({ hostname: 'api.unsplash.com', path: path, headers: { 'Accept-Version': 'v1' } }, function(r) {
    let data = '';
    r.on('data', function(c) { data += c; });
    r.on('end', function() {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Content-Type', 'application/json');
      res.statusCode = 200;
      res.end(data);
    });
  }).on('error', function(e) {
    res.statusCode = 500;
    res.end(JSON.stringify({ error: e.message }));
  });
};
