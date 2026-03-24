
const MENU_DATA = [
  {
    id: 'burgers-preferidos', label: '🍔 Burgers Preferidos',
    items: [
      { id:'tc',  name:'Tiro Certo',   price:32.00, type:'burger', desc:'Blend 150g, queijo, alface, tomate, cebola roxa, maionese especial.', img:'https://takeat-imgs.takeat.app/9529953fc355351c1dbd6e8c428706f5.webp' },
      { id:'au',  name:'Australian',   price:39.00, type:'burger', desc:'Pão preto, cebola caramelizada, bacon, maionese.', img:'/static/img/WhatsApp Image 2026-03-09 at 22.58.45.jpeg' },
      { id:'bb',  name:'Bazuka Burger',price:42.00, type:'burger', desc:'Cebola crispy, barbecue, bacon crocante, maionese da casa.', img:'https://takeat-imgs.takeat.app/f74a5c941ff8217e939f0d6b6662f844.webp' },
      { id:'bom', name:'Bombinha',     price:20.00, type:'burger', desc:'Cebola crispy, barbecue, bacon crocante, maionese da casa.', img:'https://takeat-imgs.takeat.app/dd7dc79e6bedf98ea379b0d090ed34f8.webp' },
    ]
  },
  {
    id: 'burgers-especiais', label: '🔥 Burgers Especiais',
    items: [
      { id:'ec',  name:'Explosão de Cheddar',price:36.00, type:'burger', desc:'Blend 150g, molho de queijo cheddar cremoso e bacon crocante. Pão brioche.', img:'https://takeat-imgs.takeat.app/a748303f40a1ea9fd9cebc6d3ca189b5.webp' },
      { id:'gq',  name:'Granada de Queijo', price:38.00, type:'burger', desc:'Disco de mussarela empanada, molho de tomate fresco, blend 150g. Pão brioche.', img:'https://takeat-imgs.takeat.app/c1f3aa65bb2397bd7d3916523b8ad089.webp' },
      { id:'cp',  name:'Capitão PIG',       price:45.00, type:'burger', desc:'Blend 150g, pulled pork, cebola crispy e barbecue defumado. Pão brioche.', img:'https://takeat-imgs.takeat.app/e3bdd004a734bc67e6c1b2a6c677e36d.webp' },
    ]
  },
  {
    id: 'entradas', label: '🍟 Entradas',
    items: [
      { id:'bp',  name:'Batata Palito',          price:15.00, desc:'Batatinha palito fininha. Porção individual (100g).', img:'https://takeat-imgs.takeat.app/4020439ee52a67f299769aeed9b74867.webp' },
      { id:'ng',  name:'Nuggets',                price:18.00, desc:'Porção individual (150g).', img:'https://takeat-imgs.takeat.app/10b5f43a7fe66b14bd7a081776ee90be.webp' },
      { id:'bpp', name:'Batata Pulled Pork',     price:36.00, desc:'Batata com pulled pork e cheddar. Porção individual (150g).', img:'https://takeat-imgs.takeat.app/07f11ac9f1cefb93dd3fd4b5d79e879d.webp' },
      { id:'fg',  name:'Franguinho Glaze',       price:48.00, desc:'Coxinhas da asa empanadas com molho glaze.', img:'https://takeat-imgs.takeat.app/86a04e6d1c7cab4ff411654cc66aedb3.webp' },
      { id:'bcb', name:'Batata Cheddar e Bacon', price:33.00, desc:'Batata tipo palito com molho cheddar e bacon (aprox 250g).', img:'/static/img/Batata cheddar e bacon.jpeg' },
    ]
  },
  {
    id: 'combos', label: '🎯 Combos',
    items: [
      { id:'ctc', name:'Combo Tiro Certo', price:49.90, desc:'1 Tiro Certo + batata palito + refrigerante + maionese opcional.', img:'https://takeat-imgs.takeat.app/8b309fae03711347e73379d0c4a11e19.webp' },
      { id:'cbz', name:'Combo Bazuka',     price:55.90, desc:'1 Bazuka Burger + batata palito + bebida + maionese opcional.', img:'https://takeat-imgs.takeat.app/8b309fae03711347e73379d0c4a11e19.webp' },
      { id:'cau', name:'Combo Australian', price:52.90, desc:'1 Australian + batata palito + refrigerante + maionese opcional.', img:'https://takeat-imgs.takeat.app/6b6559d6285821bd8ca7a050b0ad4d30.webp' },
    ]
  },
  {
    id: 'sobremesas', label: '🍰 Sobremesas',
    items: [
      { id:'br',  name:'Brownie', price:13.00, desc:'Brownie 90g de puro cacau, denso por dentro e crocante por fora.', img:'https://takeat-imgs.takeat.app/5e4e134f09a886531b4a66b59a8cbdad.webp' },
      { id:'pu',  name:'Pudim',   price:22.00, desc:'Delicioso pudim no copo americano.', img:'https://takeat-imgs.takeat.app/acff3685e504e26d90eabee9ac05a21d.webp' },
      { id:'ch',  name:'Churros', price:22.90, desc:'Palitos de churros com açúcar, canela e doce de leite.', img:'https://takeat-imgs.takeat.app/afd332e39feb15911b28f8cab79cccf9.webp' },
    ]
  },
  {
    id: 'bebidas', label: '🥤 Bebidas',
    items: [
      { id:'cc', name:'Coca-Cola 350ml', price:8.00, desc:'Gelada!', img:'/static/img/coca cola normal.webp' },
    ]
  },
  {
    id: 'molhos', label: '🫙 Molhos',
    items: [
      { id:'mai', name:'Maionese da Casa 30ml', price:6.00, desc:'Molho especial da casa.', emoji:'🫙' },
      { id:'che', name:'Cheddar 30ml',          price:6.00, desc:'Molho cheddar cremoso.', emoji:'🧀' },
      { id:'bar', name:'Molho Barbecue 30ml',   price:6.00, desc:'Barbecue defumado.', emoji:'🍖' },
    ]
  },
];

