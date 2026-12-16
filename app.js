const UNIT_PRICE = 2300;
const COURIER_FEE = 350;
// Change your WhatsApp order number anytime (country code + number, no '+' or spaces)
const WHATSAPP_NUMBER = '94764735264';

const COLORWAYS = [
  {
    id: 'black',
    title: 'The Serenity Tee',
    name: 'Black',
    edition: 'STAY PRESENT',
    sku: 'TR-01-BLK',
    hex: '#101012',
    tagline: 'Metallic gold TRITON chest mark with gold trident "STAY PRESENT" back print.',
    image: 'assets/images/real/black-front.jpg',
    hoverImage: 'assets/images/real/black-back.jpg',
    gallery: [
      { label: 'Front Fit', src: 'assets/images/real/black-front.jpg' },
      { label: 'Front + Back', src: 'assets/images/real/black-dual.jpg' },
      { label: 'Back Fit', src: 'assets/images/real/black-back.jpg' },
      { label: 'Back Detail', src: 'assets/images/real/black-back-detail.jpg' },
    ],
  },
  {
    id: 'navy',
    title: 'The Romance Tee',
    name: 'Dark Blue',
    edition: 'ROMANCE',
    sku: 'TR-01-NVY',
    hex: '#162238',
    tagline: 'White TRITON chest mark with oversized "ROMANCE" doves back print.',
    image: 'assets/images/real/navy-front.jpg',
    hoverImage: 'assets/images/real/navy-back.jpg',
    gallery: [
      { label: 'Front Fit', src: 'assets/images/real/navy-front.jpg' },
      { label: 'Front + Back', src: 'assets/images/real/navy-dual.jpg' },
      { label: 'Back Print', src: 'assets/images/real/navy-back.jpg' },
      { label: 'Detail', src: 'assets/images/real/navy-angle.jpg' },
    ],
  },
  {
    id: 'sky',
    title: 'The Motion Tee',
    name: 'Light Blue',
    edition: 'WALK IN LIKE YOU OWN IT',
    sku: 'TR-01-SKY',
    hex: '#86B7DF',
    tagline: 'White TRITON chest mark with bold "WALK IN LIKE YOU OWN IT" back print.',
    image: 'assets/images/real/sky-front.jpg',
    hoverImage: 'assets/images/real/sky-back-detail.jpg',
    gallery: [
      { label: 'Front Fit', src: 'assets/images/real/sky-front.jpg' },
      { label: 'Front + Back', src: 'assets/images/real/sky-dual.jpg' },
      { label: 'Back Print', src: 'assets/images/real/sky-back-detail.jpg' },
      { label: 'Detail', src: 'assets/images/real/sky-angle.jpg' },
    ],
  },
  {
    id: 'pink',
    title: 'The Blossom Tee',
    name: 'Pink',
    edition: 'BLOOM IN YOUR OWN WAY',
    sku: 'TR-01-PNK',
    hex: '#F2A9C5',
    tagline: 'Crisp white TRITON chest mark with botanical "BLOOM IN YOUR OWN WAY." back print.',
    image: 'assets/images/real/pink-front.jpg',
    hoverImage: 'assets/images/real/pink-back-detail.jpg',
    gallery: [
      { label: 'Front Fit', src: 'assets/images/real/pink-front.jpg' },
      { label: 'Back Print', src: 'assets/images/real/pink-back-detail.jpg' },
      { label: 'Lookbook 1', src: 'assets/images/real/pink-back-1.jpg' },
      { label: 'Lookbook 2', src: 'assets/images/real/pink-back-2.jpg' },
      { label: 'Lookbook 3', src: 'assets/images/real/pink-back-3.jpg' },
    ],
  },
  {
    id: 'white',
    title: 'The Legacy Tee',
    name: 'White',
    edition: 'LEAVE YOUR MARK',
    sku: 'TR-01-WHT',
    hex: '#F5F5F2',
    tagline: 'Clean black TRITON chest mark with bold "LEAVE YOUR MARK" back print.',
    image: 'assets/images/real/white-front.jpg',
    hoverImage: 'assets/images/real/white-dual.jpg',
    gallery: [
      { label: 'Front Fit', src: 'assets/images/real/white-front.jpg' },
      { label: 'Front + Back', src: 'assets/images/real/white-dual.jpg' },
    ],
  },
];

