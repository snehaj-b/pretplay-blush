(() => {
  const IMG = 'assets/img/';
  const $ = (s, el = document) => el.querySelector(s);

  /* ---------------- Data ---------------- */
  const products = [
    { t: 'Rosé Column', d: 'Corseted lace maxi', p: '12,900', img: 'pp1-pink', alt: 'pp1-green', tag: 'New' },
    { t: 'Émeraude Keyhole', d: 'Embellished lace mini', p: '7,898', img: 'pp-green', alt: 'pp-pink' },
    { t: 'Émeraude Column', d: 'Corseted lace maxi', p: '12,900', img: 'pp1-green', alt: 'pp1-pink' },
    { t: 'Rosé Keyhole', d: 'Embellished lace mini', p: '7,898', img: 'pp-pink', alt: 'pp-green', tag: 'Limited' },
    { t: 'Rosé Column', d: 'Blush colourway', p: '12,900', img: 'pp1-pink', alt: 'pp1-green' },
    { t: 'Émeraude Keyhole', d: 'Forest colourway', p: '7,898', img: 'pp-green', alt: 'pp-pink', tag: 'Bestseller' },
    { t: 'Émeraude Column', d: 'Forest colourway', p: '12,900', img: 'pp1-green', alt: 'pp1-pink' },
  ];

  const categories = [
    { name: 'Dresses', items: [['cat-denim','Noir Denim Zip','6,250'],['cat-drape','Rosa Drape','10,450'],['prod-4','Aurelia Column','7,898'],['prod-3','Blush Sheath','5,750'],['ed-whitedress','Blanche Ruffle Mini','6,450'],['ed-plum','Mira Bardot Gown','12,900']] },
    { name: 'Corsets & Tops', items: [['cat-lace','Scarlet Corset','9,890'],['ed-ruffle','Rosé Ruffle Blouse','4,690'],['prod-2','Celeste Satin Shirt','4,290'],['ed-monochrome','Ivory Bow Blouse','3,990'],['ed-hat','Crème Peasant Blouse','3,690']] },
    { name: 'Co-ord Sets', items: [['prod-1','Rosé Bardot Set','8,450'],['ed-ivory','Blanc Tailored Suit','13,500'],['ed-blush','Blush Satin Trouser','5,250'],['ed-allwhite','Cloud Lounge Set','6,800'],['ed-sequin','Ruby Sequin Set','11,750']] },
    { name: 'Occasion Wear', items: [['ed-lace','Midnight Lace Gown','14,200'],['ed-red','Valentina Maxi','11,200'],['cat-drape','Rosa Drape','10,450'],['ed-plum','Mira Bardot Gown','12,900'],['ed-peach','Pêche Maxi','7,650'],['ed-leather','Noir Leather Shirt','9,400']] },
  ];

  const columns = [
    ['pp1-pink', 'pp-green', 'pp1-green', 'pp-pink', 'pp1-pink'],
    ['pp-pink', 'pp1-green', 'pp-green', 'pp1-pink', 'pp-pink'],
    ['pp1-green', 'pp-pink', 'pp1-pink', 'pp-green', 'pp1-green'],
  ];

  const edits = {
    Evening:  [['pp1-pink','Rosé Lace Column'],['pp-green','Émeraude Keyhole'],['pp1-green','Émeraude Column'],['pp-pink','Rosé Keyhole']],
    Cocktail: [['pp-pink','Rosé Keyhole'],['pp1-green','Émeraude Column'],['pp-green','Émeraude Keyhole'],['pp1-pink','Rosé Lace Column']],
    Bridal:   [['pp1-pink','Rosé Lace Column'],['pp-pink','Rosé Keyhole'],['pp1-green','Émeraude Column'],['pp-green','Émeraude Keyhole']],
    Resort:   [['pp-green','Émeraude Keyhole'],['pp1-pink','Rosé Lace Column'],['pp-pink','Rosé Keyhole'],['pp1-green','Émeraude Column']],
    Festive:  [['pp1-green','Émeraude Column'],['pp-pink','Rosé Keyhole'],['pp1-pink','Rosé Lace Column'],['pp-green','Émeraude Keyhole']],
  };

  /* ---------------- Header state ---------------- */
  const header = $('#header');
  const hero = $('#hero');
  const onScroll = () => {
    header.classList.toggle('is-solid', window.scrollY > hero.offsetHeight - header.offsetHeight);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  $('#burger').addEventListener('click', () => document.body.classList.toggle('menu-open'));
  document.querySelectorAll('#drawer a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('menu-open')));

  /* ---------------- Marquee: duplicate content for seamless loop ---------------- */
  document.querySelectorAll('[data-marquee]').forEach(track => {
    const html = track.innerHTML;
    track.innerHTML = html + html + html + html;
  });

  /* ---------------- Carousel ---------------- */
  const track = $('#track');
  track.innerHTML = products.map(p => `
    <article class="card">
      <a href="#" class="card__media">
        ${p.tag ? `<span class="card__tag">${p.tag}</span>` : ''}
        <img src="${IMG}${p.img}.jpg" alt="${p.t}" loading="lazy">
        ${p.alt ? `<img class="alt" src="${IMG}${p.alt}.jpg" alt="" loading="lazy">` : ''}
        <span class="card__quick">Quick Add</span>
      </a>
      <div class="card__meta"><h3 class="card__title">${p.t}</h3><span class="card__price">Rs.${p.p}</span><p class="card__desc">${p.d}</p></div>
    </article>`).join('');

  const step = () => track.querySelector('.card').getBoundingClientRect().width;
  $('[data-next]').addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  $('[data-prev]').addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));

  // drag to scroll (desktop)
  let down = false, startX = 0, startLeft = 0, moved = false;
  track.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') return;
    down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
  });
  window.addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) { moved = true; track.classList.add('is-drag'); }
    track.scrollLeft = startLeft - dx;
  });
  window.addEventListener('pointerup', () => {
    if (!down) return;
    down = false; track.classList.remove('is-drag');
  });
  track.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; } }, true);

  /* ---------------- Accordion (all closed by default) ---------------- */
  const acc = $('#acc');
  acc.innerHTML = categories.map((c, i) => `
    <div class="acc__item">
      <button class="acc__head" aria-expanded="false" aria-controls="acc-p${i}">
        <span class="acc__title">${c.name}<span class="acc__count">${String(c.items.length).padStart(2, '0')} styles</span></span>
        <span class="acc__right"><span class="pill-sm">Shop All</span><span class="plus"></span></span>
      </button>
      <div class="acc__panel" id="acc-p${i}" role="region"><div>
        <div class="acc__strip">
          ${c.items.map(([img, n, p]) => `
            <a href="#" class="mini">
              <div class="mini__img"><img src="${IMG}${img}.jpg" alt="${n}" loading="lazy"></div>
              <div class="mini__name">${n}</div><div class="mini__price">Rs. ${p}</div>
            </a>`).join('')}
        </div>
      </div></div>
    </div>`).join('');

  acc.addEventListener('click', e => {
    const head = e.target.closest('.acc__head');
    if (!head) return;
    const item = head.parentElement;
    const open = !item.classList.contains('is-open');
    acc.querySelectorAll('.acc__item').forEach(it => {
      it.classList.remove('is-open');
      it.querySelector('.acc__head').setAttribute('aria-expanded', 'false');
    });
    if (open) { item.classList.add('is-open'); head.setAttribute('aria-expanded', 'true'); }
  });

  /* ---------------- Moving columns (up / down / up) ---------------- */
  $('#cols').innerHTML = columns.map((list, i) => {
    const figs = list.map(src => `<figure><img src="${IMG}${src}.jpg" alt="" loading="lazy"></figure>`).join('');
    return `<div class="col ${i === 1 ? 'col--down' : ''}"><div class="col__track">${figs}${figs}</div></div>`;
  }).join('');

  /* ---------------- The Edit tabs ---------------- */
  const tabs = $('#tabs');
  const looks = $('#looks');
  const names = Object.keys(edits);
  tabs.innerHTML = names.map((n, i) => `<button class="tab ${i === 0 ? 'is-active' : ''}" role="tab" aria-selected="${i === 0}">${n}</button>`).join('');
  looks.innerHTML = edits[names[0]].map(([img, cap]) => `
    <a href="#" class="look"><img src="${IMG}${img}.jpg" alt="${cap}" loading="lazy">
      <div class="look__cap"><h3 class="display">${cap}</h3><span class="eyebrow">Shop</span></div></a>`).join('');

  tabs.addEventListener('click', e => {
    const btn = e.target.closest('.tab');
    if (!btn || btn.classList.contains('is-active')) return;
    tabs.querySelectorAll('.tab').forEach(t => { t.classList.toggle('is-active', t === btn); t.setAttribute('aria-selected', t === btn); });
    const set = edits[btn.textContent];
    looks.querySelectorAll('.look').forEach((card, i) => {
      const img = card.querySelector('img');
      img.classList.add('is-out');
      setTimeout(() => {
        img.src = `${IMG}${set[i][0]}.jpg`; img.alt = set[i][1];
        card.querySelector('.display').textContent = set[i][1];
        const show = () => img.classList.remove('is-out');
        img.complete ? requestAnimationFrame(show) : img.addEventListener('load', show, { once: true });
      }, 350 + i * 80);
    });
  });

  /* ---------------- Newsletter ---------------- */
  $('#club-form').addEventListener('submit', e => {
    e.preventDefault();
    const input = e.target.email;
    if (!input.value || !input.checkValidity()) { input.focus(); input.placeholder = 'Please enter a valid email'; input.value = ''; return; }
    $('#club-form-wrap').innerHTML = '<p class="thanks">Welcome to the Inner Circle.</p><small>Watch your inbox for something special.</small>';
  });

  /* ---------------- Reveal on scroll ---------------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { threshold: .15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* ---------------- Subtle parallax on feature image ---------------- */
  const par = document.querySelector('[data-parallax]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (par && !reduce) {
    const box = par.closest('.feature');
    let ticking = false;
    const run = () => {
      const r = box.getBoundingClientRect();
      const prog = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      par.style.transform = `translate3d(0, ${prog * -8}%, 0)`;
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
    run();
  }
})();
