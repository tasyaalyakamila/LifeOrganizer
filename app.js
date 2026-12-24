const STORAGE_KEY = 'life_os_months_v2';
const LANG_KEY = 'life_os_lang';
const LEGACY_MONTHS_KEY = 'tasya_life_organizer_months_v1';
const LEGACY_SINGLE_KEY = 'tasya_life_organizer_v1';

const MONTH_NAMES = {
  id: ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
};

const WEEKDAYS_SHORT = {
  id: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
};

const DAY_KEYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
const DAY_LABELS_EN = {
  Senin: 'Monday', Selasa: 'Tuesday', Rabu: 'Wednesday',
  Kamis: 'Thursday', Jumat: 'Friday', Sabtu: 'Saturday', Minggu: 'Sunday'
};
const DAY_SHORT_LABELS = {
  id: { Senin: 'Sen', Selasa: 'Sel', Rabu: 'Rab', Kamis: 'Kam', Jumat: 'Jum', Sabtu: 'Sab', Minggu: 'Min' },
  en: { Senin: 'Mon', Selasa: 'Tue', Rabu: 'Wed', Kamis: 'Thu', Jumat: 'Fri', Sabtu: 'Sat', Minggu: 'Sun' }
};

const EXPENSE_CATEGORIES = [
  { key: 'Makan & Minum', id: 'Makan & Minum', en: 'Food & Drinks', color: '#6E9A27' },
  { key: 'Transport', id: 'Transport', en: 'Transport', color: '#F79AC2' },
  { key: 'College', id: 'Pendidikan', en: 'Education', color: '#A3C959' },
  { key: 'Skincare & Self-care', id: 'Self-care', en: 'Self-care', color: '#E26FA2' },
  { key: 'Belanja', id: 'Belanja', en: 'Shopping', color: '#E9B949' },
  { key: 'Lainnya', id: 'Lainnya', en: 'Others', color: '#8E847B' }
];

const MOODS = [
  { key: 'calm', emoji: '😊', id: 'Tenang', en: 'Calm' },
  { key: 'energized', emoji: '🔥', id: 'Semangat', en: 'Energized' },
  { key: 'neutral', emoji: '😐', id: 'Biasa', en: 'Okay' },
  { key: 'tired', emoji: '😔', id: 'Lelah', en: 'Tired' },
  { key: 'heavy', emoji: '🌧️', id: 'Berat', en: 'Heavy' }
];