const SIZES = [
  { id: 'S', hint: 'Size S — Chest 42" · Length 27.5"' },
  { id: 'M', hint: 'Size M — Chest 44" · Length 28"' },
  { id: 'L', hint: 'Size L — Chest 46" · Length 28.5"' },
  { id: 'XL', hint: 'Size XL — Chest 48" · Length 29"' },
];

const state = {
  filter: 'all',
  selectedColorId: 'black',
  selectedPhotoIdx: 0,
  selectedSize: 'L',
  qty: 1,
  bag: loadBag(),
  lastOrderText: '',
};

function loadBag() {
  try {
    const raw = localStorage.getItem('triton_bag_v1');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveBag() {
  try {
    localStorage.setItem('triton_bag_v1', JSON.stringify(state.bag));
  } catch {
    // Ignore storage quota errors
  }
}

function formatLKR(amount) {
  return `LKR ${amount.toLocaleString('en-LK')}`;
}

function getColorById(id) {
  return COLORWAYS.find((c) => c.id === id) || COLORWAYS[0];
}

// DOM Refs
const collectionGrid = document.getElementById('collectionGrid');
const filterTabs = document.getElementById('filterTabs');
const studioImg = document.getElementById('studioImg');
const studioEditionBadge = document.getElementById('studioEditionBadge');
const studioThumbs = document.getElementById('studioThumbs');
const studioSku = document.getElementById('studioSku');
const pdpTitle = document.getElementById('pdpTitle');
const studioColorLabel = document.getElementById('studioColorLabel');
const studioDesc = document.getElementById('studioDesc');
const selectedColorName = document.getElementById('selectedColorName');
const studioSwatches = document.getElementById('studioSwatches');
const studioSizes = document.getElementById('studioSizes');
const fitHint = document.getElementById('fitHint');
const studioQtyEl = document.getElementById('studioQty');
const btnSubtotal = document.getElementById('btnSubtotal');
const packSizeLabel = document.getElementById('packSizeLabel');
const bagCountEl = document.getElementById('bagCount');
const bagDrawer = document.getElementById('bagDrawer');
const bagBackdrop = document.getElementById('bagBackdrop');
const bagItemsEl = document.getElementById('bagItems');
const bagSubtotalEl = document.getElementById('bagSubtotal');
const bagShippingEl = document.getElementById('bagShipping');
const bagTotalEl = document.getElementById('bagTotal');
const bagFooter = document.getElementById('bagFooter');
const checkoutModal = document.getElementById('checkoutModal');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutSummaryBox = document.getElementById('checkoutSummaryBox');
const orderConfirmedView = document.getElementById('orderConfirmedView');
const confirmText = document.getElementById('confirmText');
const sizeModal = document.getElementById('sizeModal');
const toastEl = document.getElementById('toast');

let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

// Render Carnage-Style Collection Grid (Hover Swap + Quick Size Add)
const isTouchOrMobile = () => window.matchMedia('(hover: none), (max-width: 900px)').matches;

function renderCollectionGrid() {
  const items = state.filter === 'all'
    ? COLORWAYS
    : COLORWAYS.filter((c) => c.id === state.filter);

  const quickAddMarkup = (c) => `
    <div class="quick-add-bar">
      <span class="quick-add-label">Quick Add</span>
      <div class="quick-size-row">
        ${SIZES.map((s) => `<button type="button" class="quick-size-btn" data-quick-add-color="${c.id}" data-quick-add-size="${s.id}">${s.id}</button>`).join('')}
      </div>
    </div>
  `;

  collectionGrid.innerHTML = items
    .map(
      (c) => `
    <article class="product-card" data-color="${c.id}">
      <div class="product-media" data-open-color="${c.id}">
        <span class="product-badge">220 GSM</span>
        <img class="img-primary" src="${c.image}" alt="TRITON 220GSM Oversize Tee in ${c.name}" loading="lazy" />
        <img class="img-secondary" src="${c.hoverImage || c.image}" alt="TRITON ${c.name} back print" loading="lazy" />
        ${isTouchOrMobile() ? '' : quickAddMarkup(c)}
      </div>
      <div class="product-info">
        <div class="product-title-row">
          <h3 class="product-name">${c.title}</h3>
          <span class="product-swatch" style="background:${c.hex}" title="${c.name}"></span>
        </div>
        <p class="product-edition">${c.name} · 220GSM Oversize</p>
        <div class="product-price-line">
          <span>${formatLKR(UNIT_PRICE)}</span>
          <button type="button" class="configure-link" data-open-color="${c.id}">View Angles</button>
        </div>
        ${isTouchOrMobile() ? quickAddMarkup(c) : ''}
      </div>
    </article>
  `
    )
    .join('');

  collectionGrid.querySelectorAll('[data-open-color]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-quick-add-color]')) return;
      selectColor(el.getAttribute('data-open-color'));
      document.getElementById('studio').scrollIntoView({ behavior: 'smooth' });
    });
  });

  collectionGrid.querySelectorAll('[data-quick-add-color]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const colorId = btn.getAttribute('data-quick-add-color');
      const size = btn.getAttribute('data-quick-add-size');
      const c = getColorById(colorId);
      addToBag(colorId, size, 1);
      showToast(`Added 1× ${c.name} (${size}) to bag`);
      openBag();
    });
  });
}

