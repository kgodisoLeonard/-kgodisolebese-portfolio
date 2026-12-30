require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const swaggerUi = require('swagger-ui-express');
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

try {
  const specPath = path.join(__dirname, '..', 'openapi.yaml');
  const spec = yaml.load(fs.readFileSync(specPath, 'utf8'));
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(spec));
} catch (e) {
  console.warn('Swagger UI not loaded:', e.message);
}

app.use('/api', portfolioRoutes);

if (require.main === module) {
  const PORT = process.env.PORT || 8090;
  app.listen(PORT, () => {
    console.log(`Portfolio API listening on http://localhost:${PORT}`);
  });
}

module.exports = app;

