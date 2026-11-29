'use strict';

// Vroom Vroom — интерактивный демонстрационный MVP.
// Данные сохраняются в localStorage текущего браузера. Серверной части и реальной оплаты нет.

const STORE = {
  listings: 'vroom_v2_listings',
  favorites: 'vroom_v2_favorites',
  inquiries: 'vroom_v2_inquiries',
  payments: 'vroom_v2_payments',
  profile: 'vroom_v2_profile'
};

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80';

const seedListings = [
  {
    id: 1, type: 'auto', title: 'Kia Rio', make: 'Kia', model: 'Rio', year: 2020, mileage: 62000,
    price: 1450000, engine: '1.6 л', city: 'Москва', body: 'Седан', transmission: 'Автомат', drive: 'Передний',
    img: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=85',
    description: 'Городской автомобиль для ежедневных поездок. В демонстрационном объявлении указаны примерные характеристики и состояние.',
    status: 'active', views: 1240, owner: true, seller: 'Vroom Vroom — демо'
  },
  {
    id: 2, type: 'auto', title: 'Škoda Octavia', make: 'Skoda', model: 'Octavia', year: 2019, mileage: 78000,
    price: 1890000, engine: '1.4 л', city: 'Москва', body: 'Лифтбек', transmission: 'Робот', drive: 'Передний',
    img: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=900&q=85',
    description: 'Практичный автомобиль с вместительным багажником. Объявление демонстрационное, данные не являются предложением о продаже.',
    status: 'moderation', views: 0, owner: true, seller: 'Vroom Vroom — демо'
  },
  {
    id: 3, type: 'auto', title: 'Hyundai Solaris', make: 'Hyundai', model: 'Solaris', year: 2018, mileage: 85000,
    price: 1320000, engine: '1.6 л', city: 'Санкт-Петербург', body: 'Седан', transmission: 'Автомат', drive: 'Передний',
    img: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=900&q=85',
    description: 'Компактный автомобиль для города. Все параметры приведены для демонстрации фильтров каталога.',
    status: 'active', views: 932, owner: false, seller: 'Частный продавец'
  },
  {
    id: 4, type: 'auto', title: 'Toyota Camry', make: 'Toyota', model: 'Camry', year: 2021, mileage: 42000,
    price: 2850000, engine: '2.5 л', city: 'Казань', body: 'Седан', transmission: 'Автомат', drive: 'Передний',
    img: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=900&q=85',
    description: 'Комфортный седан для поездок по городу и трассе. Демонстрационные данные.',
    status: 'active', views: 1570, owner: false, seller: 'Автосалон — демо'
  },
  {
    id: 5, type: 'moto', title: 'Yamaha YZF-R3', make: 'Yamaha', model: 'YZF-R3', year: 2021, mileage: 9000,
    price: 590000, engine: '321 см³', city: 'Москва', body: 'Спорт', transmission: 'Механика', drive: 'Цепь',
    img: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=900&q=85',
    description: 'Лёгкий спортивный мотоцикл. Информация об истории и состоянии должна быть подтверждена отдельно.',
    status: 'active', views: 860, owner: true, seller: 'Vroom Vroom — демо'
  },
  {
    id: 6, type: 'moto', title: 'Kawasaki Ninja 400', make: 'Kawasaki', model: 'Ninja 400', year: 2022, mileage: 6000,
    price: 670000, engine: '399 см³', city: 'Санкт-Петербург', body: 'Спорт', transmission: 'Механика', drive: 'Цепь',
    img: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=85',
    description: 'Спортивный мотоцикл для демонстрации каталога. Перед покупкой рекомендуется осмотр специалистом.',
    status: 'active', views: 714, owner: false, seller: 'Частный продавец'
  },
  {
    id: 7, type: 'moto', title: 'Honda CB650R', make: 'Honda', model: 'CB650R', year: 2020, mileage: 18000,
    price: 890000, engine: '649 см³', city: 'Москва', body: 'Нейкед', transmission: 'Механика', drive: 'Цепь',
    img: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85',
    description: 'Мотоцикл среднего класса. Характеристики и цена приведены как пример работы сайта.',
    status: 'active', views: 641, owner: false, seller: 'Мотосалон — демо'
  },
  {
    id: 8, type: 'auto', title: 'Hyundai Creta', make: 'Hyundai', model: 'Creta', year: 2021, mileage: 45000,
    price: 1950000, engine: '2.0 л', city: 'Казань', body: 'Кроссовер', transmission: 'Автомат', drive: 'Полный',
    img: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=85',
    description: 'Компактный кроссовер. Объявление сохранено как черновик продавца.',
    status: 'draft', views: 0, owner: true, seller: 'Vroom Vroom — демо'
  }
];

const seedInquiries = [
  { id: 101, kind: 'listing', listingId: 1, name: 'Анна', phone: '+7 (900) 000-00-01', email: 'anna@example.test', message: 'Можно посмотреть автомобиль и уточнить, какие документы подготовить?', status: 'new', createdAt: '2026-11-27T11:30:00' },
  { id: 102, kind: 'listing', listingId: 5, name: 'Дмитрий', phone: '+7 (900) 000-00-02', email: 'dmitry@example.test', message: 'Подскажите состояние мотоцикла и возможное время осмотра.', status: 'new', createdAt: '2026-11-28T15:10:00' }
];

const seedProfile = { name: 'Vroom Vroom — демо', phone: '+7 (925) 000-00-00', email: 'seller@example.test', city: 'Москва', about: 'Демонстрационный профиль продавца.' };

