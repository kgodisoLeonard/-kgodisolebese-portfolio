require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const swaggerUi = require('swagger-ui-express');
const portfolioRoutes = require('./routes/portfolio');

const app = express();
const PORT = process.env.PORT || 8090;

app.use(cors({ origin: '*' }));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    name: 'Kgodiso Johannes Lebese — Portfolio API',
    docs: '/docs',
    endpoints: ['/api/health', '/api/profile', '/api/skills', '/api/projects', '/api/experience', '/api/certifications', '/api/awards', '/api/education']
  });
});

try {
  const specPath = path.join(__dirname, '..', 'openapi.yaml');
  const spec = yaml.load(fs.readFileSync(specPath, 'utf8'));
  app.use('/docs', swaggerUi.serve, swaggerUi.setup(spec));
  console.log('Swagger UI mounted at /docs');
} catch (e) {
  console.warn('Swagger UI not loaded:', e.message);
}

app.use('/api', portfolioRoutes);

app.listen(PORT, () => {
  console.log(`Portfolio API listening on http://localhost:${PORT}`);
});
