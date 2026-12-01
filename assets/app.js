(() => {
  const G = window.GUIDE;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const NEW = '<span class="badge-new">جديد</span>';
  const runs = (r) => r.map(([t, b]) => {
    const h = esc(t).replace(' (جديد)', ' ' + NEW);
    return b ? `<strong>${h}</strong>` : h;
  }).join('');
  const ICON = {
    store: '<path d="M3 9l1.5-5h15L21 9M3 9h18M3 9v11h18V9M9 20v-6h6v6"/>',
    truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    box: '<path d="M3 7l9-4 9 4-9 4-9-4zM3 7v10l9 4 9-4V7M12 11v10"/>',
    wallet: '<path d="M3 7h16a2 2 0 012 2v9a2 2 0 01-2 2H3zM3 7l12-3v3M16 13.5h2"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
  };
  const svg = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

  // lightbox registry
  const gallery = [];
  const zoom = (key, cap) => { gallery.push({ src: G.img[key].src, cap }); return gallery.length - 1; };
  const phone = (key, cap) => {
    const im = G.img[key];
    if (key === 'b1_0') return `<div class="icon-frame"><img src="${im.src}" alt="${esc(cap)}" decoding="async" width="${im.w}" height="${im.h}"></div>`;
    return `<div class="phone" data-z="${zoom(key, cap)}"><img src="${im.src}" alt="${esc(cap)}" decoding="async" width="${im.w}" height="${im.h}"></div>`;
  };
  const browser = (key, cap) => {
    const im = G.img[key];
    return `<div class="browser" data-z="${zoom(key, cap)}"><div class="bar"><i></i><i></i><i></i></div><img src="${im.src}" alt="${esc(cap)}" decoding="async" width="${im.w}" height="${im.h}"></div>`;
  };

  // hero
  document.getElementById('heroSub').textContent = G.cover.sub;
  document.getElementById('stations').innerHTML = G.cover.stations.map(([b, s], i) =>
    `<li style="animation-delay:${0.4 + i * 0.12}s"><span class="st-num">${i + 1}</span><b>${esc(b)}</b><small>${esc(s)}</small></li>`).join('');
  document.getElementById('money').innerHTML = G.cover.money.map((t, i, a) =>
    `<li style="animation-delay:${1 + i * 0.15}s"><span>${esc(t)}</span>${i < a.length - 1 ? '<i>←</i>' : ''}</li>`).join('');

  const sections = [];
  const add = (id, label, html, alt) => { sections.push({ id, label }); return `<section class="section${alt ? ' alt' : ''}" id="${id}"><div class="wrap">${html}</div></section>`; };
  const head = (icon, eyebrow, title, lead) =>
    `<div class="reveal"><div class="eyebrow">${svg(icon)}${esc(eyebrow)}</div><h2>${esc(title)}</h2>${lead ? `<p class="lead">${esc(lead)}</p>` : ''}</div>`;

  const role = (key, icon, eyebrow, alt) => {
    const d = G[key];
    const isWeb = key === 'warehouse';
    const shots = (key === 'driver' ? d.shots.slice(0, 2) : d.shots)
      .map(([k, c]) => (isWeb ? browser(k, c) : phone(k, c))).join('');
    return add(key, eyebrow, `
      ${head(icon, eyebrow, d.title, d.lead)}
      <div class="role-grid">
        <div><h3 class="reveal">شو بيعمل</h3><ul class="what stagger">${d.what.map((r) => `<li>${runs(r)}</li>`).join('')}</ul></div>
        <div class="shots-stack reveal" ${isWeb ? 'style="flex-direction:column"' : ''}>${shots}</div>
      </div>
      <div class="panels">
        <div class="panel rules reveal"><h3>القواعد وليش</h3><ul>${d.rules.map((r) => `<li>${runs(r)}</li>`).join('')}</ul></div>
        <div class="panel try reveal"><h3>جرّبها هسا</h3><ol>${d.try.map((r) => `<li>${runs(r)}</li>`).join('')}</ol></div>
      </div>`, alt);
  };

  let tourN = 0;
  const tour = (t, icon, label, alt, extra = '') => {
    const phones = t.cards.filter((c) => !c.wide);
    const wides = t.cards.filter((c) => c.wide);
    const track = (cards, wide) => {
      const id = 'tr' + tourN++;
      return `
      <div class="tour-head reveal"><div></div><div class="tour-ctrl"><span class="tour-count" data-count="${id}">1 من ${cards.length}</span>
        <button data-dir="-1" data-t="${id}" aria-label="السابق">›</button><button data-dir="1" data-t="${id}" aria-label="التالي">‹</button></div></div>
      <div class="track${wide ? ' wide' : ''}" id="${id}">${cards.map((c, i) => `
        <article class="slide"><div class="media">${wide ? browser(c.img, c.title) : phone(c.img, c.title)}</div>
          <h3><span class="n">${i + 1}</span>${esc(c.title)}</h3><p>${runs(c.text)}</p></article>`).join('')}</div>
      <div class="dots" data-dots="${id}">${cards.map((_, i) => `<button aria-label="${i + 1}"${i ? '' : ' class="on"'}></button>`).join('')}</div>`;
    };
    return add(t.id, label, `${head(icon, label, t.title, t.lead)}
      ${phones.length ? track(phones, false) : ''}${wides.length ? track(wides, true) : ''}${extra}`, alt);
  };

  const rowsHtml = (rows) => rows.map(([a, b]) => a === '#'
    ? `<div class="group-title">${esc(b)}</div>`
    : `<div class="row"><b>${esc(a)}</b><div>${typeof b === 'string' ? esc(b) : runs(b)}</div></div>`).join('');

  let html = '';
  sections.push({ id: 'roles', label: 'الأدوار' });
  html += `<section class="section" id="roles"><div class="wrap">${head('map', 'الأدوار', 'خمس أدوار، تطبيق واحد وموقع واحد', 'التاجر والسائق والمنسق على تطبيق الموبايل نفسه، وكل واحد بيشوف شاشاته حسب حسابه. المنسق والمحاسب والأدمن على لوحة الويب.')}
    <div class="roles stagger">
      <a class="role-card" href="#merchant"><div class="ic">${svg('store')}</div><b>التاجر</b><span>طلبات، متابعة، تحصيل</span></a>
      <a class="role-card" href="#driver"><div class="ic">${svg('truck')}</div><b>السائق</b><span>استلام، توصيل، محفظة</span></a>
      <a class="role-card" href="#warehouse"><div class="ic">${svg('box')}</div><b>المنسق</b><span>المستودع والتعيين</span></a>
      <a class="role-card" href="#finance"><div class="ic">${svg('wallet')}</div><b>المحاسب</b><span>تسويات ودفعات</span></a>
      <a class="role-card" href="#finance"><div class="ic">${svg('shield')}</div><b>الأدمن</b><span>حسابات، مدن، أسعار</span></a>
    </div></div></section>`;

  const T = Object.fromEntries(G.tours.map((t) => [t.id, t]));
  html += role('merchant', 'store', 'التاجر', true);
  html += tour(T['merchant-tour'], 'store', 'جولة التاجر', false);
  html += role('driver', 'truck', 'السائق', true);
  const kept = G.driver.shots.slice(1);
  html += tour(T['driver-tour'], 'truck', 'جولة السائق', false,
    `<h3 class="reveal" style="margin-top:34px">كرت المهمة: فشل، حل التاجر، تحويل</h3>
     <div class="shots-stack reveal" style="position:static;justify-content:flex-start">${kept.map(([k, c]) => `<figure style="margin:0;text-align:center">${phone(k, c)}<figcaption style="margin-top:10px;color:var(--mute);font-size:14px">${esc(c)}</figcaption></figure>`).join('')}</div>`);
  html += role('warehouse', 'box', 'المستودع والمنسق', true);
  html += tour(T['dispatcher-tour'], 'box', 'جولة المنسق', false);

  const a = G.accountant, ad = G.admin;
  html += add('finance', 'المحاسب والأدمن', `${head('wallet', 'المحاسب والأدمن', 'المحاسب والأدمن على الويب', '')}
    <div class="panels" style="margin-top:0">
      <div class="panel rules reveal"><h3>${esc(a.title)}</h3><ul>${a.what.map((r) => `<li>${runs(r)}</li>`).join('')}</ul></div>
      <div class="panel rules reveal"><h3>${esc(ad.title)}</h3><ul>${ad.what.map((r) => `<li>${runs(r)}</li>`).join('')}</ul><div class="warn">${esc(ad.warn)}</div></div>
      <div class="panel try reveal"><h3>جرّبها هسا</h3><ol>${a.try.map((r) => `<li>${runs(r)}</li>`).join('')}</ol></div>
    </div>`, true);
  const ft = T['finance-tour'];
  html += tour(ft, 'shield', 'جولة المحاسب والأدمن', false,
    `<h3 class="reveal" style="margin-top:34px">شو جوّا كل صفحة</h3><div class="rows stagger">${rowsHtml(ft.rows)}</div>`);

  html += add('pages', 'كل الصفحات', `${head('list', 'كل الصفحات', G.pages.title, G.pages.lead)}
    ${G.pages.groups.map((g, i) => `<details class="acc reveal"${i ? '' : ' open'}><summary><span>${esc(g.title)}<span class="count-pill">${g.rows.filter((r) => r[0] !== '#').length} صفحة</span></span></summary><div class="rows">${rowsHtml(g.rows)}</div></details>`).join('')}`, true);

  const tones = ['t-wait', 't-blue', 't-blue', 't-orange', 't-green', 't-red', 't-wait', 't-red', 't-violet', 't-violet'];
  html += add('statuses', 'الحالات', `${head('tag', 'الحالات', G.statuses.title, G.statuses.lead)}
    <div class="status-flow stagger">${G.statuses.rows.map(([n, d], i) => `<div class="status ${tones[i] || 't-blue'}"><b>${esc(n)}</b><span>${esc(d).replace('(جديد)', NEW)}</span></div>`).join('')}</div>`, false);

  html += add('demo', 'العرض الحي', `${head('clock', 'العرض الحي', G.demo.title, '')}
    <div class="prep reveal">${esc(G.demo.lead)}</div>
    <div class="timeline stagger">${G.demo.items.map(([t, p]) => `<div class="tl"><span class="time">${esc(t)} د</span><span>${esc(p)}</span></div>`).join('')}</div>
    <p class="reveal" style="margin-top:26px"><a class="btn btn-light" style="background:var(--navy-2);color:#fff" href="https://claude.ai/artifact/2FuhiT8r8ufJXmuaDv2aKP" target="_blank" rel="noopener">افتح متتبّع التجربة</a></p>`, true);

  document.getElementById('main').innerHTML = html;
  document.getElementById('navLinks').innerHTML = sections.map((s) => `<a href="#${s.id}" data-id="${s.id}">${esc(s.label)}</a>`).join('');

  // reveal on scroll
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  document.querySelectorAll('.reveal,.stagger').forEach((el) => io.observe(el));

  // scroll spy
  const links = Object.fromEntries([...document.querySelectorAll('#navLinks a')].map((l) => [l.dataset.id, l]));
  const spy = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    Object.values(links).forEach((l) => l.classList.remove('active'));
    const l = links[e.target.id];
    if (l) { l.classList.add('active'); const nl = l.parentElement; const target = l.offsetLeft - (nl.clientWidth - l.offsetWidth) / 2; nl.scrollTo({ left: target }); }
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section').forEach((s) => spy.observe(s));

  // progress bar
  const bar = document.getElementById('progress');
  let ticking = false;
  const draw = () => { const h = document.documentElement; bar.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`; ticking = false; };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(draw); } };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // carousels
  const step = (tr) => (tr.firstElementChild ? tr.firstElementChild.getBoundingClientRect().width + 20 : 300);
  document.querySelectorAll('.tour-ctrl button').forEach((b) => b.addEventListener('click', () => {
    const tr = document.getElementById(b.dataset.t);
    tr.scrollBy({ left: -Number(b.dataset.dir) * step(tr), behavior: 'smooth' });
  }));
  document.querySelectorAll('.track').forEach((tr) => {
    const dots = document.querySelector(`[data-dots="${tr.id}"]`);
    const count = document.querySelector(`[data-count="${tr.id}"]`);
    const n = tr.children.length;
    const sync = () => {
      const i = Math.min(n - 1, Math.round(Math.abs(tr.scrollLeft) / step(tr)));
      dots.querySelectorAll('button').forEach((d, j) => d.classList.toggle('on', j === i));
      count.textContent = `${i + 1} من ${n}`;
    };
    let st = false; tr.addEventListener('scroll', () => { if (!st) { st = true; requestAnimationFrame(() => { sync(); st = false; }); } }, { passive: true });
    dots.querySelectorAll('button').forEach((d, j) => d.addEventListener('click', () => tr.children[j].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' })));
    tr.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); tr.scrollBy({ left: (e.key === 'ArrowLeft' ? -1 : 1) * step(tr), behavior: 'smooth' }); } });
    tr.tabIndex = 0;
  });

  // lightbox
  const lb = document.getElementById('lightbox'), lbImg = document.getElementById('lbImg'), lbCap = document.getElementById('lbCap');
  let cur = 0;
  const show = (i) => { cur = (i + gallery.length) % gallery.length; lbImg.src = gallery[cur].src; lbImg.alt = gallery[cur].cap; lbCap.textContent = gallery[cur].cap; };
  document.addEventListener('click', (e) => { const z = e.target.closest('[data-z]'); if (z) { show(Number(z.dataset.z)); lb.hidden = false; } });
  const close = () => { lb.hidden = true; };
  document.getElementById('lbClose').onclick = close;
  document.getElementById('lbPrev').onclick = () => show(cur - 1);
  document.getElementById('lbNext').onclick = () => show(cur + 1);
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(cur + 1);
    if (e.key === 'ArrowRight') show(cur - 1);
  });
  // pause hero animations when it is off screen
  const hero = document.querySelector('.hero'), hsvg = document.querySelector('.journey-svg');
  new IntersectionObserver(([e]) => {
    hero.classList.toggle('paused', !e.isIntersecting);
    if (hsvg && hsvg.pauseAnimations) e.isIntersecting ? hsvg.unpauseAnimations() : hsvg.pauseAnimations();
  }).observe(hero);
})();
