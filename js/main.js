 /* Eddie Relógios | main.js */
(function () {
  'use strict';
  var PHONE = '559885033614'; // WhatsApp da Eddie Relógios (DDI + DDD + número)
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };

  var WATCHES = [
    { n: 'Clássico Dourado', c: 'classico', t: 'Dourado', img: 'slider-3-card-1', alt: 'Relógio dourado clássico com mostrador champanhe, algarismos romanos e data, numa mão com luva branca.', d: 'Mostrador champanhe, algarismos romanos e data.' },
    { n: 'Rosé Azul-noite', c: 'classico', t: 'Ouro rosa', img: 'slider-4-card-2', alt: 'Relógio feminino de ouro rosa com mostrador azul facetado, cristais e bracelete de couro azul.', d: 'Vidro facetado, cristais e bracelete de couro.' },
    { n: 'Verde Oceano', c: 'desportivo', t: 'Aço', img: 'card-3', alt: 'Relógio de aço com mostrador e moldura verdes e bracelete prateado, sobre madeira.', d: 'Moldura giratória verde e bracelete de aço.' },
    { n: 'Cronógrafo Couro', c: 'classico', t: 'Couro', img: 'card-4', alt: 'Cronógrafo de mostrador branco com caixa prateada e bracelete de couro castanho, sobre madeira.', d: 'Mostrador branco com subdials e couro marrom.' },
    { n: 'Turbo Racing', c: 'desportivo', t: 'Preto', img: 'card-5', alt: 'Relógio preto com mostrador em forma de roda desportiva e detalhe verde, numa mão com luva branca.', d: 'Mostrador inspirado numa roda de carro esportivo.' },
    { n: 'Esqueleto Mecânico', c: 'desportivo', t: 'Automático', img: 'card-6', alt: 'Relógio automático esqueleto com mecanismo dourado à vista, moldura taquímetro preta e bracelete de aço.', d: 'Mecanismo dourado à vista e moldura taquímetro.' }
  ];

  function wa(msg) { return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(msg); }
  function img(w) { return 'img/' + w.img + '.webp'; }

  /* Palavras uma a uma */
  $$('[data-words]').forEach(function (el) {
    var words = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', words.join(' '));
    el.innerHTML = words.map(function (w, i) {
      return '<span class="w" aria-hidden="true"><span style="--i:' + i + '">' + w + '</span></span> ';
    }).join('');
  });

  /* Loader */
  var loader = $('#loader'), started = false;
  function start() {
    if (started) return; started = true;
    loader.classList.add('done');
    if (!menu.classList.contains('open')) document.body.classList.remove('lock');
    setTimeout(function () { loader.style.display = 'none'; initReveal(); }, 1300);
    slider.play();
  }
  document.body.classList.add('lock');
  window.addEventListener('load', function () { setTimeout(start, 1500); });
  setTimeout(start, 3500);

  function initReveal() {
    var els = $$('.rv, [data-words]').filter(function (e) { return !e.closest('.slide'); });
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  /* Cabeçalho + menu (hambúrguer só abaixo de 1024px) */
  var hd = $('#hd'), burger = $('#burger'), menu = $('#menu');
  var desk = window.matchMedia('(min-width: 1024px)');
  function onScroll() { hd.classList.toggle('sc', window.scrollY > 30); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    if (started) document.body.classList.toggle('lock', open);
    menu.inert = !open && !desk.matches;
  }
  function syncMenu() { if (desk.matches) setMenu(false); else menu.inert = !menu.classList.contains('open'); }
  if (desk.addEventListener) desk.addEventListener('change', syncMenu); else if (desk.addListener) desk.addListener(syncMenu);
  syncMenu();
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* Slider */
  var slider = (function () {
    var hero = $('.hero'), slides = $$('.slide', hero), total = slides.length, dots = $('#dots'), cur = 0, timer, DUR = 6000, x0 = null;
    hero.style.setProperty('--dur', DUR + 'ms');
    $$('.cnt', hero).forEach(function (c) { c.innerHTML = '<b id="cur">01</b> / ' + pad(total); });
    slides.forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Slide ' + (i + 1) + ' de ' + total + ': ' + s.dataset.title);
      b.innerHTML = '<i>' + pad(i + 1) + '</i><span>' + s.dataset.title + '</span>';
      b.addEventListener('click', function () { go(i); });
      dots.appendChild(b);
    });
    var btns = $$('button', dots);
    function go(i) {
      cur = (i + total) % total;
      slides.forEach(function (s, k) { s.classList.toggle('on', k === cur); });
      btns.forEach(function (b, k) {
        b.classList.remove('on'); b.removeAttribute('aria-current');
        if (k === cur) { void b.offsetWidth; b.classList.add('on'); b.setAttribute('aria-current', 'true'); }
      });
      if (window.onSlide) window.onSlide(cur, total);
      play();
    }
    function play() {
      clearTimeout(timer);
      if (reduce || document.hidden) return;
      timer = setTimeout(function () { go(cur + 1); }, DUR);
    }
    $('#prev').addEventListener('click', function () { go(cur - 1); });
    $('#next').addEventListener('click', function () { go(cur + 1); });
    hero.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 45) go(cur + (dx < 0 ? 1 : -1));
    }, { passive: true });
    document.addEventListener('keydown', function (e) {
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.key === 'ArrowRight') go(cur + 1); else if (e.key === 'ArrowLeft') go(cur - 1);
    });
    document.addEventListener('visibilitychange', function () { document.hidden ? clearTimeout(timer) : go(cur); });
    btns[0].classList.add('on'); btns[0].setAttribute('aria-current', 'true');
    return { play: function () { go(0); } };
  })();

  /* Coleção */
  var grid = $('#grid');
  grid.innerHTML = WATCHES.map(function (w, i) {
    var cat = w.c === 'classico' ? 'Clássico' : 'Esportivo';
    var tags = [w.t, cat, 'Orçamento no WhatsApp'].map(function (t) { return '<li>' + t + '</li>'; }).join('');
    return '<article class="card" data-c="' + w.c + '" style="--i:' + i + '">' +
      '<div class="card__img"><img src="' + img(w) + '" width="600" height="630" loading="lazy" alt="' + w.alt + '"></div>' +
      '<div class="card__body"><span class="card__cat">' + cat + '</span><h3>' + w.n + '</h3>' +
      '<p class="card__price">(preço do produto)</p><p class="card__desc">' + w.d + '</p><ul class="tags">' + tags + '</ul>' +
      '<a class="btn" target="_blank" rel="noopener" href="' + wa('Olá! Gostaria de um orçamento do relógio ' + w.n + '.') + '">Pedir orçamento</a></div></article>';
  }).join('');
  $('#chips').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    $$('button', this).forEach(function (x) { x.classList.toggle('on', x === b); });
    var f = b.dataset.f, n = 0;
    $$('.card', grid).forEach(function (c) {
      var show = f === 'todos' || c.dataset.c === f;
      c.classList.toggle('hide', !show);
      if (show) { c.style.setProperty('--i', n++); c.style.animation = 'none'; void c.offsetWidth; c.style.animation = ''; }
    });
  });

  /* Frases palavra a palavra */
  function lines(box, arr, gap) {
    (box._t || []).forEach(clearTimeout); box._t = []; box.innerHTML = '';
    arr.forEach(function (t, k) {
      var li = document.createElement('li');
      li.innerHTML = t.split(' ').map(function (w, i) { return '<span class="wd" style="--i:' + i + '">' + w + '</span>'; }).join(' ');
      box.appendChild(li);
      if (reduce) { li.classList.add('in'); return; }
      box._t.push(setTimeout(function () { li.classList.add('in'); }, k * gap + 80));
    });
  }

  /* Faixa e legenda que mudam com cada slide */
  var PHR = [
    ['Atendimento de quem gosta de relógios.', 'Escolha com calma e peça o orçamento pelo WhatsApp.', 'Modelos masculinos e femininos.'],
    ['Ajudamos a escolher o relógio certo para o seu pulso.', 'Tire todas as dúvidas na conversa.', 'Opções para todos os estilos.'],
    ['Dourado clássico que nunca sai de moda.', 'Mostrador champanhe com data às seis horas.', 'Uma ótima ideia de presente.'],
    ['Ouro rosa e azul-noite: delicadeza com presença.', 'Vidro facetado com pequenos cristais.', 'Bracelete de couro azul, macio e leve.']
  ];
  var marq = $('#marqIn');
  window.onSlide = function (k, total) {
    var s = $$('.slide')[k], one = PHR[k].concat(PHR[k]).map(function (t) { return '<span>' + t + '</span>'; }).join('');
    $('#capT').textContent = s.dataset.title; $('#capX').textContent = s.dataset.text;
    $('#capN').textContent = 'Slide ' + pad(k + 1) + ' de ' + pad(total);
    $('#cur').textContent = pad(k + 1);
    lines($('#pitch'), PHR[k], 1000);
    marq.style.opacity = 0;
    setTimeout(function () { marq.innerHTML = one + one; marq.style.opacity = 1; }, 300);
  };

  /* Palavra que gira no hero */
  var rot = $$('#rot span'), ri = 0;
  if (rot.length && !reduce) setInterval(function () {
    var c = rot[ri]; ri = (ri + 1) % rot.length; c.className = 'off'; rot[ri].className = 'on';
    setTimeout(function () { c.className = ''; }, 650);
  }, 2400);

  /* Faíscas ao tocar */
  document.addEventListener('pointerdown', function (e) {
    if (reduce || !e.target.closest('.btn,.chips button,.arr,.sw button')) return;
    for (var k = 0; k < 8; k++) {
      var s = document.createElement('i'), a = Math.PI * 2 * k / 8, d = 26 + Math.random() * 24;
      s.className = 'spark'; s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
      s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 'px');
      document.body.appendChild(s); setTimeout(function (n) { n.remove(); }, 700, s);
    }
  });

  /* Barra de progresso + seção atual no menu */
  var sp = $('#sp');
  window.addEventListener('scroll', function () {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    sp.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ')';
  }, { passive: true });
  if ('IntersectionObserver' in window) {
    var nio = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) $$('.menu li a').forEach(function (a) { a.classList.toggle('cur', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function (s) { nio.observe(s); });
  }

  /* Teste: descubra o seu relógio */
  var COLORS = ['Dourado', 'Prata', 'Escuro', 'Colorido'];
  var QM = { 'Clássico': [0, 3, 5, 1], 'Esportivo': [5, 2, 4, 2], 'Delicado': [1, 3, 1, 1], 'Diferente': [5, 5, 4, 2] };
  var qQ = $('#qzQ'), qO = $('#qzOpts'), qR = $('#qzRes'), qD = $$('#qzDots i'), qImg = $('#qImg'), qCap = $('#qCap'), qStyle = '', qFound = 0;
  function qOpts(list, cb) {
    qO.innerHTML = list.map(function (t) { return '<button type="button">' + t + '</button>'; }).join('');
    $$('button', qO).forEach(function (b) { b.onclick = function () { cb(b.textContent); }; });
  }
  function qStart() {
    qR.hidden = true; qO.hidden = false; qQ.hidden = false;
    qD[0].classList.add('on'); qD[1].classList.remove('on');
    qQ.textContent = 'Qual é o seu estilo?';
    qOpts(Object.keys(QM), function (s) { qStyle = s; qStep2(); });
  }
  function qStep2() {
    qD[1].classList.add('on'); qQ.textContent = 'E a cor que mais combina?';
    qOpts(COLORS, function (c) { qEnd(QM[qStyle][COLORS.indexOf(c)]); });
  }
  function qEnd(i) {
    var w = WATCHES[i]; qFound = i;
    qQ.hidden = true; qO.hidden = true; qR.hidden = false;
    lines($('#qzOut'), ['Para você: ' + w.n + '.', w.d, 'Peça o orçamento e tire as dúvidas pelo WhatsApp.'], 900);
    $('#qzWa').href = wa('Olá! Fiz o teste no site e gostei do relógio ' + w.n + '. Pode me passar mais detalhes?');
    qImg.src = img(w); qImg.alt = w.alt; qCap.textContent = w.n;
  }
  $('#qzAgain').onclick = qStart;
  $('#qzSee').onclick = function () {
    $('#chips button[data-f="todos"]').click();
    var c = $$('.card')[qFound]; if (!c) return;
    c.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    c.classList.add('hl'); setTimeout(function () { c.classList.remove('hl'); }, 2600);
  };
  qStart();

  /* Personalize */
  var cfBox = $('#cfBox'), cfIn = $('#cfText'), cfn = { d: 'Preto', c: 'Aço' };
  function cfUpdate() {
    var t = cfIn.value.trim() || 'Seu nome aqui';
    $('#cfOut').textContent = t;
    $('#cfWa').href = wa('Olá! Quero um relógio com mostrador ' + cfn.d + ', caixa ' + cfn.c + ' e gravação "' + t + '".');
  }
  $$('.sw button').forEach(function (b) {
    b.onclick = function () {
      var dial = b.parentNode.id === 'cfDial';
      $$('button', b.parentNode).forEach(function (x) { x.classList.toggle('on', x === b); });
      cfBox.style.setProperty(dial ? '--dial' : '--case', b.dataset.c);
      if (dial) cfBox.style.setProperty('--fg2', b.dataset.f);
      cfn[dial ? 'd' : 'c'] = b.getAttribute('aria-label'); cfUpdate();
    };
  });
  cfIn.addEventListener('input', cfUpdate);
  cfBox.addEventListener('click', function () { cfBox.classList.toggle('fast'); });
  cfUpdate();

  /* Como funciona */
  var MORE = ['Mostre o que gostou ou deixe a gente sugerir: o teste desta página ajuda.', 'Enviamos fotos e detalhes pelo WhatsApp antes de você decidir.', 'Combinamos valor, prazo e forma de entrega, sem compromisso.', 'O relógio chega embalado, pronto para usar ou presentear.'];
  $$('#como .steps li').forEach(function (li, k) {
    var p = document.createElement('p'); p.className = 'more'; p.textContent = MORE[k]; li.appendChild(p);
    li.tabIndex = 0; li.setAttribute('role', 'button'); li.setAttribute('aria-expanded', 'false');
    function t() { li.setAttribute('aria-expanded', li.classList.toggle('open')); }
    li.onclick = t; li.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t(); } };
  });

  /* Perguntas: só uma aberta */
  $$('#faq details').forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) $$('#faq details').forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  /* Formulário e botão flutuante */
  var sel = $('#fRel');
  sel.innerHTML = '<option value="">Ainda não sei</option>' + WATCHES.map(function (w) { return '<option>' + w.n + '</option>'; }).join('');
  $('#form').addEventListener('submit', function (e) {
    e.preventDefault();
    var nome = $('#fNome').value.trim();
    if (!nome) { $('#fNome').focus(); return; }
    var msg = 'Olá! Sou ' + nome + '.' + (sel.value ? ' Tenho interesse no relógio ' + sel.value + '.' : '') + ($('#fMsg').value.trim() ? ' ' + $('#fMsg').value.trim() : '');
    window.open(wa(msg), '_blank', 'noopener');
  });
  $('#wa').href = wa('Olá! Gostaria de saber mais sobre os relógios.');
  $('#yr').textContent = new Date().getFullYear();
})();