const I18N = {
  id: {
    brand_sub: 'Organizing System',
    export_title: 'Download backup JSON',
    import_title: 'Restore dari JSON',
    hero_tag: 'simple & private ✿',
    hero_desc: 'Ruang tenang buat atur to-do harian & mingguan, laporan keuangan, dan jurnal refleksi. Semua data tersimpan lokal di browser kamu sendiri.',
    cta_open_current: 'Buka Bulan Ini →',
    privacy_badge: 'Privat · LocalStorage',
    hub_title: 'Pilih Bulan',
    hub_sub: 'Masuk ke salah satu bulan untuk memilih tanggal, melihat pengeluaran, dan menulis jurnal.',
    month_badge_now: 'Bulan Ini',
    month_open: 'Buka →',
    month_empty: 'Belum ada catatan',
    stat_todo_short: 'To-Do',
    stat_exp_short: 'Pengeluaran',
    stat_journal_short: 'Jurnal',
    btn_back_months: '← Bulan',
    tab_daily: 'Harian',
    tab_weekly: 'Mingguan',
    tab_finance: 'Keuangan',
    cal_title: 'Pilih Tanggal',
    cal_sub: 'Klik kotak tanggal atau gunakan dropdown di bawah untuk melihat aktivitas per hari.',
    legend_todo: 'To-Do',
    legend_expense: 'Keuangan',
    legend_journal: 'Jurnal',
    sr_pick_day: 'Pilih tanggal',
    btn_today: 'Hari Ini',
    badge_today: 'Hari Ini',
    badge_selected_day: 'Tanggal Dipilih',
    badge_daily_todo: 'Daily',
    card_daily_todo: 'To-Do Harian',
    btn_clear_done: 'Hapus Selesai',
    ph_daily_todo: 'Tulis hal yang mau dikerjakan...',
    btn_add: 'Tambah',
    btn_add_plus: '+ Tambah',
    badge_daily_exp: 'Keuangan',
    card_daily_exp: 'Pengeluaran Hari Ini',
    ph_expense_title: 'Buat apa? (misal: Makan siang, Kopi)',
    ph_expense_amt: 'Nominal (Rp)',
    btn_record: 'Catat',
    link_monthly_recap: 'Lihat rekap keuangan bulanan →',
    badge_journal: 'Refleksi',
    card_journal: 'Jurnal Hari Ini',
    ph_journal: 'Ceritain apa yang terjadi hari ini, hal kecil yang kamu syukuri, atau apa pun yang ada di pikiranmu...',
    saved_auto: 'Tersimpan otomatis',
    saving: 'Menyimpan...',
    badge_weekly: 'Weekly Focus',
    card_weekly: 'To-Do List Mingguan',
    weekly_sub: 'Pilih minggu untuk merencanakan fokus dan target mingguanmu.',
    ph_weekly: 'Target minggu ini...',
    week_label: 'Minggu',
    day_all: 'Semua',
    badge_finance_month: 'Laporan Bulanan',
    card_finance_month: 'Laporan Keuangan',
    finance_sub: 'Rekap lengkap pengeluaran, target budget, dan komposisi kategori dalam satu bulan.',
    lbl_total: 'Total:',
    lbl_budget: 'Target Budget:',
    rem_prefix: 'Sisa:',
    over_prefix: 'Over:',
    set_budget: 'Set target budget dulu',
    chart_center: 'Kategori',
    chart_empty: 'Belum ada data grafik bulan ini',
    empty_daily_todo: 'Belum ada to-do di tanggal ini.',
    empty_daily_exp: 'Belum ada pengeluaran di tanggal ini.',
    empty_expense: 'Belum ada catatan pengeluaran bulan ini.',
    empty_weekly: 'Belum ada to-do di minggu ini.',
    journal_done: 'Terisi',
    journal_empty: 'Kosong',
    cat_all: 'Semua',
    no_date: 'Tanpa tanggal',
    footer_saved: 'Data tersimpan privat & otomatis di browser kamu (LocalStorage).',
    btn_reset: 'Reset Bulan Ini',
    confirm_reset: 'Yakin mau reset semua data di bulan ini?',
    invalid_json: 'File JSON tidak valid.'
  },
  en: {
    brand_sub: 'Organizing System',
    export_title: 'Download JSON backup',
    import_title: 'Restore from JSON',
    hero_tag: 'simple & private ✿',
    hero_desc: 'A calm space for daily & weekly to-dos, expense tracking, and daily reflections. All data stays private inside your own browser.',
    cta_open_current: 'Open This Month →',
    privacy_badge: 'Private · LocalStorage',
    hub_title: 'Choose a Month',
    hub_sub: 'Open a month to pick a date, check spending, and write your journal.',
    month_badge_now: 'Current',
    month_open: 'Open →',
    month_empty: 'No entries yet',
    stat_todo_short: 'To-Do',
    stat_exp_short: 'Spent',
    stat_journal_short: 'Journal',
    btn_back_months: '← Months',
    tab_daily: 'Daily',
    tab_weekly: 'Weekly',
    tab_finance: 'Finance',
    cal_title: 'Pick a Date',
    cal_sub: 'Click a day box or use the dropdown below to view that day.',
    legend_todo: 'To-Do',
    legend_expense: 'Finance',
    legend_journal: 'Journal',
    sr_pick_day: 'Pick a date',
    btn_today: 'Today',
    badge_today: 'Today',
    badge_selected_day: 'Selected Date',
    badge_daily_todo: 'Daily',
    card_daily_todo: 'Daily To-Do',
    btn_clear_done: 'Clear Done',
    ph_daily_todo: 'Write a task for today...',
    btn_add: 'Add',
    btn_add_plus: '+ Add',
    badge_daily_exp: 'Finance',
    card_daily_exp: "Today's Spending",
    ph_expense_title: 'What for? (e.g., Lunch, Coffee)',
    ph_expense_amt: 'Amount (Rp)',
    btn_record: 'Save',
    link_monthly_recap: 'View monthly finance report →',
    badge_journal: 'Reflection',
    card_journal: 'Daily Journal',
    ph_journal: 'Write what happened today, small wins, or anything on your mind...',
    saved_auto: 'Saved automatically',
    saving: 'Saving...',
    badge_weekly: 'Weekly Focus',
    card_weekly: 'Weekly To-Do List',
    weekly_sub: 'Pick a week to plan your weekly goals.',
    ph_weekly: 'Target for this week...',
    week_label: 'Week',
    day_all: 'All',
    badge_finance_month: 'Monthly Report',
    card_finance_month: 'Finance Report',
    finance_sub: 'Full monthly spending breakdown, budget target, and category chart.',
    lbl_total: 'Total:',
    lbl_budget: 'Monthly Budget:',
    rem_prefix: 'Left:',
    over_prefix: 'Over:',
    set_budget: 'Set a budget target first',
    chart_center: 'Category',
    chart_empty: 'No chart data this month',
    empty_daily_todo: 'No tasks for this date yet.',
    empty_daily_exp: 'No spending recorded on this date.',
    empty_expense: 'No expenses recorded this month.',
    empty_weekly: 'No weekly tasks here yet.',
    journal_done: 'Written',
    journal_empty: 'Empty',
    cat_all: 'All',
    no_date: 'Undated',
    footer_saved: 'Data is saved privately & automatically in your browser (LocalStorage).',
    btn_reset: 'Reset This Month',
    confirm_reset: 'Reset all data for this month?',
    invalid_json: 'Invalid JSON file.'
  }
};

