const STORAGE_KEY = 'tasya_life_organizer_v1';
const MONTHS_STORAGE_KEY = 'tasya_life_organizer_months_v1';
const LANG_KEY = 'tasya_life_organizer_lang';

const MONTH_NAMES = {
  id: ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
};

const I18N = {
  id: {
    nav_all: 'Semua',
    nav_months: '← Bulan',
    nav_rundown: 'Rundown',
    nav_expenses: 'Pengeluaran',
    nav_weekly: 'Mingguan',
    nav_tasks: 'Tasking',
    nav_selfcare: 'Self-Care',
    hero_desc: 'Tempat rapi buat atur rundown harian, catat pengeluaran, kejar target mingguan, dan rawat diri—semua dalam satu halaman.',
    cta_open_current: 'Buka Bulan Ini →',
    cta_all_months: '← Pilih Bulan Lain',
    hub_title: 'Pilih Bulan',
    hub_sub: 'Setiap bulan punya catatan rundown, pengeluaran, tasking, dan self-care sendiri biar nggak numpuk.',
    month_badge_now: 'Bulan Ini',
    month_open: 'Buka →',
    month_empty: 'Belum ada isi',
    stat_rundown: 'Rundown Hari Ini',
    stat_expense: 'Pengeluaran Bulan Ini',
    stat_tasks: 'Task Aktif',
    stat_selfcare: 'Progres Self-Care',
    sec_today_weekly: 'hari ini & mingguan',
    card_rundown: 'Rundown Harian',
    btn_clear_done: 'Hapus Selesai',
    ph_rundown: 'Aktivitas (misal: Syuting Reels, Kuliah...)',
    btn_add: 'Tambah',
    card_expenses: 'Pengeluaran',
    lbl_total: 'Total:',
    ph_expense_title: 'Buat apa? (misal: Kopi, Skincare)',
    ph_expense_amt: 'Nominal (Rp)',
    cat_food: 'Makan & Minum',
    cat_shopping: 'Belanja',
    cat_other: 'Lainnya',
    btn_record: 'Catat',
    lbl_budget: 'Target Budget:',
    card_weekly: 'To-Do List Mingguan',
    day_all: 'Semua',
    day_mon_short: 'Sen', day_tue_short: 'Sel', day_wed_short: 'Rab', day_thu_short: 'Kam', day_fri_short: 'Jum', day_sat_short: 'Sab', day_sun_short: 'Min',
    day_mon: 'Senin', day_tue: 'Selasa', day_wed: 'Rabu', day_thu: 'Kamis', day_fri: 'Jumat', day_sat: 'Sabtu', day_sun: 'Minggu',
    ph_weekly: 'Target minggu ini...',
    btn_add_plus: '+ Tambah',
    sec_tasks: 'Tasking',
    sec_tasks_sub: 'Kelompokkan semua kerjaan biar nggak numpuk di kepala.',
    ph_task: 'Tulis task baru...',
    prio_high: 'Prioritas',
    btn_add_task: 'Tambah Task',
    sec_selfcare_sub: 'Rawat badan, kamar tetap rapi, dan kulit tetap glowing.',
    ph_workout: 'Pilates 20m, Jalan 5k...',
    ph_cleaning: 'Ganti sprei, rapihin meja...',
    ph_skincare: 'Step / produk skincare...',
    footer_saved: 'Data tersimpan otomatis di browser kamu (LocalStorage)',
    btn_reset: 'Reset ke Template Awal',
    empty_rundown: 'Belum ada rundown hari ini. Yuk tambah jadwal!',
    empty_expense: 'Belum ada catatan pengeluaran.',
    empty_weekly: 'Belum ada to-do untuk hari ini.',
    empty_task: 'Kosong, aman!',
    empty_routine: 'Belum ada item.',
    rem_prefix: 'Sisa:',
    over_prefix: 'Over:',
    set_budget: 'Set target budget dulu',
    chart_center: 'Kategori',
    chart_empty: 'Belum ada data grafik',
    confirm_reset: 'Reset semua data ke template awal?',
    invalid_json: 'File JSON tidak valid.'
  },
  en: {
    nav_all: 'All',
    nav_months: '← Months',
    nav_rundown: 'Rundown',
    nav_expenses: 'Expenses',
    nav_weekly: 'Weekly',
    nav_tasks: 'Tasks',
    nav_selfcare: 'Self-Care',
    hero_desc: 'A cozy space to plan your daily rundown, track expenses, hit weekly goals, and care for yourself—all on one page.',
    cta_open_current: 'Open This Month →',
    cta_all_months: '← Choose Another Month',
    hub_title: 'Choose a Month',
    hub_sub: 'Each month has its own rundown, expenses, tasks, and self-care tracker so nothing gets cluttered.',
    month_badge_now: 'Current',
    month_open: 'Open →',
    month_empty: 'Empty',
    stat_rundown: "Today's Rundown",
    stat_expense: 'Monthly Spending',
    stat_tasks: 'Active Tasks',
    stat_selfcare: 'Self-Care Progress',
    sec_today_weekly: 'today & weekly',
    card_rundown: 'Daily Rundown',
    btn_clear_done: 'Clear Done',
    ph_rundown: 'Activity (e.g., Film Reels, Study...)',
    btn_add: 'Add',
    card_expenses: 'Expenses',
    lbl_total: 'Total:',
    ph_expense_title: 'What for? (e.g., Coffee, Skincare)',
    ph_expense_amt: 'Amount (Rp)',
    cat_food: 'Food & Drinks',
    cat_shopping: 'Shopping',
    cat_other: 'Others',
    btn_record: 'Save',
    lbl_budget: 'Monthly Budget:',
    card_weekly: 'Weekly To-Do List',
    day_all: 'All',
    day_mon_short: 'Mon', day_tue_short: 'Tue', day_wed_short: 'Wed', day_thu_short: 'Thu', day_fri_short: 'Fri', day_sat_short: 'Sat', day_sun_short: 'Sun',
    day_mon: 'Monday', day_tue: 'Tuesday', day_wed: 'Wednesday', day_thu: 'Thursday', day_fri: 'Friday', day_sat: 'Saturday', day_sun: 'Sunday',
    ph_weekly: 'This week target...',
    btn_add_plus: '+ Add',
    sec_tasks: 'Tasks',
    sec_tasks_sub: 'Group everything neatly so nothing piles up in your head.',
    ph_task: 'Write a new task...',
    prio_high: 'Priority',
    btn_add_task: 'Add Task',
    sec_selfcare_sub: 'Move your body, keep your room tidy, and stay glowing.',
    ph_workout: 'Pilates 20m, 5k walk...',
    ph_cleaning: 'Change sheets, tidy desk...',
    ph_skincare: 'Skincare step / product...',
    footer_saved: 'Data is saved automatically in your browser (LocalStorage)',
    btn_reset: 'Reset to Default Template',
    empty_rundown: 'No rundown yet today. Add your schedule!',
    empty_expense: 'No expenses recorded yet.',
    empty_weekly: 'No to-dos for this day yet.',
    empty_task: 'All clear!',
    empty_routine: 'No items yet.',
    rem_prefix: 'Left:',
    over_prefix: 'Over:',
    set_budget: 'Set a budget target first',
    chart_center: 'Category',
    chart_empty: 'No chart data yet',
    confirm_reset: 'Reset all data to the default template?',
    invalid_json: 'Invalid JSON file.'
  }
};