function cloneValue(value) { return JSON.parse(JSON.stringify(value)); }
function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return cloneValue(fallback);
    const parsed = JSON.parse(raw);
    return parsed ?? cloneValue(fallback);
  } catch (error) {
    console.warn(`Не удалось прочитать ${key}`, error);
    return cloneValue(fallback);
  }
}
function writeStore(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch (error) { console.warn(`Не удалось сохранить ${key}`, error); showToast('Не удалось сохранить данные браузера. Проверьте свободное место.', 'error'); }
}
function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}
function safeImage(url) {
  const value = String(url || '').trim();
  return /^https?:\/\//i.test(value) ? value : FALLBACK_IMAGE;
}
function money(value) { return new Intl.NumberFormat('ru-RU').format(Number(value) || 0) + ' ₽'; }
function dateLabel(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 'Недавно' : date.toLocaleDateString('ru-RU', { day: '2-digit', month: 'short' });
}
function getListing(id) { return state.listings.find(item => Number(item.id) === Number(id)); }
function listingStatusLabel(status) { return ({ active: 'Активно', moderation: 'На модерации', draft: 'Черновик' })[status] || 'Неизвестно'; }
function statusBadge(status) {
  const cls = status === 'active' ? 'badge--success' : status === 'moderation' ? 'badge--warning' : 'badge--draft';
  return `<span class="badge ${cls}">${listingStatusLabel(status)}</span>`;
}

const state = {
  listings: readStore(STORE.listings, seedListings),
  favorites: readStore(STORE.favorites, []),
  inquiries: readStore(STORE.inquiries, seedInquiries),
  payments: readStore(STORE.payments, []),
  profile: readStore(STORE.profile, seedProfile),
  view: 'client',
  type: 'auto',
  filters: { make: '', budget: '', mileage: '', city: '', query: '', year: '', engine: '' },
  listingFilter: 'all',
  currentSection: 'overview',
  activeListingId: null,
  activeInquiryId: null
};

// При первом запуске записываем демо-данные. Если браузер запретил хранилище,
// интерфейс всё равно работает в памяти текущей вкладки.
try {
  if (!localStorage.getItem(STORE.listings)) writeStore(STORE.listings, state.listings);
  if (!localStorage.getItem(STORE.inquiries)) writeStore(STORE.inquiries, state.inquiries);
  if (!localStorage.getItem(STORE.profile)) writeStore(STORE.profile, state.profile);
} catch (error) {
  console.warn('Хранилище браузера недоступно: изменения будут временными.', error);
}

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function showToast(message, type = 'success') {
  const region = $('#toast-region');
  if (!region) return;
  const toast = document.createElement('div');
  toast.className = `toast${type === 'error' ? ' toast--error' : ''}`;
  toast.innerHTML = `<i class="fa-solid ${type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-check'}"></i><span>${escapeHTML(message)}</span>`;
  region.append(toast);
  window.setTimeout(() => toast.remove(), 3400);
}

function openModal(title, content, options = {}) {
  const modal = $('#app-modal');
  $('#modal-title').textContent = title;
  $('#modal-kicker').textContent = options.kicker || 'VROOM VROOM';
  $('#modal-body').innerHTML = content;
  modal.classList.toggle('modal--wide', Boolean(options.wide));
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  const firstInput = $('#modal-body input, #modal-body select, #modal-body textarea, #modal-body button');
  if (firstInput) window.setTimeout(() => firstInput.focus(), 50);
}
function closeModal() {
  const modal = $('#app-modal');
  modal.classList.remove('open', 'modal--wide');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  state.activeListingId = null;
  state.activeInquiryId = null;
}

function updateFavoritesCount() { $('#favorites-count').textContent = String(state.favorites.length); }
function persistListings() { writeStore(STORE.listings, state.listings); }
function persistFavorites() { writeStore(STORE.favorites, state.favorites); updateFavoritesCount(); }
function persistInquiries() { writeStore(STORE.inquiries, state.inquiries); }
function persistPayments() { writeStore(STORE.payments, state.payments); }

function refreshMakeOptions() {
  const makeSelect = $('#filter-make');
  if (!makeSelect) return;
  const makes = [...new Set(state.listings.filter(item => item.type === state.type && item.status === 'active').map(item => item.make))].sort((a,b) => a.localeCompare(b, 'ru'));
  const selected = state.filters.make;
  makeSelect.innerHTML = '<option value="">Все марки</option>' + makes.map(make => `<option value="${escapeHTML(make)}">${escapeHTML(make)}</option>`).join('');
  if (makes.includes(selected)) makeSelect.value = selected;
  else { state.filters.make = ''; makeSelect.value = ''; }
}

function renderCatalog() {
  refreshMakeOptions();
  const grid = $('#catalog-grid');
  const items = state.listings.filter(item => item.status === 'active' && item.type === state.type).filter(item => {
    const f = state.filters;
    if (f.make && item.make !== f.make) return false;
    if (f.budget && item.price > Number(f.budget)) return false;
    if (f.mileage && item.mileage > Number(f.mileage)) return false;
    if (f.city && item.city !== f.city) return false;
    if (f.year && item.year < Number(f.year)) return false;
    if (f.query) {
      const haystack = `${item.title} ${item.make} ${item.model} ${item.description} ${item.body} ${item.transmission} ${item.drive}`.toLocaleLowerCase('ru');
      if (!haystack.includes(f.query.toLocaleLowerCase('ru'))) return false;
    }
    if (f.engine && !engineWithinLimit(item.engine, Number(f.engine), item.type)) return false;
    return true;
  });

  const sort = $('#sort-select')?.value || 'new';
  items.sort((a,b) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    if (sort === 'year-desc') return b.year - a.year;
    if (sort === 'mileage-asc') return a.mileage - b.mileage;
    return b.id - a.id;
  });

  grid.innerHTML = items.map(item => renderCarCard(item)).join('');
  $('#catalog-empty').classList.toggle('hidden', items.length > 0);
  grid.classList.toggle('hidden', items.length === 0);
  $('#catalog-summary').textContent = `${items.length} ${plural(items.length, ['предложение', 'предложения', 'предложений'])} · ${state.type === 'auto' ? 'автомобили' : 'мотоциклы'}`;
  updateFavoritesCount();
}

