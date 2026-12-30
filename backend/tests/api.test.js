const test = require('node:test');
const assert = require('node:assert');
const http = require('node:http');

function get(path) {
  return new Promise((resolve, reject) => {
    http.get('http://localhost:8090' + path, (r) => {
      let data = '';
      r.on('data', (d) => data += d);
      r.on('end', () => resolve({ status: r.statusCode, body: data }));
    }).on('error', reject);
  });
}

test('GET /api/health returns UP + database connected', async () => {
  const res = await get('/api/health');
  assert.strictEqual(res.status, 200);
  const j = JSON.parse(res.body);
  assert.strictEqual(j.status, 'UP');
  assert.strictEqual(j.service, 'portfolio-api');
  assert.strictEqual(j.database, 'connected');
});

test('GET /api/profile returns Kgodiso Johannes Lebese', async () => {
  const res = await get('/api/profile');
  assert.strictEqual(res.status, 200);
  const j = JSON.parse(res.body);
  assert.strictEqual(j.full_name, 'Kgodiso Johannes Lebese');
  assert.strictEqual(j.email, 'kgodisolebese@gmail.com');
});

test('GET /api/projects returns at least 10 projects with tech arrays', async () => {
  const res = await get('/api/projects');
  assert.strictEqual(res.status, 200);
  const j = JSON.parse(res.body);
  assert.ok(Array.isArray(j) && j.length >= 10);
  assert.ok(Array.isArray(j[0].tech));
});

test('GET /api/certifications returns at least 7 rows', async () => {
  const res = await get('/api/certifications');
  assert.strictEqual(res.status, 200);
  const j = JSON.parse(res.body);
  assert.ok(Array.isArray(j) && j.length >= 7);
});

test('GET /api/education NSC note has corrected matric marks', async () => {
  const res = await get('/api/education');
  assert.strictEqual(res.status, 200);
  const j = JSON.parse(res.body);
  const nsc = j.find(r => r.qualification === 'National Senior Certificate');
  assert.ok(nsc, 'NSC row present');
  assert.match(nsc.note, /Sepedi 69%/);
  assert.match(nsc.note, /Physical Sciences 56%/);
});