const EXTRAS_OPTIONS = [
  { value:'Bacon extra', price:7.00, emoji:'🥓' },
  { value:'Cheddar extra', price:5.00, emoji:'🧀' },
  { value:'Cebola caramelizada', price:6.00, emoji:'🧅' },
  { value:'Hambúrguer extra 150g', price:15.00, emoji:'🍔' },
];

// ═══════════════════════════════════════════════════════════════
//  ESTADO
// ═══════════════════════════════════════════════════════════════
let mesaNum = 1;
let cart    = [];
let pedidosTotal = 0; // total acumulado de pedidos feitos nesta mesa
let currentItem   = null;
let qty           = 1;
let selectedExtras = [];
let pontoCarne     = '';
let selectedFecharPay = '';
let selectedGarcomMotivo = '';

// Pegar mesa da URL: ?mesa=3
const urlParams = new URLSearchParams(window.location.search);
mesaNum = parseInt(urlParams.get('mesa')) || 1;

// ═══════════════════════════════════════════════════════════════
//  SPLASH
// ═══════════════════════════════════════════════════════════════
document.getElementById('splash-mesa-num').textContent = mesaNum;
document.getElementById('header-mesa-badge').textContent = `Mesa ${mesaNum}`;
document.getElementById('cart-modal-sub').textContent = `Mesa ${mesaNum}`;

setTimeout(() => {
  document.getElementById('mesa-splash').classList.add('hidden');
}, 1800);

// ═══════════════════════════════════════════════════════════════
//  HELPERS
// ═══════════════════════════════════════════════════════════════
function formatBRL(v) { return 'R$ ' + v.toFixed(2).replace('.',','); }
function getCartTotal() { return cart.reduce((s,i) => s + i.total, 0); }
function openModal(el)  { el.classList.add('is-open'); }
function closeModal(el) { el.classList.remove('is-open'); }

