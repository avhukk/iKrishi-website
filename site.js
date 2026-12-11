{

const NS = 'http://www.w3.org/2000/svg';
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;

/* Hero: patchwork fields */
const f = document.getElementById('fields');
const greens = ['#2f6b2c','#3f8f3a','#5aa84a','#7cb35a','#a7c46a','#c9b86a','#b8925a','#8a6a3e'];
const ndvi = ['#1a9850','#66bd63','#a6d96a','#d9ef8b','#fee08b','#fdae61','#d7372f'];
if (f) {
let base = '', swath = '';
const cw = 92, ch = 70;
for (let r = 0; r < 7; r++) for (let c = 0; c < 15; c++) {
  const x = c * cw - 40 + (r % 2) * 30, y = r * ch - 20, j = () => (rnd() - .5) * 22;
  const pts = [[x+j(),y+j()],[x+cw+j(),y+j()],[x+cw+j(),y+ch+j()],[x+j(),y+ch+j()]].map(p => p.join(',')).join(' ');
  const g = greens[Math.floor(rnd() * greens.length)], n = ndvi[Math.floor(rnd() * rnd() * ndvi.length)];
  base += `<polygon points="${pts}" fill="${g}" stroke="#1f3d22" stroke-width="2"/>`;
  if (r % 3 === 1) base += `<path d="M${x+10} ${y+ch/2} h${cw-20}" stroke="#ffffff" stroke-opacity=".08" stroke-width="10"/>`;
  swath += `<polygon points="${pts}" fill="${n}" stroke="#123" stroke-opacity=".5" stroke-width="2"/>`;
}
f.innerHTML = `<defs>
<clipPath id="sw"><polygon points="-40,92 40,92 150,420 -150,420"><animateTransform attributeName="transform" type="translate" from="-260 0" to="1460 0" dur="14s" repeatCount="indefinite"/></polygon></clipPath>
<clipPath id="trail"><rect x="-260" y="0" height="420" width="0"><animate attributeName="width" from="0" to="1720" dur="14s" repeatCount="indefinite"/></rect></clipPath>
<linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f3b2a" stop-opacity=".55"/><stop offset=".35" stop-color="#0f3b2a" stop-opacity="0"/></linearGradient>
<linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient>
<radialGradient id="halo"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="panel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd76a"/><stop offset="1" stop-color="#e09a12"/></linearGradient></defs>
<rect width="1200" height="420" fill="#2a4d2a"/>${base}
<path d="M-20 300 C 200 250, 380 340, 640 280 S 1000 230, 1220 270" fill="none" stroke="#6b8fa8" stroke-width="14" stroke-linecap="round"/>
<path d="M-20 300 C 200 250, 380 340, 640 280 S 1000 230, 1220 270" fill="none" stroke="#9cc3da" stroke-width="5"/>
<g clip-path="url(#trail)"><animate attributeName="opacity" values=".5;.5;0;0" keyTimes="0;.86;.95;1" dur="14s" repeatCount="indefinite"/>${swath}</g>
<g clip-path="url(#sw)">${swath}</g>
<rect width="1200" height="420" fill="url(#haze)"/>
<path d="M0 74 H1200" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-dasharray="3 10"/>
<g transform="translate(905 175)"><circle r="20" fill="none" stroke="#f4b52a" stroke-width="3"><animate attributeName="r" values="12;58" dur="2.4s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="2.4s" repeatCount="indefinite"/></circle><circle r="26" fill="#f4b52a" opacity=".3"/><circle r="10" fill="#f4b52a" stroke="#fff" stroke-width="3"/>
<g transform="translate(-30 -92)">${[8,24,40,54].map((x,i)=>`<path class="drop" style="animation-delay:${i*.27}s" d="M${x} 48 l-5 12" stroke="#9cc3da" stroke-width="3" stroke-linecap="round"/>`).join('')}<ellipse cx="30" cy="28" rx="34" ry="16" fill="#fff" opacity=".95"/><circle cx="18" cy="20" r="14" fill="#fff"/><circle cx="38" cy="16" r="18" fill="#fff"/></g></g>
<g><animateTransform attributeName="transform" type="translate" from="-260 0" to="1460 0" dur="14s" repeatCount="indefinite"/>
<polygon points="-40,92 40,92 150,420 -150,420" fill="url(#beam)"/>
<path d="M-40 92 L-150 420 M40 92 L150 420" stroke="#fff" stroke-opacity=".85" stroke-width="2" stroke-dasharray="7 7"/>
<circle cx="0" cy="74" r="64" fill="url(#halo)"/>
<g transform="translate(0 74) scale(2)">
<rect x="-58" y="-7" width="40" height="14" rx="1.5" fill="url(#panel)" stroke="#7a4b00" stroke-width="1"/><path d="M-48 -7v14M-38 -7v14M-28 -7v14" stroke="#7a4b00" stroke-width=".8"/>
<rect x="18" y="-7" width="40" height="14" rx="1.5" fill="url(#panel)" stroke="#7a4b00" stroke-width="1"/><path d="M28 -7v14M38 -7v14M48 -7v14" stroke="#7a4b00" stroke-width=".8"/>
<path d="M-18 0h4M14 0h4" stroke="#e8eef2" stroke-width="2.5"/>
<rect x="-14" y="-11" width="28" height="22" rx="4" fill="#f4f7fa" stroke="#9aa7b1" stroke-width="1.2"/><rect x="-14" y="-11" width="28" height="7" rx="3" fill="#ffffff"/>
<circle cx="0" cy="13" r="4" fill="#1f2a33" stroke="#9aa7b1"/><circle cx="0" cy="13" r="1.6" fill="#5fd3ff"/>
</g></g>`;
if (matchMedia('(prefers-reduced-motion: reduce)').matches) { f.pauseAnimations(); f.setCurrentTime(7); }

}
/* Vertical card thumbnails and page art */
const art = {
  edu: `<rect width="400" height="200" fill="#0a2a1d"/><rect x="70" y="40" width="260" height="120" rx="8" fill="#123d2b" stroke="#2f7a48" stroke-width="3"/>${[0,1,2,3,4,5].map(i=>`<rect x="${100+i*36}" y="${135-[20,34,28,48,58,72][i]}" width="22" height="${[20,34,28,48,58,72][i]}" rx="3" fill="${i==5?'#f4b52a':'#4cc163'}"/>`).join('')}<path d="M95 135h220" stroke="#8fe39f" stroke-width="2"/><rect x="150" y="160" width="100" height="12" rx="3" fill="#2f7a48"/>`,
  wx: `<rect width="400" height="200" fill="#0a2a1d"/>${['#9cc3da','#4cc163','#f4b52a','#e98a5f'].map((c,k)=>`<polyline fill="none" stroke="${c}" stroke-width="3" points="${[0,1,2,3,4,5,6].map(i=>`${50+i*50},${130-Math.sin(i*.9+k*.7)*28-k*6}`).join(' ')}"/>`).join('')}${[0,1,2,3,4,5,6].map(i=>`<rect x="${42+i*50}" y="${170-[10,26,8,40,18,4,22][i]}" width="16" height="${[10,26,8,40,18,4,22][i]}" fill="#3e6d86"/>`).join('')}<g transform="translate(300 30)"><ellipse cx="30" cy="22" rx="30" ry="13" fill="#fff"/><circle cx="20" cy="15" r="12" fill="#fff"/><circle cx="38" cy="12" r="15" fill="#fff"/></g>`,
  sat: `<rect width="400" height="200" fill="#1f3d22"/>${[...Array(40)].map((_,i)=>`<rect x="${(i%10)*42-6}" y="${Math.floor(i/10)*52-4}" width="40" height="50" fill="${ndvi[(i*7+3)%7]}" opacity=".85"/>`).join('')}<g transform="translate(300 40) rotate(-20)"><rect x="-12" y="-8" width="24" height="16" rx="3" fill="#fff"/><rect x="-50" y="-5" width="34" height="10" fill="#2c5d8a"/><rect x="16" y="-5" width="34" height="10" fill="#2c5d8a"/></g>`,
  an: `<rect width="400" height="200" fill="#0a2a1d"/><path d="M40 160 C 120 150, 160 110, 220 100 S 320 50, 360 40 L360 170 L40 170Z" fill="#2f7a48"/><path d="M40 160 C 120 150, 160 110, 220 100 S 320 50, 360 40" fill="none" stroke="#8fe39f" stroke-width="4"/><circle cx="360" cy="40" r="8" fill="#f4b52a"/>${[60,120,180,240,300].map(x=>`<circle cx="${x}" cy="${150-(x-40)*.33+((x*7)%23-11)}" r="5" fill="#fff" opacity=".8"/>`).join('')}`,
  iot: `<rect width="400" height="200" fill="#0a2a1d"/><rect y="150" width="400" height="50" fill="#5b3e22"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${30+i*48} 150 q-8 -30 0 -50 q8 20 0 50" fill="#4cc163"/>`).join('')}<rect x="190" y="70" width="10" height="110" fill="#cfd8d3"/><rect x="172" y="58" width="46" height="26" rx="5" fill="#fff"/><circle cx="208" cy="71" r="4" fill="#4cc163"/>${[1,2,3].map(r=>`<path d="M${195-r*18} ${50-r*4} a${r*20} ${r*20} 0 0 1 ${r*36} 0" fill="none" stroke="#f4b52a" stroke-width="3" opacity="${1-r*.25}"/>`).join('')}`,
  res: `<rect width="400" height="200" fill="#0a2a1d"/>${[0,1,2].map(i=>`<g transform="translate(${90+i*80} ${30+i*10})"><rect width="120" height="150" rx="6" fill="${['#123d2b','#18513a','#eaf4ee'][i]}" stroke="#2f7a48" stroke-width="2"/>${[0,1,2,3,4,5].map(l=>`<rect x="14" y="${22+l*18}" width="${l==0?70:92-(l%3)*14}" height="${l==0?10:6}" rx="2" fill="${i==2?(l==0?'#0f3b2a':'#7a9a88'):'#2f7a48'}"/>`).join('')}</g>`).join('')}`
};
document.querySelectorAll('[data-art]').forEach(el => el.innerHTML = `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${art[el.dataset.art]}</svg>`);

const verts = [
  ['training.html','edu','AI Training for Agriculture','Faculty development and AI programmes for agricultural institutions.','on','Active'],
  ['research.html#weather','wx','Weather Advisory','Comparing forecast models to give district and field-level advice.','rs','Research'],
  ['research.html#satellite','sat','Satellite Imagery','Crop monitoring from Sentinel-2 imagery and vegetation indices.','pl','Planned'],
  ['research.html#analytics','an','Analytics','Yield, pest and soil models built on weather and satellite data.','pl','Planned'],
  ['research.html#iot','iot','IoT Applications','Field sensors that give our models ground truth.','pl','Planned']
];
const vg = document.getElementById('vgrid'); if (vg) vg.innerHTML = verts.map(v => `<a class="vc" href="${v[0]}"><div class="th"><svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${art[v[1]]}</svg></div><div class="bd"><span class="pill ${v[4]}">${v[5]}</span><h3>${v[2]}</h3><p>${v[3]}</p><span class="go">Explore</span></div></a>`).join('');

const topics = [
  ['Machine learning for agricultural and life sciences','Faculty, postgraduates','3 to 5 days'],
  ['Calculus and linear algebra for ML','Faculty, students','2 to 3 days'],
  ['Mathematical rigour for data science','Faculty, researchers','2 to 3 days'],
  ['Deep learning with images and signals','Faculty, postgraduates','3 to 5 days'],
  ['Satellite imagery and vegetation indices','Faculty, KVK staff','1 to 3 days'],
  ['Generative AI for teaching and research','Faculty','1 to 2 days']
];
const tp = document.getElementById('topics'); if (tp) tp.innerHTML = topics.map(t => `<tr><td data-l="Topic">${t[0]}</td><td data-l="Who It Suits">${t[1]}</td><td data-l="Length" style="white-space:nowrap">${t[2]}</td></tr>`).join('');

const agenda = [
  ['Field-based weather advisory: model comparison for Karnataka','<span class="pill rs">Research Stage</span>','Journal paper, open method'],
  ['District-level crop yield prediction','<span class="pill rs">In Development</span>','Published after validation'],
  ['Satellite crop monitoring with vegetation indices','<span class="pill pl">Planned</span>','Demo and paper'],
  ['AI education outcomes in agricultural institutions','<span class="pill on">Ongoing</span>','Programme reports']
];
const ag = document.getElementById('agenda'); if (ag) ag.innerHTML = agenda.map(a => `<tr><td data-l="Theme">${a[0]}</td><td data-l="Status">${a[1]}</td><td data-l="Output">${a[2]}</td></tr>`).join('');

/* Certificate viewer */
const lb = document.getElementById('lb'), lbImg = document.getElementById('lbImg');
if (lb) {
const closeLb = () => lb.classList.remove('open');
document.querySelectorAll('.cert button').forEach(b => b.addEventListener('click', () => { if (!b.querySelector('img')) return; lbImg.src = b.dataset.full; lbImg.alt = b.querySelector('img').alt; lb.classList.add('open'); document.getElementById('lbClose').focus(); }));
document.getElementById('lbClose').addEventListener('click', closeLb);
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
}


/* Demo pages light up Demos in the menu */
/* Still logo for people who prefer less motion */
if (matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll('svg.ik-mark').forEach(m => m.pauseAnimations());
/* Current page in the menu */
const here = (location.pathname.split('/').pop() || 'index.html').replace(/^$/, 'index.html');
document.querySelectorAll('#nav a').forEach(a => { const h = a.getAttribute('href'); if (h === here || (here.startsWith('demo') && h === 'demos.html')) a.setAttribute('aria-current', 'page'); });
/* Old single-page links such as /#weather go to the new pages */
const OLD = {'home': 'index.html', 'training': 'training.html', 'research': 'research.html', 'about': 'about.html', 'farmers': 'farmers.html', 'roadmap': 'about.html#roadmap', 'contact': 'about.html#contact', 'education': 'training.html', 'weather': 'research.html#weather', 'satellite': 'research.html#satellite', 'analytics': 'research.html#analytics', 'iot': 'research.html#iot'};
const hh = location.hash.slice(1);
if ((here === 'index.html') && OLD[hh] && hh !== 'home') location.replace(OLD[hh]);
if (hh === 'home') history.replaceState(null, '', location.pathname);
}
