require('dotenv').config();
const express = require('express');
const cors = require('cors');
const portfolioRoutes = require('./routes/portfolio');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors({ origin: '*' }));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    name: 'Kgodiso Johannes Lebese — Portfolio API',
    docs: ['/api/health', '/api/profile', '/api/skills', '/api/projects', '/api/experience', '/api/certifications', '/api/awards', '/api/education']
  });
});

app.use('/api', portfolioRoutes);

app.listen(PORT, () => {
  console.log(`Portfolio API listening on http://localhost:${PORT}`);
});