const DAY_LABELS_EN = {
  Senin: 'Monday', Selasa: 'Tuesday', Rabu: 'Wednesday',
  Kamis: 'Thursday', Jumat: 'Friday', Sabtu: 'Saturday', Minggu: 'Sunday'
};

const TASK_CATEGORIES = [
  { key: 'College', badge: 'badge-green', desc_id: 'Kuliah, tugas, praktikum', desc_en: 'Classes, assignments, labs' },
  { key: 'Work', badge: 'badge-pink', desc_id: 'Kerjaan, project, client', desc_en: 'Work, projects, clients' },
  { key: 'Content', badge: 'badge-pink', desc_id: 'Reels, TikTok, script', desc_en: 'Reels, TikTok, scripts' },
  { key: 'Organization', badge: 'badge-green', desc_id: 'Kepanitiaan & rapat', desc_en: 'Committees & meetings' },
  { key: 'Competition', badge: 'badge-pink', desc_id: 'Lomba & persiapan', desc_en: 'Competitions & prep' },
  { key: 'Others', badge: 'badge-green', desc_id: 'Urusan pribadi lainnya', desc_en: 'Other personal stuff' }
];

const DEFAULT_STATE = {
  rundown: [
    { id: 'r1', time: '07:30', activity: 'Morning skincare & sarapan santai', done: false },
    { id: 'r2', time: '09:30', activity: 'Syuting 2 script Reels (batch recording)', done: false },
    { id: 'r3', time: '13:30', activity: 'Review tugas College & Work', done: false },
    { id: 'r4', time: '17:00', activity: 'Workout ringan / jalan sore', done: false }
  ],
  monthlyBudget: 1500000,
  expenses: [
    { id: 'e1', title: 'Kopi & sarapan', amount: 35000, category: 'Makan & Minum', date: '17 Des' },
    { id: 'e2', title: 'Mic clip-on konten', amount: 85000, category: 'Belanja', date: '16 Des' }
  ],
  weeklyTodos: [
    { id: 'w1', day: 'Kamis', title: 'Rekam & upload Reels #1 (Produktif vs Nggak Enakan)', done: false },
    { id: 'w2', day: 'Sabtu', title: 'Upload Reels #2 (Standar Tinggi vs Nge-push)', done: false },
    { id: 'w3', day: 'Minggu', title: 'Weekly reset & ganti sprei kamar', done: false }
  ],
  tasks: [
    { id: 't1', category: 'College', title: 'Rapihin catatan kuliah', deadline: '', priority: 'Normal', done: false },
    { id: 't2', category: 'Work', title: 'Follow up revisi project', deadline: '', priority: 'High', done: false },
    { id: 't3', category: 'Content', title: 'Edit Reels 45 detik + subtitle', deadline: '', priority: 'High', done: false },
    { id: 't4', category: 'Organization', title: 'Cek jadwal rapat minggu depan', deadline: '', priority: 'Normal', done: false },
    { id: 't5', category: 'Competition', title: 'Brainstorm ide lomba', deadline: '', priority: 'Normal', done: false },
    { id: 't6', category: 'Others', title: 'Beli refill toner & kapas', deadline: '', priority: 'Normal', done: false }
  ],
  workout: [
    { id: 'wo1', title: 'Stretching pagi 10 menit', done: false },
    { id: 'wo2', title: 'Pilates / Cardio 25 menit', done: false },
    { id: 'wo3', title: 'Minum air 2 Liter', done: false }
  ],
  cleaning: [
    { id: 'c1', title: 'Rapihin meja belajar & kabel', done: false },
    { id: 'c2', title: 'Sapu & pel lantai kamar', done: false },
    { id: 'c3', title: 'Ganti sprei & sarung bantal', done: false }
  ],
  skincare: {
    AM: [
      { id: 'sa1', title: 'Gentle Facial Wash', done: false },
      { id: 'sa2', title: 'Hydrating Toner', done: false },
      { id: 'sa3', title: 'Moisturizer', done: false },
      { id: 'sa4', title: 'Sunscreen SPF 50', done: false }
    ],
    PM: [
      { id: 'sp1', title: 'Micellar Water / Cleansing Balm', done: false },
      { id: 'sp2', title: 'Facial Wash', done: false },
      { id: 'sp3', title: 'Serum / Active', done: false },
      { id: 'sp4', title: 'Night Moisturizer', done: false }
    ]
  }
};

function getCurrentMonthKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

function createBlankMonthState() {
  return {
    rundown: [],
    monthlyBudget: 1500000,
    expenses: [],
    weeklyTodos: [],
    tasks: [],
    workout: [],
    cleaning: [],
    skincare: structuredClone(DEFAULT_STATE.skincare)
  };
}

function loadMonthsStore() {
  try {
    const rawMonths = localStorage.getItem(MONTHS_STORAGE_KEY);
    if (rawMonths) {
      const parsed = JSON.parse(rawMonths);
      if (parsed && typeof parsed === 'object') return parsed;
    }
    const legacyRaw = localStorage.getItem(STORAGE_KEY);
    const currentKey = getCurrentMonthKey();
    if (legacyRaw) {
      const legacyParsed = JSON.parse(legacyRaw);
      return { [currentKey]: { ...structuredClone(DEFAULT_STATE), ...legacyParsed } };
    }
    return { [currentKey]: structuredClone(DEFAULT_STATE) };
  } catch {
    return { [getCurrentMonthKey()]: structuredClone(DEFAULT_STATE) };
  }
}

let monthsStore = loadMonthsStore();
let activeMonthKey = getCurrentMonthKey();
let hubYear = Number(activeMonthKey.split('-')[0]);
let isHubView = true;
let state = monthsStore[activeMonthKey] || structuredClone(DEFAULT_STATE);
let currentLang = localStorage.getItem(LANG_KEY) || 'id';
let activeWeeklyFilter = 'All';
let activeSkincareTab = 'AM';

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.id[key] || key;
}

