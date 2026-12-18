// Christmas gift board. Data stays in this browser, with sample gifts for the preview.
const STORAGE_KEY = 'christmas-website-gifts-v1';
const PEOPLE_KEY = 'christmas-website-people-v1';
const LOCK_KEY = 'christmas-website-edit-code-v1';
const SHOPPING_KEY = 'christmas-website-shopping-checks-v1';
const PALETTE = ['#B34443', '#39765D', '#D99B36', '#5F84B8', '#8A4A8F', '#3C8C91', '#C56D43', '#6C7B45'];

const samplePeople = [
  { name: 'Mum', budget: 100 },
  { name: 'Dad', budget: 100 },
  { name: 'Leo', budget: 80 },
  { name: 'Sofia', budget: 120 },
  { name: 'Grandma', budget: 70 },
  { name: 'Grandpa', budget: 70 },
  { name: 'Aunt Clara', budget: 60 },
  { name: 'Cousin Maya', budget: 60 }
];

const daysAgo = (days) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().slice(0, 10);
};

const sampleGifts = [
  { id: 'gift-mug', name: 'Hand-painted winter mug', description: 'A cheerful mug for slow weekend breakfasts.', price: 18, person: 'Mum', priority: 2, status: 'idea', productUrl: '', imageUrl: 'https://images.pexels.com/photos/19594931/pexels-photo-19594931.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', imageData: '', shop: '', delivery: '', tracking: '', reserved: false, createdAt: daysAgo(1) },
  { id: 'gift-book', name: 'Illustrated nature journal', description: 'A hardback journal with room for notes and sketches.', price: 24.5, person: 'Leo', priority: 3, status: 'bought', productUrl: '', imageUrl: 'https://images.pexels.com/photos/5175699/pexels-photo-5175699.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', imageData: '', shop: 'Local bookshop', delivery: '', tracking: '', reserved: false, createdAt: daysAgo(2) },
  { id: 'gift-scarf', name: 'Soft green scarf', description: 'Warm, simple, and easy to wear on winter walks.', price: 32, person: 'Sofia', priority: 2, status: 'wrapped', productUrl: '', imageUrl: 'https://images.pexels.com/photos/6630873/pexels-photo-6630873.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', imageData: '', shop: 'Town market', delivery: '', tracking: '', reserved: false, createdAt: daysAgo(3) },
  { id: 'gift-puzzle', name: 'Woodland puzzle', description: 'A colourful puzzle for an afternoon together.', price: 21, person: 'Grandpa', priority: 1, status: 'idea', productUrl: '', imageUrl: 'https://images.pexels.com/photos/41473370/pexels-photo-41473370.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', imageData: '', shop: '', delivery: '', tracking: '', reserved: false, createdAt: daysAgo(9) },
  { id: 'demo-dad-tea', name: 'Stoneware tea set', description: 'A simple teapot and two cups for cosy afternoons.', price: 42, person: 'Dad', priority: 3, status: 'bought', productUrl: '', imageUrl: 'https://images.pexels.com/photos/13694248/pexels-photo-13694248.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', imageData: '', shop: 'Willow Home', delivery: '', tracking: '', reserved: false, createdAt: daysAgo(4) },
  { id: 'demo-grandma-flowers', name: 'Winter garden calendar', description: 'A bright garden photo for every month of the year.', price: 16, person: 'Grandma', priority: 2, status: 'wrapped', productUrl: '', imageUrl: 'https://images.pexels.com/photos/8251148/pexels-photo-8251148.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', imageData: '', shop: 'Paper & Post', delivery: '', tracking: '', reserved: false, createdAt: daysAgo(5) },
  { id: 'demo-aunt-candle', name: 'Cedar and orange candle', description: 'A warm seasonal scent in a reusable glass jar.', price: 22, person: 'Aunt Clara', priority: 1, status: 'idea', productUrl: '', imageUrl: 'https://images.pexels.com/photos/6311850/pexels-photo-6311850.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', imageData: '', shop: '', delivery: '', tracking: '', reserved: false, createdAt: daysAgo(6) },
  { id: 'demo-maya-art', name: 'Watercolour starter set', description: 'Paints, brushes, and a little sketchbook for new ideas.', price: 29, person: 'Cousin Maya', priority: 3, status: 'bought', productUrl: '', imageUrl: 'https://images.pexels.com/photos/8250887/pexels-photo-8250887.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', imageData: '', shop: 'Art Corner', delivery: '', tracking: '', reserved: false, createdAt: daysAgo(2) }
];