function showToast(msg, color) {
  const t = document.getElementById('bazuka-toast');
  t.textContent = msg;
  t.style.background = color || '#25d366';
  t.style.opacity = '1';
  setTimeout(() => { t.style.opacity = '0'; }, 2600);
}

function updateCartBar() {
  const total = getCartTotal();
  const count = cart.reduce((s,i) => s+i.quantity, 0);
  const bar   = document.getElementById('cart-bar');
  document.getElementById('cart-count-pill').textContent = `${count} ${count===1?'item':'itens'}`;
  document.getElementById('cart-bar-total').textContent  = formatBRL(total);
  if (count > 0) bar.classList.add('visible');
  else           bar.classList.remove('visible');
  // Atualizar indicadores nos cards
  updateCardIndicators();
}

function updateCardIndicators() {
  document.querySelectorAll('.menu-card').forEach(card => {
    const id = card.dataset.itemId;
    const inCart = cart.some(c => c.itemId === id);
    card.classList.toggle('has-in-cart', inCart);
    const ind = card.querySelector('.in-cart-indicator');
    if (ind) {
      const qty = cart.filter(c => c.itemId === id).reduce((s,i)=>s+i.quantity,0);
      ind.textContent = `${qty} no carrinho`;
    }
  });
}

// ═══════════════════════════════════════════════════════════════
//  RENDER CARDÁPIO
// ═══════════════════════════════════════════════════════════════
function renderMenu(filter) {
  const scroll = document.getElementById('main-scroll');
  scroll.innerHTML = '';
  const cats = filter === 'all' ? MENU_DATA : MENU_DATA.filter(c => c.id === filter);
  cats.forEach(cat => {
    const section = document.createElement('div');
    section.className = 'menu-section';
    section.dataset.cat = cat.id;
    const title = document.createElement('div');
    title.className = 'menu-section-title';
    title.textContent = cat.label;
    section.appendChild(title);
    const grid = document.createElement('div');
    grid.className = 'menu-grid';
    cat.items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'menu-card';
      card.dataset.itemId = item.id;
      const imgHtml = item.img
        ? `<img src="${item.img}" alt="${item.name}" loading="lazy" onerror="this.parentElement.querySelector('.no-img').style.display='flex';this.style.display='none'">`
        : '';
      const emojiHtml = item.emoji
        ? `<div class="no-img">${item.emoji}</div>`
        : `<div class="no-img" style="display:none">🍔</div>`;
      card.innerHTML = `
        <div class="in-cart-indicator">0 no carrinho</div>
        <div class="add-badge">+</div>
        ${imgHtml}${emojiHtml}
        <div class="card-info">
          <div class="card-name">${item.name}</div>
          <div class="card-desc">${item.desc}</div>
          <div class="card-price">${formatBRL(item.price)}</div>
        </div>`;
      card.addEventListener('click', () => openCustomModal(item));
      grid.appendChild(card);
    });
    section.appendChild(grid);
    scroll.appendChild(section);
  });
  updateCardIndicators();
}

// ═══════════════════════════════════════════════════════════════
//  TABS CATEGORIA
// ═══════════════════════════════════════════════════════════════
document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(btn.dataset.cat);
  });
});