function formatMonthTitle(monthKey) {
  const [y, m] = monthKey.split('-').map(Number);
  const name = MONTH_NAMES[currentLang][m - 1] || '';
  return `${name} ${y}`;
}

function applyLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'id';
  localStorage.setItem(LANG_KEY, currentLang);
  document.documentElement.lang = currentLang;

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });

  setTodayHeader();
  renderMonthlyHub();
  renderAll();
}

function saveState() {
  monthsStore[activeMonthKey] = state;
  localStorage.setItem(MONTHS_STORAGE_KEY, JSON.stringify(monthsStore));
  renderStats();
  if (isHubView) renderMonthlyHub();
}

function openMonth(monthKey) {
  activeMonthKey = monthKey;
  if (!monthsStore[monthKey]) {
    monthsStore[monthKey] = monthKey === getCurrentMonthKey() ? structuredClone(DEFAULT_STATE) : createBlankMonthState();
    localStorage.setItem(MONTHS_STORAGE_KEY, JSON.stringify(monthsStore));
  }
  state = monthsStore[monthKey];
  isHubView = false;

  document.getElementById('monthlyHub').classList.add('hidden');
  document.getElementById('monthWorkspace').classList.remove('hidden');
  document.getElementById('backToMonthsBtn').classList.remove('hidden');
  document.getElementById('heroMonthActionBtn').classList.add('hidden');
  document.getElementById('heroBackMonthsBtn').classList.remove('hidden');

  setTodayHeader();
  setDefaultExpenseDate();
  renderAll();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showMonthlyHub() {
  isHubView = true;
  document.getElementById('monthlyHub').classList.remove('hidden');
  document.getElementById('monthWorkspace').classList.add('hidden');
  document.getElementById('backToMonthsBtn').classList.add('hidden');
  document.getElementById('heroMonthActionBtn').classList.remove('hidden');
  document.getElementById('heroBackMonthsBtn').classList.add('hidden');

  setTodayHeader();
  renderMonthlyHub();
  renderStats();
}

function renderMonthlyHub() {
  const grid = document.getElementById('monthsGrid');
  const yearLabel = document.getElementById('hubYearLabel');
  if (!grid || !yearLabel) return;
  yearLabel.textContent = String(hubYear);

  const currentKey = getCurrentMonthKey();
  const names = MONTH_NAMES[currentLang];

  grid.innerHTML = names
    .map((name, idx) => {
      const mKey = `${hubYear}-${String(idx + 1).padStart(2, '0')}`;
      const data = monthsStore[mKey];
      const isCurrent = mKey === currentKey;
      const exp = data ? data.expenses.reduce((s, x) => s + Number(x.amount || 0), 0) : 0;
      const activeTasks = data ? data.tasks.filter((x) => !x.done).length : 0;
      const rundownCount = data ? data.rundown.length : 0;
      const hasData = Boolean(data && (data.rundown.length || data.expenses.length || data.tasks.length || data.weeklyTodos.length));

      return `
      <button type="button" class="month-card ${isCurrent ? 'is-current' : ''}" onclick="openMonth('${mKey}')">
        <div class="month-card-top">
          <span class="month-name">${name}</span>
          ${isCurrent ? `<span class="badge badge-green">${t('month_badge_now')}</span>` : ''}
        </div>
        <div class="month-stats">
          ${
            hasData
              ? `<span>${t('nav_rundown')}: <strong>${rundownCount}</strong></span>
                 <span>${t('nav_expenses')}: <strong>${formatRupiah(exp)}</strong></span>
                 <span>${t('stat_tasks')}: <strong>${activeTasks}</strong></span>`
              : `<span>${t('month_empty')}</span>`
          }
        </div>
        <span class="month-open-cta">${t('month_open')}</span>
      </button>`;
    })
    .join('');
}

window.openMonth = openMonth;

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function formatRupiah(num) {
  return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function setTodayHeader() {
  const el = document.getElementById('todayDateLabel');
  if (!isHubView) {
    el.textContent = formatMonthTitle(activeMonthKey);
    return;
  }
  const now = new Date();
  el.textContent = now.toLocaleDateString(currentLang === 'en' ? 'en-US' : 'id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

/* ---------- RUNDOWN HARIAN ---------- */
function renderRundown() {
  const list = document.getElementById('rundownList');
  const sorted = [...state.rundown].sort((a, b) => a.time.localeCompare(b.time));
  if (!sorted.length) {
    list.innerHTML = `<li class="empty-state">${t('empty_rundown')}</li>`;
    return;
  }
  list.innerHTML = sorted
    .map(
      (item) => `
      <li class="list-item ${item.done ? 'done' : ''}">
        <div class="item-left">
          <input type="checkbox" class="item-check" ${item.done ? 'checked' : ''} onchange="toggleRundown('${item.id}')" />
          <span class="item-time">${escapeHtml(item.time)}</span>
          <span class="item-text">${escapeHtml(item.activity)}</span>
        </div>
        <button class="btn-del" onclick="deleteRundown('${item.id}')" title="Hapus">×</button>
      </li>`
    )
    .join('');
}

window.toggleRundown = (id) => {
  const item = state.rundown.find((x) => x.id === id);
  if (item) item.done = !item.done;
  saveState();
  renderRundown();
};

window.deleteRundown = (id) => {
  state.rundown = state.rundown.filter((x) => x.id !== id);
  saveState();
  renderRundown();
};

document.getElementById('rundownForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const time = document.getElementById('rundownTime').value;
  const activity = document.getElementById('rundownActivity').value.trim();
  if (!time || !activity) return;
  state.rundown.push({ id: uid(), time, activity, done: false });
  document.getElementById('rundownActivity').value = '';
  saveState();
  renderRundown();
});

document.getElementById('clearDoneRundown').addEventListener('click', () => {
  state.rundown = state.rundown.filter((x) => !x.done);
  saveState();
  renderRundown();
});

/* ---------- PENGELUARAN ---------- */
function setDefaultExpenseDate() {
  const input = document.getElementById('expenseDate');
  if (!input) return;
  const now = new Date();
  const currentKey = getCurrentMonthKey();
  if (activeMonthKey === currentKey) {
    input.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  } else {
    input.value = `${activeMonthKey}-01`;
  }
}

function formatExpenseDate(item) {
  if (item.isoDate) {
    const [y, m, d] = item.isoDate.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString(currentLang === 'en' ? 'en-US' : 'id-ID', {
      day: 'numeric',
      month: 'short'
    });
  }
  return item.date || '';
}

const EXPENSE_CATEGORY_COLORS = {
  'Makan & Minum': '#6E9A27',
  Transport: '#F79AC2',
  College: '#A3C959',
  'Skincare & Self-care': '#EA6DA4',
  Belanja: '#E9B949',
  Lainnya: '#8E847B'
};

const EXPENSE_CATEGORY_EN = {
  'Makan & Minum': 'Food & Drinks',
  Belanja: 'Shopping',
  Lainnya: 'Others'
};

function renderExpenseChart(total) {
  const donut = document.getElementById('expenseDonut');
  const legend = document.getElementById('expenseChartLegend');
  if (!donut || !legend) return;

  if (!state.expenses.length || total <= 0) {
    donut.style.background = 'var(--border)';
    legend.innerHTML = `<li class="empty-state" style="padding:6px 0;text-align:left;">${t('chart_empty')}</li>`;
    return;
  }

  const byCat = {};
  state.expenses.forEach((item) => {
    const cat = item.category || 'Lainnya';
    byCat[cat] = (byCat[cat] || 0) + Number(item.amount || 0);
  });

  const entries = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
  let acc = 0;
  const stops = entries.map(([cat, amt]) => {
    const pct = (amt / total) * 100;
    const start = acc;
    acc += pct;
    const color = EXPENSE_CATEGORY_COLORS[cat] || '#8E847B';
    return `${color} ${start.toFixed(2)}% ${acc.toFixed(2)}%`;
  });

  donut.style.background = `conic-gradient(${stops.join(', ')})`;

  legend.innerHTML = entries
    .map(([cat, amt]) => {
      const color = EXPENSE_CATEGORY_COLORS[cat] || '#8E847B';
      const pct = Math.round((amt / total) * 100);
      const label = currentLang === 'en' ? (EXPENSE_CATEGORY_EN[cat] || cat) : cat;
      return `
      <li class="legend-item">
        <div class="legend-left">
          <span class="legend-dot" style="background:${color};"></span>
          <span class="legend-name">${escapeHtml(label)}</span>
        </div>
        <span class="legend-val">${pct}% · ${formatRupiah(amt)}</span>
      </li>`;
    })
    .join('');
}

function renderExpenses() {
  const list = document.getElementById('expenseList');
  const total = state.expenses.reduce((sum, x) => sum + Number(x.amount || 0), 0);
  document.getElementById('expenseTotalBadge').textContent = formatRupiah(total);
  renderExpenseChart(total);

  const budgetInput = document.getElementById('monthlyBudget');
  budgetInput.value = state.monthlyBudget || '';
  const budget = Number(state.monthlyBudget || 0);
  const remEl = document.getElementById('budgetRemainingText');
  const barEl = document.getElementById('budgetProgressBar');

  if (budget > 0) {
    const remaining = budget - total;
    remEl.textContent = remaining >= 0 ? `${t('rem_prefix')} ${formatRupiah(remaining)}` : `${t('over_prefix')} ${formatRupiah(Math.abs(remaining))}`;
    barEl.style.width = `${Math.min(100, Math.round((total / budget) * 100))}%`;
  } else {
    remEl.textContent = t('set_budget');
    barEl.style.width = '0%';
  }

  if (!state.expenses.length) {
    list.innerHTML = `<li class="empty-state">${t('empty_expense')}</li>`;
    return;
  }

  const sorted = state.expenses
    .slice()
    .reverse()
    .sort((a, b) => (b.isoDate || '').localeCompare(a.isoDate || ''));

  list.innerHTML = sorted
    .map(
      (item) => `
      <li class="list-item">
        <div class="item-left">
          <div>
            <span class="item-text">${escapeHtml(item.title)}</span>
            <span class="item-meta">${escapeHtml(item.category)} · ${escapeHtml(formatExpenseDate(item))}</span>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <span class="item-amount">${formatRupiah(item.amount)}</span>
          <button class="btn-del" onclick="deleteExpense('${item.id}')" title="Hapus">×</button>
        </div>
      </li>`
    )
    .join('');
}

window.deleteExpense = (id) => {
  state.expenses = state.expenses.filter((x) => x.id !== id);
  saveState();
  renderExpenses();
};

document.getElementById('expenseForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('expenseTitle').value.trim();
  const amount = Number(document.getElementById('expenseAmount').value);
  const isoDate = document.getElementById('expenseDate').value;
  const category = document.getElementById('expenseCategory').value;
  if (!title || amount <= 0) return;
  const fallbackDate = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
  state.expenses.push({ id: uid(), title, amount, category, isoDate, date: fallbackDate });
  document.getElementById('expenseTitle').value = '';
  document.getElementById('expenseAmount').value = '';
  saveState();
  renderExpenses();
});

document.getElementById('monthlyBudget').addEventListener('change', (e) => {
  state.monthlyBudget = Number(e.target.value) || 0;
  saveState();
  renderExpenses();
});

/* ---------- TO-DO MINGGUAN ---------- */
function renderWeekly() {
  const list = document.getElementById('weeklyList');
  const filtered =
    activeWeeklyFilter === 'All'
      ? state.weeklyTodos
      : state.weeklyTodos.filter((x) => x.day === activeWeeklyFilter);

  if (!filtered.length) {
    list.innerHTML = `<li class="empty-state">${t('empty_weekly')}</li>`;
    return;
  }

  list.innerHTML = filtered
    .map(
      (item) => {
        const dayText = currentLang === 'en' ? (DAY_LABELS_EN[item.day] || item.day) : item.day;
        return `
      <li class="list-item ${item.done ? 'done' : ''}">
        <div class="item-left">
          <input type="checkbox" class="item-check" ${item.done ? 'checked' : ''} onchange="toggleWeekly('${item.id}')" />
          <span class="item-day">${escapeHtml(dayText)}</span>
          <span class="item-text">${escapeHtml(item.title)}</span>
        </div>
        <button class="btn-del" onclick="deleteWeekly('${item.id}')" title="Hapus">×</button>
      </li>`;
      }
    )
    .join('');
}

window.toggleWeekly = (id) => {
  const item = state.weeklyTodos.find((x) => x.id === id);
  if (item) item.done = !item.done;
  saveState();
  renderWeekly();
};

window.deleteWeekly = (id) => {
  state.weeklyTodos = state.weeklyTodos.filter((x) => x.id !== id);
  saveState();
  renderWeekly();
};

document.getElementById('weeklyForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const day = document.getElementById('weeklyDay').value;
  const title = document.getElementById('weeklyTitle').value.trim();
  if (!title) return;
  state.weeklyTodos.push({ id: uid(), day, title, done: false });
  document.getElementById('weeklyTitle').value = '';
  saveState();
  renderWeekly();
});

document.getElementById('weeklyDayFilter').addEventListener('click', (e) => {
  if (!e.target.matches('.chip')) return;
  document.querySelectorAll('#weeklyDayFilter .chip').forEach((c) => c.classList.remove('active'));
  e.target.classList.add('active');
  activeWeeklyFilter = e.target.dataset.day;
  renderWeekly();
});

/* ---------- TASKING (6 KATEGORI) ---------- */
function renderTasks() {
  const grid = document.getElementById('tasksGrid');
  grid.innerHTML = TASK_CATEGORIES.map((cat) => {
    const items = state.tasks.filter((t) => t.category === cat.key);
    const activeCount = items.filter((t) => !t.done).length;
    const listHtml = items.length
      ? items
          .map(
            (t) => `
          <li class="list-item ${t.done ? 'done' : ''}">
            <div class="item-left">
              <input type="checkbox" class="item-check" ${t.done ? 'checked' : ''} onchange="toggleTask('${t.id}')" />
              ${t.priority === 'High' ? '<span class="priority-dot" title="Prioritas"></span>' : ''}
              <div>
                <span class="item-text">${escapeHtml(t.title)}</span>
                ${t.deadline ? `<span class="item-meta">Due: ${escapeHtml(t.deadline)}</span>` : ''}
              </div>
            </div>
            <button class="btn-del" onclick="deleteTask('${t.id}')" title="Hapus">×</button>
          </li>`
          )
          .join('')
      : `<li class="empty-state">${t('empty_task')}</li>`;

    const descText = currentLang === 'en' ? cat.desc_en : cat.desc_id;
    return `
      <article class="paper-card">
        <div class="card-head">
          <div>
            <span class="badge ${cat.badge}">${descText}</span>
            <h3>${cat.key}</h3>
          </div>
          <span class="count-pill">${activeCount}</span>
        </div>
        <ul class="item-list compact-list">${listHtml}</ul>
      </article>`;
  }).join('');
}

window.toggleTask = (id) => {
  const item = state.tasks.find((x) => x.id === id);
  if (item) item.done = !item.done;
  saveState();
  renderTasks();
};

window.deleteTask = (id) => {
  state.tasks = state.tasks.filter((x) => x.id !== id);
  saveState();
  renderTasks();
};

document.getElementById('taskForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const category = document.getElementById('taskCategory').value;
  const title = document.getElementById('taskTitle').value.trim();
  const deadline = document.getElementById('taskDeadline').value;
  const priority = document.getElementById('taskPriority').value;
  if (!title) return;
  state.tasks.push({ id: uid(), category, title, deadline, priority, done: false });
  document.getElementById('taskTitle').value = '';
  document.getElementById('taskDeadline').value = '';
  saveState();
  renderTasks();
});

