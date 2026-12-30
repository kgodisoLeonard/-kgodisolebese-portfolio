(function(){
  const bg = document.createElement('div');
  bg.className = 'math-bg';
  bg.setAttribute('aria-hidden','true');
  document.body.prepend(bg);

  for (let i = 0; i < 70; i++) {
    const s = document.createElement('span');
    s.className = 'star';
    s.style.left = Math.random()*100 + '%';
    s.style.top = Math.random()*100 + '%';
    const sz = Math.random()*2.2 + 0.6;
    s.style.width = sz + 'px';
    s.style.height = sz + 'px';
    s.style.animationDelay = (Math.random()*4) + 's';
    s.style.animationDuration = (2.5 + Math.random()*3) + 's';
    bg.appendChild(s);
  }

  const chars = ['∑','∫','π','√','∞','θ','λ','Δ','x²','y²','a²+b²=c²','∂','≈','≠','≤','≥','1','7','3','9','e','i','f(x)','sin','cos'];
  for (let i = 0; i < 22; i++) {
    const g = document.createElement('span');
    g.className = 'glyph';
    g.textContent = chars[Math.floor(Math.random()*chars.length)];
    g.style.left = Math.random()*94 + '%';
    g.style.top = Math.random()*94 + '%';
    g.style.fontSize = (14 + Math.random()*26) + 'px';
    g.style.animationDelay = (Math.random()*8) + 's';
    g.style.animationDuration = (14 + Math.random()*16) + 's';
    bg.appendChild(g);
  }

  for (let i = 0; i < 12; i++) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS,'svg');
    const size = 30 + Math.random()*70;
    svg.setAttribute('class','tri');
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);
    svg.setAttribute('viewBox','0 0 100 100');
    svg.style.left = Math.random()*92 + '%';
    svg.style.top = Math.random()*92 + '%';
    svg.style.animationDelay = (Math.random()*10) + 's';
    svg.style.animationDuration = (20 + Math.random()*20) + 's';
    const poly = document.createElementNS(svgNS,'polygon');
    poly.setAttribute('points','50,8 92,86 8,86');
    poly.setAttribute('fill','none');
    poly.setAttribute('stroke','rgba(244,185,66,0.35)');
    poly.setAttribute('stroke-width','2');
    svg.appendChild(poly);
    bg.appendChild(svg);
  }

  const planet = document.createElement('div');
  planet.className = 'planet';
  planet.innerHTML = `
    <svg viewBox="0 0 200 200" width="100%" height="100%">
      <defs><radialGradient id="jup" cx="35%" cy="35%" r="75%">
        <stop offset="0%" stop-color="#fde2b0"/>
        <stop offset="55%" stop-color="#d98b4a"/>
        <stop offset="100%" stop-color="#8b4a24"/>
      </radialGradient></defs>
      <ellipse cx="100" cy="100" rx="78" ry="20" fill="none" stroke="rgba(129,140,248,0.55)" stroke-width="3" transform="rotate(-18 100 100)"/>
      <circle cx="100" cy="100" r="42" fill="url(#jup)"/>
      <path d="M62 92 Q100 78 138 92" stroke="rgba(255,255,255,0.25)" stroke-width="3" fill="none"/>
      <path d="M68 108 Q100 96 132 108" stroke="rgba(139,74,36,0.35)" stroke-width="2" fill="none"/>
    </svg>`;
  bg.appendChild(planet);
})();

async function api(path){
  try {
    const r = await fetch('http://localhost:8080/api' + path, {cache:'no-store'});
    if (!r.ok) throw new Error(r.status);
    return await r.json();
  } catch(e){ return null; }
}
window.portfolioApi = api;

// Lightbox for .proj-gallery images
(function(){
  function ensure() {
    if (document.querySelector('.lightbox')) return;
    const box = document.createElement('div');
    box.className = 'lightbox';
    box.innerHTML = '<img alt="">';
    document.body.appendChild(box);
    box.addEventListener('click', () => box.classList.remove('open'));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') box.classList.remove('open'); });
  }
  window.addEventListener('DOMContentLoaded', () => {
    ensure();
    document.querySelectorAll('.proj-gallery img').forEach(img => {
      img.addEventListener('click', () => {
        const box = document.querySelector('.lightbox');
        box.querySelector('img').src = img.src;
        box.classList.add('open');
      });
    });
  });
})();