// ═══════════════════════════════════════════════════════════════
//  MODAL PERSONALIZAÇÃO
// ═══════════════════════════════════════════════════════════════
function openCustomModal(item) {
  currentItem = item;
  qty = 1; selectedExtras = []; pontoCarne = '';
  document.getElementById('custom-item-name').textContent = `${item.name} — ${formatBRL(item.price)}`;
  document.getElementById('qty-val').textContent = '1';
  document.getElementById('item-obs').value = '';

  const isBurger = item.type === 'burger';
  const extrasSection = document.getElementById('extras-section');
  const pontoSection  = document.getElementById('ponto-section');
  extrasSection.style.display = isBurger ? 'block' : 'none';
  pontoSection.style.display  = isBurger ? 'block' : 'none';

  // Extras
  const grid = document.getElementById('extras-grid');
  grid.innerHTML = EXTRAS_OPTIONS.map(e =>
    `<div class="extra-pill" data-value="${e.value}" data-price="${e.price}">${e.emoji} ${e.value} <span class="pill-price">+${formatBRL(e.price)}</span></div>`
  ).join('');
  grid.querySelectorAll('.extra-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      pill.classList.toggle('selected');
      const val = pill.dataset.value, pr = parseFloat(pill.dataset.price);
      const idx = selectedExtras.findIndex(e => e.value === val);
      if (idx>-1) selectedExtras.splice(idx,1);
      else selectedExtras.push({value:val,price:pr});
    });
  });

  // Ponto
  document.querySelectorAll('.ponto-pill').forEach(p => {
    p.classList.remove('selected');
    p.onclick = () => {
      document.querySelectorAll('.ponto-pill').forEach(x => x.classList.remove('selected'));
      p.classList.add('selected');
      pontoCarne = p.dataset.ponto;
    };
  });

  openModal(document.getElementById('custom-modal'));
}

document.getElementById('qty-dec').onclick = () => { if(qty>1){qty--; document.getElementById('qty-val').textContent=qty;} };
document.getElementById('qty-inc').onclick = () => { qty++; document.getElementById('qty-val').textContent=qty; };

document.getElementById('confirm-add-btn').addEventListener('click', () => {
  if (!currentItem) return;
  const extrasTotal = selectedExtras.reduce((s,e)=>s+e.price,0);
  const itemTotal   = (currentItem.price + extrasTotal) * qty;
  const obs = [pontoCarne ? `Ponto: ${pontoCarne}` : '', document.getElementById('item-obs').value.trim()].filter(Boolean).join(' | ');
  cart.push({ id:Date.now(), itemId:currentItem.id, name:currentItem.name, basePrice:currentItem.price, quantity:qty, extras:[...selectedExtras], note:obs, total:itemTotal });
  updateCartBar();
  closeModal(document.getElementById('custom-modal'));
  showToast(`✅ ${currentItem.name} adicionado!`);
});

document.getElementById('close-custom-modal').onclick = () => closeModal(document.getElementById('custom-modal'));
document.getElementById('custom-modal').addEventListener('click', e => { if(e.target===e.currentTarget) closeModal(e.currentTarget); });

// ═══════════════════════════════════════════════════════════════
//  MODAL CARRINHO
// ═══════════════════════════════════════════════════════════════
function renderCartModal() {
  const container = document.getElementById('cart-items-container');
  container.innerHTML = '';
  if (cart.length === 0) {
    container.innerHTML = '<p style="text-align:center;color:var(--muted);padding:1.5rem 0">Carrinho vazio</p>';
    document.getElementById('cart-total-val').textContent = 'R$ 0,00';
    return;
  }
  cart.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'cart-item-row';
    const extrasText = item.extras.length ? `Extras: ${item.extras.map(e=>e.value).join(', ')}` : '';
    const obsText    = item.note ? `Obs: ${item.note}` : '';
    div.innerHTML = `
      <div class="cart-item-info">
        <div class="cart-item-name">${item.quantity}x ${item.name}</div>
        <div class="cart-item-price">${formatBRL(item.total)}</div>
        ${extrasText||obsText ? `<div class="cart-item-extras">${[extrasText,obsText].filter(Boolean).join(' · ')}</div>` : ''}
      </div>
      <button class="cart-item-remove" onclick="removeCartItem(${idx})">×</button>`;
    container.appendChild(div);
  });
  document.getElementById('cart-total-val').textContent = formatBRL(getCartTotal());
}

window.removeCartItem = function(idx) { cart.splice(idx,1); updateCartBar(); renderCartModal(); };