if (filterTabs) {
  filterTabs.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.filter = tab.getAttribute('data-filter');
      filterTabs.querySelectorAll('.filter-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderCollectionGrid();
    });
  });
}

// Render Studio / PDP Section
function renderStudio() {
  const color = getColorById(state.selectedColorId);
  const gallery = color.gallery || [{ label: 'Preview', src: color.image }];
  const activePhoto = gallery[state.selectedPhotoIdx] || gallery[0];

  studioImg.src = activePhoto.src;
  studioImg.alt = `${color.title} (${color.name}) — ${activePhoto.label}`;
  studioEditionBadge.textContent = color.title;
  studioSku.textContent = color.sku;
  if (pdpTitle) pdpTitle.textContent = color.title;
  studioColorLabel.textContent = `${color.name.toUpperCase()} — 220GSM OVERSIZE EDITION`;
  studioDesc.textContent = color.tagline;
  selectedColorName.textContent = color.name;
  studioQtyEl.textContent = String(state.qty);
  btnSubtotal.textContent = formatLKR(state.qty * UNIT_PRICE);
  packSizeLabel.textContent = state.selectedSize;

  studioThumbs.innerHTML = gallery
    .map(
      (photo, idx) => `
      <button
        type="button"
        class="thumb-btn ${idx === state.selectedPhotoIdx ? 'active' : ''}"
        data-photo-idx="${idx}"
      >
        <img src="${photo.src}" alt="${color.name} ${photo.label}" />
        <span>${photo.label}</span>
      </button>
    `
    )
    .join('');

  studioThumbs.querySelectorAll('.thumb-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedPhotoIdx = Number(btn.getAttribute('data-photo-idx'));
      renderStudio();
    });
  });

  studioSwatches.innerHTML = COLORWAYS.map(
    (c) => `
    <button
      type="button"
      class="swatch-btn ${c.id === state.selectedColorId ? 'active' : ''}"
      data-color-id="${c.id}"
      role="radio"
      aria-checked="${c.id === state.selectedColorId}"
    >
      <span class="swatch-circle" style="background:${c.hex}"></span>
      <span>${c.name}</span>
    </button>
  `
  ).join('');

  studioSwatches.querySelectorAll('.swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => selectColor(btn.getAttribute('data-color-id')));
  });

  studioSizes.innerHTML = SIZES.map(
    (s) => `
    <button
      type="button"
      class="size-btn ${s.id === state.selectedSize ? 'active' : ''}"
      data-size-id="${s.id}"
      role="radio"
      aria-checked="${s.id === state.selectedSize}"
    >
      ${s.id}
    </button>
  `
  ).join('');

  studioSizes.querySelectorAll('.size-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedSize = btn.getAttribute('data-size-id');
      renderStudio();
    });
  });

  const activeSizeObj = SIZES.find((s) => s.id === state.selectedSize) || SIZES[2];
  fitHint.textContent = activeSizeObj.hint;
}

