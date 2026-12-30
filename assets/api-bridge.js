(function(){
  const API = (location.hostname === 'localhost' || location.hostname === '127.0.0.1')
    ? 'http://localhost:8090/api'
    : null;
  if (!API) return;

  async function get(path){ try { const r = await fetch(API + path); return r.ok ? await r.json() : null; } catch(e){ return null; } }

  window.addEventListener('DOMContentLoaded', async () => {
    const health = await get('/health');
    if (health && health.status === 'UP') {
      document.querySelectorAll('footer .container').forEach(el => {
        const badge = document.createElement('span');
        badge.textContent = ' · API connected (8090)';
        badge.style.color = '#34d399';
        el.appendChild(badge);
      });
    }
  });
})();