const extraDemoGifts = [
  { id: 'demo-extra-mum-book', name: 'Garden recipe book', description: 'Seasonal recipes inspired by a home vegetable garden.', price: 26, person: 'Mum', priority: 2, status: 'idea', imageUrl: 'https://images.pexels.com/photos/8581015/pexels-photo-8581015.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', createdAt: daysAgo(4) },
  { id: 'demo-extra-dad-lamp', name: 'Reading light', description: 'A warm, adjustable light for evening reading.', price: 34, person: 'Dad', priority: 2, status: 'bought', imageUrl: 'https://images.pexels.com/photos/15409515/pexels-photo-15409515.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', shop: 'Willow Home', createdAt: daysAgo(3) },
  { id: 'demo-extra-leo-building', name: 'Wooden building set', description: 'A colourful set for making little houses and towers.', price: 38, person: 'Leo', priority: 3, status: 'idea', imageUrl: 'https://images.pexels.com/photos/34817532/pexels-photo-34817532.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', createdAt: daysAgo(2) },
  { id: 'demo-extra-sofia-headphones', name: 'Colourful headphones', description: 'Comfortable headphones for music and audiobooks.', price: 45, person: 'Sofia', priority: 3, status: 'wrapped', imageUrl: 'https://images.pexels.com/photos/815494/pexels-photo-815494.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', shop: 'Sound House', createdAt: daysAgo(8) },
  { id: 'demo-extra-grandma-plant', name: 'Ceramic planter', description: 'A handmade planter for a sunny windowsill.', price: 19, person: 'Grandma', priority: 1, status: 'idea', imageUrl: 'https://images.pexels.com/photos/18498636/pexels-photo-18498636.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', createdAt: daysAgo(6) },
  { id: 'demo-extra-grandpa-binoculars', name: 'Birdwatching guide', description: 'A friendly guide to birds found in local parks.', price: 17, person: 'Grandpa', priority: 2, status: 'bought', imageUrl: 'https://images.pexels.com/photos/40294469/pexels-photo-40294469.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', shop: 'Local bookshop', createdAt: daysAgo(5) },
  { id: 'demo-extra-clara-tea', name: 'Loose-leaf tea set', description: 'A few fragrant teas with a small reusable infuser.', price: 24, person: 'Aunt Clara', priority: 2, status: 'idea', imageUrl: 'https://images.pexels.com/photos/7136271/pexels-photo-7136271.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', createdAt: daysAgo(1) },
  { id: 'demo-extra-maya-camera', name: 'Instant photo album', description: 'A cheerful album for saving favourite little moments.', price: 16, person: 'Cousin Maya', priority: 1, status: 'wrapped', imageUrl: 'https://images.pexels.com/photos/185933/pexels-photo-185933.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', shop: 'Paper & Post', createdAt: daysAgo(10) },
  { id: 'demo-extra-mum-scarf', name: 'Woven winter throw', description: 'A soft throw for quiet evenings on the sofa.', price: 48, person: 'Mum', priority: 3, status: 'bought', imageUrl: 'https://images.pexels.com/photos/15221845/pexels-photo-15221845.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', shop: 'Willow Home', createdAt: daysAgo(7) },
  { id: 'demo-extra-dad-boardgame', name: 'Family board game', description: 'An easy-to-learn game for a relaxed family night.', price: 31, person: 'Dad', priority: 2, status: 'idea', imageUrl: 'https://images.pexels.com/photos/4691557/pexels-photo-4691557.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', createdAt: daysAgo(2) },
  { id: 'demo-extra-leo-backpack', name: 'Small adventure backpack', description: 'A lightweight bag for day trips and weekend walks.', price: 36, person: 'Leo', priority: 1, status: 'wrapped', imageUrl: 'https://images.pexels.com/photos/8082963/pexels-photo-8082963.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', shop: 'Town market', createdAt: daysAgo(11) },
  { id: 'demo-extra-sofia-sketchbook', name: 'Pocket sketchbook set', description: 'Three small sketchbooks for drawing wherever ideas appear.', price: 14, person: 'Sofia', priority: 2, status: 'idea', imageUrl: 'https://images.pexels.com/photos/31035327/pexels-photo-31035327.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940', createdAt: daysAgo(3) },
  { id: 'demo-archived-grandma-vase', name: 'Blue flower vase', description: 'A little vase for fresh flowers from the garden.', price: 28, person: 'Grandma', priority: 1, status: 'bought', imageUrl: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 16 10%27%3E%3Crect width=%2716%27 height=%2710%27 fill=%27%23ebe6f5%27/%3E%3C/svg%3E', shop: 'Willow Home', archived: true, createdAt: daysAgo(40) },
  { id: 'demo-archived-grandpa-cap', name: 'Classic walking cap', description: 'A comfortable cap for sunny afternoons outdoors.', price: 22, person: 'Grandpa', priority: 1, status: 'wrapped', imageUrl: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 16 10%27%3E%3Crect width=%2716%27 height=%2710%27 fill=%27%23ebe6f5%27/%3E%3C/svg%3E', shop: 'Town market', archived: true, createdAt: daysAgo(45) },
  { id: 'demo-archived-clara-notebook', name: 'Pressed flower notebook', description: 'A neat notebook with a botanical cover and lined pages.', price: 12, person: 'Aunt Clara', priority: 1, status: 'bought', imageUrl: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 16 10%27%3E%3Crect width=%2716%27 height=%2710%27 fill=%27%23ebe6f5%27/%3E%3C/svg%3E', shop: 'Paper & Post', archived: true, createdAt: daysAgo(50) }
];

function readStore(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The preview still works for this session if browser storage is unavailable.
  }
}

let gifts = readStore(STORAGE_KEY, sampleGifts);
let people = readStore(PEOPLE_KEY, samplePeople);
let editingId = '';
let activeView = 'dashboard';
let canEdit = !readStore(LOCK_KEY, '');
let shoppingChecks = new Set(readStore(SHOPPING_KEY, []));

// Add the example family once, without replacing gifts already saved on this device.
const DEMO_SEED_KEY = 'christmas-website-demo-seeded-v2';
if (!readStore(DEMO_SEED_KEY, false)) {
  samplePeople.forEach((samplePerson) => {
    const alreadyExists = people.some((person) => person.name.toLowerCase() === samplePerson.name.toLowerCase());
    if (!alreadyExists) people.push(samplePerson);
  });

  sampleGifts.forEach((sampleGift) => {
    const savedGift = gifts.find((gift) => gift.id === sampleGift.id);
    if (savedGift) {
      if (!savedGift.imageUrl && !savedGift.imageData) savedGift.imageUrl = sampleGift.imageUrl;
    } else {
      gifts.push(sampleGift);
    }
  });

  writeStore(DEMO_SEED_KEY, true);
  saveData();
}

// Add the extra examples once, without replacing gifts already saved on this device.
const EXTRA_DEMO_SEED_KEY = 'christmas-website-extra-demo-seeded-v1';
if (!readStore(EXTRA_DEMO_SEED_KEY, false)) {
  extraDemoGifts.forEach((sampleGift) => {
    if (!gifts.some((gift) => gift.id === sampleGift.id)) gifts.push(sampleGift);
  });
  writeStore(EXTRA_DEMO_SEED_KEY, true);
  saveData();
}

const $ = (selector) => document.querySelector(selector);
const esc = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const money = (value) => new Intl.NumberFormat('en-GB', {
  style: 'currency', currency: 'EUR', maximumFractionDigits: 2
}).format(Number(value) || 0);
const personColor = (name) => {
  const index = Math.max(0, people.findIndex((person) => person.name === name));
  return PALETTE[index % PALETTE.length];
};

function saveData() {
  writeStore(STORAGE_KEY, gifts);
  writeStore(PEOPLE_KEY, people);
}

function savePeople() {
  writeStore(PEOPLE_KEY, people);
}

function activeGifts() {
  return gifts.filter((gift) => !gift.archived);
}

function spentTotal(giftList) {
  return giftList
    .filter((gift) => gift.status === 'bought' || gift.status === 'wrapped')
    .reduce((total, gift) => total + (Number(gift.price) || 0), 0);
}

function priorityStars(priority) {
  return '★'.repeat(Math.max(1, Math.min(3, Number(priority) || 1)));
}

function personTag(name) {
  const color = personColor(name);
  return `<span class="person-tag" style="--person-color:${color}"><span class="person-dot" style="--person-color:${color}"></span>${esc(name || 'Unassigned')}</span>`;
}

function imageMarkup(gift, className = '') {
  const source = gift.imageData || gift.imageUrl;
  if (source) {
    return `<div class="gift-image ${className}"><img src="${esc(source)}" alt="${esc(gift.name)}" loading="lazy" onerror="this.parentElement.innerHTML='🎁';this.parentElement.classList.add('gift-image--empty')"></div>`;
  }
  return `<div class="gift-image gift-image--empty ${className}" aria-label="No product photo yet">🎁</div>`;
}

function giftCard(gift, archived = false) {
  const color = personColor(gift.person);
  const statusLabel = gift.status === 'wrapped' ? 'Wrapped and ready' : gift.status === 'bought' ? 'Bought' : 'Not bought';
  const giftClass = gift.status === 'wrapped' ? 'is-wrapped' : gift.status === 'bought' ? 'is-bought' : '';
  const retailerQuery = encodeURIComponent(gift.name);
  const productLinks = `
    <div class="store-links" aria-label="Search other shops">
      <a href="https://www.google.com/search?tbm=shop&q=${retailerQuery}" target="_blank" rel="noopener">Google Shopping</a>
      <a href="https://www.amazon.es/s?k=${retailerQuery}" target="_blank" rel="noopener">Amazon.es</a>
      <a href="https://www.toyplanet.com/catalogsearch/result/?q=${retailerQuery}" target="_blank" rel="noopener">Toy Planet</a>
      <a href="https://www.elcorteingles.es/search/?s=${retailerQuery}" target="_blank" rel="noopener">El Corte Inglés</a>
      <a href="https://www.google.com/search?tbm=isch&q=${retailerQuery}" target="_blank" rel="noopener">Find an image</a>
    </div>`;

  return `
    <article class="gift-card ${giftClass}" style="--person-color:${color}">
      ${imageMarkup(gift)}
      <div class="gift-card__body">
        <div class="gift-card__top">
          <h3>${esc(gift.name)}</h3>
          <span class="gift-price">${money(gift.price)}</span>
        </div>
        <p class="gift-description">${esc(gift.description || 'No description added yet.')}</p>
        <div class="gift-tags">
          ${personTag(gift.person)}
          <span class="priority" aria-label="Priority ${Number(gift.priority) || 1} out of 3" title="Priority">${priorityStars(gift.priority)}</span>
        </div>
        <div class="gift-details">
          <span>${esc(statusLabel)}${gift.shop ? ` · ${esc(gift.shop)}` : ''}</span>
          ${gift.delivery ? `<span>Expected delivery: ${esc(gift.delivery)}</span>` : ''}
          ${gift.tracking ? `<span>Tracking: ${esc(gift.tracking)}</span>` : ''}
        </div>
        <div class="gift-actions">
          ${!archived ? `<button type="button" class="small-button ${gift.reserved ? 'small-button--green' : ''}" data-action="reserve" data-id="${esc(gift.id)}">${gift.reserved ? 'I’ll get this' : 'I’ll get this'}</button>` : ''}
          ${!archived && canEdit ? `<button type="button" class="small-button small-button--main" data-action="edit" data-id="${esc(gift.id)}">Edit gift</button>` : ''}
          ${!archived && canEdit && gift.status === 'idea' ? `<button type="button" class="small-button" data-action="status" data-status="bought" data-id="${esc(gift.id)}">Mark bought</button>` : ''}
          ${!archived && canEdit && gift.status === 'bought' ? `<button type="button" class="small-button small-button--green" data-action="status" data-status="wrapped" data-id="${esc(gift.id)}">Mark wrapped</button>` : ''}
          ${!archived && gift.productUrl ? `<a class="small-button" href="${esc(gift.productUrl)}" target="_blank" rel="noopener">Product page</a>` : ''}
          ${archived && canEdit ? `<button type="button" class="small-button small-button--main" data-action="restore" data-id="${esc(gift.id)}">Restore gift</button>` : ''}
        </div>
        ${!archived ? productLinks : ''}
        ${gift.reserved ? '<p class="reservation-note">A family member has reserved this gift in this browser.</p>' : ''}
      </div>
    </article>`;
}

function renderCountdown() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingDate = (month, day) => {
    const date = new Date(today.getFullYear(), month, day);
    if (date < today) date.setFullYear(date.getFullYear() + 1);
    return date;
  };

  const updateCountdown = (date, countId, dateId) => {
    const daysLeft = Math.round((date - today) / 86400000);
    $(`#${countId}`).textContent = daysLeft === 0
      ? 'Today!'
      : `${daysLeft} ${daysLeft === 1 ? 'day' : 'days'}`;
    $(`#${dateId}`).textContent = new Intl.DateTimeFormat('en-GB', {
      month: 'long',
      day: 'numeric'
    }).format(date);
  };

  updateCountdown(upcomingDate(11, 25), 'christmas-countdown', 'christmas-date');
  updateCountdown(upcomingDate(0, 6), 'kings-countdown', 'kings-date');
}

function renderStats() {
  const current = activeGifts();
  $('#stat-estimate').textContent = money(current.reduce((sum, gift) => sum + (Number(gift.price) || 0), 0));
  $('#stat-spent').textContent = money(spentTotal(current));
}

function renderBudgets() {
  const root = $('#budget-list');
  if (!people.length) {
    root.innerHTML = '<p class="budget-empty">Add a person to start setting budgets.</p>';
    return;
  }

  root.innerHTML = people.map((person) => {
    const total = spentTotal(activeGifts().filter((gift) => gift.person === person.name));
    const budget = Number(person.budget) || 0;
    const progress = budget > 0 ? Math.min(100, Math.round(total / budget * 100)) : 0;
    const color = personColor(person.name);
    return `
      <div class="budget-row">
        <span class="budget-person"><span class="person-dot" style="--person-color:${color}"></span>${esc(person.name)}</span>
        <div class="progress-track" role="progressbar" aria-label="${esc(person.name)} budget used" aria-valuemin="0" aria-valuemax="${budget}" aria-valuenow="${total}">
          <div class="progress-fill" style="--progress:${progress}%;--person-color:${color}"></div>
        </div>
        <span class="budget-amount"><b>${money(total)}</b> / ${money(budget)}</span>
      </div>`;
  }).join('');
}

function renderBudgetEditor() {
  $('#budget-form').innerHTML = `
    ${people.map((person, index) => `
      <div class="person-budget-edit">
        <label for="budget-${index}">${esc(person.name)}’s budget</label>
        <input id="budget-${index}" type="number" min="0" step="0.01" name="budget-${index}" value="${Number(person.budget) || 0}" aria-label="${esc(person.name)} budget in euros">
      </div>`).join('')}
    <div class="save-budget-row"><button class="np-button" type="submit">Save budgets</button></div>`;
}

function renderWeekly() {
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
  const start = sevenDaysAgo.toISOString().slice(0, 10);
  const rows = people.map((person) => {
    const theirGifts = activeGifts().filter((gift) => gift.person === person.name);
    const addedThisWeek = theirGifts.filter((gift) => (gift.createdAt || '') >= start).length;
    const bought = theirGifts.filter((gift) => gift.status === 'bought' || gift.status === 'wrapped').length;
    const planned = theirGifts.reduce((sum, gift) => sum + (Number(gift.price) || 0), 0);
    return { person, addedThisWeek, bought, planned };
  }).filter((row) => row.planned > 0 || row.addedThisWeek > 0 || row.bought > 0);

  $('#weekly-list').innerHTML = rows.length ? rows.map(({ person, addedThisWeek, bought, planned }) => `
    <div class="weekly-row">
      <div>
        <span class="budget-person">${personTag(person.name)}</span>
        <small>${addedThisWeek} new this week · ${bought} bought</small>
      </div>
      <span class="weekly-total">${money(planned)}</span>
    </div>`).join('') : '<p class="budget-empty">No gifts to recap yet. Add an idea to start the week.</p>';
}

function renderFilters() {
  const selected = $('#person-filter').value || 'all';
  $('#person-filter').innerHTML = `<option value="all">Everyone</option>${people.map((person) => `<option value="${esc(person.name)}">${esc(person.name)}</option>`).join('')}`;
  $('#person-filter').value = people.some((person) => person.name === selected) ? selected : 'all';

  const selectedPerson = $('#person-select').value;
  $('#person-select').innerHTML = `
    <option value="">Choose a person</option>
    ${people.map((person) => `<option value="${esc(person.name)}">${esc(person.name)}</option>`).join('')}
    <option value="__new__">＋ Add a new person</option>`;
  if (selectedPerson && people.some((person) => person.name === selectedPerson)) {
    $('#person-select').value = selectedPerson;
  }
}

function filteredGifts() {
  const query = $('#search-input').value.trim().toLowerCase();
  const person = $('#person-filter').value;
  const status = $('#status-filter').value;
  const sort = $('#sort-select').value;

  let list = activeGifts().filter((gift) => {
    const matchesQuery = !query || `${gift.name} ${gift.description}`.toLowerCase().includes(query);
    const matchesPerson = person === 'all' || gift.person === person;
    const matchesStatus = status === 'all'
      || (status === 'not-bought' && gift.status === 'idea')
      || gift.status === status;
    return matchesQuery && matchesPerson && matchesStatus;
  });

  if (sort === 'price-low') list.sort((a, b) => Number(a.price) - Number(b.price));
  if (sort === 'price-high') list.sort((a, b) => Number(b.price) - Number(a.price));
  if (sort === 'newest') list.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  if (sort === 'priority') list.sort((a, b) => Number(b.priority) - Number(a.priority));
  return list;
}

function renderGifts() {
  const list = filteredGifts();
  const buckets = {
    idea: list.filter((gift) => gift.status === 'idea'),
    bought: list.filter((gift) => gift.status === 'bought'),
    wrapped: list.filter((gift) => gift.status === 'wrapped')
  };
  const targets = [
    ['ideas', buckets.idea],
    ['bought', buckets.bought],
    ['wrapped', buckets.wrapped]
  ];

  targets.forEach(([key, bucket]) => {
    $(`#${key}-count`).textContent = bucket.length;
    $(`#${key}-list`).innerHTML = bucket.length
      ? bucket.map((gift) => giftCard(gift)).join('')
      : '<p class="empty-column">No gifts here yet.</p>';
  });
}

function renderArchive() {
  const archived = gifts.filter((gift) => gift.archived);
  $('#archive-list').innerHTML = archived.length
    ? archived.map((gift) => `<div class="archive-card">${giftCard(gift, true)}</div>`).join('')
    : '<div class="np-panel np-empty" style="grid-column:1/-1">Your archive is empty. Archive a gift from its edit form to keep the active board tidy.</div>';
}

function renderShoppingList() {
  const list = activeGifts().filter((gift) => gift.status === 'idea' || gift.status === 'bought');
  $('#shopping-list').innerHTML = list.length ? list.map((gift) => `
    <label class="shopping-item">
      <input type="checkbox" data-shopping-check="${esc(gift.id)}" ${shoppingChecks.has(gift.id) ? 'checked' : ''}>
      <span>${esc(gift.name)}<small>${esc(gift.person || 'Unassigned')} · ${money(gift.price)}</small></span>
      <span>${gift.status === 'bought' ? 'Bought' : 'To buy'}</span>
    </label>`).join('') : '<p class="np-empty">Nothing left to shop for. All gifts are bought or wrapped!</p>';
}

function render() {
  renderCountdown();
  renderStats();
  renderBudgets();
  renderBudgetEditor();
  renderWeekly();
  renderFilters();
  renderGifts();
  renderArchive();
  renderShoppingList();
  $('#add-gift-button').classList.toggle('is-hidden', !canEdit);
  $('#manage-budgets-button').classList.toggle('is-hidden', !canEdit);
  $('#edit-mode-button').textContent = canEdit ? 'Lock editing' : 'Edit';
}

function openEditor(gift = null) {
  if (!canEdit && !requestEditAccess()) return;
  const form = $('#gift-form');
  form.reset();
  editingId = gift?.id || '';
  $('#editor-title').textContent = gift ? 'Edit gift' : 'Add a gift';
  $('#archive-gift-button').classList.toggle('is-hidden', !gift);
  $('#form-message').textContent = '';
  $('#description-count').textContent = 'Up to 25 words.';
  $('#new-person-fields').classList.add('is-hidden');
  $('#person-select').value = '';

  if (gift) {
    form.elements.id.value = gift.id;
    form.elements.name.value = gift.name || '';
    form.elements.productUrl.value = gift.productUrl || '';
    form.elements.description.value = gift.description || '';
    form.elements.price.value = gift.price ?? '';
    form.elements.person.value = gift.person || '';
    form.elements.priority.value = String(gift.priority || 1);
    form.elements.status.value = gift.status || 'idea';
    form.elements.shop.value = gift.shop || '';
    form.elements.delivery.value = gift.delivery || '';
    form.elements.tracking.value = gift.tracking || '';
    form.elements.imageUrl.value = gift.imageUrl || '';
    form.elements.imageData.value = gift.imageData || '';
    $('#archive-gift-button').textContent = gift.archived ? 'Restore from archive' : 'Archive gift';
  }

  $('#editor-backdrop').hidden = false;
  form.elements.name.focus();
}

function closeEditor() {
  $('#editor-backdrop').hidden = true;
  editingId = '';
}

function requestEditAccess() {
  const savedCode = readStore(LOCK_KEY, '');
  if (!savedCode) {
    const newCode = prompt('Create a simple edit code for this device. This is not account security.');
    if (!newCode) return false;
    writeStore(LOCK_KEY, newCode);
    canEdit = true;
    render();
    return true;
  }

  const enteredCode = prompt('Enter the edit code saved on this device.');
  if (enteredCode !== savedCode) {
    alert('That code does not match. You can still reserve gifts.');
    return false;
  }
  canEdit = true;
  render();
  return true;
}

function setView(view) {
  activeView = view;
  $('#dashboard-view').classList.toggle('is-hidden', view !== 'dashboard');
  $('#shopping-view').classList.toggle('is-visible', view === 'shopping');
  $('#finance-view').classList.toggle('is-visible', view === 'budget');
  $('#archive-view').classList.toggle('is-visible', view === 'archive');
  document.querySelectorAll('[data-view]').forEach((button) => {
    if (button.dataset.view === view) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  if (view === 'shopping') renderShoppingList();
}

function addOrUpdatePerson(name, budget) {
  const cleanName = name.trim();
  if (!cleanName) return '';
  const existing = people.find((person) => person.name.toLowerCase() === cleanName.toLowerCase());
  if (existing) return existing.name;
  people.push({ name: cleanName, budget: Number(budget) || 0 });
  return cleanName;
}

$('#add-gift-button').addEventListener('click', () => openEditor());

$('#edit-mode-button').addEventListener('click', () => {
  if (canEdit) {
    canEdit = false;
    render();
    return;
  }
  if (requestEditAccess()) openEditor();
});

$('#person-select').addEventListener('change', (event) => {
  const isNew = event.target.value === '__new__';
  $('#new-person-fields').classList.toggle('is-hidden', !isNew);
  if (isNew) $('#gift-form').elements.newPerson.focus();
});

$('#gift-form').elements.description.addEventListener('input', (event) => {
  const wordCount = event.target.value.trim() ? event.target.value.trim().split(/\s+/).length : 0;
  $('#description-count').textContent = wordCount > 25
    ? `${wordCount} words. Please keep the description to 25 words or fewer.`
    : `${wordCount} of 25 words.`;
  $('#description-count').style.color = wordCount > 25 ? '#B3261E' : '';
});

$('#gift-form').elements.imageFile.addEventListener('change', (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    $('#form-message').textContent = 'Please choose an image file.';
    return;
  }
  const reader = new FileReader();
  reader.addEventListener('load', () => {
    $('#gift-form').elements.imageData.value = String(reader.result || '');
    $('#form-message').textContent = 'Photo added. Save the gift to keep it.';
  });
  reader.readAsDataURL(file);
});

$('#gift-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const values = new FormData(form);
  const description = String(values.get('description') || '').trim();
  const wordCount = description ? description.split(/\s+/).length : 0;

  if (wordCount > 25) {
    $('#form-message').textContent = 'Please shorten the description to 25 words or fewer.';
    form.elements.description.focus();
    return;
  }

  let person = String(values.get('person') || '');
  if (person === '__new__') {
    person = addOrUpdatePerson(String(values.get('newPerson') || ''), values.get('newPersonBudget'));
    if (!person) {
      $('#form-message').textContent = 'Add the new person’s name first.';
      form.elements.newPerson.focus();
      return;
    }
  }

  const id = editingId || `gift-${Date.now()}`;
  const oldGift = gifts.find((gift) => gift.id === id);
  const gift = {
    id,
    name: String(values.get('name') || '').trim(),
    productUrl: String(values.get('productUrl') || '').trim(),
    description,
    price: Number(values.get('price')) || 0,
    person,
    priority: Number(values.get('priority')) || 1,
    status: String(values.get('status') || 'idea'),
    shop: String(values.get('shop') || '').trim(),
    delivery: String(values.get('delivery') || ''),
    tracking: String(values.get('tracking') || '').trim(),
    imageUrl: String(values.get('imageUrl') || '').trim(),
    imageData: String(values.get('imageData') || ''),
    reserved: oldGift?.reserved || false,
    archived: oldGift?.archived || false,
    createdAt: oldGift?.createdAt || new Date().toISOString().slice(0, 10)
  };

  if (oldGift) {
    gifts = gifts.map((item) => item.id === id ? gift : item);
  } else {
    gifts.unshift(gift);
  }

  saveData();
  closeEditor();
  render();
});

$('#archive-gift-button').addEventListener('click', () => {
  const gift = gifts.find((item) => item.id === editingId);
  if (!gift) return;
  gift.archived = !gift.archived;
  saveData();
  closeEditor();
  render();
});

$('#close-editor').addEventListener('click', closeEditor);
$('#cancel-editor').addEventListener('click', closeEditor);
$('#editor-backdrop').addEventListener('click', (event) => {
  if (event.target === $('#editor-backdrop')) closeEditor();
});

document.querySelectorAll('[data-view]').forEach((button) => {
  button.addEventListener('click', () => setView(button.dataset.view));
});

$('#search-input').addEventListener('input', renderGifts);
$('#person-filter').addEventListener('change', renderGifts);
$('#status-filter').addEventListener('change', renderGifts);
$('#sort-select').addEventListener('change', renderGifts);

$('#manage-budgets-button').addEventListener('click', () => {
  $('#budget-editor').open = true;
  $('#budget-editor').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

$('#budget-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const values = new FormData(event.currentTarget);
  people = people.map((person, index) => ({
    ...person,
    budget: Number(values.get(`budget-${index}`)) || 0
  }));
  savePeople();
  render();
  $('#budget-editor').open = true;
});

$('#print-list-button').addEventListener('click', () => {
  setView('shopping');
  window.print();
});

$('#shopping-print').addEventListener('click', () => window.print());

document.addEventListener('change', (event) => {
  const check = event.target.closest('[data-shopping-check]');
  if (!check) return;
  if (check.checked) shoppingChecks.add(check.dataset.shoppingCheck);
  else shoppingChecks.delete(check.dataset.shoppingCheck);
  writeStore(SHOPPING_KEY, [...shoppingChecks]);
});

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;

  const gift = gifts.find((item) => item.id === button.dataset.id);
  if (!gift) return;

  if (button.dataset.action === 'reserve') {
    gift.reserved = !gift.reserved;
    saveData();
    render();
    return;
  }

  if (button.dataset.action === 'edit') {
    openEditor(gift);
    return;
  }

  if (button.dataset.action === 'status') {
    if (!canEdit && !requestEditAccess()) return;
    gift.status = button.dataset.status;
    saveData();
    render();
    return;
  }

  if (button.dataset.action === 'restore') {
    if (!canEdit && !requestEditAccess()) return;
    gift.archived = false;
    saveData();
    render();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !$('#editor-backdrop').hidden) closeEditor();
});

window.addEventListener('pagehide', () => {
  saveData();
  writeStore(SHOPPING_KEY, [...shoppingChecks]);
});

// Ask the browser to keep this site's saved data when possible.
if (navigator.storage?.persist) {
  navigator.storage.persist().catch(() => {});
}

render();
setInterval(renderCountdown, 60000);