document.getElementById('cart-bar').addEventListener('click', () => { renderCartModal(); openModal(document.getElementById('cart-modal')); });
document.getElementById('close-cart-modal').onclick = () => closeModal(document.getElementById('cart-modal'));
document.getElementById('cart-modal').addEventListener('click', e => { if(e.target===e.currentTarget) closeModal(e.currentTarget); });

// ═══════════════════════════════════════════════════════════════
//  CADASTRO → ENVIAR PEDIDO
// ═══════════════════════════════════════════════════════════════
document.getElementById('ir-cadastro-btn').addEventListener('click', () => {
  if (cart.length === 0) { showToast('⚠️ Carrinho vazio!','#e63946'); return; }
  closeModal(document.getElementById('cart-modal'));
  // Preenche se já tiver dados salvos
  try {
    const saved = JSON.parse(localStorage.getItem('bazukaClienteMesa'));
    if (saved) {
      document.getElementById('cad-nome').value  = saved.nome  || '';
      document.getElementById('cad-tel').value   = saved.tel   || '';
      document.getElementById('cad-email').value = saved.email || '';
    }
  } catch(e){}
  openModal(document.getElementById('cadastro-modal'));
});
document.getElementById('close-cadastro-modal').onclick = () => closeModal(document.getElementById('cadastro-modal'));
document.getElementById('cadastro-modal').addEventListener('click', e => { if(e.target===e.currentTarget) closeModal(e.currentTarget); });

document.getElementById('confirmar-pedido-btn').addEventListener('click', async () => {
  const nome  = document.getElementById('cad-nome').value.trim();
  const tel   = document.getElementById('cad-tel').value.trim();
  const email = document.getElementById('cad-email').value.trim();
  if (!nome) { showToast('⚠️ Informe seu nome!','#e63946'); return; }
  if (!tel)  { showToast('⚠️ Informe seu telefone!','#e63946'); return; }

  // Salvar dados
  try { localStorage.setItem('bazukaClienteMesa', JSON.stringify({nome,tel,email})); } catch(e){}

  const btn = document.getElementById('confirmar-pedido-btn');
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';

  const obsGeral = document.getElementById('obs-geral').value.trim();
  const payload  = {
    nome_cliente: nome,
    telefone:     tel,
    endereco:     `Mesa ${mesaNum}`,
    pagamento:    'A definir',
    observacao:   obsGeral,
    total:        getCartTotal(),
    itens:        cart.map(i => ({
      nome:       i.name,
      quantidade: i.quantity,
      preco:      i.basePrice,
      extras:     i.extras.map(e => e.value),
      observacao: i.note || ''
    }))
  };

  let pedidoId = null;
  try {
    const res  = await fetch('/pedido', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload) });
    const data = await res.json();
    pedidoId   = data.pedido_id;
  } catch(err) { console.error(err); }

  pedidosTotal += getCartTotal();
  cart = [];
  updateCartBar();

  closeModal(document.getElementById('cadastro-modal'));
  document.getElementById('sucesso-num').textContent = pedidoId ? `#${String(pedidoId).padStart(4,'0')}` : '#????';
  openModal(document.getElementById('sucesso-modal'));

  btn.disabled = false;
  btn.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar Pedido';
  document.getElementById('obs-geral').value = '';
});

document.getElementById('sucesso-ok-btn').onclick = () => closeModal(document.getElementById('sucesso-modal'));

// ═══════════════════════════════════════════════════════════════
//  FECHAR MESA
// ═══════════════════════════════════════════════════════════════
document.getElementById('fechar-mesa-btn').addEventListener('click', () => {
  document.getElementById('fechar-total-val').textContent = formatBRL(pedidosTotal + getCartTotal());
  selectedFecharPay = '';
  document.querySelectorAll('#fechar-pay-grid .garcom-chip').forEach(c => c.classList.remove('selected'));
  openModal(document.getElementById('fechar-modal'));
});
document.getElementById('close-fechar-modal').onclick  = () => closeModal(document.getElementById('fechar-modal'));
document.getElementById('close-fechar-modal2').onclick = () => closeModal(document.getElementById('fechar-modal'));
document.getElementById('fechar-modal').addEventListener('click', e => { if(e.target===e.currentTarget) closeModal(e.currentTarget); });

