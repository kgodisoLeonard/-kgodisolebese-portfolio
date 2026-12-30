const express = require('express');
const pool = require('../db/pool');

const router = express.Router();

async function safe(query, fallback = []) {
  try {
    const { rows } = await pool.query(query);
    return rows;
  } catch (e) {
    console.error('DB query failed:', e.message);
    return fallback;
  }
}

router.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'UP', service: 'portfolio-api', database: 'connected' });
  } catch (e) {
    res.status(503).json({ status: 'DEGRADED', service: 'portfolio-api', database: 'unreachable' });
  }
});

router.get('/profile', async (req, res) => {
  const rows = await safe('SELECT * FROM profile LIMIT 1');
  res.json(rows[0] || {});
});

router.get('/skills', async (req, res) => {
  const rows = await safe('SELECT category, name FROM skills ORDER BY category, name');
  res.json(rows);
});

router.get('/projects', async (req, res) => {
  const rows = await safe('SELECT id, title, description, tech, year, link, accent FROM projects ORDER BY id');
  res.json(rows);
});

router.get('/experience', async (req, res) => {
  const rows = await safe('SELECT id, role, org, period, details FROM experience ORDER BY id');
  res.json(rows);
});

router.get('/certifications', async (req, res) => {
  const rows = await safe('SELECT id, name, issuer, issued_date, code FROM certifications ORDER BY id');
  res.json(rows);
});

router.get('/awards', async (req, res) => {
  const rows = await safe('SELECT id, title, org, date, tag, note FROM awards ORDER BY id');
  res.json(rows);
});

router.get('/education', async (req, res) => {
  const rows = await safe('SELECT id, qualification, institution, period, note, file FROM education ORDER BY id');
  res.json(rows);
});

module.exports = router;