/* ---------- HELPERS ---------- */
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function formatRupiah(num) {
  return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

function formatShortRupiah(num) {
  const n = Number(num || 0);
  if (n >= 1000000) return (n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1) + 'jt';
  if (n >= 1000) return Math.round(n / 1000) + 'k';
  return String(n);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getTodayIso() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function getCurrentMonthKey() {
  return getTodayIso().slice(0, 7);
}

function getDaysInMonth(monthKey) {
  const [y, m] = monthKey.split('-').map(Number);
  return new Date(y, m, 0).getDate();
}

function toIsoDate(monthKey, day) {
  return `${monthKey}-${String(day).padStart(2, '0')}`;
}

function getMonthWeeks(monthKey) {
  const totalDays = getDaysInMonth(monthKey);
  const [y, m] = monthKey.split('-').map(Number);
  const weeks = [];
  let start = 1;
  let idx = 1;
  while (start <= totalDays) {
    const startDow = (new Date(y, m - 1, start).getDay() + 6) % 7; // Mon=0..Sun=6
    const end = Math.min(totalDays, start + (6 - startDow));
    weeks.push({ num: idx, start, end });
    start = end + 1;
    idx += 1;
  }
  return weeks;
}

function getWeekForDay(monthKey, day) {
  const weeks = getMonthWeeks(monthKey);
  const found = weeks.find((w) => day >= w.start && day <= w.end);
  return found ? found.num : 1;
}

function getCategoryMeta(key) {
  return EXPENSE_CATEGORIES.find((c) => c.key === key) || { key, id: key || 'Lainnya', en: key || 'Others', color: '#8E847B' };
}

function getCategoryLabel(key) {
  const meta = getCategoryMeta(key);
  return currentLang === 'en' ? meta.en : meta.id;
}

function createBlankMonthState() {
  return {
    monthlyBudget: 0,
    expenses: [],
    dailyTodos: {},   // { "YYYY-MM-DD": [{ id, title, done }] }
    journals: {},     // { "YYYY-MM-DD": { text, mood, updatedAt } }
    weeklyTodos: []   // [{ id, week, day, title, done }]
  };
}

function normalizeMonthState(raw) {
  const clean = createBlankMonthState();
  if (!raw || typeof raw !== 'object') return clean;

  clean.monthlyBudget = Number(raw.monthlyBudget || 0);
  clean.expenses = Array.isArray(raw.expenses)
    ? raw.expenses.map((x) => ({
        id: x.id || uid(),
        title: String(x.title || ''),
        amount: Number(x.amount || 0),
        category: x.category || 'Lainnya',
        isoDate: x.isoDate || '',
        date: x.date || ''
      }))
    : [];

  if (raw.dailyTodos && typeof raw.dailyTodos === 'object') {
    clean.dailyTodos = raw.dailyTodos;
  }

  if (raw.journals && typeof raw.journals === 'object') {
    clean.journals = raw.journals;
  }

  if (Array.isArray(raw.weeklyTodos)) {
    clean.weeklyTodos = raw.weeklyTodos.map((w) => ({
      id: w.id || uid(),
      week: Number(w.week || 1),
      day: w.day || 'Senin',
      title: String(w.title || ''),
      done: Boolean(w.done)
    }));
  }

  return clean;
}

/* ---------- STORAGE & SAFE MIGRATION ---------- */
function loadMonthsStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        const result = {};
        Object.keys(parsed).forEach((k) => {
          result[k] = normalizeMonthState(parsed[k]);
        });
        return result;
      }
    }

    // Seamless migration from previous version so existing finance records stay safe
    const legacyMonthsRaw = localStorage.getItem(LEGACY_MONTHS_KEY);
    if (legacyMonthsRaw) {
      const parsed = JSON.parse(legacyMonthsRaw);
      if (parsed && typeof parsed === 'object') {
        const migrated = {};
        Object.keys(parsed).forEach((k) => {
          migrated[k] = normalizeMonthState(parsed[k]);
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
        return migrated;
      }
    }

    const legacySingleRaw = localStorage.getItem(LEGACY_SINGLE_KEY);
    if (legacySingleRaw) {
      const parsed = JSON.parse(legacySingleRaw);
      const currentKey = getCurrentMonthKey();
      const migrated = { [currentKey]: normalizeMonthState(parsed) };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      return migrated;
    }

    return {};
  } catch {
    return {};
  }
}

/* ---------- APP STATE ---------- */
let monthsStore = loadMonthsStore();
let currentLang = localStorage.getItem(LANG_KEY) || 'id';
let activeMonthKey = getCurrentMonthKey();
let hubYear = Number(activeMonthKey.split('-')[0]);
let selectedDay = Number(getTodayIso().split('-')[2]);
let selectedWeek = getWeekForDay(activeMonthKey, selectedDay);
let activeTab = 'daily';
let activeWeeklyFilter = 'All';
let activeExpenseCatFilter = 'All';
let isHubView = true;
let state = normalizeMonthState(monthsStore[activeMonthKey]);
let journalSaveTimer = null;

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.id[key] || key;
}

function saveState() {
  monthsStore[activeMonthKey] = state;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(monthsStore));
  renderMonthSummary();
}

function formatMonthTitle(monthKey) {
  const [y, m] = monthKey.split('-').map(Number);
  return `${MONTH_NAMES[currentLang][m - 1] || ''} ${y}`;
}

function formatFullDate(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString(currentLang === 'en' ? 'en-US' : 'id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

function formatShortDate(isoDate, fallback) {
  if (isoDate && /^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    const [y, m, d] = isoDate.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString(currentLang === 'en' ? 'en-US' : 'id-ID', {
      day: 'numeric',
      month: 'short'
    });
  }
  return fallback || t('no_date');
}

function getExpensesForDay(isoDate) {
  return state.expenses.filter((x) => x.isoDate === isoDate);
}

function getTodosForDay(isoDate) {
  return Array.isArray(state.dailyTodos[isoDate]) ? state.dailyTodos[isoDate] : [];
}

function getJournalForDay(isoDate) {
  const entry = state.journals[isoDate];
  return entry && typeof entry === 'object' ? entry : { text: '', mood: '' };
}

function hasJournalContent(isoDate) {
  const entry = getJournalForDay(isoDate);
  return Boolean((entry.text && entry.text.trim()) || entry.mood);
}

/* ---------- LANGUAGE ---------- */
function populateCategorySelects() {
  const optionsHtml = EXPENSE_CATEGORIES.map((c) => {
    const label = currentLang === 'en' ? c.en : c.id;
    return `<option value="${escapeHtml(c.key)}">${escapeHtml(label)}</option>`;
  }).join('');

  const dailySel = document.getElementById('dailyExpenseCategory');
  const monthSel = document.getElementById('expenseCategory');
  if (dailySel) {
    const prev = dailySel.value;
    dailySel.innerHTML = optionsHtml;
    if (prev) dailySel.value = prev;
  }
  if (monthSel) {
    const prev = monthSel.value;
    monthSel.innerHTML = optionsHtml;
    if (prev) monthSel.value = prev;
  }

  const weeklyDaySel = document.getElementById('weeklyDay');
  if (weeklyDaySel) {
    const prev = weeklyDaySel.value;
    weeklyDaySel.innerHTML = DAY_KEYS.map((k) => {
      const label = currentLang === 'en' ? DAY_LABELS_EN[k] : k;
      return `<option value="${k}">${label}</option>`;
    }).join('');
    if (prev) weeklyDaySel.value = prev;
  }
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

  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    el.title = t(el.dataset.i18nTitle);
  });

  populateCategorySelects();
  setTodayHeader();
  if (isHubView) {
    renderMonthlyHub();
  } else {
    renderWorkspace();
  }
}