document.querySelectorAll('#fechar-pay-grid .garcom-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('#fechar-pay-grid .garcom-chip').forEach(c => c.classList.remove('selected'));
    chip.classList.add('selected');
    selectedFecharPay = chip.dataset.pay;
  });
});

document.getElementById('fechar-confirm-btn').addEventListener('click', async () => {
  if (!selectedFecharPay) { showToast('⚠️ Selecione a forma de pagamento!','#e63946'); return; }
  // Envia pedido de fechamento como notificação para o KDS
  const payload = {
    nome_cliente: `Mesa ${mesaNum} — FECHAR`,
    telefone:     '—',
    endereco:     `Mesa ${mesaNum}`,
    pagamento:    selectedFecharPay,
    observacao:   `SOLICITAÇÃO DE FECHAMENTO — Mesa ${mesaNum} — Pagamento: ${selectedFecharPay}`,
    total:        pedidosTotal + getCartTotal(),
    itens:        [{ nome:'⛔ FECHAR MESA', quantidade:1, preco:0, extras:[], observacao:`Forma de pagamento: ${selectedFecharPay}` }]
  };
  try {
    await fetch('/pedido', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload) });
  } catch(e) {}
  closeModal(document.getElementById('fechar-modal'));
  showToast('✅ Garçom notificado para fechar a conta!');
});

// ═══════════════════════════════════════════════════════════════
//  GARÇOM
// ═══════════════════════════════════════════════════════════════
document.getElementById('garcom-btn-hdr').addEventListener('click', () => {
  selectedGarcomMotivo = '';
  document.getElementById('garcom-obs').value = '';
  document.querySelectorAll('#garcom-chips .garcom-chip').forEach(c => c.classList.remove('selected'));
  openModal(document.getElementById('garcom-modal'));
});
document.getElementById('close-garcom-modal').onclick = () => closeModal(document.getElementById('garcom-modal'));
document.getElementById('garcom-modal').addEventListener('click', e => { if(e.target===e.currentTarget) closeModal(e.currentTarget); });

document.querySelectorAll('#garcom-chips .garcom-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('#garcom-chips .garcom-chip').forEach(c => c.classList.remove('selected'));
    chip.classList.add('selected');
    selectedGarcomMotivo = chip.dataset.motivo;
  });
});

document.getElementById('confirmar-garcom-btn').addEventListener('click', async () => {
  if (!selectedGarcomMotivo) { showToast('⚠️ Selecione o motivo!','#e63946'); return; }
  const obs = document.getElementById('garcom-obs').value.trim();
  const payload = {
    nome_cliente: `Mesa ${mesaNum} — GARÇOM`,
    telefone:     '—',
    endereco:     `Mesa ${mesaNum}`,
    pagamento:    '—',
    observacao:   `🔔 CHAMAR GARÇOM — Mesa ${mesaNum} — Motivo: ${selectedGarcomMotivo}${obs?' — '+obs:''}`,
    total:        0,
    itens:        [{ nome:`🔔 Chamado: ${selectedGarcomMotivo}`, quantidade:1, preco:0, extras:[], observacao:obs }]
  };
  try {
    await fetch('/pedido', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload) });
  } catch(e) {}
  closeModal(document.getElementById('garcom-modal'));
  showToast('🔔 Garçom chamado! Aguarde um momento.');
});