/* ---------- SELF-CARE: WORKOUT, CLEANING, SKINCARE ---------- */
function renderSimpleRoutine(listId, countId, items, type) {
  const list = document.getElementById(listId);
  if (countId) {
    const doneCount = items.filter((x) => x.done).length;
    document.getElementById(countId).textContent = `${doneCount}/${items.length}`;
  }
  if (!items.length) {
    list.innerHTML = `<li class="empty-state">${t('empty_routine')}</li>`;
    return;
  }
  list.innerHTML = items
    .map(
      (item) => `
      <li class="list-item ${item.done ? 'done' : ''}">
        <div class="item-left">
          <input type="checkbox" class="item-check" ${item.done ? 'checked' : ''} onchange="toggleRoutine('${type}', '${item.id}')" />
          <span class="item-text">${escapeHtml(item.title)}</span>
        </div>
        <button class="btn-del" onclick="deleteRoutine('${type}', '${item.id}')" title="Hapus">×</button>
      </li>`
    )
    .join('');
}

function getRoutineArray(type) {
  if (type === 'workout') return state.workout;
  if (type === 'cleaning') return state.cleaning;
  return state.skincare[activeSkincareTab];
}

window.toggleRoutine = (type, id) => {
  const arr = getRoutineArray(type);
  const item = arr.find((x) => x.id === id);
  if (item) item.done = !item.done;
  saveState();
  renderAllRoutines();
};