function selectColor(colorId) {
  state.selectedColorId = colorId;
  state.selectedPhotoIdx = 0;
  renderStudio();
}

// Bag Operations
function addToBag(colorId, size, qty) {
  const existing = state.bag.find((item) => item.colorId === colorId && item.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    state.bag.push({ colorId, size, qty });
  }
  saveBag();
  renderBag();
}

function updateBagQty(index, delta) {
  const item = state.bag[index];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.bag.splice(index, 1);
  }
  saveBag();
  renderBag();
}

function removeBagItem(index) {
  state.bag.splice(index, 1);
  saveBag();
  renderBag();
}

function renderBag() {
  const totalCount = state.bag.reduce((acc, item) => acc + item.qty, 0);
  bagCountEl.textContent = String(totalCount);

  if (state.bag.length === 0) {
    bagItemsEl.innerHTML = `
      <div class="bag-empty">
        <p><strong>YOUR TRITON BAG IS EMPTY</strong></p>
        <p style="font-size:0.84rem;">Select from our 5 heavyweight 220GSM colorways to start your order.</p>
      </div>
    `;
    bagFooter.hidden = true;
    return;
  }

  bagFooter.hidden = false;
  bagItemsEl.innerHTML = state.bag
    .map((item, idx) => {
      const c = getColorById(item.colorId);
      return `
      <div class="bag-item">
        <img src="${c.image}" alt="${c.name}" class="bag-item-img" />
        <div class="bag-item-info">
          <div class="bag-item-top">
            <span class="bag-item-title">${c.title} — ${c.name}</span>
            <button type="button" class="bag-remove" data-remove-idx="${idx}">Remove</button>
          </div>
          <span class="bag-item-meta">SIZE ${item.size} · ${c.sku}</span>
          <div class="bag-item-bottom">
            <div class="mini-qty">
              <button type="button" data-qty-idx="${idx}" data-delta="-1" aria-label="Decrease">−</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-idx="${idx}" data-delta="1" aria-label="Increase">+</button>
            </div>
            <strong>${formatLKR(item.qty * UNIT_PRICE)}</strong>
          </div>
        </div>
      </div>
    `;
    })
    .join('');

  bagItemsEl.querySelectorAll('[data-remove-idx]').forEach((btn) => {
    btn.addEventListener('click', () => removeBagItem(Number(btn.getAttribute('data-remove-idx'))));
  });

  bagItemsEl.querySelectorAll('[data-qty-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-qty-idx'));
      const delta = Number(btn.getAttribute('data-delta'));
      updateBagQty(idx, delta);
    });
  });

  const subtotal = state.bag.reduce((sum, i) => sum + i.qty * UNIT_PRICE, 0);
  const shipping = totalCount >= 3 ? 0 : COURIER_FEE;
  bagSubtotalEl.textContent = formatLKR(subtotal);
  bagShippingEl.textContent = shipping === 0 ? 'FREE (3+ Tees)' : formatLKR(shipping);
  bagTotalEl.textContent = formatLKR(subtotal + shipping);
}

// Drawer / Modal Helpers
function openBag() {
  bagBackdrop.hidden = false;
  bagDrawer.classList.add('open');
  bagDrawer.setAttribute('aria-hidden', 'false');
}

function closeBag() {
  bagBackdrop.hidden = true;
  bagDrawer.classList.remove('open');
  bagDrawer.setAttribute('aria-hidden', 'true');
}