function setTodayHeader() {
  const el = document.getElementById('todayDateLabel');
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleDateString(currentLang === 'en' ? 'en-US' : 'id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

/* ---------- NAVIGATION ---------- */
function showMonthlyHub() {
  isHubView = true;
  document.getElementById('monthlyHub').classList.remove('hidden');
  document.getElementById('monthWorkspace').classList.add('hidden');
  document.getElementById('resetMonthBtn').classList.add('hidden');
  const sep = document.getElementById('footerSep');
  if (sep) sep.classList.add('hidden');
  renderMonthlyHub();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openMonth(monthKey, targetDay = null, targetTab = 'daily') {
  activeMonthKey = monthKey;
  if (!monthsStore[monthKey]) {
    monthsStore[monthKey] = createBlankMonthState();
  }
  state = normalizeMonthState(monthsStore[monthKey]);

  const maxDay = getDaysInMonth(monthKey);
  if (targetDay !== null) {
    selectedDay = Math.max(1, Math.min(maxDay, targetDay));
  } else if (monthKey === getCurrentMonthKey()) {
    selectedDay = Number(getTodayIso().split('-')[2]);
  } else {
    selectedDay = 1;
  }

  selectedWeek = getWeekForDay(monthKey, selectedDay);
  activeTab = targetTab;
  activeWeeklyFilter = 'All';
  activeExpenseCatFilter = 'All';
  isHubView = false;

  document.getElementById('monthlyHub').classList.add('hidden');
  document.getElementById('monthWorkspace').classList.remove('hidden');
  document.getElementById('resetMonthBtn').classList.remove('hidden');
  const sep = document.getElementById('footerSep');
  if (sep) sep.classList.remove('hidden');

  setActiveTab(targetTab);
  renderWorkspace();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.openMonth = openMonth;

function setActiveTab(tab) {
  activeTab = tab;
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    const active = btn.dataset.tab === tab;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  document.getElementById('tabDaily').classList.toggle('hidden', tab !== 'daily');
  document.getElementById('tabWeekly').classList.toggle('hidden', tab !== 'weekly');
  document.getElementById('tabFinance').classList.toggle('hidden', tab !== 'finance');

  if (tab === 'finance') {
    const dateInput = document.getElementById('expenseDate');
    if (dateInput) dateInput.value = toIsoDate(activeMonthKey, selectedDay);
    renderFinanceReport();
  } else if (tab === 'weekly') {
    renderWeekly();
  } else {
    renderCalendar();
    renderDayView();
  }
}

function selectDay(day) {
  const maxDay = getDaysInMonth(activeMonthKey);
  selectedDay = Math.max(1, Math.min(maxDay, Number(day)));
  selectedWeek = getWeekForDay(activeMonthKey, selectedDay);
  renderCalendar();
  renderDayDropdown();
  renderDayView();
}

window.jumpToDate = (isoDate) => {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return;
  const mKey = isoDate.slice(0, 7);
  const d = Number(isoDate.slice(8, 10));
  if (mKey !== activeMonthKey) {
    openMonth(mKey, d, 'daily');
  } else {
    setActiveTab('daily');
    selectDay(d);
    document.getElementById('dayDetailWrap').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

/* ---------- MONTHLY HUB ---------- */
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

      let totalExp = 0;
      let totalTodos = 0;
      let doneTodos = 0;
      let journalCount = 0;

      if (data) {
        totalExp = (data.expenses || []).reduce((s, x) => s + Number(x.amount || 0), 0);
        Object.values(data.dailyTodos || {}).forEach((arr) => {
          if (Array.isArray(arr)) {
            totalTodos += arr.length;
            doneTodos += arr.filter((i) => i.done).length;
          }
        });
        (data.weeklyTodos || []).forEach((w) => {
          totalTodos += 1;
          if (w.done) doneTodos += 1;
        });
        Object.values(data.journals || {}).forEach((j) => {
          if (j && ((j.text && j.text.trim()) || j.mood)) journalCount += 1;
        });
      }

      const hasData = totalExp > 0 || totalTodos > 0 || journalCount > 0;

      return `
      <button type="button" class="month-card ${isCurrent ? 'is-current' : ''}" onclick="openMonth('${mKey}')">
        <div class="month-card-top">
          <span class="month-name">${name}</span>
          ${isCurrent ? `<span class="badge badge-green">${t('month_badge_now')}</span>` : ''}
        </div>
        <div class="month-stats">
          ${
            hasData
              ? `<span>${t('stat_todo_short')}: <strong>${doneTodos}/${totalTodos}</strong></span>
                 <span>${t('stat_exp_short')}: <strong>${formatRupiah(totalExp)}</strong></span>
                 <span>${t('stat_journal_short')}: <strong>${journalCount}</strong></span>`
              : `<span>${t('month_empty')}</span>`
          }
        </div>
        <span class="month-open-cta">${t('month_open')}</span>
      </button>`;
    })
    .join('');
}

/* ---------- WORKSPACE SUMMARY ---------- */
function renderMonthSummary() {
  const heading = document.getElementById('activeMonthHeading');
  const sub = document.getElementById('monthQuickSummary');
  if (heading) heading.textContent = formatMonthTitle(activeMonthKey);
  if (!sub) return;

  const totalExp = state.expenses.reduce((s, x) => s + Number(x.amount || 0), 0);
  let totalTodos = state.weeklyTodos.length;
  let doneTodos = state.weeklyTodos.filter((w) => w.done).length;
  Object.values(state.dailyTodos).forEach((arr) => {
    if (Array.isArray(arr)) {
      totalTodos += arr.length;
      doneTodos += arr.filter((i) => i.done).length;
    }
  });
  const journalDays = Object.keys(state.journals).filter((k) => hasJournalContent(k)).length;

  sub.textContent = `${t('stat_todo_short')}: ${doneTodos}/${totalTodos} · ${t('stat_exp_short')}: ${formatRupiah(totalExp)} · ${t('stat_journal_short')}: ${journalDays}`;
}

/* ---------- CALENDAR & DAY DROPDOWN ---------- */
function renderCalendar() {
  const weekdaysEl = document.getElementById('calWeekdays');
  const gridEl = document.getElementById('calGrid');
  if (!weekdaysEl || !gridEl) return;

  weekdaysEl.innerHTML = WEEKDAYS_SHORT[currentLang]
    .map((d) => `<div class="cal-weekday">${d}</div>`)
    .join('');

  const [y, m] = activeMonthKey.split('-').map(Number);
  const firstDow = (new Date(y, m - 1, 1).getDay() + 6) % 7; // Mon=0..Sun=6
  const totalDays = getDaysInMonth(activeMonthKey);
  const todayIso = getTodayIso();

  let html = '';
  for (let i = 0; i < firstDow; i++) {
    html += `<div class="cal-empty" aria-hidden="true"></div>`;
  }

  for (let day = 1; day <= totalDays; day++) {
    const iso = toIsoDate(activeMonthKey, day);
    const todos = getTodosForDay(iso);
    const exps = getExpensesForDay(iso);
    const daySum = exps.reduce((s, x) => s + Number(x.amount || 0), 0);
    const hasJ = hasJournalContent(iso);
    const isToday = iso === todayIso;
    const isSel = day === selectedDay;

    html += `
      <button type="button" class="cal-day ${isToday ? 'is-today' : ''} ${isSel ? 'is-selected' : ''}" onclick="selectDay(${day})" aria-label="${formatFullDate(iso)}">
        <div class="cal-day-top">
          <span class="cal-day-num">${day}</span>
          <span class="cal-day-dots">
            ${todos.length ? `<i class="dot-ind dot-todo" title="${todos.length} To-Do"></i>` : ''}
            ${exps.length ? `<i class="dot-ind dot-expense" title="${formatRupiah(daySum)}"></i>` : ''}
            ${hasJ ? `<i class="dot-ind dot-journal" title="${t('legend_journal')}"></i>` : ''}
          </span>
        </div>
        ${daySum > 0 ? `<span class="cal-day-amount">${formatShortRupiah(daySum)}</span>` : `<span></span>`}
      </button>`;
  }

  gridEl.innerHTML = html;
}

window.selectDay = selectDay;

function renderDayDropdown() {
  const sel = document.getElementById('dayDropdown');
  if (!sel) return;
  const totalDays = getDaysInMonth(activeMonthKey);
  const monthShort = MONTH_NAMES[currentLang][Number(activeMonthKey.split('-')[1]) - 1].slice(0, 3);

  const options = [];
  for (let day = 1; day <= totalDays; day++) {
    const iso = toIsoDate(activeMonthKey, day);
    const todos = getTodosForDay(iso);
    const exps = getExpensesForDay(iso);
    const daySum = exps.reduce((s, x) => s + Number(x.amount || 0), 0);
    const hasJ = hasJournalContent(iso);

    const hints = [];
    if (todos.length) hints.push(`${todos.filter((x) => x.done).length}/${todos.length} to-do`);
    if (daySum > 0) hints.push(formatRupiah(daySum));
    if (hasJ) hints.push('✎');

    const label = `${day} ${monthShort}${hints.length ? ' · ' + hints.join(' · ') : ''}`;
    options.push(`<option value="${day}" ${day === selectedDay ? 'selected' : ''}>${escapeHtml(label)}</option>`);
  }
  sel.innerHTML = options.join('');

  document.getElementById('prevDayBtn').disabled = selectedDay <= 1;
  document.getElementById('nextDayBtn').disabled = selectedDay >= totalDays;

  const jumpBtn = document.getElementById('jumpTodayBtn');
  const isCurrentMonth = activeMonthKey === getCurrentMonthKey();
  const todayDay = Number(getTodayIso().split('-')[2]);
  jumpBtn.classList.toggle('hidden', !isCurrentMonth || selectedDay === todayDay);
}

/* ---------- SELECTED DAY VIEW ---------- */
function renderDayView() {
  const iso = toIsoDate(activeMonthKey, selectedDay);
  const isToday = iso === getTodayIso();

  document.getElementById('selectedDayBadge').textContent = isToday ? t('badge_today') : t('badge_selected_day');
  document.getElementById('selectedDayHeading').textContent = formatFullDate(iso);

  renderDailyTodos(iso);
  renderDailyExpenses(iso);
  renderDailyJournal(iso);
  renderDayStats(iso);
}

function renderDayStats(iso) {
  const el = document.getElementById('selectedDayStats');
  if (!el) return;
  const todos = getTodosForDay(iso);
  const doneCount = todos.filter((x) => x.done).length;
  const daySum = getExpensesForDay(iso).reduce((s, x) => s + Number(x.amount || 0), 0);
  const jStatus = hasJournalContent(iso) ? t('journal_done') : t('journal_empty');

  el.innerHTML = `
    <span class="stat-chip">${t('stat_todo_short')}: <strong>${doneCount}/${todos.length}</strong></span>
    <span class="stat-chip">${t('stat_exp_short')}: <strong>${formatRupiah(daySum)}</strong></span>
    <span class="stat-chip">${t('stat_journal_short')}: <strong>${jStatus}</strong></span>
  `;
}

function renderDailyTodos(iso) {
  const list = document.getElementById('dailyTodoList');
  const todos = getTodosForDay(iso);

  if (!todos.length) {
    list.innerHTML = `<li class="empty-state">${t('empty_daily_todo')}</li>`;
    return;
  }

  list.innerHTML = todos
    .map(
      (item) => `
      <li class="list-item ${item.done ? 'done' : ''}">
        <div class="item-left">
          <input type="checkbox" class="item-check" ${item.done ? 'checked' : ''} onchange="toggleDailyTodo('${item.id}')" />
          <span class="item-text">${escapeHtml(item.title)}</span>
        </div>
        <button type="button" class="btn-del" onclick="deleteDailyTodo('${item.id}')" title="Hapus">×</button>
      </li>`
    )
    .join('');
}

window.toggleDailyTodo = (id) => {
  const iso = toIsoDate(activeMonthKey, selectedDay);
  const todos = getTodosForDay(iso);
  const item = todos.find((x) => x.id === id);
  if (item) item.done = !item.done;
  saveState();
  renderDailyTodos(iso);
  renderDayStats(iso);
  renderCalendar();
  renderDayDropdown();
};

window.deleteDailyTodo = (id) => {
  const iso = toIsoDate(activeMonthKey, selectedDay);
  state.dailyTodos[iso] = getTodosForDay(iso).filter((x) => x.id !== id);
  if (!state.dailyTodos[iso].length) delete state.dailyTodos[iso];
  saveState();
  renderDailyTodos(iso);
  renderDayStats(iso);
  renderCalendar();
  renderDayDropdown();
};

function renderDailyExpenses(iso) {
  const list = document.getElementById('dailyExpenseList');
  const exps = getExpensesForDay(iso);
  const total = exps.reduce((s, x) => s + Number(x.amount || 0), 0);
  document.getElementById('dailyExpenseTotal').textContent = formatRupiah(total);

  if (!exps.length) {
    list.innerHTML = `<li class="empty-state">${t('empty_daily_exp')}</li>`;
    return;
  }

  list.innerHTML = exps
    .slice()
    .reverse()
    .map(
      (item) => `
      <li class="list-item">
        <div class="item-left">
          <div>
            <span class="item-text">${escapeHtml(item.title)}</span>
            <span class="item-meta">${escapeHtml(getCategoryLabel(item.category))}</span>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <span class="item-amount">${formatRupiah(item.amount)}</span>
          <button type="button" class="btn-del" onclick="deleteExpense('${item.id}')" title="Hapus">×</button>
        </div>
      </li>`
    )
    .join('');
}

function renderDailyJournal(iso) {
  const entry = getJournalForDay(iso);
  const moodRow = document.getElementById('moodRow');
  const textarea = document.getElementById('journalTextarea');
  const statusEl = document.getElementById('journalSaveStatus');

  moodRow.innerHTML = MOODS.map((m) => {
    const label = currentLang === 'en' ? m.en : m.id;
    const active = entry.mood === m.key;
    return `<button type="button" class="mood-chip ${active ? 'active' : ''}" onclick="setJournalMood('${m.key}')">${m.emoji} ${label}</button>`;
  }).join('');

  textarea.value = entry.text || '';
  statusEl.textContent = hasJournalContent(iso) ? t('saved_auto') : '';
}

window.setJournalMood = (moodKey) => {
  const iso = toIsoDate(activeMonthKey, selectedDay);
  const current = getJournalForDay(iso);
  const nextMood = current.mood === moodKey ? '' : moodKey;
  if (!nextMood && !(current.text && current.text.trim())) {
    delete state.journals[iso];
  } else {
    state.journals[iso] = { text: current.text || '', mood: nextMood, updatedAt: new Date().toISOString() };
  }
  saveState();
  renderDailyJournal(iso);
  renderDayStats(iso);
  renderCalendar();
  renderDayDropdown();
};

/* ---------- WEEKLY TO-DO ---------- */
function renderWeekly() {
  const weeks = getMonthWeeks(activeMonthKey);
  if (!weeks.some((w) => w.num === selectedWeek)) selectedWeek = weeks[0].num;
  const monthShort = MONTH_NAMES[currentLang][Number(activeMonthKey.split('-')[1]) - 1].slice(0, 3);

  const weekSelEl = document.getElementById('weekSelector');
  weekSelEl.innerHTML = weeks
    .map(
      (w) => `
      <button type="button" class="week-pill ${w.num === selectedWeek ? 'active' : ''}" onclick="selectWeek(${w.num})">
        ${t('week_label')} ${w.num} · ${w.start}–${w.end} ${monthShort}
      </button>`
    )
    .join('');

  const filterEl = document.getElementById('weeklyDayFilter');
  filterEl.innerHTML =
    `<button type="button" class="chip ${activeWeeklyFilter === 'All' ? 'active' : ''}" onclick="setWeeklyFilter('All')">${t('day_all')}</button>` +
    DAY_KEYS.map(
      (dk) => `<button type="button" class="chip ${activeWeeklyFilter === dk ? 'active' : ''}" onclick="setWeeklyFilter('${dk}')">${DAY_SHORT_LABELS[currentLang][dk]}</button>`
    ).join('');

  const weekItems = state.weeklyTodos.filter((x) => Number(x.week || 1) === selectedWeek);
  const doneCount = weekItems.filter((x) => x.done).length;
  document.getElementById('weeklyProgressPill').textContent = `${doneCount} / ${weekItems.length}`;
  document.getElementById('weeklyProgressBar').style.width = weekItems.length
    ? `${Math.round((doneCount / weekItems.length) * 100)}%`
    : '0%';

  const filtered = activeWeeklyFilter === 'All'
    ? weekItems
    : weekItems.filter((x) => x.day === activeWeeklyFilter);

  const list = document.getElementById('weeklyList');
  if (!filtered.length) {
    list.innerHTML = `<li class="empty-state">${t('empty_weekly')}</li>`;
    return;
  }

  list.innerHTML = filtered
    .map((item) => {
      const dayText = currentLang === 'en' ? (DAY_LABELS_EN[item.day] || item.day) : item.day;
      return `
      <li class="list-item ${item.done ? 'done' : ''}">
        <div class="item-left">
          <input type="checkbox" class="item-check" ${item.done ? 'checked' : ''} onchange="toggleWeekly('${item.id}')" />
          <span class="item-day">${escapeHtml(dayText)}</span>
          <span class="item-text">${escapeHtml(item.title)}</span>
        </div>
        <button type="button" class="btn-del" onclick="deleteWeekly('${item.id}')" title="Hapus">×</button>
      </li>`;
    })
    .join('');
}

window.selectWeek = (num) => {
  selectedWeek = num;
  renderWeekly();
};

window.setWeeklyFilter = (day) => {
  activeWeeklyFilter = day;
  renderWeekly();
};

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

/* ---------- MONTHLY FINANCE REPORT ---------- */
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
    return `${getCategoryMeta(cat).color} ${start.toFixed(2)}% ${acc.toFixed(2)}%`;
  });

  donut.style.background = `conic-gradient(${stops.join(', ')})`;

  legend.innerHTML = entries
    .map(([cat, amt]) => {
      const pct = Math.round((amt / total) * 100);
      return `
      <li class="legend-item">
        <div class="legend-left">
          <span class="legend-dot" style="background:${getCategoryMeta(cat).color};"></span>
          <span class="legend-name">${escapeHtml(getCategoryLabel(cat))}</span>
        </div>
        <span class="legend-val">${pct}% · ${formatRupiah(amt)}</span>
      </li>`;
    })
    .join('');
}