window.deleteRoutine = (type, id) => {
  if (type === 'workout') state.workout = state.workout.filter((x) => x.id !== id);
  else if (type === 'cleaning') state.cleaning = state.cleaning.filter((x) => x.id !== id);
  else state.skincare[activeSkincareTab] = state.skincare[activeSkincareTab].filter((x) => x.id !== id);
  saveState();
  renderAllRoutines();
};

function renderAllRoutines() {
  renderSimpleRoutine('workoutList', 'workoutCount', state.workout, 'workout');
  renderSimpleRoutine('cleaningList', 'cleaningCount', state.cleaning, 'cleaning');
  renderSimpleRoutine('skincareList', null, state.skincare[activeSkincareTab], 'skincare');
}

document.getElementById('workoutForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('workoutTitle').value.trim();
  if (!title) return;
  state.workout.push({ id: uid(), title, done: false });
  document.getElementById('workoutTitle').value = '';
  saveState();
  renderAllRoutines();
});

document.getElementById('cleaningForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('cleaningTitle').value.trim();
  if (!title) return;
  state.cleaning.push({ id: uid(), title, done: false });
  document.getElementById('cleaningTitle').value = '';
  saveState();
  renderAllRoutines();
});

document.getElementById('skincareForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('skincareTitle').value.trim();
  if (!title) return;
  state.skincare[activeSkincareTab].push({ id: uid(), title, done: false });
  document.getElementById('skincareTitle').value = '';
  saveState();
  renderAllRoutines();
});

