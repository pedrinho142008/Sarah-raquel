const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const WA = '5584996711992';

// Fotos opcionais: se existir img/<nome>, ela substitui o degradê
$$('[data-img]').forEach(el => {
  const src = 'img/' + el.dataset.img, im = new Image();
  im.onload = () => (el.style.backgroundImage = `url(${src})`);
  im.src = src;
});

// Menu mobile
const menu = $('#menu'), burger = $('#burger');
const toggle = open => {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.firstElementChild.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
};
burger.onclick = () => toggle(!menu.classList.contains('open'));
$$('a', menu).forEach(a => a.addEventListener('click', () => toggle(false)));
addEventListener('resize', () => innerWidth > 960 && toggle(false));

// Sombra do header + link ativo
const nav = $('#nav'), links = $$('a', menu);
const secs = links.map(a => $(a.getAttribute('href')));
const onScroll = () => {
  nav.classList.toggle('scrolled', scrollY > 10);
  let cur = 0;
  secs.forEach((s, i) => s && s.getBoundingClientRect().top < innerHeight * .4 && (cur = i));
  links.forEach((a, i) => a.classList.toggle('on', i === cur));
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Abas (Ventosaterapia / Drenagem)
const showTab = id => {
  $$('.tabs button').forEach(b => {
    const on = b.dataset.t === id;
    b.classList.toggle('on', on);
    b.setAttribute('aria-selected', on);
  });
  $$('.panel').forEach(p => p.classList.toggle('on', p.id === id));
};
$$('.tabs button').forEach(b => (b.onclick = () => showTab(b.dataset.t)));
$$('[data-tab]').forEach(a => a.addEventListener('click', () => showTab(a.dataset.tab)));

// Botões "agendar" já escolhem o serviço no formulário
$$('[data-pick]').forEach(a => a.addEventListener('click', () => {
  const sel = $('#f-serv'), opt = [...sel.options].find(o => o.text === a.dataset.pick);
  if (opt) sel.value = opt.value || opt.text;
}));

// Formulário -> WhatsApp
$('#form').onsubmit = e => {
  e.preventDefault();
  const nome = $('#f-nome');
  nome.classList.toggle('err', !nome.value.trim());
  if (!nome.value.trim()) return nome.focus();
  const serv = $('#f-serv').value, data = $('#f-data').value, msg = $('#f-msg').value.trim();
  const dt = data ? data.split('-').reverse().join('/') : '';
  const txt = `Olá! Meu nome é ${nome.value.trim()}.` +
    (serv ? ` Gostaria de agendar: ${serv}.` : ' Gostaria de agendar um horário.') +
    (dt ? ` Data preferida: ${dt}.` : '') + (msg ? ` ${msg}` : '');
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(txt)}`, '_blank');
};

// Ano do rodapé
$('#yr').textContent = new Date().getFullYear();

// Animação ao rolar
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
$$('.sec .wrap, .hero-in').forEach(el => { el.classList.add('rv'); io.observe(el); });

// Ampliar fotos de antes e depois
const lb = document.createElement('div');
lb.className = 'lb';
lb.innerHTML = '<button aria-label="Fechar">&times;</button><div></div>';
document.body.append(lb);
const lbImg = lb.lastElementChild;
$$('.ba .ph').forEach(p => p.addEventListener('click', () => {
  if (!p.style.backgroundImage) return;
  lbImg.style.backgroundImage = p.style.backgroundImage;
  lb.classList.add('on');
}));
lb.onclick = () => lb.classList.remove('on');
addEventListener('keydown', e => e.key === 'Escape' && lb.classList.remove('on'));
