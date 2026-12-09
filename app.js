const WA = '8801750805068';
const items = [
  {n:'Contrast collar corduroy shirt', s:'Maroon with white collar', c:'shirt', img:'b20'},
  {n:'Corduroy shirt, brown collar', s:'Off-white, embroidered', c:'shirt', img:'b11'},
  {n:'Corduroy shirt', s:'Navy with white collar', c:'shirt', img:'b21'},
  {n:'Oxford shirt', s:'White, full sleeve', c:'shirt', img:'a30'},
  {n:'Oxford shirt', s:'Black, full sleeve', c:'shirt', img:'a31'},
  {n:'Striped shirt', s:'Chocolate brown', c:'shirt', img:'a32'},
  {n:'Denim patch shirt', s:'White with denim patchwork', c:'shirt', img:'b00'},
  {n:'Denim patch shirt', s:'Black with denim patchwork', c:'shirt', img:'c32'},
  {n:'Knit sweater', s:'Red, notch neck', c:'knit', img:'c22'},
  {n:'Knit sweater', s:'Navy', c:'knit', img:'b40'},
  {n:'Knit sweater', s:'Grey', c:'knit', img:'b42'},
  {n:'Knit sweater', s:'Off-white', c:'knit', img:'c01'},
  {n:'Full sleeve tee', s:'Maroon, notch neck', c:'knit', img:'a11'},
  {n:'Full sleeve tee', s:'Stone grey', c:'knit', img:'a10'},
  {n:'Full sleeve tee', s:'Black', c:'knit', img:'a21'},
  {n:'Wide leg trouser', s:'Off-white, elastic waist', c:'pant', img:'a00'},
  {n:'Baggy jeans', s:'Light blue wash', c:'pant', img:'a01'},
  {n:'Baggy jeans', s:'Black wash', c:'pant', img:'a02'}
];
const icon = '<svg class="i" viewBox="0 0 24 24"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/></svg>';
const grid = document.getElementById('grid');
function render(c){
  grid.innerHTML = items.filter(i => c === 'all' || i.c === c).map(i => {
    const msg = encodeURIComponent(`Hi Amar Fashion, I'd like to order the ${i.n} (${i.s}). Could you share the price and available sizes?`);
    return `<div class="p">
      <div class="im"><img src="img/${i.img}.jpg" alt="${i.n}, ${i.s}" loading="lazy"></div>
      <h4>${i.n}</h4><div class="sub">${i.s}</div>
      <a class="buy" href="https://wa.me/${WA}?text=${msg}" target="_blank" rel="noopener">${icon}Order</a>
    </div>`;
  }).join('');
}
function setFilter(c){
  document.querySelectorAll('.filters button').forEach(b => b.classList.toggle('on', b.dataset.c === c));
  render(c);
}
render('all');
document.querySelectorAll('.filters button').forEach(b => b.onclick = () => setFilter(b.dataset.c));
document.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', () => setFilter(a.dataset.go)));

// one short entrance for the hero, with a small stagger
document.querySelectorAll('.rv').forEach((el, k) => setTimeout(() => el.classList.add('in'), 60 + k * 50));
