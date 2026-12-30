require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const portfolioRoutes = require('./routes/portfolio');

const app = express();

app.use(cors({ origin: '*' }));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    name: 'Kgodiso Johannes Lebese ? Portfolio API',
    docs: '/api/docs',
    endpoints: ['/api/health', '/api/profile', '/api/skills', '/api/projects', '/api/experience', '/api/certifications', '/api/awards', '/api/education']
  });
});

app.get('/api/openapi.json', (req, res) => {
  try {
    const specPath = path.join(__dirname, '..', 'openapi.yaml');
    const spec = yaml.load(fs.readFileSync(specPath, 'utf8'));
    res.json(spec);
  } catch (e) {
    res.status(500).json({ error: 'openapi.yaml not found', detail: e.message });
  }
});

app.get('/api/docs/', (req, res) => {
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Portfolio API â€” Swagger</title>
<link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css">
</head>
<body>
<div id="swagger-ui"></div>
<script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
<script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-standalone-preset.js"></script>
<script>
window.onload = () => {
  window.ui = SwaggerUIBundle({
    url: '/api/openapi.json',
    dom_id: '#swagger-ui',
    presets: [SwaggerUIBundle.presets.apis, SwaggerUIStandalonePreset],
    layout: 'StandaloneLayout'
  });
};
</script>
</body>
</html>`;
  res.type('html').send(html);
});

app.use('/api', portfolioRoutes);

if (require.main === module) {
  const PORT = process.env.PORT || 8090;
  app.listen(PORT, () => {
    console.log(`Portfolio API listening on http://localhost:${PORT}`);
  });
}

module.exports = app;