function renderFinanceReport() {
  const list = document.getElementById('expenseList');
  const total = state.expenses.reduce((sum, x) => sum + Number(x.amount || 0), 0);
  document.getElementById('expenseTotalBadge').textContent = formatRupiah(total);
  renderExpenseChart(total);

  const budgetInput = document.getElementById('monthlyBudget');
  budgetInput.value = state.monthlyBudget > 0 ? state.monthlyBudget : '';
  const budget = Number(state.monthlyBudget || 0);
  const remEl = document.getElementById('budgetRemainingText');
  const barEl = document.getElementById('budgetProgressBar');

  if (budget > 0) {
    const remaining = budget - total;
    remEl.textContent = remaining >= 0
      ? `${t('rem_prefix')} ${formatRupiah(remaining)}`
      : `${t('over_prefix')} ${formatRupiah(Math.abs(remaining))}`;
    barEl.style.width = `${Math.min(100, Math.round((total / budget) * 100))}%`;
  } else {
    remEl.textContent = t('set_budget');
    barEl.style.width = '0%';
  }

  const filterRow = document.getElementById('expenseCategoryFilter');
  filterRow.innerHTML =
    `<button type="button" class="chip ${activeExpenseCatFilter === 'All' ? 'active' : ''}" onclick="setExpenseCatFilter('All')">${t('cat_all')}</button>` +
    EXPENSE_CATEGORIES.map((c) => {
      const label = currentLang === 'en' ? c.en : c.id;
      return `<button type="button" class="chip ${activeExpenseCatFilter === c.key ? 'active' : ''}" onclick="setExpenseCatFilter('${escapeHtml(c.key)}')">${escapeHtml(label)}</button>`;
    }).join('');

  const filtered = activeExpenseCatFilter === 'All'
    ? state.expenses
    : state.expenses.filter((x) => x.category === activeExpenseCatFilter);

  if (!filtered.length) {
    list.innerHTML = `<li class="empty-state">${t('empty_expense')}</li>`;
    return;
  }

  const sorted = filtered
    .slice()
    .reverse()
    .sort((a, b) => (b.isoDate || '').localeCompare(a.isoDate || ''));

  list.innerHTML = sorted
    .map((item) => {
      const dateText = escapeHtml(formatShortDate(item.isoDate, item.date));
      const dateEl = item.isoDate && /^\d{4}-\d{2}-\d{2}$/.test(item.isoDate)
        ? `<button type="button" class="item-date-link" onclick="jumpToDate('${item.isoDate}')">${dateText}</button>`
        : `<span>${dateText}</span>`;

      return `
      <li class="list-item">
        <div class="item-left">
          <div>
            <span class="item-text">${escapeHtml(item.title)}</span>
            <span class="item-meta">${escapeHtml(getCategoryLabel(item.category))} · ${dateEl}</span>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <span class="item-amount">${formatRupiah(item.amount)}</span>
          <button type="button" class="btn-del" onclick="deleteExpense('${item.id}')" title="Hapus">×</button>
        </div>
      </li>`;
    })
    .join('');
}