function engineWithinLimit(engine, limit, type) {
  const value = Number.parseFloat(String(engine).replace(',', '.'));
  if (!Number.isFinite(value)) return true;
  // Для мотоциклов объём хранится в см³, для автомобилей — в литрах.
  return value <= limit;
}
function syncEngineFilterOptions() {
  const select = $('#filter-engine');
  if (!select) return;
  const previous = select.value;
  if (state.type === 'moto') {
    select.innerHTML = '<option value="">Любой</option><option value="400">До 400 см³</option><option value="650">До 650 см³</option><option value="1000">До 1 000 см³</option>';
  } else {
    select.innerHTML = '<option value="">Любой</option><option value="1.6">До 1.6 л</option><option value="2.0">До 2.0 л</option><option value="3.0">До 3.0 л</option>';
  }
  if ([...select.options].some(option => option.value === previous)) select.value = previous;
  else select.value = '';
}
function plural(n, forms) {
  const x = Math.abs(n) % 100, y = x % 10;
  if (x > 10 && x < 20) return forms[2];
  if (y > 1 && y < 5) return forms[1];
  if (y === 1) return forms[0];
  return forms[2];
}
function renderCarCard(item) {
  const liked = state.favorites.includes(item.id);
  return `<article class="car-card">
    <div class="car-card__img"><img src="${escapeHTML(safeImage(item.img))}" alt="${escapeHTML(item.title)}" loading="lazy" onerror="this.src='${FALLBACK_IMAGE}'">
      <span class="car-card__type">${item.type === 'auto' ? 'АВТОМОБИЛЬ' : 'МОТОЦИКЛ'}</span>
      <button class="fav-btn${liked ? ' active' : ''}" type="button" data-action="favorite" data-id="${item.id}" aria-label="${liked ? 'Убрать из избранного' : 'Добавить в избранное'}"><i class="fa-${liked ? 'solid' : 'regular'} fa-heart"></i></button>
    </div>
    <div class="car-card__info"><h3 class="car-card__title">${escapeHTML(item.title)}</h3><div class="car-card__price">${money(item.price)}</div>
      <div class="car-card__specs">${item.year} г. · ${new Intl.NumberFormat('ru-RU').format(item.mileage)} км · ${escapeHTML(item.engine)}</div>
      <div class="car-card__location"><i class="fa-solid fa-location-dot"></i> ${escapeHTML(item.city)}</div>
      <div class="car-card__footer"><button class="car-card__link" type="button" data-action="details" data-id="${item.id}">Подробнее <i class="fa-solid fa-arrow-right"></i></button><span class="car-card__history">История по запросу</span></div>
    </div>
  </article>`;
}

function setType(type) {
  state.type = type === 'moto' ? 'moto' : 'auto';
  $$('.search-tab').forEach(button => {
    const active = button.dataset.type === state.type;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });
  state.filters.make = '';
  state.filters.engine = '';
  syncEngineFilterOptions();
  renderCatalog();
}

