const WA = '8801750805068';
const items = [
  {n:'Contrast Collar Corduroy Shirt', s:'Maroon · White Collar', c:'shirt', img:'b20', dots:['#8a1d3b','#1f2a44','#5f6a7a'], tag:'NEW'},
  {n:'Corduroy Shirt — Brown Collar', s:'Off-White · Embroidered', c:'shirt', img:'b11', dots:['#e9e6dd','#6b4a2e'], tag:'TRENDING', g:1},
  {n:'Corduroy Shirt — Navy', s:'Navy Blue · White Collar', c:'shirt', img:'b21', dots:['#1f2a44','#f2f2f2']},
  {n:'Premium Oxford Shirt', s:'White · Full Sleeve', c:'shirt', img:'a30', dots:['#f5f5f5','#111','#6b5847']},
  {n:'Premium Oxford Shirt', s:'Black · Full Sleeve', c:'shirt', img:'a31', dots:['#111','#f5f5f5']},
  {n:'Striped Shirt', s:'Chocolate Brown', c:'shirt', img:'a32', dots:['#6b5847','#1f2a44','#7a1f3a']},
  {n:'Denim Patch Shirt', s:'White · Denim Patchwork', c:'shirt', img:'b00', dots:['#f3f3f0','#3f6aa8'], tag:'NEW'},
  {n:'Denim Patch Shirt', s:'Black · Denim Patchwork', c:'shirt', img:'c32', dots:['#222','#9db7d8']},
  {n:'Soft Knit Sweater', s:'Red · V-Notch Neck', c:'knit', img:'c22', dots:['#d0213a','#1f2a44','#f2f2f2'], tag:'HOT', g:1},
  {n:'Soft Knit Sweater', s:'Navy Blue', c:'knit', img:'b40', dots:['#1d2236','#7a7d85']},
  {n:'Soft Knit Sweater', s:'Grey', c:'knit', img:'b42', dots:['#6f7177','#111']},
  {n:'Soft Knit Sweater', s:'Off-White', c:'knit', img:'c01', dots:['#f0efea','#111']},
  {n:'Full Sleeve Tee', s:'Maroon · V-Notch', c:'knit', img:'a11', dots:['#8a1a2c','#b9b3aa','#f5f5f5'], tag:'NEW'},
  {n:'Full Sleeve Tee', s:'Beige Grey', c:'knit', img:'a10', dots:['#b9b3aa','#111']},
  {n:'Full Sleeve Tee', s:'Black', c:'knit', img:'a21', dots:['#111','#efe9df']},
  {n:'Wide Leg Trouser', s:'Off-White · Elastic Waist', c:'pant', img:'a00', dots:['#f1efe4','#c8b99a','#5a4a40','#111'], tag:'NEW'},
  {n:'Baggy Jeans', s:'Light Blue Wash', c:'pant', img:'a01', dots:['#a9c3dd']},
  {n:'Baggy Jeans', s:'Black Wash', c:'pant', img:'a02', dots:['#2c2c2e'], tag:'BEST', g:1}
];
const grid = document.getElementById('grid');
function render(c){
  grid.innerHTML = items.filter(i => c==='all' || i.c===c).map(i => {
    const msg = encodeURIComponent(`Hi Amar Fashion, I want to order "${i.n} (${i.s})". Please share the price and available sizes.`);
    return `<div class="p">
      <div class="im">${i.tag?`<span class="tag ${i.g?'g':''}">${i.tag}</span>`:''}<img src="img/${i.img}.jpg" alt="${i.n}" loading="lazy"></div>
      <h4>${i.n}</h4><div class="sub">${i.s}</div>
      <div class="row"><div class="dots">${i.dots.map(d=>`<i style="background:${d}"></i>`).join('')}</div>
      <a class="buy" href="https://wa.me/${WA}?text=${msg}" target="_blank" rel="noopener">Order Now</a></div>
    </div>`;
  }).join('');
}
render('all');
function setFilter(c){
  document.querySelectorAll('.filters button').forEach(x => x.classList.toggle('on', x.dataset.c===c));
  render(c);
}
document.querySelectorAll('.filters button').forEach(b => b.onclick = () => setFilter(b.dataset.c));
document.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', () => setFilter(a.dataset.go)));

const w = ['ORDER ONLINE','<em>✦</em>','HOME DELIVERY ALL OVER BANGLADESH','<em>✦</em>','ORIGINAL PRODUCTS','<em>✦</em>','AFTER SALE SERVICE','<em>✦</em>','PREMIUM MEN\'S WEAR','<em>✦</em>'];
const L = w.map(x => `<span>${x}</span>`).join('');
document.getElementById('tk').innerHTML = L + L;

const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); } }), {threshold:.12});
document.querySelectorAll('.rv').forEach(el => io.observe(el));
