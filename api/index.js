try {
  const app = require('./src/server');
  if (typeof app !== 'function') {
    throw new Error('server.js did not export an Express app (got ' + typeof app + ')');
  }
  module.exports = app;
} catch (err) {
  console.error('FATAL: failed to load Express app:', err);
  throw err;
}