window.setExpenseCatFilter = (cat) => {
  activeExpenseCatFilter = cat;
  renderFinanceReport();
};

window.deleteExpense = (id) => {
  state.expenses = state.expenses.filter((x) => x.id !== id);
  saveState();
  renderCalendar();
  renderDayDropdown();
  renderDayView();
  renderFinanceReport();
};

function renderWorkspace() {
  renderMonthSummary();
  renderCalendar();
  renderDayDropdown();
  renderDayView();
  renderWeekly();
  renderFinanceReport();
}

/* ---------- EVENT LISTENERS ---------- */
document.getElementById('brandHomeBtn').addEventListener('click', showMonthlyHub);
document.getElementById('backToMonthsBtn').addEventListener('click', showMonthlyHub);
document.getElementById('openCurrentMonthBtn').addEventListener('click', () => openMonth(getCurrentMonthKey()));
document.getElementById('goFinanceTabBtn').addEventListener('click', () => setActiveTab('finance'));

document.getElementById('prevYearBtn').addEventListener('click', () => {
  hubYear -= 1;
  renderMonthlyHub();
});

document.getElementById('nextYearBtn').addEventListener('click', () => {
  hubYear += 1;
  renderMonthlyHub();
});

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => setActiveTab(btn.dataset.tab));
});

