// API bridge ? shows connection badge when the public Vercel API is reachable
(function(){
  const API = 'https://portfolio-sandy-one-joald0va1t.vercel.app/api';

  async function get(path){
    try {
      const r = await fetch(API + path, { cache: 'no-store' });
      return r.ok ? await r.json() : null;
    } catch(e){ return null; }
  }

  window.addEventListener('DOMContentLoaded', async () => {
    const health = await get('/health');
    if (health && health.status === 'UP') {
      document.querySelectorAll('footer .container').forEach(el => {
        const badge = document.createElement('span');
        badge.textContent = ' ? API connected (Vercel)';
        badge.style.color = '#34d399';
        badge.title = 'Live API: ' + API;
        el.appendChild(badge);
      });
    }
  });
})();