function openCheckout() {
  if (state.bag.length === 0) return;
  closeBag();
  checkoutForm.hidden = false;
  orderConfirmedView.hidden = true;

  const totalCount = state.bag.reduce((acc, i) => acc + i.qty, 0);
  const subtotal = totalCount * UNIT_PRICE;
  const shipping = totalCount >= 3 ? 0 : COURIER_FEE;

  const lines = state.bag
    .map((i) => {
      const c = getColorById(i.colorId);
      return `<div>${i.qty}× ${c.title} (${c.name}, Size ${i.size}) — ${formatLKR(i.qty * UNIT_PRICE)}</div>`;
    })
    .join('');

  checkoutSummaryBox.innerHTML = `
    <div style="margin-bottom:0.45rem;font-weight:700;text-transform:uppercase;font-size:0.76rem;">Order Items (${totalCount})</div>
    ${lines}
    <div style="margin-top:0.55rem;padding-top:0.55rem;border-top:1px solid rgba(255,255,255,0.12);display:flex;justify-content:space-between;">
      <span>Courier: ${shipping === 0 ? 'FREE' : formatLKR(shipping)}</span>
      <strong>Total: ${formatLKR(subtotal + shipping)}</strong>
    </div>
  `;

  checkoutModal.hidden = false;
}

function closeCheckout() {
  checkoutModal.hidden = true;
}

// Event Listeners
document.getElementById('qtyMinus').addEventListener('click', () => {
  if (state.qty > 1) {
    state.qty -= 1;
    renderStudio();
  }
});

document.getElementById('qtyPlus').addEventListener('click', () => {
  if (state.qty < 20) {
    state.qty += 1;
    renderStudio();
  }
});

document.getElementById('addToBagBtn').addEventListener('click', () => {
  const c = getColorById(state.selectedColorId);
  addToBag(state.selectedColorId, state.selectedSize, state.qty);
  showToast(`Added ${state.qty}× ${c.title} (${state.selectedSize}) to bag`);
  openBag();
});

function addFivePack() {
  COLORWAYS.forEach((c) => addToBag(c.id, state.selectedSize, 1));
  showToast(`Added all 5 TRITON colors (Size ${state.selectedSize}) to bag`);
  openBag();
}

document.getElementById('addFullPackBtn').addEventListener('click', addFivePack);
document.getElementById('bannerPackBtn').addEventListener('click', addFivePack);

document.getElementById('bagTrigger').addEventListener('click', openBag);
document.getElementById('closeBagBtn').addEventListener('click', closeBag);
bagBackdrop.addEventListener('click', closeBag);
document.getElementById('proceedCheckoutBtn').addEventListener('click', openCheckout);
document.getElementById('closeCheckoutBtn').addEventListener('click', closeCheckout);

checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const address = document.getElementById('custAddress').value.trim();
  const city = document.getElementById('custCity').value.trim();
  const payment = document.getElementById('paymentMethod').value;

  const totalCount = state.bag.reduce((acc, i) => acc + i.qty, 0);
  const subtotal = totalCount * UNIT_PRICE;
  const shipping = totalCount >= 3 ? 0 : COURIER_FEE;
  const orderId = `TRT-${Math.floor(10000 + Math.random() * 90000)}`;

  const itemSummary = state.bag
    .map((i) => {
      const c = getColorById(i.colorId);
      return `${i.qty}x ${c.title} - ${c.name} (${i.size}) - ${formatLKR(i.qty * UNIT_PRICE)}`;
    })
    .join('\n');

  const totalAmount = subtotal + shipping;
  const courierText = shipping === 0 ? 'FREE (3+ Tees)' : formatLKR(shipping);

  state.lastOrderText = [
    `*TRITON ORDER ${orderId}*`,
    `Customer: ${name}`,
    `Phone: ${phone}`,
    `Address: ${address}, ${city}`,
    `Payment: ${payment}`,
    ``,
    `Items:`,
    itemSummary,
    ``,
    `Subtotal: ${formatLKR(subtotal)}`,
    `Courier: ${courierText}`,
    `*Total: ${formatLKR(totalAmount)}*`,
  ].join('\n');

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(state.lastOrderText)}`;
  const sendWhatsappBtn = document.getElementById('sendWhatsappBtn');
  if (sendWhatsappBtn) {
    sendWhatsappBtn.href = waUrl;
  }

  confirmText.textContent = `Reference ${orderId} ready for ${name} (${city}). ${totalCount} tee(s) — ${formatLKR(totalAmount)} via ${payment}. Send the pre-filled WhatsApp message to confirm your order.`;

  state.bag = [];
  saveBag();
  renderBag();

  checkoutForm.hidden = true;
  orderConfirmedView.hidden = false;

  window.open(waUrl, '_blank', 'noopener,noreferrer');
});

document.getElementById('copyOrderBtn').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(state.lastOrderText);
    showToast('Order summary copied to clipboard');
  } catch {
    showToast('Summary ready');
  }
});

document.getElementById('doneOrderBtn').addEventListener('click', closeCheckout);

// Size Modal
const openSizeModal = () => { sizeModal.hidden = false; };
const closeSizeModalFn = () => { sizeModal.hidden = true; };
document.getElementById('openSizeGuideNav').addEventListener('click', openSizeModal);
document.getElementById('openSizeGuideStudio').addEventListener('click', openSizeModal);
document.getElementById('closeSizeModal').addEventListener('click', closeSizeModalFn);
sizeModal.addEventListener('click', (e) => {
  if (e.target === sizeModal) closeSizeModalFn();
});

// Mobile Navigation Drawer
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNavDrawer = document.getElementById('mobileNavDrawer');
const mobileNavBackdrop = document.getElementById('mobileNavBackdrop');
const closeMobileNavBtn = document.getElementById('closeMobileNavBtn');

function openMobileNav() {
  if (!mobileNavDrawer) return;
  mobileNavBackdrop.hidden = false;
  mobileNavDrawer.classList.add('open');
  mobileNavDrawer.setAttribute('aria-hidden', 'false');
  mobileMenuBtn.setAttribute('aria-expanded', 'true');
}

function closeMobileNav() {
  if (!mobileNavDrawer) return;
  mobileNavBackdrop.hidden = true;
  mobileNavDrawer.classList.remove('open');
  mobileNavDrawer.setAttribute('aria-hidden', 'true');
  mobileMenuBtn.setAttribute('aria-expanded', 'false');
}

if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileNav);
if (closeMobileNavBtn) closeMobileNavBtn.addEventListener('click', closeMobileNav);
if (mobileNavBackdrop) mobileNavBackdrop.addEventListener('click', closeMobileNav);
document.querySelectorAll('#mobileNavDrawer a.mobile-nav-link').forEach((link) => {
  link.addEventListener('click', closeMobileNav);
});
const openSizeGuideMobile = document.getElementById('openSizeGuideMobile');
if (openSizeGuideMobile) {
  openSizeGuideMobile.addEventListener('click', () => {
    closeMobileNav();
    openSizeModal();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMobileNav();
    closeBag();
    closeCheckout();
    closeSizeModalFn();
  }
});

let lastTouchMode = isTouchOrMobile();
window.addEventListener('resize', () => {
  const currentTouchMode = isTouchOrMobile();
  if (currentTouchMode !== lastTouchMode) {
    lastTouchMode = currentTouchMode;
    renderCollectionGrid();
  }
});

// Quick links (hero & footer)
document.querySelectorAll('[data-quick-color]').forEach((link) => {
  link.addEventListener('click', () => {
    selectColor(link.getAttribute('data-quick-color'));
  });
});

// Sync static WhatsApp links with WHATSAPP_NUMBER
document.querySelectorAll('[data-whatsapp-link]').forEach((el) => {
  el.href = `https://wa.me/${WHATSAPP_NUMBER}`;
});

// Init
renderCollectionGrid();
renderStudio();
renderBag();