document.getElementById('prevDayBtn').addEventListener('click', () => selectDay(selectedDay - 1));
document.getElementById('nextDayBtn').addEventListener('click', () => selectDay(selectedDay + 1));
document.getElementById('dayDropdown').addEventListener('change', (e) => selectDay(Number(e.target.value)));
document.getElementById('jumpTodayBtn').addEventListener('click', () => {
  selectDay(Number(getTodayIso().split('-')[2]));
});

// Daily To-Do Form
document.getElementById('dailyTodoForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('dailyTodoInput');
  const title = input.value.trim();
  if (!title) return;
  const iso = toIsoDate(activeMonthKey, selectedDay);
  if (!Array.isArray(state.dailyTodos[iso])) state.dailyTodos[iso] = [];
  state.dailyTodos[iso].push({ id: uid(), title, done: false });
  input.value = '';
  saveState();
  renderDailyTodos(iso);
  renderDayStats(iso);
  renderCalendar();
  renderDayDropdown();
});

document.getElementById('clearDoneDailyBtn').addEventListener('click', () => {
  const iso = toIsoDate(activeMonthKey, selectedDay);
  state.dailyTodos[iso] = getTodosForDay(iso).filter((x) => !x.done);
  if (!state.dailyTodos[iso].length) delete state.dailyTodos[iso];
  saveState();
  renderDailyTodos(iso);
  renderDayStats(iso);
  renderCalendar();
  renderDayDropdown();
});