function collectFilters() {
  const form = $('#search-form');
  const data = new FormData(form);
  state.filters = {
    make: String(data.get('make') || ''),
    budget: String(data.get('budget') || ''),
    mileage: String(data.get('mileage') || ''),
    city: String(data.get('city') || ''),
    query: String(data.get('query') || '').trim(),
    year: String(data.get('year') || ''),
    engine: String(data.get('engine') || '')
  };
  renderCatalog();
  $('#catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function clearFilters() {
  $('#search-form').reset();
  state.filters = { make: '', budget: '', mileage: '', city: '', query: '', year: '', engine: '' };
  renderCatalog();
}

function toggleFavorite(id) {
  id = Number(id);
  if (state.favorites.includes(id)) state.favorites = state.favorites.filter(item => item !== id);
  else state.favorites.push(id);
  persistFavorites();
  renderCatalog();
  if ($('#app-modal').classList.contains('open') && $('#modal-title').textContent === 'Избранное') renderFavoritesModal();
  showToast(state.favorites.includes(id) ? 'Добавлено в избранное' : 'Удалено из избранного');
}
function renderFavoritesModal() {
  const items = state.favorites.map(getListing).filter(Boolean);
  const content = items.length ? items.map(item => `<div class="favorite-row">
    <img src="${escapeHTML(safeImage(item.img))}" alt="${escapeHTML(item.title)}" onerror="this.src='${FALLBACK_IMAGE}'">
    <div class="favorite-row__info"><strong>${escapeHTML(item.title)}</strong><span>${money(item.price)}</span><small>${item.year} г. · ${new Intl.NumberFormat('ru-RU').format(item.mileage)} км</small></div>
    <div class="favorite-row__actions"><button class="icon-action" type="button" data-action="details" data-id="${item.id}" aria-label="Подробнее"><i class="fa-solid fa-arrow-up-right-from-square"></i></button><button class="icon-action" type="button" data-action="favorite" data-id="${item.id}" aria-label="Убрать"><i class="fa-solid fa-trash"></i></button></div>
  </div>`).join('') : '<div class="empty-state"><i class="fa-regular fa-heart"></i>Пока ничего не сохранено.<br>Нажмите на сердечко в карточке объявления.</div>';
  openModal('Избранное', content, { kicker: `${items.length} СОХРАНЕНО` });
}

function showListingDetails(id) {
  const item = getListing(id);
  if (!item) return;
  item.views = Number(item.views || 0) + 1;
  persistListings();
  state.activeListingId = item.id;
  const detail = `<div class="modal-product">
    <div><div class="modal-product__image"><img src="${escapeHTML(safeImage(item.img))}" alt="${escapeHTML(item.title)}" onerror="this.src='${FALLBACK_IMAGE}'"></div>
      <div class="detail-banner" style="margin-top:10px"><i class="fa-solid fa-circle-info"></i> Демонстрационное объявление. Перед покупкой запросите актуальную информацию и независимую проверку.</div></div>
    <div><span class="badge badge--outline">${item.type === 'auto' ? 'Автомобиль' : 'Мотоцикл'} · ${escapeHTML(item.city)}</span><h3 style="margin:10px 0 4px;font-size:17px">${escapeHTML(item.title)}</h3><div class="modal-product__price">${money(item.price)}</div>
      <div class="modal-product__specs">
        <div class="spec-item"><small>Год выпуска</small><strong>${item.year}</strong></div><div class="spec-item"><small>Пробег</small><strong>${new Intl.NumberFormat('ru-RU').format(item.mileage)} км</strong></div>
        <div class="spec-item"><small>Двигатель</small><strong>${escapeHTML(item.engine)}</strong></div><div class="spec-item"><small>Кузов / класс</small><strong>${escapeHTML(item.body)}</strong></div>
        <div class="spec-item"><small>Коробка передач</small><strong>${escapeHTML(item.transmission)}</strong></div><div class="spec-item"><small>Привод</small><strong>${escapeHTML(item.drive)}</strong></div>
      </div>
      <p class="modal-product__desc">${escapeHTML(item.description)}</p><p class="modal-product__desc"><i class="fa-solid fa-user"></i> ${escapeHTML(item.seller || 'Продавец')}</p>
      <div class="modal-product__actions"><button type="button" class="btn btn--primary" data-action="ask-seller" data-id="${item.id}"><i class="fa-regular fa-message"></i> Написать продавцу</button><button type="button" class="btn btn--ghost" data-action="service-from-listing" data-id="${item.id}"><i class="fa-solid fa-shield-halved"></i> Проверить историю</button></div>
    </div></div>`;
  openModal('Карточка объявления', detail, { wide: true, kicker: 'ПОДРОБНАЯ ИНФОРМАЦИЯ' });
}

function openInquiryForm(listingId) {
  const item = getListing(listingId);
  if (!item) return;
  state.activeListingId = item.id;
  openModal('Связаться с продавцом', `<p class="modal-footnote" style="margin-top:0;margin-bottom:15px">Ваш вопрос по объявлению <strong>${escapeHTML(item.title)}</strong>. В демо-версии он сохранится в кабинете продавца.</p>
    <form id="inquiry-form" class="form-layout">
      <input type="hidden" name="listingId" value="${item.id}">
      <div class="field"><label for="inq-name">Ваше имя</label><input id="inq-name" name="name" required maxlength="60" placeholder="Как к вам обращаться"></div>
      <div class="field"><label for="inq-phone">Телефон</label><input id="inq-phone" name="phone" required type="tel" maxlength="30" placeholder="+7 ..."></div>
      <div class="field field--full"><label for="inq-email">Электронная почта</label><input id="inq-email" name="email" type="email" maxlength="100" placeholder="name@example.com"></div>
      <div class="field field--full"><label for="inq-message">Сообщение</label><textarea id="inq-message" name="message" required rows="3" maxlength="500" placeholder="Напишите, что хотите уточнить"></textarea></div>
      <div class="form-footnote">Не указывайте пароли, банковские данные и другую конфиденциальную информацию.</div>
      <button class="btn btn--primary" type="submit">Отправить обращение</button>
    </form>`, { kicker: 'ОБРАЩЕНИЕ ПО ОБЪЯВЛЕНИЮ' });
}

const serviceInfo = {
  history: { title: 'Проверка истории', desc: 'Оставьте данные транспорта, по которому нужна проверка. Состав и стоимость услуги подтверждаются отдельно.', needsVin: true },
  documents: { title: 'Помощь с документами', desc: 'Опишите, на каком этапе сделки нужна помощь. Стоимость в исходной концепции — от 2 250 ₽.', needsVin: false },
  legal: { title: 'Юридическая поддержка', desc: 'Расскажите о вопросе по документам или сопровождению сделки.', needsVin: false },
  consultation: { title: 'Консультация по подбору', desc: 'Оставьте контакты и кратко опишите, какой транспорт вы ищете.', needsVin: false }
};
function openServiceForm(kind, listingId = null) {
  const info = serviceInfo[kind] || serviceInfo.consultation;
  const item = listingId ? getListing(listingId) : null;
  state.activeListingId = item ? item.id : null;
  const optionalListing = item ? `<input type="hidden" name="listingId" value="${item.id}"><div class="detail-banner field--full">Запрос по объявлению: <strong>${escapeHTML(item.title)}</strong></div>` : '';
  const vinField = info.needsVin ? `<div class="field field--full"><label for="service-vin">VIN или номер кузова</label><input id="service-vin" name="vin" required maxlength="40" placeholder="Введите VIN или номер кузова"></div>` : '';
  openModal(info.title, `<p class="modal-footnote" style="margin-top:0;margin-bottom:15px">${escapeHTML(info.desc)}</p>
    <form id="service-form" class="form-layout">
      <input type="hidden" name="serviceType" value="${escapeHTML(kind)}">${optionalListing}
      <div class="field"><label for="service-name">Ваше имя</label><input id="service-name" name="name" required maxlength="60" placeholder="Имя"></div>
      <div class="field"><label for="service-phone">Телефон</label><input id="service-phone" name="phone" required type="tel" maxlength="30" placeholder="+7 ..."></div>
      ${vinField}
      <div class="field field--full"><label for="service-email">Электронная почта</label><input id="service-email" name="email" type="email" maxlength="100" placeholder="name@example.com"></div>
      <div class="field field--full"><label for="service-comment">Комментарий</label><textarea id="service-comment" name="comment" rows="3" maxlength="600" placeholder="Опишите задачу"></textarea></div>
      <div class="form-footnote">Отправка формы в этой версии создаёт запись в демо-кабинете, но не отправляет её в реальную службу поддержки.</div>
      <button class="btn btn--primary" type="submit">Отправить заявку</button>
    </form>`, { kicker: 'ЗАЯВКА НА УСЛУГУ' });
}

function renderSellerDashboard() {
  const own = state.listings.filter(item => item.owner);
  const active = own.filter(item => item.status === 'active').length;
  const pending = own.filter(item => item.status === 'moderation').length;
  const newInquiries = state.inquiries.filter(item => item.status === 'new').length;
  $('#stat-active').textContent = String(active);
  $('#stat-pending').textContent = String(pending);
  $('#stat-inquiries').textContent = String(newInquiries);
  $('#sidebar-listings-count').textContent = String(own.length);
  $('#sidebar-inquiries-count').textContent = String(newInquiries);
  $('#new-inquiries-badge').textContent = `${newInquiries} новых`;
  renderOverviewListings();
  renderOverviewInquiries();
  renderListingTable();
  renderInquiryCards();
  renderPromotionSelect();
  renderPayments();
  fillProfileForm();
}
function renderOverviewListings() {
  const own = state.listings.filter(item => item.owner).slice().sort((a,b) => b.id - a.id).slice(0,4);
  $('#overview-listings').innerHTML = own.length ? own.map(item => `<tr><td><div class="listing-item"><img class="listing-img" src="${escapeHTML(safeImage(item.img))}" alt="${escapeHTML(item.title)}" onerror="this.src='${FALLBACK_IMAGE}'"><div class="listing-info"><span class="listing-title">${escapeHTML(item.title)} · ${item.year}</span><span class="listing-price">${money(item.price)}</span></div></div></td><td>${statusBadge(item.status)}</td><td>${Number(item.views || 0).toLocaleString('ru-RU')}</td><td><button class="link-action" type="button" data-action="edit-listing" data-id="${item.id}">Изменить</button></td></tr>`).join('') : '<tr><td colspan="4">Нет объявлений</td></tr>';
}
function renderOverviewInquiries() {
  const recent = state.inquiries.slice().sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0,3);
  $('#overview-inquiries').innerHTML = recent.length ? recent.map(item => `<div class="message-item" role="button" tabindex="0" data-action="open-inquiry" data-id="${item.id}"><div class="message-avatar">${escapeHTML((item.name || 'П').slice(0,1).toUpperCase())}</div><div class="message-body"><strong>${escapeHTML(item.name || 'Покупатель')}</strong><p>${escapeHTML(item.message || item.comment || item.serviceLabel || 'Новое обращение')}</p></div><i class="fa-solid fa-chevron-right messages-arrow"></i></div>`).join('') : '<div class="empty-state">Новых обращений пока нет.</div>';
}
function renderListingTable() {
  const own = state.listings.filter(item => item.owner).filter(item => state.listingFilter === 'all' || item.status === state.listingFilter).sort((a,b) => b.id - a.id);
  const tbody = $('#seller-listings-table');
  tbody.innerHTML = own.map(item => {
    const leadCount = state.inquiries.filter(inquiry => Number(inquiry.listingId) === Number(item.id)).length;
    return `<tr><td><div class="listing-item"><img class="listing-img" src="${escapeHTML(safeImage(item.img))}" alt="${escapeHTML(item.title)}" onerror="this.src='${FALLBACK_IMAGE}'"><div class="listing-info"><span class="listing-title">${escapeHTML(item.title)} · ${item.year}</span><span class="listing-price">${money(item.price)}</span></div></div></td><td>${statusBadge(item.status)}</td><td>${Number(item.views || 0).toLocaleString('ru-RU')}</td><td>${leadCount}</td><td><div class="row-actions"><button class="link-action" type="button" data-action="edit-listing" data-id="${item.id}">Редактировать</button><button class="btn-promote" type="button" data-action="promote-listing" data-id="${item.id}">Продвинуть</button><button class="icon-action" type="button" data-action="delete-listing" data-id="${item.id}" aria-label="Удалить объявление"><i class="fa-regular fa-trash-can"></i></button></div></td></tr>`;
  }).join('');
  $('#seller-listings-empty').classList.toggle('hidden', own.length > 0);
  $('#listing-total-label').textContent = `${own.length} ${plural(own.length, ['объявление', 'объявления', 'объявлений'])}`;
  $$('#listing-tabs button').forEach(btn => btn.classList.toggle('active', btn.dataset.filter === state.listingFilter));
}
function inquiryTypeLabel(item) {
  if (item.kind === 'service') return item.serviceLabel || 'Заявка на услугу';
  const listing = getListing(item.listingId);
  return listing ? `Вопрос: ${listing.title}` : 'Вопрос по объявлению';
}
function renderInquiryCards() {
  const sorted = state.inquiries.slice().sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
  $('#inquiry-total-label').textContent = `${sorted.length} ${plural(sorted.length, ['обращение', 'обращения', 'обращений'])}`;
  $('#all-inquiries').innerHTML = sorted.map(item => `<article class="inquiry-card" role="button" tabindex="0" data-action="open-inquiry" data-id="${item.id}">
    <div class="inquiry-card__top"><div class="inquiry-card__person"><div class="message-avatar">${escapeHTML((item.name || 'П').slice(0,1).toUpperCase())}</div><div><strong>${escapeHTML(item.name || 'Покупатель')}</strong><small>${escapeHTML(inquiryTypeLabel(item))}</small></div></div>${item.status === 'new' ? '<span class="badge badge--warning">Новое</span>' : '<span class="badge badge--success">Обработано</span>'}</div>
    <p class="inquiry-card__message">${escapeHTML(item.message || item.comment || (item.vin ? `Проверка истории: ${item.vin}` : 'Заявка отправлена'))}</p>
    <div class="inquiry-card__meta"><span>${escapeHTML(item.phone || 'Контакт не указан')}</span><span>${dateLabel(item.createdAt)}</span></div>
  </article>`).join('');
  $('#inquiries-empty').classList.toggle('hidden', sorted.length > 0);
}
function renderPromotionSelect(selectedId = null) {
  const select = $('#promo-listing');
  if (!select) return;
  const own = state.listings.filter(item => item.owner);
  select.innerHTML = own.length ? own.map(item => `<option value="${item.id}" ${Number(selectedId) === Number(item.id) ? 'selected' : ''}>${escapeHTML(item.title)} · ${money(item.price)}</option>`).join('') : '<option value="">Сначала добавьте объявление</option>';
}
function renderPayments() {
  const tbody = $('#payments-table');
  tbody.innerHTML = state.payments.slice().reverse().map(payment => {
    const listing = getListing(payment.listingId);
    return `<tr><td>${dateLabel(payment.createdAt)}</td><td>${escapeHTML(payment.title)}</td><td>${escapeHTML(listing?.title || '—')}</td><td>${escapeHTML(payment.priceLabel || 'Уточняется')}</td><td><span class="badge badge--warning">${escapeHTML(payment.status || 'Заявка отправлена')}</span></td></tr>`;
  }).join('');
  $('#payments-empty').classList.toggle('hidden', state.payments.length > 0);
}
function fillProfileForm() {
  const form = $('#profile-form');
  if (!form) return;
  Object.entries(state.profile).forEach(([key,value]) => {
    if (form.elements.namedItem(key)) form.elements.namedItem(key).value = value;
  });
}

