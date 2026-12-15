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
/* Course thumbnails: one illustration per R programme */
const chip = (t, x, y, w) => `<g transform="translate(${x} ${y})"><rect x="0" y="-15" width="${w || t.length*9.6+22}" height="26" rx="13" fill="#10201a" stroke="#4cc163" stroke-width="1.5"/><text x="11" y="3.5" font-family="${/[^\x00-\x7F∂·]/.test(t) ? 'Noto Sans Kannada,sans-serif' : 'ui-monospace,Menlo,Consolas,monospace'}" font-size="15" font-weight="700" fill="#b9f5c6">${t}</text></g>`;
const cart = {

  past: `<rect x="40" y="26" width="160" height="118" rx="6" fill="#fffdf5" stroke="#d9c58a" stroke-width="3"/><rect x="50" y="36" width="140" height="98" rx="3" fill="none" stroke="#d9c58a" stroke-width="1.5"/>
    <rect x="72" y="50" width="96" height="9" rx="3" fill="#0f3b2a"/><rect x="62" y="70" width="116" height="5" rx="2" fill="#9fb7a8"/><rect x="70" y="82" width="100" height="5" rx="2" fill="#9fb7a8"/><rect x="80" y="94" width="80" height="5" rx="2" fill="#9fb7a8"/>
    <path d="M62 122 q12 -10 24 0" stroke="#5b21b6" stroke-width="2" fill="none"/><path d="M154 122 q12 -10 24 0" stroke="#5b21b6" stroke-width="2" fill="none"/>
    <g transform="translate(170 132)"><path d="M-10 8 l-6 30 10 -6 6 10 4 -32z M10 8 l6 30 -10 -6 -6 10 -4 -32z" fill="#c8102e"/><circle r="18" fill="#f4b52a" stroke="#fff" stroke-width="3"/><path d="M-7 0 l5 5 9 -10" stroke="#fff" stroke-width="3" fill="none"/></g>
    <path d="M30 196 H214" stroke="#3d6b55" stroke-width="3"/>${[[50,'2025'],[120,''],[190,'2026']].map(([x,t],i)=>`<circle cx="${x}" cy="196" r="7" fill="${['#4cc163','#4cc163','#f4b52a'][i]}" stroke="#0a2a1d" stroke-width="2"/>`).join('')}
    ${chip('delivered', 20, 228)}`,
  rclimate: `<path d="M30 196 H214 M30 196 V36" stroke="#3d6b55" stroke-width="2"/>
    ${Array.from({length:30},(_,i)=>{const h=40+((i*37)%29)+i*1.4;return `<rect x="${32+i*4.2}" y="${196-h}" width="3.2" height="${h}" fill="#3b82c4" opacity=".75"/>`}).join('')}
    <path d="M32 152 L158 128" stroke="#f4b52a" stroke-width="3"/>
    <path d="M158 128 C 180 120, 196 108, 214 96" stroke="#ff6b6b" stroke-width="3" stroke-dasharray="6 5" fill="none"/>
    <path d="M158 128 C 180 112, 196 92, 214 74 L214 118 C 196 124, 180 130, 158 128Z" fill="#ff6b6b" fill-opacity=".22"/>
    <path d="M158 40 V196" stroke="#eaf4ee" stroke-width="1.5" stroke-dasharray="3 5"/>
    ${chip('rainfall · CMIP6', 20, 226)}`,
  rmarket: `<g transform="translate(26 38)"><ellipse cx="26" cy="20" rx="28" ry="13" fill="#eaf4ee"/><circle cx="16" cy="12" r="11" fill="#eaf4ee"/><circle cx="34" cy="9" r="14" fill="#eaf4ee"/>${[10,24,38].map(x=>`<path d="M${x} 38 l-4 9" stroke="#9cc3da" stroke-width="2.5" stroke-linecap="round"/>`).join('')}</g>
    <path d="M60 116 C 64 150, 74 162, 92 170" stroke="#8fe39f" stroke-width="3" fill="none"/><path d="M86 164 l8 7 -10 2" fill="none" stroke="#8fe39f" stroke-width="3"/>
    <path d="M100 196 q-8 -30 0 -50 q8 20 0 50" fill="#4cc163"/><path d="M118 196 q-8 -36 0 -60 q8 24 0 60" fill="#4cc163"/>
    <path d="M138 156 C 150 140, 160 128, 176 120" stroke="#8fe39f" stroke-width="3" fill="none"/>
    <rect x="160" y="46" width="62" height="70" rx="8" fill="#10201a" stroke="#4cc163" stroke-width="1.5"/>
    <polyline points="168,100 180,86 190,92 202,70 214,62" fill="none" stroke="#f4b52a" stroke-width="3"/>
    <text x="191" y="62" text-anchor="middle" font-family="Manrope,Arial,sans-serif" font-size="13" font-weight="800" fill="#f4b52a">&#8377;</text>
    <path d="M24 196 H220" stroke="#5b3e22" stroke-width="6"/>
    ${chip('weather → price', 20, 226)}`,

  rtraining: `<rect x="30" y="18" width="180" height="112" rx="10" fill="#10201a" stroke="#4cc163" stroke-width="2"/>
    <path d="M74 98 C 42 82, 42 46, 74 28 C 106 46, 106 82, 74 98Z" fill="#2f9e44"/><path d="M74 98 V36 M74 58 L60 48 M74 72 L88 60" stroke="#8fe39f" stroke-width="2" fill="none"/>
    <circle cx="66" cy="66" r="4" fill="#c98a4b"/>
    <path d="M100 63 h18" stroke="#f4b52a" stroke-width="3"/><path d="M114 57 l8 6 -8 6" fill="none" stroke="#f4b52a" stroke-width="3"/>
    ${(()=>{const L=[[3,138],[4,162],[2,188]];const P=L.map(([n,x])=>Array.from({length:n},(_,i)=>[x,63+(i-(n-1)/2)*18]));let e='';for(let k=0;k<2;k++)for(const p of P[k])for(const q of P[k+1])e+=`<path d="M${p[0]} ${p[1]}L${q[0]} ${q[1]}" stroke="#3d6b55" stroke-width="1.2"/>`;return e+P.map((c,k)=>c.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="${k===2?'#ff6b6b':'#c4b5fd'}"/>`).join('')).join('');})()}
    <rect x="44" y="108" width="22" height="7" rx="3" fill="#7e22ce"/><rect x="70" y="108" width="40" height="7" rx="3" fill="#4cc163"/><rect x="114" y="108" width="28" height="7" rx="3" fill="#f4b52a"/><rect x="146" y="108" width="48" height="7" rx="3" fill="#9cc3da"/>
    <path d="M112 130 v12 M100 142 h24" stroke="#3d6b55" stroke-width="3" stroke-linecap="round"/>
    ${[[52,'#7e22ce'],[98,'#c8102e'],[144,'#23883b'],[190,'#b0175d']].map(([x,c])=>`<g transform="translate(${x} 0)"><circle cx="0" cy="170" r="11" fill="${c}"/><path d="M-20 206 c0 -18 9 -26 20 -26 s20 8 20 26z" fill="${c}"/><rect x="-16" y="190" width="32" height="18" rx="3" fill="#cfd8d3"/><rect x="-13" y="193" width="26" height="12" rx="2" fill="#10201a"/><path d="M-9 197 h10 M-9 201 h16" stroke="#4cc163" stroke-width="2"/></g>`).join('')}
    ${chip('Python · 1–3 months', 20, 230)}`,
  rweather: `<path d="M34 196 H214 M34 196 V40" stroke="#3d6b55" stroke-width="2"/>${[1,2,3,4,5,6,7].map(d=>`<path d="M${34+d*25} 196 v5" stroke="#3d6b55" stroke-width="2"/>`).join('')}
    ${[['#9cc3da',112,0],['#4cc163',98,6],['#ff6b6b',126,10],['#f4b52a',72,-4]].map(([c,k,o],i)=>`<path d="${[1,2,3,4,5,6,7].map((d,j)=>`${j?'L':'M'}${34+d*25} ${56+o+Math.pow((d-1)/6,1.5)*k}`).join(' ')}" fill="none" stroke="${c}" stroke-width="${i===3?5:2.5}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
    ${[1,2,3,4,5,6,7].map(d=>`<circle cx="${34+d*25}" cy="${52+Math.pow((d-1)/6,1.5)*72}" r="4" fill="#f4b52a"/>`).join('')}
    <g transform="translate(178 30)"><path d="M0 0 h28 l-4 46 h-20z" fill="none" stroke="#eaf4ee" stroke-width="2.5"/><path d="M4.5 26 h19 l-2 18 h-15z" fill="#3b82c4"/><path d="M14 -16 c-6 8 -6 12 0 14 c6 -2 6 -6 0 -14z" fill="#9cc3da"/></g>
    ${chip('forecast skill', 20, 226)}`,
  rsat: `${[0,1,2].map(i=>`<g transform="translate(${28+i*16} ${30+i*12})"><polygon points="0,22 52,0 104,22 52,44" fill="${['#a6d96a','#66bd63','#1a9850'][i]}" stroke="#0a2a1d" stroke-width="2"/></g>`).join('')}
    <path d="M30 196 H214" stroke="#3d6b55" stroke-width="2"/>
    <path d="M30 186 C 70 186, 84 180, 100 150 S 130 86, 150 86 S 186 150, 214 182" fill="none" stroke="#8fe39f" stroke-width="4"/>
    <path d="M30 186 C 70 186, 84 180, 100 150 S 130 86, 150 86 S 186 150, 214 182 L214 196 L30 196Z" fill="#2f9e44" fill-opacity=".3"/>
    ${[[90,168,'#4cc163'],[150,86,'#f4b52a'],[204,176,'#c98a4b']].map(([x,y,c])=>`<path d="M${x} ${y} V196" stroke="${c}" stroke-width="2" stroke-dasharray="4 4"/><circle cx="${x}" cy="${y}" r="7" fill="${c}" stroke="#0a2a1d" stroke-width="2"/>`).join('')}
    <g transform="translate(192 40) rotate(-18)"><rect x="-9" y="-6" width="18" height="12" rx="2" fill="#eaf4ee"/><rect x="-31" y="-4" width="19" height="8" fill="#3b82c4"/><rect x="12" y="-4" width="19" height="8" fill="#3b82c4"/></g>
    ${chip('crop phenology', 20, 226)}`,
  ranalytics: `<path d="M40 196 H214 M40 196 V30" stroke="#3d6b55" stroke-width="2"/>
    <path d="M44 192 L210 34" stroke="#c4b5fd" stroke-width="2" stroke-dasharray="6 6"/>
    ${[[60,178],[74,170],[88,150],[96,160],[110,138],[122,128],[134,124],[144,104],[156,100],[166,86],[178,82],[190,62],[200,56],[118,144],[150,112]].map(([x,y],i)=>`<circle cx="${x}" cy="${y+((i*37)%17-8)}" r="5" fill="#eaf4ee" fill-opacity=".9"/>`).join('')}
    ${[[0,64],[1,46],[2,30]].map(([i,w])=>`<rect x="52" y="${40+i*14}" width="${w}" height="9" rx="3" fill="${['#f4b52a','#4cc163','#9cc3da'][i]}"/>`).join('')}
    ${chip('yield model', 20, 226)}`,
  riot: `<path d="M0 108 H240" stroke="#4cc163" stroke-width="3"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M${18+i*34} 108 q-7 -26 0 -44 q7 18 0 44" fill="#4cc163"/>`).join('')}
    <rect x="0" y="110" width="240" height="30" fill="#6b4a2a"/><rect x="0" y="140" width="240" height="30" fill="#5b3e22"/><rect x="0" y="170" width="240" height="30" fill="#4a3219"/>
    <rect x="96" y="74" width="8" height="116" rx="3" fill="#cfd8d3"/><rect x="84" y="60" width="32" height="20" rx="4" fill="#eaf4ee"/><circle cx="108" cy="70" r="3.5" fill="#4cc163"/>
    ${[124,154,184].map((y,i)=>`<circle cx="100" cy="${y}" r="7" fill="#f4b52a" stroke="#10201a" stroke-width="2"/><path d="M110 ${y} h${[52,40,30][i]}" stroke="#f4b52a" stroke-width="3" stroke-linecap="round"/>`).join('')}
    ${[1,2].map(r=>`<path d="M${100-r*14} ${54-r*5} a${r*18} ${r*18} 0 0 1 ${r*28} 0" fill="none" stroke="#9cc3da" stroke-width="2.5"/>`).join('')}
    <path d="M196 30 v40 M186 70 h20 M188 36 l8 -6 8 6" stroke="#eaf4ee" stroke-width="2.5" fill="none"/><path d="M120 46 Q 160 20 190 34" stroke="#9cc3da" stroke-width="2" stroke-dasharray="4 4" fill="none"/>
    ${chip('soil sensing', 20, 226)}`,

  training: `<rect x="22" y="30" width="196" height="128" rx="10" fill="#10201a" stroke="#4cc163" stroke-width="2"/>
    ${[['#5b21b6',58,78],['#c8102e',98,78],['#23883b',138,78],['#3b82c4',178,78],['#f4b52a',78,118],['#7e22ce',118,118],['#0f7a8a',158,118]].map(([c,x,y])=>`<path d="M${x} ${y-20}l17 10v20l-17 10l-17-10v-20z" fill="${c}" stroke="#eaf4ee" stroke-width="1.5"/>`).join('')}
    <path d="M100 158 l-14 26 M140 158 l14 26 M80 184h80" stroke="#4cc163" stroke-width="3" stroke-linecap="round"/>
    <g transform="translate(184 26)"><path d="M0 0 l26 10 -26 10 -26 -10z" fill="#f4b52a"/><path d="M-14 6 v12 c8 6 20 6 28 0 v-12" fill="#f4b52a"/><path d="M22 9 v14" stroke="#f4b52a" stroke-width="2"/></g>
    ${chip('import ikrishi', 20, 222)}`,
  research: `${Array.from({length:5},(_,r)=>Array.from({length:6},(_,c)=>`<rect x="${22+c*30}" y="${40+r*30}" width="28" height="28" rx="3" fill="${['#2f6b2c','#3f8f3a','#5aa84a','#7cb35a','#a7c46a','#c9b86a'][(r*2+c*3)%6]}"/>`).join('')).join('')}
    <circle cx="150" cy="104" r="46" fill="#0a2a1d" fill-opacity=".55" stroke="#eaf4ee" stroke-width="6"/>
    <path d="M118 120 l14 -14 12 8 22 -26" stroke="#f4b52a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M184 138 l30 30" stroke="#eaf4ee" stroke-width="12" stroke-linecap="round"/>
    ${chip('applied AI', 20, 222)}`,
  demos: `<rect x="22" y="28" width="196" height="160" rx="10" fill="#eaf4ee"/><rect x="22" y="28" width="196" height="24" rx="10" fill="#c4d9cc"/>
    <circle cx="38" cy="40" r="4.5" fill="#ff6b6b"/><circle cx="52" cy="40" r="4.5" fill="#f4b52a"/><circle cx="66" cy="40" r="4.5" fill="#4cc163"/>
    ${['#3b82c4','#23883b','#f59e0b','#c8102e'].map((c,k)=>`<polyline fill="none" stroke="${c}" stroke-width="3" points="${[0,1,2,3,4,5,6].map(i=>`${38+i*26},${130-Math.sin(i*.9+k*.8)*24-k*5}`).join(' ')}"/>`).join('')}
    ${[0,1,2,3,4,5,6].map(i=>`<rect x="${32+i*26}" y="${178-[8,18,6,26,12,4,16][i]}" width="12" height="${[8,18,6,26,12,4,16][i]}" fill="#3b82c4" opacity=".7"/>`).join('')}
    <circle cx="186" cy="80" r="18" fill="#c8102e"/><path d="M180 70 l15 10 -15 10z" fill="#fff"/>
    ${chip('live demos', 20, 222)}`,
  farmers: `<circle cx="62" cy="58" r="22" fill="#f4b52a"/>${Array.from({length:8},(_,i)=>`<path d="M${62+Math.cos(i*.785)*30} ${58+Math.sin(i*.785)*30} L${62+Math.cos(i*.785)*40} ${58+Math.sin(i*.785)*40}" stroke="#f4b52a" stroke-width="3" stroke-linecap="round"/>`).join('')}
    <g transform="translate(124 44)"><ellipse cx="40" cy="30" rx="44" ry="20" fill="#eaf4ee"/><circle cx="24" cy="20" r="18" fill="#eaf4ee"/><circle cx="52" cy="14" r="22" fill="#eaf4ee"/>${[14,34,54,74].map((x,i)=>`<path class="drop" style="animation-delay:${i*.25}s" d="M${x} 56 l-5 12" stroke="#9cc3da" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>
    <path d="M10 196 C 70 150, 170 150, 232 196 Z" fill="#2f9e44"/>${[0,1,2,3,4].map(i=>`<path d="M${30+i*44} 196 C ${60+i*28} 170, ${90+i*14} 162, 120 158" stroke="#8fe39f" stroke-width="2" fill="none"/>`).join('')}
    <g transform="translate(196 120)"><rect x="-6" y="-30" width="12" height="44" rx="6" fill="#eaf4ee"/><circle cy="18" r="10" fill="#c8102e"/><rect x="-2.5" y="-14" width="5" height="30" fill="#c8102e"/></g>
    ${chip('ಹವಾಮಾನ ಸೂಚನೆ', 20, 222, 132)}`,
  about: `<circle cx="120" cy="104" r="78" fill="none" stroke="#c4b5fd" stroke-width="4"/>
    ${[0,1,2,3,4].map(k=>`<path d="M0 -6 C -19 -17 -21 -43 0 -55 C 21 -43 19 -17 0 -6Z" fill="${['#d7263d','#9d1f74','#6a1fb0','#9d1f74','#d7263d'][k]}" transform="translate(120 104) rotate(${k*72}) scale(1.05)"/>`).join('')}
    <circle cx="120" cy="104" r="10" fill="#fff"/><circle cx="120" cy="104" r="5.5" fill="#d7263d"/>
    <g><animateTransform attributeName="transform" type="rotate" from="0 120 104" to="360 120 104" dur="6s" repeatCount="indefinite"/><circle cx="120" cy="26" r="10" fill="#d7263d" stroke="#fff" stroke-width="3"/></g>
    ${chip('Dharwad · India', 20, 222)}`,
  weather: `${['#9cc3da','#4cc163','#f4b52a','#ff6b6b'].map((c,k)=>`<polyline fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round" points="${[0,1,2,3,4,5,6].map(i=>`${30+i*30},${140-Math.sin(i*.9+k*.7)*30-k*7}`).join(' ')}"/>`).join('')}
    ${[0,1,2,3,4,5,6].map(i=>`<rect x="${23+i*30}" y="${196-[10,26,8,40,18,4,22][i]}" width="14" height="${[10,26,8,40,18,4,22][i]}" rx="2" fill="#3b82c4"/>`).join('')}
    <g transform="translate(150 22)"><ellipse cx="30" cy="22" rx="32" ry="15" fill="#eaf4ee"/><circle cx="18" cy="14" r="13" fill="#eaf4ee"/><circle cx="40" cy="10" r="17" fill="#eaf4ee"/></g>
    ${chip('forecast skill', 20, 222)}`,
  analytics: `<path d="M28 196 H220 M28 196 V36" stroke="#3d6b55" stroke-width="2"/>
    <path d="M30 186 C 80 176, 110 140, 140 120 S 190 66, 214 50 L214 196 L30 196Z" fill="#2f9e44" fill-opacity=".45"/>
    <path d="M30 186 C 80 176, 110 140, 140 120 S 190 66, 214 50" fill="none" stroke="#8fe39f" stroke-width="4"/>
    <path d="M30 192 C 80 186, 110 158, 140 142 S 190 96, 214 84 M30 176 C 80 162, 110 122, 140 98 S 190 40, 214 22" fill="none" stroke="#8fe39f" stroke-width="1.5" stroke-dasharray="5 5"/>
    ${[[50,180],[80,170],[106,150],[128,130],[160,104],[186,80]].map(([x,y])=>`<circle cx="${x}" cy="${y+((x*7)%13-6)}" r="5" fill="#eaf4ee"/>`).join('')}<circle cx="214" cy="50" r="8" fill="#f4b52a"/>
    ${chip('predict()', 20, 222)}`,
  iot: `<path d="M0 190 H240 V244 H0Z" fill="#5b3e22"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M${22+i*32} 190 q-9 -32 0 -54 q9 22 0 54" fill="#4cc163"/>`).join('')}
    <rect x="114" y="84" width="12" height="112" fill="#cfd8d3"/><rect x="94" y="66" width="52" height="30" rx="6" fill="#eaf4ee"/><circle cx="134" cy="81" r="5" fill="#4cc163"/><rect x="102" y="76" width="22" height="10" rx="2" fill="#10201a"/>
    ${[1,2,3].map(r=>`<path d="M${120-r*20} ${58-r*6} a${r*24} ${r*24} 0 0 1 ${r*40} 0" fill="none" stroke="#f4b52a" stroke-width="3.5" opacity="${1-r*.22}"/>`).join('')}
    ${chip('soil_moisture', 20, 222)}`,
  veg: `<path d="M120 192 C 54 160, 50 84, 120 30 C 190 84, 186 160, 120 192Z" fill="url(#vg)"/>
    <defs><linearGradient id="vg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#d7372f"/><stop offset=".5" stop-color="#f4d03f"/><stop offset="1" stop-color="#1a9850"/></linearGradient></defs>
    <path d="M120 192 V44" stroke="#0a2a1d" stroke-width="2.5" opacity=".5"/>
    <g transform="translate(186 70)"><rect x="-26" y="-18" width="52" height="36" rx="8" fill="#10201a" stroke="#4cc163" stroke-width="1.5"/><text x="0" y="6" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" font-weight="700" fill="#b9f5c6">0.72</text></g>
    ${chip('NDVI', 20, 222)}`,
  math: `<path d="M30 200V36M30 200h190" stroke="#3d6b55" stroke-width="2"/>
    <path d="M40 60 C 80 205, 150 205, 210 70" fill="none" stroke="#c4b5fd" stroke-width="5" stroke-linecap="round"/>
    <path d="M70 92 L 168 196" stroke="#f4b52a" stroke-width="3" stroke-dasharray="6 5"/>
    ${[[58,104],[82,146],[104,170],[124,181]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${7-i}" fill="#ff6b6b"/>`).join('')}
    <path d="M124 181 m-6 -4 l6 4 l-6 4" fill="none" stroke="#ff6b6b" stroke-width="2"/>
    <g font-family="Georgia,serif" fill="#eaf4ee"><text x="150" y="58" font-size="34">&#8721;</text><text x="182" y="58" font-size="34" font-style="italic">&#8747;</text></g>
    <g fill="none" stroke="#9fd3ae" stroke-width="2"><path d="M44 40h-6v42h6M96 40h6v42h-6"/></g>
    <g font-family="ui-monospace,monospace" font-size="12" fill="#9fd3ae"><text x="46" y="56">2 -1</text><text x="46" y="74">0  3</text></g>
    ${chip('∂L/∂w', 120, 222)}`,
  ml: `${[[40,52,'#4cc163'],[62,80,'#4cc163'],[48,110,'#4cc163'],[84,58,'#4cc163'],[76,126,'#4cc163'],[56,150,'#4cc163'],[96,98,'#4cc163']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="7" fill="${c}"/>`).join('')}
    ${[[150,60],[176,90],[196,52],[160,130],[200,140],[182,170],[140,176]].map(([x,y])=>`<path d="M${x} ${y-8}l8 14h-16z" fill="#f4b52a"/>`).join('')}
    <path d="M118 30 V118 H222 M118 118 V196" stroke="#c4b5fd" stroke-width="3" stroke-dasharray="7 6" fill="none"/>
    <rect x="18" y="26" width="208" height="176" rx="8" fill="none" stroke="#3d6b55" stroke-width="2"/>
    <g fill="#10201a" stroke="#c4b5fd" stroke-width="2"><circle cx="118" cy="30" r="9"/><circle cx="170" cy="118" r="8"/></g>
    ${chip('model.fit()', 20, 222)}`,
  dl: `${(()=>{const L=[[3,40],[5,95],[5,150],[2,205]];const P=L.map(([n,x])=>Array.from({length:n},(_,i)=>[x,118+(i-(n-1)/2)*34]));let e='';for(let k=0;k<P.length-1;k++)for(const a of P[k])for(const b of P[k+1])e+=`<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="#3d6b55" stroke-width="1.4"/>`;
      const hot=[[P[0][1],P[1][2]],[P[1][2],P[2][1]],[P[2][1],P[3][0]]].map(([a,b])=>`<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="#f4b52a" stroke-width="3"/>`).join('');
      const n=P.map((col,k)=>col.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="${k===0?'#4cc163':k===P.length-1?'#ff6b6b':'#c4b5fd'}" stroke="#0a2a1d" stroke-width="3"/>`).join('')).join('');return e+hot+n;})()}
    ${chip('nn.Linear()', 20, 222)}`,
  cv: `<g opacity=".35" stroke="#3d6b55" stroke-width="1">${Array.from({length:11},(_,i)=>`<path d="M${20+i*20} 20V200M20 ${20+i*18}H220"/>`).join('')}</g>
    <path d="M120 196 C 52 160, 46 82, 120 28 C 194 82, 188 160, 120 196Z" fill="#2f9e44" stroke="#8fe39f" stroke-width="2.5"/>
    <path d="M120 196 V40 M120 90 L90 70 M120 120 L150 96 M120 150 L88 128" stroke="#8fe39f" stroke-width="2" fill="none"/>
    ${[[98,104,9],[144,138,7],[106,150,6],[138,74,5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#8a5a2b" stroke="#f4d03f" stroke-width="2"/>`).join('')}
    <rect x="80" y="86" width="40" height="38" fill="none" stroke="#f4b52a" stroke-width="2.5" stroke-dasharray="5 4"/>
    <rect x="80" y="68" width="62" height="18" rx="3" fill="#f4b52a"/><text x="85" y="81" font-family="ui-monospace,monospace" font-size="11" font-weight="700" fill="#1b1404">rust 0.94</text>
    ${chip('nn.Conv2d()', 20, 222)}`,
  geo: `${Array.from({length:6},(_,r)=>Array.from({length:6},(_,c)=>{const v=['#1a9850','#66bd63','#a6d96a','#d9ef8b','#fee08b','#fdae61'][(r*3+c*5)%6];return `<polygon points="${120+(c-r)*20},${88+(c+r)*11} ${140+(c-r)*20},${99+(c+r)*11} ${120+(c-r)*20},${110+(c+r)*11} ${100+(c-r)*20},${99+(c+r)*11}" fill="${v}" stroke="#0a2a1d" stroke-width="1"/>`}).join('')).join('')}
    <path d="M150 34 L 96 150 M150 34 L 186 150" stroke="#fff" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="5 5"/>
    <g transform="translate(150 34) rotate(-18)"><rect x="-10" y="-7" width="20" height="14" rx="2" fill="#eaf4ee"/><rect x="-36" y="-5" width="22" height="10" fill="#3b82c4"/><rect x="14" y="-5" width="22" height="10" fill="#3b82c4"/></g>
    <path d="M30 60 q20 -14 40 0 t40 0" stroke="#9cc3da" stroke-width="2" fill="none"/><circle cx="46" cy="40" r="10" fill="#f4b52a"/>
    ${chip('rasterio.open()', 20, 222)}`,
  gen: `<rect x="18" y="52" width="58" height="58" rx="6" fill="#1b3a2c"/>${Array.from({length:49},(_,i)=>`<rect x="${22+(i%7)*7.4}" y="${56+Math.floor(i/7)*7.4}" width="6" height="6" rx="1" fill="${['#c4b5fd','#4cc163','#f4b52a','#9fb7a8','#ffffff'][(i*7+3)%5]}" opacity="${0.35+((i*13)%7)/10}"/>`).join('')}
    <rect x="92" y="52" width="58" height="58" rx="6" fill="#1b3a2c"/>${Array.from({length:49},(_,i)=>{const x=i%7,y=Math.floor(i/7),d=Math.hypot(x-3,y-3);return `<rect x="${96+x*7.4}" y="${56+y*7.4}" width="6" height="6" rx="1" fill="${d<2.4?'#4cc163':((i*5)%3?'#9fb7a8':'#c4b5fd')}" opacity="${d<2.4?0.9:0.35}"/>`}).join('')}
    <rect x="166" y="52" width="58" height="58" rx="6" fill="#eaf4ee"/><path d="M195 62 C214 70 216 92 195 102 C174 92 176 70 195 62z" fill="#4cc163"/><path d="M195 64 V100" stroke="#145d27" stroke-width="2"/><circle cx="203" cy="80" r="4" fill="#f4b52a"/>
    <path d="M78 81 h10 m-4 -4 l4 4 -4 4 M152 81 h10 m-4 -4 l4 4 -4 4" stroke="#f4b52a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <text x="47" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#9fb7a8">noise</text><text x="195" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#9fb7a8">sample</text>
    <path d="M30 150 C70 175 110 140 150 160 S210 170 220 150" stroke="#c4b5fd" stroke-width="3" fill="none"/><circle cx="30" cy="150" r="5" fill="#c4b5fd"/><circle cx="220" cy="150" r="5" fill="#4cc163"/>
    ${chip('denoise(x_t, t)', 20, 222)}`,
  genai: `<rect x="128" y="34" width="70" height="88" rx="6" fill="#eaf4ee" transform="rotate(8 163 78)"/><rect x="118" y="40" width="70" height="88" rx="6" fill="#ffffff"/>
    ${[0,1,2,3,4].map(i=>`<rect x="128" y="${54+i*13}" width="${i===2?50:40}" height="5" rx="2" fill="${i===2?'#f4b52a':'#9fb7a8'}"/>`).join('')}
    <path d="M30 60 h76 a10 10 0 0 1 10 10 v26 a10 10 0 0 1 -10 10 h-56 l-14 12 v-12 h-6 a10 10 0 0 1 -10 -10 v-26 a10 10 0 0 1 10 -10z" fill="#c4b5fd"/>
    <path d="M60 128 h120 a10 10 0 0 1 10 10 v30 a10 10 0 0 1 -10 10 h-6 v12 l-14 -12 h-100 a10 10 0 0 1 -10 -10 v-30 a10 10 0 0 1 10 -10z" fill="#4cc163"/>
    ${[0,1].map(i=>`<rect x="40" y="${72+i*12}" width="${i?40:60}" height="5" rx="2" fill="#4c1d95"/>`).join('')}${[0,1,2].map(i=>`<rect x="66" y="${140+i*11}" width="${[100,80,60][i]}" height="5" rx="2" fill="#0a2a1d"/>`).join('')}
    <path d="M168 128 l-8 -8" stroke="#f4b52a" stroke-width="3"/><path d="M196 30 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" fill="#f4b52a"/>
    ${chip('attention(Q,K,V)', 20, 222)}`
};
document.querySelectorAll('[data-cart]').forEach(el => el.innerHTML = `<svg viewBox="0 0 240 244" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${cart[el.dataset.cart] || ''}</svg>`);

document.querySelectorAll('[data-art]').forEach(el => el.innerHTML = `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${art[el.dataset.art]}</svg>`);

const verts = [
  ['training.html','rtraining','AI Training for Agriculture','Faculty development and AI programmes for agricultural institutions.','on','Active'],
  ['research.html#weather','rweather','Weather Advisory','Comparing forecast models to give district and field-level advice.','rs','Research'],
  ['research.html#satellite','rsat','Satellite Imagery','Crop monitoring from Sentinel-2 imagery and vegetation indices.','pl','Planned'],
  ['research.html#analytics','ranalytics','Analytics','Yield, pest and soil models built on weather and satellite data.','pl','Planned'],
  ['research.html#iot','riot','IoT Applications','Field sensors that give our models ground truth.','pl','Planned']
];
const vg = document.getElementById('vgrid'); if (vg) vg.innerHTML = verts.map(v => `<a class="vc" href="${v[0]}"><div class="th"><svg viewBox="0 0 240 244" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${cart[v[1]]}</svg></div><div class="bd"><span class="pill ${v[4]}">${v[5]}</span><h3>${v[2]}</h3><p>${v[3]}</p><span class="go">Explore</span></div></a>`).join('');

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
  ['Field-based weather advisory: model comparison for Karnataka','<span class="pill rs">Research Stage</span>','District-level guidance on forecast reliability'],
  ['District-level crop yield prediction','<span class="pill rs">In Development</span>','Validated yield models'],
  ['Satellite crop monitoring with vegetation indices','<span class="pill pl">Planned</span>','Crop condition maps and demos'],
  ['AI education outcomes in agricultural institutions','<span class="pill on">Ongoing</span>','Programme reports']
];
const ag = document.getElementById('agenda'); if (ag) ag.innerHTML = agenda.map(a => `<tr><td data-l="Theme">${a[0]}</td><td data-l="Status">${a[1]}</td><td data-l="Output">${a[2]}</td></tr>`).join('');

/* Certificate viewer */
const lb = document.getElementById('lb'), lbImg = document.getElementById('lbImg');
if (lb) {
const closeLb = () => lb.classList.remove('open');
document.querySelectorAll('.cert button, .oa-poster').forEach(b => b.addEventListener('click', () => { if (!b.querySelector('img')) return; lbImg.src = b.dataset.full; lbImg.alt = b.querySelector('img').alt; lb.classList.add('open'); document.getElementById('lbClose').focus(); }));
document.getElementById('lbClose').addEventListener('click', closeLb);
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
}


/* Highlight the section in view in the on-page shortcut buttons */
const jl = [...document.querySelectorAll('.jump a[href^="#"]')];
if (jl.length && 'IntersectionObserver' in window) {
  const map = new Map(jl.map(a => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) { jl.forEach(a => a.classList.remove('on')); map.get(e.target.id)?.classList.add('on'); } }); }, { rootMargin: '-40% 0px -55% 0px' });
  map.forEach((a, id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
}
/* Demo pages light up Demos in the menu */
/* Still logo for people who prefer less motion */
if (matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll('svg.ik-mark').forEach(m => m.pauseAnimations());
/* Current page in the menu */
const here = (location.pathname.split('/').pop() || 'index.html').replace(/^$/, 'index.html');
document.querySelectorAll('#nav a').forEach(a => { const h = a.getAttribute('href'); if (h === here || (here.startsWith('demo') && h === 'demos.html') || ((here === 'past-programmes.html' || here.startsWith('course-')) && h === 'training.html' && a.classList.contains('ddp'))) a.setAttribute('aria-current', 'page'); });
/* Old single-page links such as /#weather go to the new pages */
const OLD = {'home': 'index.html', 'training': 'training.html', 'past': 'past-programmes.html', 'research': 'research.html', 'about': 'about.html', 'advisory': 'advisory.html', 'farmers': 'farmers.html', 'roadmap': 'about.html#roadmap', 'contact': 'research.html#collaborate', 'education': 'training.html', 'weather': 'research.html#weather', 'satellite': 'research.html#satellite', 'analytics': 'research.html#analytics', 'iot': 'research.html#iot'};
const hh = location.hash.slice(1);
if ((here === 'index.html') && OLD[hh] && hh !== 'home') location.replace(OLD[hh]);
if (hh === 'home') history.replaceState(null, '', location.pathname);
}

(function(){var r=document.documentElement,b=document.getElementById('thm');
if(!r.dataset.theme)r.dataset.theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
function lab(){if(!b)return;var d=r.dataset.theme==='dark';b.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode');b.setAttribute('aria-pressed',d?'true':'false')}
lab();if(b)b.addEventListener('click',function(){r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('ik_theme',r.dataset.theme)}catch(e){}lab()});})();