// Daily Expense Form
document.getElementById('dailyExpenseForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('dailyExpenseTitle').value.trim();
  const amount = Number(document.getElementById('dailyExpenseAmount').value);
  const category = document.getElementById('dailyExpenseCategory').value;
  if (!title || amount <= 0) return;

  const iso = toIsoDate(activeMonthKey, selectedDay);
  state.expenses.push({
    id: uid(),
    title,
    amount,
    category,
    isoDate: iso,
    date: formatShortDate(iso, '')
  });
  document.getElementById('dailyExpenseTitle').value = '';
  document.getElementById('dailyExpenseAmount').value = '';
  saveState();
  renderDailyExpenses(iso);
  renderDayStats(iso);
  renderCalendar();
  renderDayDropdown();
  renderFinanceReport();
});

// Monthly Finance Expense Form
document.getElementById('expenseForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('expenseTitle').value.trim();
  const amount = Number(document.getElementById('expenseAmount').value);
  const isoDate = document.getElementById('expenseDate').value || toIsoDate(activeMonthKey, selectedDay);
  const category = document.getElementById('expenseCategory').value;
  if (!title || amount <= 0) return;

  const targetMonth = isoDate.slice(0, 7);
  const entry = {
    id: uid(),
    title,
    amount,
    category,
    isoDate,
    date: formatShortDate(isoDate, '')
  };

  if (targetMonth === activeMonthKey) {
    state.expenses.push(entry);
    saveState();
  } else {
    if (!monthsStore[targetMonth]) monthsStore[targetMonth] = createBlankMonthState();
    monthsStore[targetMonth].expenses.push(entry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(monthsStore));
  }

  document.getElementById('expenseTitle').value = '';
  document.getElementById('expenseAmount').value = '';
  renderFinanceReport();
  renderCalendar();
  renderDayDropdown();
  renderDayView();
});

document.getElementById('monthlyBudget').addEventListener('change', (e) => {
  state.monthlyBudget = Math.max(0, Number(e.target.value) || 0);
  saveState();
  renderFinanceReport();
});

// Journal auto-save
document.getElementById('journalTextarea').addEventListener('input', (e) => {
  const statusEl = document.getElementById('journalSaveStatus');
  statusEl.textContent = t('saving');
  const iso = toIsoDate(activeMonthKey, selectedDay);
  const text = e.target.value;

  clearTimeout(journalSaveTimer);
  journalSaveTimer = setTimeout(() => {
    const current = getJournalForDay(iso);
    if (!text.trim() && !current.mood) {
      delete state.journals[iso];
    } else {
      state.journals[iso] = {
        text,
        mood: current.mood || '',
        updatedAt: new Date().toISOString()
      };
    }
    saveState();
    if (iso === toIsoDate(activeMonthKey, selectedDay)) {
      statusEl.textContent = hasJournalContent(iso) ? t('saved_auto') : '';
      renderDayStats(iso);
    }
    renderCalendar();
    renderDayDropdown();
  }, 280);
});

// Weekly To-Do Form
document.getElementById('weeklyForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const day = document.getElementById('weeklyDay').value;
  const title = document.getElementById('weeklyTitle').value.trim();
  if (!title) return;
  state.weeklyTodos.push({ id: uid(), week: selectedWeek, day, title, done: false });
  document.getElementById('weeklyTitle').value = '';
  saveState();
  renderWeekly();
});

// Language switch
document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

// Export / Import / Reset
document.getElementById('exportBtn').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(monthsStore, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `life-os-backup-${getTodayIso()}.json`;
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
      if (parsed && typeof parsed === 'object') {
        const nextStore = {};
        if (parsed.expenses || parsed.dailyTodos || parsed.weeklyTodos || parsed.journals) {
          nextStore[activeMonthKey] = normalizeMonthState(parsed);
          monthsStore = { ...monthsStore, ...nextStore };
        } else {
          Object.keys(parsed).forEach((k) => {
            nextStore[k] = normalizeMonthState(parsed[k]);
          });
          monthsStore = nextStore;
        }
        state = normalizeMonthState(monthsStore[activeMonthKey]);
        saveState();
        if (isHubView) renderMonthlyHub();
        else renderWorkspace();
      }
    } catch {
      alert(t('invalid_json'));
    } finally {
      e.target.value = '';
    }
  };
  reader.readAsText(file);
});

document.getElementById('resetMonthBtn').addEventListener('click', () => {
  if (confirm(t('confirm_reset'))) {
    state = createBlankMonthState();
    saveState();
    if (isHubView) renderMonthlyHub();
    else renderWorkspace();
  }
});

/* ---------- INIT ---------- */
applyLanguage(currentLang);
showMonthlyHub();