// ═══════════════════════════════════════════════════════════════
//  MINI JOGO — DINO RUNNER
// ═══════════════════════════════════════════════════════════════
(function() {
  const overlay  = document.getElementById('kids-game-overlay');
  const canvas   = document.getElementById('dino-canvas');
  const ctx      = canvas.getContext('2d');
  const scoreEl  = document.getElementById('game-score');
  const hiscEl   = document.getElementById('game-hiscore');
  const hintEl   = document.getElementById('game-hint');

  let W = canvas.width, H = canvas.height;
  let hiScore = parseInt(localStorage.getItem('dinoHi')||'0');
  hiscEl.textContent = hiScore;

  // Game state
  let state   = 'idle'; // idle | running | dead
  let score   = 0;
  let frame   = 0;
  let speed   = 5;
  let animId  = null;

  // Dino
  const dino = { x:60, y:H-50, w:32, h:44, vy:0, onGround:true };
  const GRAVITY = 1.2, JUMP_FORCE = -18;

  // Obstacles
  let obstacles = [];
  let nextObs   = 80;

  // Clouds
  let clouds = [{x:300,y:40},{x:500,y:25}];

  function reset() {
    score = 0; frame = 0; speed = 5;
    dino.y = H-50; dino.vy = 0; dino.onGround = true;
    obstacles = []; nextObs = 80;
    clouds = [{x:300,y:40},{x:500,y:25}];
  }

  function jump() {
    if (!dino.onGround) return;
    dino.vy = JUMP_FORCE;
    dino.onGround = false;
    if (state === 'idle' || state === 'dead') { reset(); state = 'running'; hintEl.textContent = '👆 Toque para pular!'; }
  }

  // Input
  document.addEventListener('keydown', e => { if (e.code === 'Space') { e.preventDefault(); if (overlay.classList.contains('is-open')) jump(); } });
  canvas.addEventListener('touchstart', e => { e.preventDefault(); jump(); }, {passive:false});
  canvas.addEventListener('mousedown',  e => { jump(); });

  function drawRoundRect(x,y,w,h,r,fill) {
    ctx.beginPath();
    ctx.roundRect(x,y,w,h,r);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function drawDino(x,y,w,h,dead) {
    const c = dead ? '#e63946' : '#25d366';
    // body
    drawRoundRect(x,y,w,h,8,c);
    // eye
    ctx.beginPath(); ctx.arc(x+w-8, y+10, 4, 0, Math.PI*2);
    ctx.fillStyle = '#fff'; ctx.fill();
    ctx.beginPath(); ctx.arc(x+w-7, y+10, 2, 0, Math.PI*2);
    ctx.fillStyle = '#111'; ctx.fill();
    // legs (animated)
    const legOff = (Math.floor(frame/6)%2===0 && !dead) ? 0 : 6;
    drawRoundRect(x+6,  y+h, 8, 10+legOff, 4, c);
    drawRoundRect(x+18, y+h, 8, 10+(6-legOff), 4, c);
    // tail
    ctx.beginPath();
    ctx.moveTo(x, y+h-8); ctx.lineTo(x-14, y+h+2); ctx.lineTo(x, y+h+4);
    ctx.fillStyle = c; ctx.fill();
  }

  function drawCactus(x) {
    const c = '#2d8a4e';
    drawRoundRect(x+12,H-90,16,60,6,c);
    // arms
    drawRoundRect(x,   H-78, 14, 12, 4, c);
    drawRoundRect(x,   H-86, 10, 24, 4, c);
    drawRoundRect(x+26,H-72, 14, 12, 4, c);
    drawRoundRect(x+28,H-84, 10, 22, 4, c);
  }

  function update() {
    frame++;
    if (state !== 'running') return;
    score++;
    speed = 5 + Math.floor(score/300)*0.8;

    // Dino physics
    dino.vy += GRAVITY;
    dino.y  += dino.vy;
    const ground = H - 50;
    if (dino.y >= ground) { dino.y = ground; dino.vy = 0; dino.onGround = true; }

    // Clouds
    clouds.forEach(c => { c.x -= speed*0.3; });
    if (clouds[0].x < -100) { clouds[0].x = W + 100; clouds[0].y = 20 + Math.random()*40; }
    if (clouds[1].x < -100) { clouds[1].x = W + 200; clouds[1].y = 20 + Math.random()*40; }

    // Obstacles
    nextObs--;
    if (nextObs <= 0) {
      obstacles.push({ x: W+30 });
      nextObs = 60 + Math.floor(Math.random()*60);
    }
    obstacles.forEach(o => { o.x -= speed; });
    obstacles = obstacles.filter(o => o.x > -80);

    // Collision
    obstacles.forEach(o => {
      if (dino.x+dino.w-8 > o.x+12 && dino.x+6 < o.x+40 && dino.y+dino.h > H-90) {
        state = 'dead';
        if (score > hiScore) {
          hiScore = score;
          localStorage.setItem('dinoHi', hiScore);
          hiscEl.textContent = hiScore;
        }
        hintEl.textContent = '💀 Toque para jogar de novo!';
      }
    });
  }

  function draw() {
    ctx.clearRect(0,0,W,H);

    // BG
    ctx.fillStyle = '#111'; ctx.fillRect(0,0,W,H);

    // Ground
    ctx.fillStyle = '#2a2a2a';
    ctx.fillRect(0, H-26, W, 26);
    ctx.fillStyle = '#333';
    ctx.fillRect(0, H-28, W, 2);
    // Ground dashes
    for (let i=0;i<W;i+=60) {
      const dx = (i - (frame*speed*0.5)%60 + 60)%W;
      ctx.fillStyle = '#3a3a3a';
      ctx.fillRect(dx, H-18, 30, 3);
    }

    // Clouds
    clouds.forEach(c => {
      ctx.fillStyle = '#222';
      ctx.beginPath(); ctx.ellipse(c.x, c.y, 35, 15, 0, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(c.x+20, c.y-8, 22, 12, 0, 0, Math.PI*2); ctx.fill();
    });

    // Cacti
    obstacles.forEach(o => drawCactus(o.x));

    // Dino
    drawDino(dino.x, dino.y, dino.w, dino.h, state==='dead');

    // Score
    scoreEl.textContent = score;

    if (state === 'idle') {
      ctx.fillStyle = 'rgba(0,0,0,.6)';
      ctx.fillRect(0,0,W,H);
      ctx.fillStyle = '#ffc107';
      ctx.font = 'bold 22px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🦕 DINO RUNNER', W/2, H/2-20);
      ctx.fillStyle = '#888';
      ctx.font = '16px Nunito, sans-serif';
      ctx.fillText('Toque para começar!', W/2, H/2+12);
      ctx.textAlign = 'left';
    }

    if (state === 'dead') {
      ctx.fillStyle = 'rgba(0,0,0,.5)';
      ctx.fillRect(0,0,W,H);
      ctx.fillStyle = '#e63946';
      ctx.font = 'bold 20px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('💀 Game Over!', W/2, H/2-16);
      ctx.fillStyle = '#ffc107';
      ctx.font = 'bold 16px Nunito, sans-serif';
      ctx.fillText(`Pontuação: ${score}`, W/2, H/2+12);
      ctx.fillStyle = '#666';
      ctx.font = '13px Nunito, sans-serif';
      ctx.fillText('Toque para jogar de novo', W/2, H/2+36);
      ctx.textAlign = 'left';
    }
  }

  function loop() { update(); draw(); animId = requestAnimationFrame(loop); }

  // Open/Close game
  document.getElementById('kids-game-btn').addEventListener('click', () => {
    overlay.classList.add('is-open');
    reset(); state = 'idle';
    hintEl.textContent = '👆 Toque ou pressione ESPAÇO para começar!';
    if (animId) cancelAnimationFrame(animId);
    loop();
  });
  document.getElementById('close-game-btn').addEventListener('click', () => {
    overlay.classList.remove('is-open');
    if (animId) cancelAnimationFrame(animId);
    animId = null;
  });
})();

// ═══════════════════════════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════════════════════════
renderMenu('all');
updateCartBar();