document.querySelectorAll('.skincare-tabs .chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.skincare-tabs .chip').forEach((c) => c.classList.remove('active'));
    btn.classList.add('active');
    activeSkincareTab = btn.dataset.routine;
    renderAllRoutines();
  });
});

/* ---------- SUMMARY STATS ---------- */
function renderStats() {
  const rdDone = state.rundown.filter((x) => x.done).length;
  document.getElementById('statRundown').textContent = `${rdDone} / ${state.rundown.length}`;

  const expTotal = state.expenses.reduce((s, x) => s + Number(x.amount || 0), 0);
  document.getElementById('statExpense').textContent = formatRupiah(expTotal);

  const activeTasks = state.tasks.filter((x) => !x.done).length;
  document.getElementById('statTasks').textContent = `${activeTasks}`;

  const allSelfCare = [
    ...state.workout,
    ...state.cleaning,
    ...state.skincare.AM,
    ...state.skincare.PM
  ];
  const scDone = allSelfCare.filter((x) => x.done).length;
  const pct = allSelfCare.length ? Math.round((scDone / allSelfCare.length) * 100) : 0;
  document.getElementById('statSelfCare').textContent = `${pct}%`;
}

/* ---------- EXPORT / IMPORT / RESET ---------- */
document.getElementById('exportBtn').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(monthsStore, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `tasya-life-organizer-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('importInput').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (parsed && parsed.rundown) {
        monthsStore[activeMonthKey] = { ...structuredClone(DEFAULT_STATE), ...parsed };
      } else if (parsed && typeof parsed === 'object') {
        monthsStore = parsed;
      }
      state = monthsStore[activeMonthKey] || createBlankMonthState();
      saveState();
      renderMonthlyHub();
      renderAll();
    } catch {
      alert(t('invalid_json'));
    }
  };
  reader.readAsText(file);
});

document.getElementById('resetDemoBtn').addEventListener('click', () => {
  if (confirm(t('confirm_reset'))) {
    state = activeMonthKey === getCurrentMonthKey() ? structuredClone(DEFAULT_STATE) : createBlankMonthState();
    saveState();
    renderAll();
  }
});

document.getElementById('heroMonthActionBtn').addEventListener('click', () => openMonth(getCurrentMonthKey()));
document.getElementById('heroBackMonthsBtn').addEventListener('click', showMonthlyHub);
document.getElementById('backToMonthsBtn').addEventListener('click', showMonthlyHub);
document.getElementById('prevYearBtn').addEventListener('click', () => {
  hubYear -= 1;
  renderMonthlyHub();
});
document.getElementById('nextYearBtn').addEventListener('click', () => {
  hubYear += 1;
  renderMonthlyHub();
});

document.querySelectorAll('.workspace-nav').forEach((link) => {
  link.addEventListener('click', () => {
    if (isHubView) openMonth(activeMonthKey);
  });
});

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

function renderAll() {
  renderRundown();
  renderExpenses();
  renderWeekly();
  renderTasks();
  renderAllRoutines();
  renderStats();
}

applyLanguage(currentLang);
showMonthlyHub();