function setView(view) {
  state.view = view === 'seller' ? 'seller' : 'client';
  $('#view-client').classList.toggle('hidden', state.view !== 'client');
  $('#view-seller').classList.toggle('hidden', state.view !== 'seller');
  $('#nav-client').classList.toggle('hidden', state.view !== 'client');
  $('#nav-seller').classList.toggle('hidden', state.view !== 'seller');
  $('#btn-role-client').className = `btn btn--small ${state.view === 'client' ? 'btn--primary' : 'btn--ghost'}`;
  $('#btn-role-seller').className = `btn btn--small ${state.view === 'seller' ? 'btn--primary' : 'btn--ghost'}`;
  $('#mobile-nav').classList.add('hidden');
  if (state.view === 'seller') renderSellerDashboard();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function setSellerSection(section) {
  const allowed = ['overview','listings','inquiries','promotion','payments','profile'];
  state.currentSection = allowed.includes(section) ? section : 'overview';
  $$('.seller-section').forEach(panel => panel.classList.toggle('hidden', panel.id !== `seller-${state.currentSection}`));
  $$('.sidebar__link').forEach(button => button.classList.toggle('active', button.dataset.section === state.currentSection));
  if (state.currentSection === 'promotion') renderPromotionSelect();
  if (state.currentSection === 'profile') fillProfileForm();
  if (state.currentSection === 'payments') renderPayments();
  if (state.currentSection === 'inquiries') renderInquiryCards();
  if (state.currentSection === 'listings') renderListingTable();
  $('#seller-sidebar').scrollTo({ left: 0, behavior: 'smooth' });
}

function listingFormMarkup(item = null) {
  const editing = Boolean(item);
  return `<form id="listing-form" class="form-layout">
    <input type="hidden" name="id" value="${item ? item.id : ''}">
    <div class="field"><label for="listing-type">Тип транспорта</label><select id="listing-type" name="type"><option value="auto" ${item?.type !== 'moto' ? 'selected' : ''}>Автомобиль</option><option value="moto" ${item?.type === 'moto' ? 'selected' : ''}>Мотоцикл</option></select></div>
    <div class="field"><label for="listing-make">Марка</label><input id="listing-make" name="make" required maxlength="35" value="${escapeHTML(item?.make || '')}" placeholder="Например, Kia"></div>
    <div class="field"><label for="listing-model">Модель</label><input id="listing-model" name="model" required maxlength="45" value="${escapeHTML(item?.model || '')}" placeholder="Например, Rio"></div>
    <div class="field"><label for="listing-year">Год выпуска</label><input id="listing-year" name="year" type="number" min="1950" max="2027" required value="${item?.year || 2021}"></div>
    <div class="field"><label for="listing-price">Цена, ₽</label><input id="listing-price" name="price" type="number" min="1" max="999999999" required value="${item?.price || ''}" placeholder="1450000"></div>
    <div class="field"><label for="listing-mileage">Пробег, км</label><input id="listing-mileage" name="mileage" type="number" min="0" max="3000000" required value="${item?.mileage ?? ''}" placeholder="62000"></div>
    <div class="field"><label for="listing-engine">Двигатель</label><input id="listing-engine" name="engine" required maxlength="20" value="${escapeHTML(item?.engine || '')}" placeholder="1.6 л / 321 см³"></div>
    <div class="field"><label for="listing-city">Город</label><select id="listing-city" name="city">${['Москва','Санкт-Петербург','Казань','Екатеринбург'].map(city => `<option ${item?.city === city ? 'selected' : ''}>${city}</option>`).join('')}</select></div>
    <div class="field"><label for="listing-body">Кузов / класс</label><input id="listing-body" name="body" maxlength="40" value="${escapeHTML(item?.body || '')}" placeholder="Седан / Спорт"></div>
    <div class="field"><label for="listing-transmission">Коробка передач</label><input id="listing-transmission" name="transmission" maxlength="30" value="${escapeHTML(item?.transmission || '')}" placeholder="Автомат / Механика"></div>
    <div class="field"><label for="listing-drive">Привод</label><input id="listing-drive" name="drive" maxlength="30" value="${escapeHTML(item?.drive || '')}" placeholder="Передний / Цепь"></div>
    <div class="field"><label for="listing-status">Статус</label><select id="listing-status" name="status"><option value="moderation" ${!item || item.status === 'moderation' ? 'selected' : ''}>На модерации</option><option value="active" ${item?.status === 'active' ? 'selected' : ''}>Активно</option><option value="draft" ${item?.status === 'draft' ? 'selected' : ''}>Черновик</option></select></div>
    <div class="field field--full"><label for="listing-image">Ссылка на фотографию (необязательно)</label><input id="listing-image" name="img" type="url" maxlength="500" value="${escapeHTML(item?.img || '')}" placeholder="https://..."></div>
    <div class="field field--full"><label for="listing-description">Описание</label><textarea id="listing-description" name="description" rows="3" maxlength="700" placeholder="Опишите транспорт">${escapeHTML(item?.description || '')}</textarea></div>
    <div class="detail-banner field--full"><i class="fa-solid fa-circle-info"></i> Новое объявление по умолчанию отправляется на модерацию. В демонстрационном режиме публикация управляется статусом вручную.</div>
    <button class="btn btn--primary" type="submit">${editing ? 'Сохранить изменения' : 'Создать объявление'}</button>
  </form>`;
}
function openListingForm(id = null) {
  const item = id ? getListing(id) : null;
  if (id && !item) return;
  openModal(item ? 'Редактировать объявление' : 'Новое объявление', listingFormMarkup(item), { wide: true, kicker: 'УПРАВЛЕНИЕ ПУБЛИКАЦИЕЙ' });
}

function openInquiryDetails(id) {
  const item = state.inquiries.find(inquiry => Number(inquiry.id) === Number(id));
  if (!item) return;
  state.activeInquiryId = item.id;
  const listing = getListing(item.listingId);
  const message = item.message || item.comment || (item.vin ? `VIN / номер кузова: ${item.vin}` : 'Заявка отправлена.');
  const contact = [item.phone, item.email].filter(Boolean).map(escapeHTML).join(' · ') || 'Контакты не указаны';
  openModal('Обращение покупателя', `<div class="inquiry-card" style="cursor:default"><div class="inquiry-card__top"><div class="inquiry-card__person"><div class="message-avatar">${escapeHTML((item.name || 'П').slice(0,1).toUpperCase())}</div><div><strong>${escapeHTML(item.name || 'Покупатель')}</strong><small>${escapeHTML(inquiryTypeLabel(item))}</small></div></div>${item.status === 'new' ? '<span class="badge badge--warning">Новое</span>' : '<span class="badge badge--success">Обработано</span>'}</div><p class="inquiry-card__message">${escapeHTML(message)}</p><div class="inquiry-card__meta"><span>${contact}</span><span>${dateLabel(item.createdAt)}</span></div></div>
    ${listing ? `<div class="detail-banner" style="margin-top:12px">Связанное объявление: <strong>${escapeHTML(listing.title)}</strong> — ${money(listing.price)}</div>` : ''}
    <div class="modal-footnote">Это локальная демонстрационная запись. Для реального ответа покупателю потребуется подключить сервер и канал связи.</div>
    <div class="modal-product__actions" style="margin-top:15px"><button class="btn btn--primary" type="button" data-action="resolve-inquiry" data-id="${item.id}" ${item.status !== 'new' ? 'disabled' : ''}><i class="fa-solid fa-check"></i> Отметить обработанным</button><button class="btn btn--ghost" type="button" data-action="close-modal">Закрыть</button></div>`, { kicker: 'ОБРАЩЕНИЕ / ' + String(item.id) });
}

function handleListingSubmit(form) {
  const data = new FormData(form);
  const id = Number(data.get('id')) || null;
  const make = String(data.get('make') || '').trim();
  const model = String(data.get('model') || '').trim();
  const item = {
    id: id || Math.max(0, ...state.listings.map(listing => Number(listing.id) || 0)) + 1,
    type: data.get('type') === 'moto' ? 'moto' : 'auto',
    title: `${make} ${model}`.trim(), make, model,
    year: Number(data.get('year')), price: Number(data.get('price')), mileage: Number(data.get('mileage')),
    engine: String(data.get('engine') || '').trim(), city: String(data.get('city') || 'Москва'),
    body: String(data.get('body') || '').trim() || (data.get('type') === 'moto' ? 'Мотоцикл' : 'Автомобиль'),
    transmission: String(data.get('transmission') || '').trim() || 'Не указано',
    drive: String(data.get('drive') || '').trim() || 'Не указано',
    img: safeImage(data.get('img') || FALLBACK_IMAGE),
    description: String(data.get('description') || '').trim() || 'Описание не добавлено.',
    status: String(data.get('status') || 'moderation'), views: id ? Number(getListing(id)?.views || 0) : 0,
    owner: true, seller: state.profile.name || 'Продавец'
  };
  if (!make || !model || !Number.isFinite(item.year) || !Number.isFinite(item.price) || item.price < 1 || !Number.isFinite(item.mileage) || item.mileage < 0) {
    showToast('Проверьте обязательные поля объявления.', 'error'); return;
  }
  if (id) {
    const index = state.listings.findIndex(listing => Number(listing.id) === id);
    if (index >= 0) state.listings[index] = item;
    showToast('Изменения объявления сохранены');
  } else {
    state.listings.push(item);
    showToast('Объявление создано и добавлено в кабинет');
  }
  persistListings(); closeModal(); renderSellerDashboard(); renderCatalog();
}
function handleInquirySubmit(form) {
  const data = new FormData(form);
  const listingId = Number(data.get('listingId'));
  state.inquiries.push({ id: Date.now(), kind: 'listing', listingId, name: String(data.get('name')).trim(), phone: String(data.get('phone')).trim(), email: String(data.get('email') || '').trim(), message: String(data.get('message')).trim(), status: 'new', createdAt: new Date().toISOString() });
  persistInquiries(); closeModal(); renderSellerDashboard();
  showToast('Обращение сохранено. Оно появилось в кабинете продавца.');
}
function handleServiceSubmit(form) {
  const data = new FormData(form);
  const kind = String(data.get('serviceType') || 'consultation');
  const item = {
    id: Date.now(), kind: 'service', serviceType: kind,
    serviceLabel: serviceInfo[kind]?.title || 'Заявка на услугу', listingId: Number(data.get('listingId')) || null,
    name: String(data.get('name')).trim(), phone: String(data.get('phone')).trim(), email: String(data.get('email') || '').trim(),
    vin: String(data.get('vin') || '').trim(), comment: String(data.get('comment') || '').trim(), status: 'new', createdAt: new Date().toISOString()
  };
  item.message = item.vin ? `VIN / номер кузова: ${item.vin}. ${item.comment}`.trim() : item.comment || item.serviceLabel;
  state.inquiries.push(item); persistInquiries(); closeModal(); renderSellerDashboard();
  showToast('Заявка сохранена в демонстрационном кабинете.');
}
function handlePromotionSubmit(form) {
  const data = new FormData(form);
  const listingId = Number(data.get('listingId'));
  const listing = getListing(listingId);
  if (!listing) { showToast('Сначала добавьте объявление.', 'error'); return; }
  const goal = ({ 'more-views': 'Больше просмотров', top: 'Выделить в каталоге', consult: 'Подбор формата продвижения' })[String(data.get('goal'))] || 'Продвижение';
  state.payments.push({ id: Date.now(), createdAt: new Date().toISOString(), title: `Продвижение: ${goal}`, listingId, priceLabel: 'от 1 000 ₽', status: 'Заявка отправлена', comment: String(data.get('comment') || '') });
  persistPayments(); form.reset(); renderPayments();
  showToast('Заявка на продвижение добавлена в раздел «Платежи». Оплата не списывалась.');
}
function handleProfileSubmit(form) {
  const data = new FormData(form);
  state.profile = { name: String(data.get('name')).trim(), phone: String(data.get('phone')).trim(), email: String(data.get('email')).trim(), city: String(data.get('city')), about: String(data.get('about') || '').trim() };
  writeStore(STORE.profile, state.profile);
  showToast('Профиль сохранён в этом браузере.');
}

function resolveInquiry(id) {
  const item = state.inquiries.find(inquiry => Number(inquiry.id) === Number(id));
  if (!item) return;
  item.status = 'resolved'; persistInquiries(); closeModal(); renderSellerDashboard();
  showToast('Обращение отмечено как обработанное.');
}
function deleteListing(id) {
  const item = getListing(id);
  if (!item || !item.owner) return;
  if (!window.confirm(`Удалить объявление «${item.title}»?`)) return;
  state.listings = state.listings.filter(listing => Number(listing.id) !== Number(id));
  state.favorites = state.favorites.filter(favId => Number(favId) !== Number(id));
  persistListings(); persistFavorites(); renderSellerDashboard(); renderCatalog();
  showToast('Объявление удалено.');
}
function selectListingForPromotion(id) {
  setView('seller'); setSellerSection('promotion'); renderPromotionSelect(id);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function activatePreset(preset) {
  $$('.tag-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.preset === preset));
  clearFilters();
  if (preset === 'sport') setType('moto');
  else setType('auto');
  if (preset === 'first') { $('#filter-budget').value = '1500000'; state.filters.budget = '1500000'; }
  if (preset === 'fleet') { $('#filter-city').value = 'Москва'; state.filters.city = 'Москва'; }
  renderCatalog(); $('#catalog').scrollIntoView({ behavior: 'smooth' });
}

// Общий обработчик действий — вёрстка остаётся отделённой от логики.
document.addEventListener('click', event => {
  const actionNode = event.target.closest('[data-action]');
  if (!actionNode) {
    if (event.target.id === 'app-modal') closeModal();
    return;
  }
  const action = actionNode.dataset.action;
  const id = actionNode.dataset.id;
  switch (action) {
    case 'home':
      event.preventDefault(); setView('client'); break;
    case 'set-view':
      setView(actionNode.dataset.view); break;
    case 'mobile-menu':
      $('#mobile-nav').classList.toggle('hidden'); break;
    case 'favorites':
      renderFavoritesModal(); break;
    case 'close-modal':
      closeModal(); break;
    case 'favorite':
      toggleFavorite(id); break;
    case 'details':
      showListingDetails(id); break;
    case 'ask-seller':
      openInquiryForm(id); break;
    case 'search-type':
      setType(actionNode.dataset.type); break;
    case 'toggle-advanced': {
      const filters = $('#advanced-filters');
      filters.classList.toggle('hidden');
      $('#advanced-chevron').classList.toggle('fa-chevron-down');
      $('#advanced-chevron').classList.toggle('fa-chevron-up');
      break;
    }
    case 'clear-filters':
      clearFilters(); break;
    case 'preset':
      activatePreset(actionNode.dataset.preset); break;
    case 'service':
      openServiceForm(actionNode.dataset.service); break;
    case 'service-from-listing':
      openServiceForm('history', id); break;
    case 'add-listing':
      openListingForm(); break;
    case 'edit-listing':
      openListingForm(id); break;
    case 'delete-listing':
      deleteListing(id); break;
    case 'promote-listing':
      selectListingForPromotion(id); break;
    case 'seller-section':
      setView('seller'); setSellerSection(actionNode.dataset.section); break;
    case 'listing-filter':
      state.listingFilter = actionNode.dataset.filter; renderListingTable(); break;
    case 'open-inquiry':
      openInquiryDetails(id); break;
    case 'resolve-inquiry':
      resolveInquiry(id); break;
    default:
      break;
  }
});

document.addEventListener('submit', event => {
  const form = event.target;
  const formId = form.getAttribute('id');
  if (formId === 'search-form') { event.preventDefault(); collectFilters(); }
  else if (formId === 'listing-form') { event.preventDefault(); handleListingSubmit(form); }
  else if (formId === 'inquiry-form') { event.preventDefault(); handleInquirySubmit(form); }
  else if (formId === 'service-form') { event.preventDefault(); handleServiceSubmit(form); }
  else if (formId === 'promotion-form') { event.preventDefault(); handlePromotionSubmit(form); }
  else if (formId === 'profile-form') { event.preventDefault(); handleProfileSubmit(form); }
});

$('#sort-select').addEventListener('change', renderCatalog);
$('#filter-make').addEventListener('change', () => { state.filters.make = $('#filter-make').value; });
$$('[data-nav-type]').forEach(link => link.addEventListener('click', () => setType(link.dataset.navType)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('#app-modal').classList.contains('open')) closeModal();
  if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[role="button"][data-action="open-inquiry"]')) {
    event.preventDefault(); openInquiryDetails(event.target.dataset.id);
  }
});

// Инициализация
function init() {
  updateFavoritesCount();
  refreshMakeOptions();
  renderCatalog();
  renderSellerDashboard();
  setSellerSection('overview');
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
