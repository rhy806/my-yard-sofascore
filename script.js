/* ==========================================================================
   TOPBIN — APPLICATION LOGIC (LIVE SUPABASE + SOFASCORE UI)
   ========================================================================== */
const SUPABASE_URL = 'https://ssriiiiuljdeftigdiyl.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_jWUTsulzCMEQV6O26zac-g_04tBxiy4';
const _supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const supabaseClient = _supabase;

const ASSET_LOGO = 'data:image/png;base64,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';
const ASSET_ICON_GOAL = 'data:image/png;base64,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';
const ASSET_ICON_ASSIST = 'data:image/png;base64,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';
const ASSET_ICON_MVP = 'data:image/png;base64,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';
const ADMIN_TELEGRAM_ID = 1435007314;

const tg = (window.Telegram && window.Telegram.WebApp) ? window.Telegram.WebApp : {
  ready: () => {},
  expand: () => {},
  initDataUnsafe: {}
};
try {
  tg.ready();
  tg.expand();
} catch (e) {}

const POSITIONS_CONFIG = {
  'CF':  { label: 'Центр-Форвард', category: 'FW', code: 'CF' },
  'LW':  { label: 'Левый вингер', category: 'FW', code: 'LW' },
  'RW':  { label: 'Правый вингер', category: 'FW', code: 'RW' },
  'CM':  { label: 'Центральный полузащитник', category: 'MF', code: 'CM' },
  'CDM': { label: 'Опорный полузащитник', category: 'MF', code: 'CDM' },
  'CAM': { label: 'Атакующий полузащитник', category: 'MF', code: 'CAM' },
  'LM':  { label: 'Левый полузащитник', category: 'MF', code: 'LM' },
  'RM':  { label: 'Правый полузащитник', category: 'MF', code: 'RM' },
  'CB':  { label: 'Центральный защитник', category: 'DF', code: 'CB' },
  'LB':  { label: 'Левый защитник', category: 'DF', code: 'LB' },
  'RB':  { label: 'Правый защитник', category: 'DF', code: 'RB' },
  'GK':  { label: 'Вратарь', category: 'GK', code: 'GK' },
  'FW':  { label: 'Центр-Форвард', category: 'FW', code: 'FW' },
  'MF':  { label: 'Полузащитник', category: 'MF', code: 'MF' },
  'DF':  { label: 'Защитник', category: 'DF', code: 'DF' }
};

let selectedSecondaryPositions = [];
let allMatches = [];
let allSquad = [];
let editingMatchId = null;
let editingSquadPlayerId = null;

let seasonsConfig = {
  activeSeason: '2026',
  seasons: [{ name: '2026', status: 'open' }]
};
let selectedTopSeason = '2026';

let adminGoals = [];
let adminLineup1 = getDefaultLineup('Команда 1');
let adminLineup2 = getDefaultLineup('Команда 2');
let currentAdminTeam = 1;
let currentAdminPhaseIdx = 0; // 0 = Стартовая, 1+ = 1-е, 2-е... изменение состава
let currentMatchObject = null;
let currentLineupTeam = 1;
let currentViewerPhaseIdx = 0;
let currentPlayerViewing = null;
let currentPlayerId = null;
let currentBreakdownContext = null;
let starredPlayers = JSON.parse(localStorage.getItem('starred_players') || '[]');

let adminAbsences = [];
let selectedPitchPlayerIndex = null;
let editingPitchPlayerIndex = null;
let longPressTimer = null;
let isLongPress = false;
let modalZCounter = 1050;

const MEDIA_TABLE = 'media_posts';
let mediaPosts = [];
let selectedMediaBase64 = null;
let selectedMediaType = 'image';
let editingPostId = null;

const urlParams = new URLSearchParams(window.location.search);
const isAdminPath = /^\/admin(\/|$)/i.test(window.location.pathname);
const wantsAdmin = isAdminPath || (urlParams.get('admin') === '1');
const userId = tg.initDataUnsafe?.user?.id ? Number(tg.initDataUnsafe.user.id) : null;
let isAdmin = (userId === ADMIN_TELEGRAM_ID);
window.isAdmin = isAdmin;

const ADMIN_AUTH_STORAGE_KEY = 'topbin_admin_auth_hash';
let adminAuthMode = 'login'; // 'login' | 'setup' | 'change'
let cachedAdminPassHash = null;

function applyAdminUIVisibility() {
  window.isAdmin = isAdmin;
  const adminNavBtn = document.getElementById('admin-nav-btn');
  if (adminNavBtn) adminNavBtn.style.display = isAdmin ? 'flex' : 'none';
  const deskAdminBtn = document.getElementById('desktop-admin-btn');
  if (deskAdminBtn) deskAdminBtn.style.display = isAdmin ? 'inline-flex' : 'none';
  const ppEditBtn = document.getElementById('pp-edit-btn');
  if (ppEditBtn) ppEditBtn.style.display = isAdmin ? 'inline-block' : 'none';
}

applyAdminUIVisibility();

async function sha256Hex(str) {
  const text = 'topbin_v1_' + String(str || '');
  if (window.crypto && window.crypto.subtle) {
    const buf = new TextEncoder().encode(text);
    const hashBuf = await window.crypto.subtle.digest('SHA-256', buf);
    return Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  // Fallback FNV-1a (если открыто по локальному HTTP без crypto.subtle)
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193);
    h2 = Math.imul(h2 ^ (c + i), 0x85ebca6b);
  }
  return ((h1 >>> 0).toString(16).padStart(8, '0')) + ((h2 >>> 0).toString(16).padStart(8, '0'));
}

async function fetchStoredAdminPasswordHash() {
  try {
    const { data, error } = await _supabase
      .from('app_settings')
      .select('id, value')
      .eq('key', 'admin_password_hash');
    if (!error && Array.isArray(data) && data.length > 0 && data[0].value) {
      cachedAdminPassHash = String(data[0].value).trim();
      return cachedAdminPassHash;
    }
  } catch (e) {}
  cachedAdminPassHash = null;
  return null;
}

async function saveStoredAdminPasswordHash(hash) {
  const { data } = await _supabase
    .from('app_settings')
    .select('id')
    .eq('key', 'admin_password_hash');
  if (Array.isArray(data) && data.length > 0) {
    const { error } = await _supabase
      .from('app_settings')
      .update({ value: hash })
      .eq('id', data[0].id);
    if (error) throw error;
  } else {
    const { error } = await _supabase
      .from('app_settings')
      .insert([{ key: 'admin_password_hash', value: hash }]);
    if (error) throw error;
  }
  cachedAdminPassHash = hash;
}

function enableAdminSession(hash, remember) {
  isAdmin = true;
  applyAdminUIVisibility();
  if (hash) {
    sessionStorage.setItem(ADMIN_AUTH_STORAGE_KEY, hash);
    if (remember) localStorage.setItem(ADMIN_AUTH_STORAGE_KEY, hash);
    else localStorage.removeItem(ADMIN_AUTH_STORAGE_KEY);
  }
  if (typeof renderMatches === 'function' && allMatches.length) renderMatches();
  if (typeof renderSquad === 'function' && allSquad.length) renderSquad();
  if (typeof window.fetchNewsPosts === 'function') window.fetchNewsPosts();
}

function logoutAdmin() {
  isAdmin = false;
  sessionStorage.removeItem(ADMIN_AUTH_STORAGE_KEY);
  localStorage.removeItem(ADMIN_AUTH_STORAGE_KEY);
  applyAdminUIVisibility();
  if (typeof renderMatches === 'function' && allMatches.length) renderMatches();
  if (typeof renderSquad === 'function' && allSquad.length) renderSquad();
  if (typeof window.fetchNewsPosts === 'function') window.fetchNewsPosts();
  switchMainTab('details', document.querySelector('.team-header .top-tab-btn'));
  if (isAdminPath && window.history && window.history.replaceState) {
    window.history.replaceState({}, '', '/');
  }
}

function showAdminAuthError(msg) {
  const errEl = document.getElementById('admin-auth-error');
  if (!errEl) return;
  if (!msg) {
    errEl.style.display = 'none';
    errEl.textContent = '';
  } else {
    errEl.textContent = msg;
    errEl.style.display = 'block';
  }
}

function configureAdminAuthModal(mode) {
  adminAuthMode = mode;
  showAdminAuthError('');
  const titleEl = document.getElementById('admin-auth-title');
  const descEl = document.getElementById('admin-auth-desc');
  const oldWrap = document.getElementById('admin-auth-old-wrap');
  const passLabel = document.getElementById('admin-auth-pass-label');
  const confirmWrap = document.getElementById('admin-auth-confirm-wrap');
  const rememberWrap = document.getElementById('admin-auth-remember-wrap');
  const submitBtn = document.getElementById('admin-auth-submit');

  const oldIn = document.getElementById('admin-auth-old');
  const passIn = document.getElementById('admin-auth-pass');
  const confIn = document.getElementById('admin-auth-confirm');
  if (oldIn) oldIn.value = '';
  if (passIn) passIn.value = '';
  if (confIn) confIn.value = '';

  if (mode === 'setup') {
    if (titleEl) titleEl.textContent = 'Задайте пароль админки';
    if (descEl) descEl.textContent = 'Пароль ещё не задан. Придумайте пароль для входа в /admin с любых устройств и IP.';
    if (oldWrap) oldWrap.style.display = 'none';
    if (passLabel) passLabel.textContent = 'Новый пароль';
    if (confirmWrap) confirmWrap.style.display = 'block';
    if (rememberWrap) rememberWrap.style.display = 'flex';
    if (submitBtn) submitBtn.textContent = 'Сохранить пароль и войти';
  } else if (mode === 'change') {
    if (titleEl) titleEl.textContent = 'Смена пароля админки';
    if (descEl) descEl.textContent = 'Введите текущий пароль и задайте новый. Он сразу применится на всех устройствах.';
    if (oldWrap) oldWrap.style.display = cachedAdminPassHash ? 'block' : 'none';
    if (passLabel) passLabel.textContent = 'Новый пароль';
    if (confirmWrap) confirmWrap.style.display = 'block';
    if (rememberWrap) rememberWrap.style.display = 'none';
    if (submitBtn) submitBtn.textContent = 'Обновить пароль';
  } else {
    if (titleEl) titleEl.textContent = 'Вход в админку';
    if (descEl) descEl.textContent = 'Введите пароль администратора для доступа к управлению сайтом.';
    if (oldWrap) oldWrap.style.display = 'none';
    if (passLabel) passLabel.textContent = 'Пароль';
    if (confirmWrap) confirmWrap.style.display = 'none';
    if (rememberWrap) rememberWrap.style.display = 'flex';
    if (submitBtn) submitBtn.textContent = 'Войти';
  }

  const modal = document.getElementById('admin-auth-modal');
  if (modal) {
    modal.style.zIndex = ++modalZCounter;
    modal.classList.add('active');
    syncBodyModalLock();
    setTimeout(() => {
      if (mode === 'change' && cachedAdminPassHash && oldIn) oldIn.focus();
      else if (passIn) passIn.focus();
    }, 80);
  }
}

async function openAdminAuthModal() {
  const storedHash = await fetchStoredAdminPasswordHash();
  if (!storedHash) {
    configureAdminAuthModal('setup');
  } else {
    configureAdminAuthModal('login');
  }
}

async function openAdminChangePasswordModal() {
  await fetchStoredAdminPasswordHash();
  configureAdminAuthModal('change');
}

function closeAdminAuthModal() {
  document.getElementById('admin-auth-modal')?.classList.remove('active');
  syncBodyModalLock();
}

async function submitAdminAuthForm(event) {
  if (event) event.preventDefault();
  showAdminAuthError('');

  const oldPass = document.getElementById('admin-auth-old')?.value || '';
  const pass = document.getElementById('admin-auth-pass')?.value || '';
  const confirmPass = document.getElementById('admin-auth-confirm')?.value || '';
  const remember = Boolean(document.getElementById('admin-auth-remember')?.checked);
  const submitBtn = document.getElementById('admin-auth-submit');

  if (!pass.trim()) {
    showAdminAuthError('Введите пароль.');
    return;
  }

  if (submitBtn) submitBtn.disabled = true;
  try {
    if (adminAuthMode === 'setup') {
      if (pass.length < 4) {
        showAdminAuthError('Пароль должен быть не короче 4 символов.');
        return;
      }
      if (pass !== confirmPass) {
        showAdminAuthError('Пароли не совпадают.');
        return;
      }
      const hash = await sha256Hex(pass);
      await saveStoredAdminPasswordHash(hash);
      closeAdminAuthModal();
      enableAdminSession(hash, remember);
      switchMainTab('admin', document.getElementById('admin-nav-btn'));
      return;
    }

    if (adminAuthMode === 'change') {
      const storedHash = await fetchStoredAdminPasswordHash();
      if (storedHash) {
        const oldHash = await sha256Hex(oldPass);
        if (oldHash !== storedHash) {
          showAdminAuthError('Неверный текущий пароль.');
          return;
        }
      }
      if (pass.length < 4) {
        showAdminAuthError('Новый пароль должен быть не короче 4 символов.');
        return;
      }
      if (pass !== confirmPass) {
        showAdminAuthError('Новые пароли не совпадают.');
        return;
      }
      const newHash = await sha256Hex(pass);
      await saveStoredAdminPasswordHash(newHash);
      const wasRemembered = Boolean(localStorage.getItem(ADMIN_AUTH_STORAGE_KEY));
      enableAdminSession(newHash, wasRemembered);
      closeAdminAuthModal();
      alert('Пароль админки обновлён!');
      return;
    }

    // Обычный вход
    const storedHash = await fetchStoredAdminPasswordHash();
    if (!storedHash) {
      configureAdminAuthModal('setup');
      return;
    }
    const enteredHash = await sha256Hex(pass);
    if (enteredHash !== storedHash) {
      showAdminAuthError('Неверный пароль. Попробуйте ещё раз.');
      return;
    }
    closeAdminAuthModal();
    enableAdminSession(enteredHash, remember);
    switchMainTab('admin', document.getElementById('admin-nav-btn'));
  } catch (e) {
    showAdminAuthError('Ошибка проверки пароля: ' + (e.message || e));
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

async function initAdminAccessOnLoad() {
  if (isAdmin) {
    if (wantsAdmin) switchMainTab('admin', document.getElementById('admin-nav-btn'));
    return;
  }
  const savedHash = sessionStorage.getItem(ADMIN_AUTH_STORAGE_KEY) || localStorage.getItem(ADMIN_AUTH_STORAGE_KEY);
  if (savedHash) {
    const storedHash = await fetchStoredAdminPasswordHash();
    if (storedHash && savedHash === storedHash) {
      enableAdminSession(storedHash, Boolean(localStorage.getItem(ADMIN_AUTH_STORAGE_KEY)));
      if (wantsAdmin) switchMainTab('admin', document.getElementById('admin-nav-btn'));
      return;
    }
    sessionStorage.removeItem(ADMIN_AUTH_STORAGE_KEY);
    localStorage.removeItem(ADMIN_AUTH_STORAGE_KEY);
  }
  if (wantsAdmin) {
    await openAdminAuthModal();
  }
}

/* ==========================================================================
   ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
   ========================================================================== */
function escapeAttr(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const COUNTRY_FLAG_SVGS = {
  RU: '<rect width="18" height="4" y="0" fill="#ffffff"/><rect width="18" height="4" y="4" fill="#0039a6"/><rect width="18" height="4" y="8" fill="#d52b1e"/>',
  BY: '<rect width="18" height="8" y="0" fill="#c8313e"/><rect width="18" height="4" y="8" fill="#4aa657"/><rect width="3" height="12" x="0" fill="#ffffff"/>',
  KZ: '<rect width="18" height="12" fill="#00afca"/><circle cx="9" cy="6" r="2.6" fill="#fec50c"/>',
  UA: '<rect width="18" height="6" y="0" fill="#0057b7"/><rect width="18" height="6" y="6" fill="#ffd700"/>',
  AM: '<rect width="18" height="4" y="0" fill="#d90012"/><rect width="18" height="4" y="4" fill="#0033a0"/><rect width="18" height="4" y="8" fill="#f2a800"/>',
  GE: '<rect width="18" height="12" fill="#ffffff"/><rect width="18" height="2.4" y="4.8" fill="#ff0000"/><rect width="2.4" height="12" x="7.8" fill="#ff0000"/>',
  AZ: '<rect width="18" height="4" y="0" fill="#00b5e2"/><rect width="18" height="4" y="4" fill="#ef3340"/><rect width="18" height="4" y="8" fill="#509e2f"/>',
  UZ: '<rect width="18" height="4" y="0" fill="#1eb53a"/><rect width="18" height="4" y="4" fill="#ffffff"/><rect width="18" height="4" y="8" fill="#0099b5"/>',
  BR: '<rect width="18" height="12" fill="#009c3b"/><polygon points="9,1.5 16.2,6 9,10.5 1.8,6" fill="#ffdf00"/><circle cx="9" cy="6" r="2.3" fill="#002776"/>',
  AR: '<rect width="18" height="4" y="0" fill="#74acdf"/><rect width="18" height="4" y="4" fill="#ffffff"/><rect width="18" height="4" y="8" fill="#74acdf"/><circle cx="9" cy="6" r="1.4" fill="#f6b40e"/>',
  ES: '<rect width="18" height="3" y="0" fill="#aa151b"/><rect width="18" height="6" y="3" fill="#f1bf00"/><rect width="18" height="3" y="9" fill="#aa151b"/>',
  FR: '<rect width="6" height="12" x="0" fill="#002395"/><rect width="6" height="12" x="6" fill="#ffffff"/><rect width="6" height="12" x="12" fill="#ed2939"/>',
  DE: '<rect width="18" height="4" y="0" fill="#000000"/><rect width="18" height="4" y="4" fill="#dd0000"/><rect width="18" height="4" y="8" fill="#ffce00"/>',
  IT: '<rect width="6" height="12" x="0" fill="#009246"/><rect width="6" height="12" x="6" fill="#ffffff"/><rect width="6" height="12" x="12" fill="#ce2b37"/>',
  PT: '<rect width="7" height="12" x="0" fill="#006600"/><rect width="11" height="12" x="7" fill="#ff0000"/><circle cx="7" cy="6" r="2" fill="#ffcc00"/>',
  GB: '<rect width="18" height="12" fill="#012169"/><rect width="18" height="2.4" y="4.8" fill="#ffffff"/><rect width="2.4" height="12" x="7.8" fill="#ffffff"/><rect width="18" height="1.4" y="5.3" fill="#c8102e"/><rect width="1.4" height="12" x="8.3" fill="#c8102e"/>',
  US: '<rect width="18" height="12" fill="#b22234"/><rect width="18" height="2" y="2" fill="#ffffff"/><rect width="18" height="2" y="6" fill="#ffffff"/><rect width="18" height="2" y="10" fill="#ffffff"/><rect width="8" height="6.5" fill="#3c3b6e"/>'
};

const COUNTRY_CODE_ALIASES = {
  RUS: 'RU', RU: 'RU', 'РОССИЯ': 'RU', 'РФ': 'RU',
  BLR: 'BY', BY: 'BY', 'БЕЛАРУСЬ': 'BY',
  KAZ: 'KZ', KZ: 'KZ', 'КАЗАХСТАН': 'KZ',
  UKR: 'UA', UA: 'UA', 'УКРАИНА': 'UA',
  ARM: 'AM', AM: 'AM', 'АРМЕНИЯ': 'AM',
  GEO: 'GE', GE: 'GE', 'ГРУЗИЯ': 'GE',
  AZE: 'AZ', AZ: 'AZ', 'АЗЕРБАЙДЖАН': 'AZ',
  UZB: 'UZ', UZ: 'UZ', 'УЗБЕКИСТАН': 'UZ',
  BRA: 'BR', BR: 'BR', ARG: 'AR', AR: 'AR',
  ESP: 'ES', ES: 'ES', FRA: 'FR', FR: 'FR',
  GER: 'DE', DEU: 'DE', DE: 'DE', ITA: 'IT', IT: 'IT',
  POR: 'PT', PRT: 'PT', PT: 'PT', ENG: 'GB', GBR: 'GB', GB: 'GB',
  USA: 'US', US: 'US'
};

function renderNationalityWithFlag(natStr) {
  const raw = String(natStr || 'RUS').trim();
  let iso2 = null;

  // Извлекаем ISO2 из региональных индикаторов эмодзи (например, 🇷🇺 -> RU)
  const chars = Array.from(raw);
  for (let i = 0; i < chars.length - 1; i++) {
    const c1 = chars[i].codePointAt(0);
    const c2 = chars[i + 1].codePointAt(0);
    if (c1 >= 0x1F1E6 && c1 <= 0x1F1FF && c2 >= 0x1F1E6 && c2 <= 0x1F1FF) {
      iso2 = String.fromCharCode(65 + (c1 - 0x1F1E6)) + String.fromCharCode(65 + (c2 - 0x1F1E6));
      break;
    }
  }

  // Убираем региональные эмодзи из текста, чтобы Windows не рисовал дублирующие буквы «RU»
  const cleanLabel = raw.replace(/[\u{1F1E6}-\u{1F1FF}]/gu, '').trim() || iso2 || 'RUS';

  if (!iso2) {
    const upper = cleanLabel.toUpperCase();
    for (const token of upper.split(/[\s,\/\-]+/)) {
      if (COUNTRY_CODE_ALIASES[token]) {
        iso2 = COUNTRY_CODE_ALIASES[token];
        break;
      }
    }
  }

  const svgBody = iso2 && COUNTRY_FLAG_SVGS[iso2] ? COUNTRY_FLAG_SVGS[iso2] : null;
  if (!svgBody) return escapeAttr(cleanLabel);

  return `<span class="flag-label"><svg class="country-flag-svg" viewBox="0 0 18 12" aria-hidden="true">${svgBody}</svg><span>${escapeAttr(cleanLabel)}</span></span>`;
}

function renderAvatarInner(photoUrl, fallbackText) {
  const fb = fallbackText || '•';
  if (!photoUrl) return `<span>${fb}</span>`;
  const isData = String(photoUrl).startsWith('data:');
  const initOpacity = isData ? '1' : '0';
  return `<span>${fb}</span><img src="${escapeAttr(photoUrl)}" alt="" style="opacity:${initOpacity};" onload="this.style.opacity='1'" onerror="this.style.display='none'">`;
}

function setAppTheme(themeName) {
  const valid = ['purple', 'green', 'blue', 'light'];
  const chosen = valid.includes(themeName) ? themeName : 'purple';
  document.documentElement.setAttribute('data-theme', chosen);
  localStorage.setItem('topbin_theme', chosen);
  document.querySelectorAll('.theme-dot').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === chosen);
  });
}

(function initSavedTheme() {
  const saved = localStorage.getItem('topbin_theme') || 'purple';
  setAppTheme(saved);
})();

function syncBodyModalLock() {
  const hasOpen = document.querySelectorAll('.match-modal.active').length > 0;
  document.body.classList.toggle('modal-open', hasOpen);
}

function closeAllModals() {
  document.querySelectorAll('.match-modal.active').forEach(m => m.classList.remove('active'));
  syncBodyModalLock();
}

function pluralizeRu(n, one, few, many) {
  const abs = Math.abs(Number(n) || 0) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return many;
  if (last > 1 && last < 5) return few;
  if (last === 1) return one;
  return many;
}

function getTeamAbbr(teamName) {
  if (!teamName) return 'ФК';
  const lower = teamName.toLowerCase();
  if (lower.includes('яйц') || lower.includes('topbin')) return 'TB';
  const cleaned = teamName.replace(/^фк\s+/i, '').trim();
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return cleaned.slice(0, 2).toUpperCase() || 'ФК';
}

function isOurTeam(teamName) {
  if (!teamName) return false;
  const lower = teamName.toLowerCase();
  return lower.includes('яйц') || lower.includes('topbin');
}

function isSamePlayerName(nameA, nameB) {
  if (!nameA || !nameB) return false;
  const a = cleanGoalName(nameA).toLowerCase();
  const b = cleanGoalName(nameB).toLowerCase();
  if (!a || !b) return false;
  if (a === b) return true;

  const partsA = a.split(/\s+/);
  const partsB = b.split(/\s+/);
  if (partsA[0] === partsB[0] && partsA.length >= 2 && partsB.length >= 2) {
    const lastA = partsA[1].replace(/\./g, '');
    const lastB = partsB[1].replace(/\./g, '');
    if (lastA.length === 1 && lastB.startsWith(lastA)) return true;
    if (lastB.length === 1 && lastA.startsWith(lastB)) return true;
  }
  return false;
}

function findSquadPlayerByName(name) {
  if (!name) return null;
  return allSquad.find(p => isSamePlayerName(p.name, name)) || null;
}

function getActiveSeasonName() {
  if (seasonsConfig && seasonsConfig.activeSeason) return seasonsConfig.activeSeason;
  if (seasonsConfig && Array.isArray(seasonsConfig.seasons) && seasonsConfig.seasons.length > 0) {
    return seasonsConfig.seasons[0].name;
  }
  return '2026';
}

function getSeasonStatus(seasonName) {
  const found = (seasonsConfig?.seasons || []).find(s => String(s.name) === String(seasonName));
  return found ? found.status : 'open';
}

async function loadSeasonsConfig() {
  try {
    const { data } = await _supabase.from('app_settings').select('*').eq('key', 'seasons_config');
    if (Array.isArray(data) && data.length > 0 && data[0].value) {
      const parsed = JSON.parse(data[0].value);
      if (parsed && Array.isArray(parsed.seasons) && parsed.seasons.length > 0) {
        seasonsConfig = parsed;
      }
    }
  } catch (e) {}

  // Убеждаемся, что все сезоны из карьер игроков также есть в списке
  allSquad.forEach(p => {
    if (!p.career) return;
    try {
      const arr = typeof p.career === 'string' ? JSON.parse(p.career) : p.career;
      if (Array.isArray(arr)) {
        arr.forEach(c => {
          const sName = String(c.season || '').trim();
          if (sName && !seasonsConfig.seasons.some(s => String(s.name) === sName)) {
            seasonsConfig.seasons.push({ name: sName, status: 'open' });
          }
        });
      }
    } catch (e) {}
  });

  if (!seasonsConfig.activeSeason && seasonsConfig.seasons.length > 0) {
    const openOne = seasonsConfig.seasons.find(s => s.status === 'open');
    seasonsConfig.activeSeason = openOne ? openOne.name : seasonsConfig.seasons[0].name;
  }

  selectedTopSeason = getActiveSeasonName();
  syncSeasonUIEverywhere();
}

async function persistSeasonsConfig() {
  const valStr = JSON.stringify(seasonsConfig);
  const { data } = await _supabase.from('app_settings').select('*').eq('key', 'seasons_config');
  if (Array.isArray(data) && data.length > 0) {
    await _supabase.from('app_settings').update({ value: valStr }).eq('id', data[0].id);
  } else {
    await _supabase.from('app_settings').insert([{ key: 'seasons_config', value: valStr }]);
  }
}

function syncSeasonUIEverywhere() {
  const activeName = getActiveSeasonName();
  const activeStatus = getSeasonStatus(activeName);

  // 1. Верхняя плашка сезона
  const topPill = document.getElementById('topbar-season-pill');
  if (topPill) {
    topPill.innerText = activeStatus === 'closed' ? `Сезон ${activeName} (закрыт)` : `Сезон ${activeName}`;
  }

  // 2. Плейсхолдеры сезона в формах наград
  const admSeason = document.getElementById('admin-trophy-season');
  const ppSeason = document.getElementById('pp-trophy-season');
  if (admSeason) admSeason.placeholder = `например, ${activeName}`;
  if (ppSeason) ppSeason.placeholder = activeName;

  // 3. Выпадающий список сезонов во вкладке «Лучшие игроки»
  const topSel = document.getElementById('top-season-select');
  if (topSel) {
    const validOptions = (seasonsConfig.seasons || []).map(s => s.name);
    if (!validOptions.includes(selectedTopSeason)) {
      selectedTopSeason = activeName;
    }
    const optsHtml = (seasonsConfig.seasons || []).map(s => {
      const mark = s.status === 'closed' ? ' 🔒' : '';
      return `<option value="${escapeAttr(s.name)}">Сезон ${s.name}${mark}</option>`;
    }).join('');
    topSel.innerHTML = optsHtml;
    topSel.value = selectedTopSeason;
  }

  // 4. Панель управления сезонами в админке
  renderAdminSeasonsPanel();
  renderSquadView();
  renderTopPlayers();
  renderSubscriptionsList();

  if (currentPlayerViewing) {
    renderPlayerCareer(currentPlayerViewing);
  }
}

function onTopSeasonFilterChange(val) {
  selectedTopSeason = val || getActiveSeasonName();
  renderTopPlayers();
}

function renderAdminSeasonsPanel() {
  const banner = document.getElementById('admin-active-season-banner');
  const listEl = document.getElementById('admin-seasons-list');
  if (!banner || !listEl) return;

  const activeName = getActiveSeasonName();
  const activeStatus = getSeasonStatus(activeName);
  banner.innerHTML = `
    <span>Текущий сезон: <strong style="color:var(--brand-text);">${activeName}</strong></span>
    <span class="${activeStatus === 'open' ? 'season-badge-open' : 'season-badge-closed'}">${activeStatus === 'open' ? 'Открыт' : 'Закрыт'}</span>
  `;

  listEl.innerHTML = (seasonsConfig.seasons || []).map(s => {
    const isAct = String(s.name) === String(activeName);
    const isOpen = s.status === 'open';
    const safeS = String(s.name).replace(/'/g, "\\'");
    return `
      <div class="admin-match-item">
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong>Сезон ${s.name}</strong>
          <span class="${isOpen ? 'season-badge-open' : 'season-badge-closed'}">${isOpen ? 'Открыт' : 'Закрыт'}</span>
          ${isAct ? `<span class="sofa-mvp-chip">Активный</span>` : ''}
        </div>
        <div class="action-btns">
          ${isOpen && !isAct ? `<button type="button" class="edit-btn" onclick="setActiveSeason('${safeS}')">Выбрать</button>` : ''}
          ${isOpen
            ? `<button type="button" class="delete-btn" onclick="closeSeasonByName('${safeS}')">🔒 Закрыть</button>`
            : `<button type="button" class="edit-btn" onclick="reopenSeasonByName('${safeS}')">🔓 Открыть</button>`
          }
          <button type="button" class="delete-btn" title="Удалить сезон" onclick="deleteSeasonByName('${safeS}')">🗑️</button>
        </div>
      </div>
    `;
  }).join('');
}

async function createAndOpenNewSeason() {
  if (!isAdmin) return alert('Только админ может управлять сезонами.');
  const inp = document.getElementById('admin-new-season-name');
  const name = inp ? inp.value.trim() : '';
  if (!name) return alert('Введите название сезона (например, 2027)');

  const existing = seasonsConfig.seasons.find(s => String(s.name).toLowerCase() === name.toLowerCase());
  if (existing) {
    existing.status = 'open';
    seasonsConfig.activeSeason = existing.name;
  } else {
    // Предыдущие открытые сезоны автоматически закрываем при открытии нового
    seasonsConfig.seasons.forEach(s => {
      if (s.status === 'open') s.status = 'closed';
    });
    seasonsConfig.seasons.unshift({ name, status: 'open' });
    seasonsConfig.activeSeason = name;
  }

  selectedTopSeason = seasonsConfig.activeSeason;
  if (inp) inp.value = '';
  await persistSeasonsConfig();
  syncSeasonUIEverywhere();
}

async function closeSeasonByName(name) {
  if (!isAdmin) return alert('Только админ может закрывать сезоны.');
  const s = seasonsConfig.seasons.find(item => String(item.name) === String(name));
  if (!s) return;
  s.status = 'closed';
  await persistSeasonsConfig();
  syncSeasonUIEverywhere();
}

async function reopenSeasonByName(name) {
  if (!isAdmin) return alert('Только админ может открывать сезоны.');
  const s = seasonsConfig.seasons.find(item => String(item.name) === String(name));
  if (!s) return;
  s.status = 'open';
  seasonsConfig.activeSeason = s.name;
  selectedTopSeason = s.name;
  await persistSeasonsConfig();
  syncSeasonUIEverywhere();
}

async function setActiveSeason(name) {
  if (!isAdmin) return;
  seasonsConfig.activeSeason = name;
  selectedTopSeason = name;
  await persistSeasonsConfig();
  syncSeasonUIEverywhere();
}

async function deleteSeasonByName(name) {
  if (!isAdmin) return alert('Только админ может удалять сезоны.');
  if (!confirm(`Удалить сезон «${name}» из списка сезонов?`)) return;

  seasonsConfig.seasons = (seasonsConfig.seasons || []).filter(s => String(s.name) !== String(name));

  if (seasonsConfig.seasons.length === 0) {
    seasonsConfig.seasons = [{ name: '2026', status: 'open' }];
  }

  if (String(seasonsConfig.activeSeason) === String(name)) {
    const openOne = seasonsConfig.seasons.find(s => s.status === 'open');
    seasonsConfig.activeSeason = openOne ? openOne.name : seasonsConfig.seasons[0].name;
  }

  if (String(selectedTopSeason) === String(name)) {
    selectedTopSeason = seasonsConfig.activeSeason;
  }

  await persistSeasonsConfig();
  syncSeasonUIEverywhere();
}

function getPlayerSeasonSummary(player, seasonFilter = null) {
  if (!player || !player.career) return null;
  let careerArr = [];
  try {
    careerArr = typeof player.career === 'string' ? JSON.parse(player.career) : player.career;
  } catch (e) { careerArr = []; }
  if (!Array.isArray(careerArr) || careerArr.length === 0) return null;

  const targetSeason = seasonFilter || getActiveSeasonName();
  const filtered = (targetSeason === 'all')
    ? careerArr
    : careerArr.filter(c => String(c.season || '2026') === String(targetSeason));

  if (filtered.length === 0) return null;

  let mp = 0, gls = 0, ast = 0, sv = 0, ratSum = 0, ratCnt = 0;
  filtered.forEach(c => {
    mp += parseInt(c.mp || 0, 10);
    gls += parseInt(c.gls || 0, 10);
    ast += parseInt(c.ast || 0, 10);
    sv += parseInt(c.sv || 0, 10);
    const r = parseFloat(c.asr || 0);
    if (r > 0) {
      ratSum += r;
      ratCnt++;
    }
  });
  return {
    mp,
    gls,
    ast,
    sv,
    avgRating: ratCnt > 0 ? (ratSum / ratCnt) : null
  };
}

function cleanGoalName(str) {
  if (!str) return '';
  return String(str)
    .replace(/\d+['’]?/g, '')
    .replace(/^[\d\.\s•\-]+/, '')
    .replace(/^[\.\s]+/, '')
    .replace(/[\.\s]+$/, '')
    .trim();
}

function calculateAgeFormatted(dobString) {
  if (!dobString) return null;
  const dob = new Date(dobString);
  if (isNaN(dob.getTime())) return null;

  const today = new Date();
  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();

  if (today.getDate() < dob.getDate()) months--;
  if (months < 0) {
    years--;
    months += 12;
  }
  if (years < 0) return null;

  let yearWord = 'лет';
  const lastDigitYear = years % 10;
  const lastTwoYear = years % 100;
  if (lastTwoYear < 11 || lastTwoYear > 19) {
    if (lastDigitYear === 1) yearWord = 'год';
    else if (lastDigitYear >= 2 && lastDigitYear <= 4) yearWord = 'года';
  }
  return `${years} ${yearWord}`;
}

function getPlayerPositionsString(p) {
  if (!p) return '';
  const mainConf = POSITIONS_CONFIG[p.position] || { code: p.position || '' };
  const posList = [mainConf.code];
  let subPositionsArr = [];
  if (p.secondary_positions) {
    if (Array.isArray(p.secondary_positions)) subPositionsArr = p.secondary_positions;
    else if (typeof p.secondary_positions === 'string') {
      try { subPositionsArr = JSON.parse(p.secondary_positions); }
      catch (e) { subPositionsArr = p.secondary_positions.split(',').map(s => s.trim()); }
    }
  }
  subPositionsArr.forEach(subKey => {
    const subConf = POSITIONS_CONFIG[subKey];
    const codeStr = subConf ? subConf.code : subKey;
    if (codeStr && !posList.includes(codeStr)) posList.push(codeStr);
  });
  return posList.filter(Boolean).join(', ');
}

/* Форматирование оценки за матч (для идеальной 10 убираем .0) */
function formatMatchRating(rating) {
  const r = parseFloat(rating);
  if (isNaN(r)) return '6.0';
  if (r >= 10) return '10';
  return r.toFixed(1);
}

function getTodayIsoDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const RU_MONTHS_GEN = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
];

function formatIsoDateToRu(isoStr) {
  if (!isoStr) return '';
  const m = String(isoStr).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return isoStr;
  const year = parseInt(m[1], 10);
  const monthIdx = parseInt(m[2], 10) - 1;
  const day = parseInt(m[3], 10);
  if (monthIdx < 0 || monthIdx > 11) return isoStr;
  return `${day} ${RU_MONTHS_GEN[monthIdx]} ${year} г.`;
}

function parseMatchDateToIso(dateStr) {
  if (!dateStr) return getTodayIsoDate();
  const s = String(dateStr).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;

  const dotMatch = s.match(/^(\d{1,2})\.(\d{1,2})\.(\d{2,4})$/);
  if (dotMatch) {
    const d = String(parseInt(dotMatch[1], 10)).padStart(2, '0');
    const mo = String(parseInt(dotMatch[2], 10)).padStart(2, '0');
    let y = dotMatch[3];
    if (y.length === 2) y = '20' + y;
    return `${y}-${mo}-${d}`;
  }

  const ruMatch = s.toLowerCase().match(/(\d{1,2})\s+([а-яё]+)\s+(\d{4})/);
  if (ruMatch) {
    const day = String(parseInt(ruMatch[1], 10)).padStart(2, '0');
    const monthName = ruMatch[2];
    const year = ruMatch[3];
    const mIdx = RU_MONTHS_GEN.findIndex(mn => monthName.startsWith(mn.slice(0, 3)));
    if (mIdx >= 0) {
      return `${year}-${String(mIdx + 1).padStart(2, '0')}-${day}`;
    }
  }
  return getTodayIsoDate();
}

function populateMvpSelect(selectedName = null) {
  const sel = document.getElementById('best_player');
  if (!sel) return;
  const currentVal = selectedName !== null ? selectedName : sel.value;

  let optionsHtml = '<option value="">-- Не выбран --</option>';
  allSquad.forEach(p => {
    optionsHtml += `<option value="${escapeAttr(p.name)}">${p.name}${p.number ? ' (#' + p.number + ')' : ''}</option>`;
  });
  sel.innerHTML = optionsHtml;

  if (currentVal) {
    const matched = findSquadPlayerByName(currentVal);
    if (matched) {
      sel.value = matched.name;
    } else {
      const opt = document.createElement('option');
      opt.value = currentVal;
      opt.textContent = currentVal;
      sel.appendChild(opt);
      sel.value = currentVal;
    }
  } else {
    sel.value = '';
  }
}

/* Официальная цветовая шкала рейтингов Sofascore */
function getRatingColor(rating) {
  const r = parseFloat(rating);
  if (isNaN(r)) return '#00C424';
  if (r >= 9.0) return '#374DF5';
  if (r >= 8.0) return '#00ADC4';
  if (r >= 7.0) return '#00C424';
  if (r >= 6.5) return '#D9AF00';
  if (r >= 6.0) return '#ED7E07';
  return '#DC0C00';
}

function fileToDataUrl(fileInputId, callback) {
  const fileInput = document.getElementById(fileInputId);
  if (fileInput && fileInput.files && fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) { callback(e.target.result); };
    reader.readAsDataURL(fileInput.files[0]);
  } else {
    callback(null);
  }
}

function toggleAccordion(cardId) {
  const card = document.getElementById(cardId);
  if (card) card.classList.toggle('open');
}

function updateStarUI(isStarred, animate = false) {
  const starEl = document.getElementById('pp-star-btn');
  const starTxt = document.getElementById('pp-star-text');
  const pill = starEl ? starEl.closest('.pp-star-pill') : null;

  if (starEl) {
    starEl.innerText = isStarred ? '★' : '☆';
    starEl.classList.toggle('active', isStarred);
    if (animate) {
      starEl.classList.remove('anim-star-pop', 'anim-star-unpop');
      void starEl.offsetWidth;
      starEl.classList.add(isStarred ? 'anim-star-pop' : 'anim-star-unpop');
    }
  }
  if (starTxt) {
    starTxt.innerText = isStarred ? 'В избранном' : 'Подписаться';
  }
  if (pill) {
    pill.classList.toggle('starred', isStarred);
    if (animate && isStarred) {
      pill.classList.remove('anim-star-pulse');
      void pill.offsetWidth;
      pill.classList.add('anim-star-pulse');

      // Легкий салют из звездочек вокруг кнопки
      const offsets = [
        [-16, -16], [0, -20], [16, -14],
        [-18, 12], [14, 14]
      ];
      offsets.forEach(([tx, ty]) => {
        const sp = document.createElement('span');
        sp.className = 'star-sparkle';
        sp.textContent = '✦';
        sp.style.setProperty('--tx', tx + 'px');
        sp.style.setProperty('--ty', ty + 'px');
        pill.appendChild(sp);
        setTimeout(() => sp.remove(), 500);
      });

      // Подпрыгивание иконки «Избранное» в нижней панели
      const favNavBtn = document.querySelectorAll('.bottom-nav .nav-item')[1];
      if (favNavBtn) {
        favNavBtn.classList.remove('anim-nav-fav');
        void favNavBtn.offsetWidth;
        favNavBtn.classList.add('anim-nav-fav');
      }
    }
  }
}

function toggleStar(element) {
  if (!currentPlayerViewing) return;
  const pid = currentPlayerViewing.id;
  const currentlyStarred = starredPlayers.some(id => String(id) === String(pid));

  if (!currentlyStarred) {
    starredPlayers.push(pid);
    updateStarUI(true, true);
    if (tg.HapticFeedback) tg.HapticFeedback.impactOccurred('medium');
  } else {
    starredPlayers = starredPlayers.filter(id => String(id) !== String(pid));
    updateStarUI(false, true);
  }
  localStorage.setItem('starred_players', JSON.stringify(starredPlayers));
  renderSubscriptionsList();
}

function getDefaultLineup() {
  return {
    startingXI: [
      { id: 1, name: 'Вратарь', num: 1, x: 50, y: 88, isGk: true, rating: 6.0 },
      { id: 2, name: 'Защитник L', num: 2, x: 28, y: 68, rating: 6.0 },
      { id: 3, name: 'Защитник R', num: 3, x: 72, y: 68, rating: 6.0 },
      { id: 4, name: 'Полузащитник', num: 8, x: 50, y: 45, rating: 6.0 },
      { id: 5, name: 'Нападающий L', num: 7, x: 28, y: 22, rating: 6.0 },
      { id: 6, name: 'Нападающий R', num: 10, x: 72, y: 22, rating: 6.0 }
    ],
    bench: [],
    roster: [],
    subsText: '',
    absencesText: ''
  };
}

/* ==========================================================================
   АНИМАЦИИ ПЕРЕКЛЮЧЕНИЯ ВКЛАДОК И СКОЛЬЗЯЩИЙ ИНДИКАТОР
   ========================================================================== */
const CLUB_TAB_ORDER = ['details', 'matches', 'squad', 'top'];
const PROFILE_TAB_ORDER = ['details', 'matches', 'career', 'trophies', 'media'];
const MATCH_SUBTAB_ORDER = ['overview', 'lineups'];

let lastClubTab = 'details';
let lastProfileTab = 'details';
let lastMatchSubTab = 'overview';

function playTabAnimation(el, direction = 'up') {
  if (!el) return;
  el.classList.remove('anim-tab-up', 'anim-tab-right', 'anim-tab-left');
  void el.offsetWidth;
  if (direction === 'right') el.classList.add('anim-tab-right');
  else if (direction === 'left') el.classList.add('anim-tab-left');
  else el.classList.add('anim-tab-up');
}

function updateTabInkBar(containerSelector, instant = false) {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  const activeBtn = container.querySelector('.active');
  if (!activeBtn) return;

  container.classList.add('has-ink');
  let ink = container.querySelector('.tab-ink-bar');
  if (!ink) {
    ink = document.createElement('span');
    ink.className = 'tab-ink-bar';
    container.appendChild(ink);
  }

  const left = activeBtn.offsetLeft;
  const width = activeBtn.offsetWidth;
  if (width === 0) return;

  if (instant) {
    ink.style.transition = 'none';
    ink.style.width = width + 'px';
    ink.style.transform = `translateX(${left}px)`;
    void ink.offsetWidth;
    ink.style.transition = '';
  } else {
    ink.style.width = width + 'px';
    ink.style.transform = `translateX(${left}px)`;
  }
}

window.addEventListener('resize', () => {
  updateTabInkBar('.team-header .top-nav-tabs', true);
  updateTabInkBar('#match-details-modal .modal-nav-tabs', true);
  updateTabInkBar('#player-profile-modal .top-nav-tabs', true);
});

/* ==========================================================================
   НАВИГАЦИЯ ПО ВКЛАДКАМ
   ========================================================================== */
function syncDesktopNav(sectionKey) {
  document.querySelectorAll('.desktop-nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.nav === sectionKey);
  });
}

function switchMainTab(tabId, btn) {
  if (tabId === 'admin' && !isAdmin) {
    openAdminAuthModal();
    return;
  }
  document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
  document.querySelectorAll('.team-header .top-tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.bottom-nav .nav-item').forEach(b => b.classList.remove('active'));

  const isTeamTab = CLUB_TAB_ORDER.includes(tabId);
  const teamPage = document.getElementById('tab-team');
  const teamHeader = document.querySelector('.team-header');
  const wasTeamVisible = teamPage && teamPage.style.display !== 'none';
  if (teamPage) teamPage.style.display = isTeamTab ? 'block' : 'none';
  if (teamHeader) teamHeader.style.display = isTeamTab ? 'block' : 'none';

  const targetTab = document.getElementById('tab-' + tabId);
  if (targetTab) {
    targetTab.classList.add('active');
    if (isTeamTab && wasTeamVisible && lastClubTab !== tabId) {
      const dir = CLUB_TAB_ORDER.indexOf(tabId) > CLUB_TAB_ORDER.indexOf(lastClubTab) ? 'right' : 'left';
      playTabAnimation(targetTab, dir);
    } else {
      playTabAnimation(targetTab, 'up');
    }
  }
  if (isTeamTab) lastClubTab = tabId;

  if (btn) btn.classList.add('active');

  const bottomBtns = document.querySelectorAll('.bottom-nav .nav-item');
  if (isTeamTab) {
    if (bottomBtns[0]) bottomBtns[0].classList.add('active');
    const topBtns = document.querySelectorAll('.team-header .top-tab-btn');
    if (tabId === 'details') topBtns[0]?.classList.add('active');
    if (tabId === 'matches') topBtns[1]?.classList.add('active');
    if (tabId === 'squad') topBtns[2]?.classList.add('active');
    if (tabId === 'top') topBtns[3]?.classList.add('active');
    syncDesktopNav('team');
    requestAnimationFrame(() => updateTabInkBar('.team-header .top-nav-tabs', !wasTeamVisible));
  } else if (tabId === 'subscriptions') {
    if (bottomBtns[1]) bottomBtns[1].classList.add('active');
    syncDesktopNav('subscriptions');
  } else if (tabId === 'news') {
    if (bottomBtns[2]) bottomBtns[2].classList.add('active');
    syncDesktopNav('news');
  } else if (tabId === 'admin') {
    document.getElementById('admin-nav-btn')?.classList.add('active');
    syncDesktopNav('admin');
  }

  if (tabId === 'top') renderTopPlayers();
  if (tabId === 'details') renderTeamStats();
  if (tabId === 'subscriptions') renderSubscriptionsList();
  if (tabId === 'news' && typeof window.fetchNewsPosts === 'function') window.fetchNewsPosts();
}

function handleSubscriptionsTabClick(btn) {
  const subscribed = allSquad.filter(p => starredPlayers.some(id => String(id) === String(p.id)));
  if (subscribed.length === 1) {
    openPlayerProfile(subscribed[0]);
  } else {
    switchMainTab('subscriptions', btn);
  }
}

function renderSubscriptionsList() {
  const container = document.getElementById('subscriptions-list-container');
  if (!container) return;

  const subscribed = allSquad.filter(p => starredPlayers.some(id => String(id) === String(p.id)));

  if (subscribed.length === 0) {
    container.innerHTML = `
      <div class="card" style="text-align:center; padding:34px 18px;">
        <div style="font-size:30px; margin-bottom:10px;">⭐</div>
        <div style="font-weight:800; font-size:16px; margin-bottom:6px;">Список избранного пуст</div>
        <div style="color:var(--hint); font-size:13px;">Откройте профиль любого игрока ФК Яйц и нажмите «Подписаться», чтобы закрепить его здесь.</div>
      </div>
    `;
    return;
  }

  let html = `<div class="sofa-block-header"><span class="section-title">Подписки (${subscribed.length})</span></div>`;
  subscribed.forEach(p => {
    const posText = getPlayerPositionsString(p);
    const safeName = p.name.replace(/'/g, "\\'");
    const summary = getPlayerSeasonSummary(p);
    const ratingHtml = (summary && summary.avgRating)
      ? `<span class="sofa-rating-chip" style="background:${getRatingColor(summary.avgRating)};">${summary.avgRating.toFixed(2)}</span>`
      : '';

    html += `
      <div class="player-row-card clickable-card" onclick="openPlayerProfileByName('${safeName}')">
        <div class="player-left">
          <div class="player-avatar">${renderAvatarInner(p.photo_url, p.number || '•')}</div>
          <div>
            <div class="player-info-name">
              <span>${p.name}</span>
              ${p.number ? `<span class="player-jersey-num">#${p.number}</span>` : ''}
            </div>
            <div class="player-info-meta">${renderNationalityWithFlag(p.nationality || 'RUS')} • ${posText}</div>
            ${p.status ? `<div class="player-status-badge">${p.status}</div>` : ''}
          </div>
        </div>
        <div class="player-right-stats">
          ${ratingHtml}
          <span style="color:#fbbf24; font-size:17px;">★</span>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

/* ==========================================================================
   СОСТАВ КОМАНДЫ (SQUAD)
   ========================================================================== */
async function loadSquad() {
  const { data, error } = await _supabase.from('squad').select('*').order('id', { ascending: true });
  allSquad = error || !data ? [] : data;

  const countEl = document.getElementById('header-squad-count');
  if (countEl) countEl.innerText = `${allSquad.length} ${pluralizeRu(allSquad.length, 'игрок', 'игрока', 'игроков')}`;

  renderSquadView();
  renderAdminSquadList();
  renderTopPlayers();
  renderTeamStats();
  renderSubscriptionsList();
  populateAbsencePlayerSelect();
  populateBenchPlayerSelect();
  populateMvpSelect();
  populateSquadDatalist();
  populateAdminTrophyPlayerSelect();
  if (document.getElementById('match_status')?.value === 'upcoming_roster') renderAdminRoster();
}

function renderSquadView() {
  const container = document.getElementById('squad-list-container');
  if (!container) return;
  if (allSquad.length === 0) {
    container.innerHTML = '<div class="empty-card-placeholder">Состав пока не заполнен</div>';
    return;
  }

  const groups = {
    'FW': { title: 'Нападающие', players: [] },
    'MF': { title: 'Полузащитники', players: [] },
    'DF': { title: 'Защитники', players: [] },
    'GK': { title: 'Вратари', players: [] }
  };

  allSquad.forEach(p => {
    const conf = POSITIONS_CONFIG[p.position] || { category: 'MF', code: p.position || 'FW' };
    if (groups[conf.category]) groups[conf.category].players.push(p);
    else groups['MF'].players.push(p);
  });

  let html = '';
  for (const key in groups) {
    const group = groups[key];
    if (group.players.length > 0) {
      html += `
        <div class="sofa-squad-section">
          <div class="squad-group-header">
            <div class="squad-group-title">
              <span class="pos-accent-dot ${key}"></span>
              <span>${group.title}</span>
            </div>
            <span class="squad-group-count">${group.players.length}</span>
          </div>
      `;

      group.players.forEach(p => {
        const posText = getPlayerPositionsString(p);
        const safeName = p.name.replace(/'/g, "\\'");
        const summary = getPlayerSeasonSummary(p);
        const ratingChip = (summary && summary.avgRating)
          ? `<span class="sofa-rating-chip" title="Средний рейтинг сезона" style="background:${getRatingColor(summary.avgRating)};">${summary.avgRating.toFixed(2)}</span>`
          : '';
        const miniStats = summary
          ? `<span style="font-size:11.5px; color:var(--hint); font-weight:600;">${summary.mp} и • ${summary.gls} г</span>`
          : '';

        html += `
          <div class="player-row-card clickable-card" onclick="openPlayerProfileByName('${safeName}')">
            <div class="player-left">
              <div class="player-avatar">${renderAvatarInner(p.photo_url, p.number || '•')}</div>
              <div>
                <div class="player-info-name">
                  <span>${p.name}</span>
                  ${p.number ? `<span class="player-jersey-num">#${p.number}</span>` : ''}
                </div>
                <div class="player-info-meta">
                  ${renderNationalityWithFlag(p.nationality || 'RUS')}
                  <span>•</span>
                  <span>${posText}</span>
                </div>
                ${p.status ? `<div class="player-status-badge">${p.status}</div>` : ''}
              </div>
            </div>
            <div class="player-right-stats">
              ${miniStats}
              ${ratingChip}
            </div>
          </div>
        `;
      });

      html += `</div>`;
    }
  }
  container.innerHTML = html;
}

/* ==========================================================================
   МАТЧИ, ПРЕДСТОЯЩИЕ И СТАТИСТИКА КОМАНДЫ
   ========================================================================== */
async function loadMatches() {
  const { data, error } = await _supabase.from('matches').select('*').order('id', { ascending: false });
  allMatches = error || !data ? [] : data;
  window.allMatches = allMatches;

  const lbl = document.getElementById('matches-count-label');
  if (lbl) lbl.innerText = `Матчей: ${allMatches.length}`;

  renderMatchesList();
  renderUpcomingWidget();
  renderTeamFormWidget();
  renderTeamStats();
  renderTopPlayers();
  if (isAdmin) renderAdminMatchesList();
}

function parseMatchScores(scoreStr) {
  const nums = (scoreStr || '').match(/\d+/g);
  if (!nums || nums.length < 2) return null;
  return [parseInt(nums[0], 10), parseInt(nums[1], 10)];
}

function getOurMatchOutcome(match) {
  const parsed = parseMatchScores(match.score);
  if (!parsed) return null;
  const [s1, s2] = parsed;
  const t1Ours = isOurTeam(match.team1);
  const t2Ours = !t1Ours && isOurTeam(match.team2);
  const ourS = t2Ours ? s2 : s1;
  const oppS = t2Ours ? s1 : s2;
  let code = 'D', cls = 'draw', ruLabel = 'Н';
  if (ourS > oppS) { code = 'W'; cls = 'win'; ruLabel = 'В'; }
  else if (ourS < oppS) { code = 'L'; cls = 'loss'; ruLabel = 'П'; }
  return { s1, s2, ourS, oppS, code, cls, ruLabel, oppName: t2Ours ? match.team1 : match.team2 };
}

function renderMatchesList() {
  const container = document.getElementById('matches-list');
  if (!container) return;
  if (allMatches.length === 0) {
    container.innerHTML = '<div class="sofa-empty-inline" style="padding:24px;">Матчей пока нет</div>';
    return;
  }

  let html = '';
  allMatches.forEach(m => {
    const isUpcoming = m.status && m.status.startsWith('upcoming');
    const parsed = !isUpcoming ? parseMatchScores(m.score) : null;
    const s1 = parsed ? parsed[0] : '';
    const s2 = parsed ? parsed[1] : '';
    const t1Win = parsed && s1 > s2;
    const t2Win = parsed && s2 > s1;
    const outcome = !isUpcoming ? getOurMatchOutcome(m) : null;

    let rightBadgeHtml = '';
    if (isUpcoming) {
      rightBadgeHtml = `<div class="sofa-wdl-badge upcoming">${m.score || 'VS'}</div>`;
    } else if (outcome) {
      rightBadgeHtml = `<div class="sofa-wdl-badge ${outcome.cls}" title="${outcome.code}">${outcome.ruLabel}</div>`;
    }

    let scorersPreview = '';
    if (!isUpcoming && m.goals_data) {
      try {
        const gList = typeof m.goals_data === 'string' ? JSON.parse(m.goals_data) : m.goals_data;
        if (Array.isArray(gList) && gList.length > 0) {
          const names = gList.map(g => cleanGoalName(g.author)).filter(Boolean);
          if (names.length > 0) {
            const uniqueCounts = {};
            names.forEach(n => { uniqueCounts[n] = (uniqueCounts[n] || 0) + 1; });
            scorersPreview = Object.entries(uniqueCounts)
              .map(([n, c]) => c > 1 ? `⚽ ${n} (${c})` : `⚽ ${n}`)
              .join(' • ');
          }
        }
      } catch (e) {}
    }

    const hasExtras = Boolean(m.best_player || scorersPreview);
    const extrasHtml = hasExtras ? `
      <div class="sofa-match-extras">
        <span>${scorersPreview || 'Подробная статистика состава'}</span>
        ${m.best_player ? `<span class="sofa-mvp-chip">⭐ MVP: ${m.best_player}</span>` : ''}
      </div>
    ` : '';

    html += `
      <div class="sofa-match-item" onclick="openMatchModal(${m.id})">
        <div class="sofa-match-main">
          <div class="sofa-match-meta">
            <div class="sofa-match-date">${m.match_date || '—'}</div>
            <div class="sofa-match-state ${isUpcoming ? 'upcoming' : (m.status === 'friendly' ? 'friendly' : '')}">${isUpcoming ? 'Заявка' : (m.status === 'friendly' ? 'Товарищ.' : 'Завершен')}</div>
          </div>

          <div class="sofa-match-teams">
            <div class="sofa-team-line">
              <div class="sofa-team-line-left">
                <span class="sofa-team-line-name ${t1Win ? 'winner' : ''}">${m.team1 || 'Команда 1'}</span>
              </div>
              <span class="sofa-team-line-score ${t1Win ? 'winner' : ''}">${!isUpcoming ? s1 : ''}</span>
            </div>

            <div class="sofa-team-line">
              <div class="sofa-team-line-left">
                <span class="sofa-team-line-name ${t2Win ? 'winner' : ''}">${m.team2 || 'Команда 2'}</span>
              </div>
              <span class="sofa-team-line-score ${t2Win ? 'winner' : ''}">${!isUpcoming ? s2 : ''}</span>
            </div>
          </div>

          <div class="sofa-match-right">
            ${rightBadgeHtml}
          </div>
        </div>
        ${extrasHtml}
      </div>
    `;
  });

  container.innerHTML = html;
}

function renderUpcomingWidget() {
  const container = document.getElementById('upcoming-match-widget');
  if (!container) return;
  const upcoming = allMatches.find(m => m.status && m.status.startsWith('upcoming'));

  if (!upcoming) {
    container.innerHTML = `
      <div class="upcoming-card">
        <div class="sofa-empty-inline">Предстоящих матчей не запланировано</div>
      </div>
    `;
    return;
  }

  const statusTag = upcoming.status === 'upcoming_roster' ? 'Формирование заявки' : 'Стартовый состав';

  container.innerHTML = `
    <div class="upcoming-card clickable-card" onclick="openMatchModal(${upcoming.id})">
      <div class="upcoming-tournament-bar">
        <span>Дворовая Лига • 5×5</span>
        <span class="upcoming-badge-live">${statusTag}</span>
      </div>
      <div class="upcoming-match-body">
        <div class="upcoming-team">
          <div class="upcoming-team-name">${upcoming.team1 || 'ФК Яйц'}</div>
        </div>
        <div class="upcoming-center-info">
          <div class="upcoming-status-title">${upcoming.score || 'VS'}</div>
          <div class="upcoming-date-time">${upcoming.match_date || ''}</div>
        </div>
        <div class="upcoming-team">
          <div class="upcoming-team-name">${upcoming.team2 || 'Соперник'}</div>
        </div>
      </div>
    </div>
  `;
}

function renderTeamFormWidget() {
  const container = document.getElementById('team-form-widget');
  if (!container) return;
  const finishedMatches = allMatches.filter(m => m.status === 'finished');

  if (finishedMatches.length === 0) {
    container.innerHTML = `<div class="sofa-empty-inline">Недостаточно матчей для аналитики</div>`;
    return;
  }

  let html = '<div class="form-container">';
  finishedMatches.slice(0, 5).reverse().forEach(m => {
    const out = getOurMatchOutcome(m);
    if (out) {
      html += `
        <div class="sofa-form-item" onclick="openMatchModal(${m.id})" title="${m.team1} ${m.score} ${m.team2}">
          <span class="sofa-form-score">${out.ourS}:${out.oppS}</span>
          <div class="form-circle ${out.cls}">${out.ruLabel}</div>
          <span class="sofa-form-opp">${out.oppName || 'Матч'}</span>
        </div>
      `;
    }
  });
  html += '</div>';
  container.innerHTML = html;
}

function renderTeamStats() {
  const container = document.getElementById('team-stats-widget');
  if (!container) return;

  const finishedMatches = allMatches.filter(m => m.status === 'finished');
  if (finishedMatches.length === 0) {
    container.innerHTML = `<div class="sofa-empty-inline">Статистика появится после первых завершенных матчей</div>`;
    return;
  }

  let wins = 0, losses = 0, draws = 0;
  let goalsScored = 0, goalsConceded = 0;

  finishedMatches.forEach(m => {
    const out = getOurMatchOutcome(m);
    if (out) {
      goalsScored += out.ourS;
      goalsConceded += out.oppS;
      if (out.code === 'W') wins++;
      else if (out.code === 'L') losses++;
      else draws++;
    }
  });

  const totalMatches = finishedMatches.length;
  const winPercent = totalMatches > 0 ? Math.round((wins / totalMatches) * 100) : 0;
  const drawPercent = totalMatches > 0 ? Math.round((draws / totalMatches) * 100) : 0;
  const lossPercent = Math.max(0, 100 - winPercent - drawPercent);
  const avgScored = totalMatches > 0 ? (goalsScored / totalMatches).toFixed(1) : '0.0';
  const goalDiff = goalsScored - goalsConceded;

  container.innerHTML = `
    <div class="sofa-winrate-bar-wrap">
      <div class="sofa-winrate-header">
        <span>Сыграно матчей: <strong style="color:var(--text);">${totalMatches}</strong></span>
        <span style="color:var(--accent); font-weight:800;">${winPercent}% побед</span>
      </div>
      <div class="sofa-winrate-track">
        ${wins > 0 ? `<div class="sofa-bar-seg win" style="width:${winPercent}%"></div>` : ''}
        ${draws > 0 ? `<div class="sofa-bar-seg draw" style="width:${drawPercent}%"></div>` : ''}
        ${losses > 0 ? `<div class="sofa-bar-seg loss" style="width:${lossPercent}%"></div>` : ''}
      </div>
    </div>

    <div class="team-stats-grid">
      <div class="team-stat-box">
        <div class="team-stat-val" style="color:var(--accent);">${wins} / ${draws} / ${losses}</div>
        <div class="team-stat-lbl">В / Н / П</div>
      </div>
      <div class="team-stat-box">
        <div class="team-stat-val" style="color:${goalDiff >= 0 ? 'var(--accent)' : 'var(--danger)'};">${goalDiff >= 0 ? '+' + goalDiff : goalDiff}</div>
        <div class="team-stat-lbl">Разница мячей</div>
      </div>
      <div class="team-stat-box">
        <div class="team-stat-val">${goalsScored}</div>
        <div class="team-stat-lbl">Забито мячей</div>
      </div>
      <div class="team-stat-box">
        <div class="team-stat-val">${goalsConceded}</div>
        <div class="team-stat-lbl">Пропущено мячей</div>
      </div>
      <div class="team-stat-box">
        <div class="team-stat-val" style="color:var(--brand-text);">${avgScored}</div>
        <div class="team-stat-lbl">Голов за матч</div>
      </div>
      <div class="team-stat-box">
        <div class="team-stat-val" style="color:var(--gold);">${(goalsConceded / totalMatches).toFixed(1)}</div>
        <div class="team-stat-lbl">Пропущено за матч</div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   ЛУЧШИЕ ИГРОКИ (SOFASCORE TOP PLAYERS)
   ========================================================================== */
const TOP_CATEGORIES_META = {
  rating:  { title: '⭐ Средний рейтинг TopBin', unit: 'Рейтинг' },
  goals:   { title: '⚽ Лучшие бомбардиры',      unit: 'Голы' },
  assists: { title: '👟 Лучшие ассистенты',      unit: 'Пасы' },
  defense: { title: '🛡️ Лучший защитник',        unit: 'Обор. действ.' },
  saves:   { title: '🧤 Вратари и спасения',     unit: 'Сейвы' },
  matches: { title: '🏟️ Проведено матчей',      unit: 'Матчи' }
};

function getPlayerDefensiveActions(player, seasonFilter = null) {
  let total = 0;
  if (!player || !player.name) return 0;
  const targetSeason = seasonFilter || selectedTopSeason || getActiveSeasonName();

  allMatches.forEach(m => {
    if (m.status !== 'finished') return;
    const matchSeason = m.season || ((m.match_date || '').match(/\d{4}/)?.[0]) || '2026';
    if (targetSeason !== 'all' && String(matchSeason) !== String(targetSeason)) return;

    [m.lineup1, m.lineup2].forEach(ld => {
      if (!ld) return;
      try {
        const parsed = typeof ld === 'string' ? JSON.parse(ld) : ld;
        (parsed.startingXI || []).forEach(lp => {
          if (isSamePlayerName(lp.name, player.name) && lp.stats) {
            total += Number(lp.stats.defsaves || lp.stats.tackles || 0);
          }
        });
      } catch (e) {}
    });
  });

  if (player.career) {
    try {
      const careerArr = typeof player.career === 'string' ? JSON.parse(player.career) : player.career;
      if (Array.isArray(careerArr)) {
        careerArr.forEach(c => {
          if (targetSeason === 'all' || String(c.season || '2026') === String(targetSeason)) {
            total += parseInt(c.def || 0, 10);
          }
        });
      }
    } catch (e) {}
  }

  return total;
}

function getSquadStatsList(seasonFilter = null) {
  const sFilter = seasonFilter || selectedTopSeason || getActiveSeasonName();
  return allSquad.map(p => {
    const sum = getPlayerSeasonSummary(p, sFilter) || { mp: 0, gls: 0, ast: 0, sv: 0, avgRating: 0 };
    return {
      player: p,
      goals: sum.gls,
      assists: sum.ast,
      defense: getPlayerDefensiveActions(p, sFilter),
      saves: sum.sv,
      matches: sum.mp,
      rating: sum.avgRating || 0
    };
  });
}

function renderTopPlayerRowHtml(item, index, key, showMatchesSub = false) {
  const p = item.player;
  const safeName = p.name.replace(/'/g, "\\'");
  const allPositionsText = getPlayerPositionsString(p);
  const subMeta = showMatchesSub
    ? `${allPositionsText} • ${item.matches} ${pluralizeRu(item.matches, 'матч', 'матча', 'матчей')}`
    : allPositionsText;

  let statHtml = `<div class="top-player-stat">${item[key]}</div>`;
  if (key === 'rating') {
    const valStr = Number(item[key]).toFixed(2);
    statHtml = `<span class="sofa-rating-chip lg" style="background:${getRatingColor(item[key])};">${valStr}</span>`;
  }

  return `
    <div class="top-player-item clickable-card" onclick="openPlayerProfileByName('${safeName}')">
      <div style="display:flex; align-items:center; gap:10px; min-width:0;">
        <span class="top-rank-num">${index + 1}</span>
        <div class="player-avatar" style="width:36px; height:36px;">${renderAvatarInner(p.photo_url, p.number || '•')}</div>
        <div style="min-width:0;">
          <div style="font-weight:700; font-size:13.5px; color:var(--text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${p.name}</div>
          <div style="font-size:11px; color:var(--hint); font-weight:600;">${subMeta}</div>
        </div>
      </div>
      ${statHtml}
    </div>
  `;
}

function renderTopPlayers() {
  const gCard = document.getElementById('top-goals-card');
  const aCard = document.getElementById('top-assists-card');
  const dCard = document.getElementById('top-defense-card');
  const sCard = document.getElementById('top-saves-card');
  const mCard = document.getElementById('top-matches-card');
  const rCard = document.getElementById('top-rating-card');

  if (!gCard || !aCard || !dCard || !sCard || !mCard || !rCard) return;

  const statsList = getSquadStatsList();

  function renderTopCategory(key) {
    const meta = TOP_CATEGORIES_META[key];
    const sorted = [...statsList].sort((a, b) => b[key] - a[key]).filter(x => x[key] > 0).slice(0, 5);

    let html = `
      <div class="top-list-header" onclick="openTopCategoryModal('${key}')" title="Показать всех игроков (1+ матч)">
        <span>${meta.title}</span>
        <span class="top-list-unit">${meta.unit} <span class="top-list-chevron">›</span></span>
      </div>
    `;

    if (sorted.length === 0) {
      html += `<div class="sofa-empty-inline">Статистика пока пуста</div>`;
    } else {
      sorted.forEach((item, index) => {
        html += renderTopPlayerRowHtml(item, index, key, false);
      });
    }
    return html;
  }

  rCard.innerHTML = renderTopCategory('rating');
  gCard.innerHTML = renderTopCategory('goals');
  aCard.innerHTML = renderTopCategory('assists');
  dCard.innerHTML = renderTopCategory('defense');
  sCard.innerHTML = renderTopCategory('saves');
  mCard.innerHTML = renderTopCategory('matches');
}

function openTopCategoryModal(key) {
  const meta = TOP_CATEGORIES_META[key];
  if (!meta) return;

  const listEl = document.getElementById('top-cat-modal-list');
  const titleEl = document.getElementById('top-cat-modal-title');
  const subEl = document.getElementById('top-cat-modal-sub');
  if (!listEl) return;

  const eligible = getSquadStatsList()
    .filter(x => x.matches >= 1)
    .sort((a, b) => (b[key] - a[key]) || (b.rating - a.rating) || (b.matches - a.matches));

  if (titleEl) titleEl.innerText = meta.title;
  if (subEl) subEl.innerText = `Все игроки с 1+ матчем (${eligible.length})`;

  if (eligible.length === 0) {
    listEl.innerHTML = `<div class="sofa-empty-inline">Нет игроков, сыгравших хотя бы один матч</div>`;
  } else {
    listEl.innerHTML = `
      <div class="top-list-header" style="cursor:default; pointer-events:none;">
        <span>Игрок</span>
        <span class="top-list-unit">${meta.unit}</span>
      </div>
      ${eligible.map((item, idx) => renderTopPlayerRowHtml(item, idx, key, false)).join('')}
    `;
  }

  const modal = document.getElementById('top-category-modal');
  if (modal) {
    modal.style.zIndex = ++modalZCounter;
    modal.classList.add('active');
    syncBodyModalLock();
  }
}

function closeTopCategoryModal() {
  document.getElementById('top-category-modal')?.classList.remove('active');
  syncBodyModalLock();
}

/* ==========================================================================
   МОДАЛЬНОЕ ОКНО ДЕТАЛЕЙ МАТЧА (MATCH CENTER)
   ========================================================================== */
function openMatchModal(matchId) {
  const match = allMatches.find(m => String(m.id) === String(matchId));
  if (!match) return;

  currentMatchObject = match;
  const isUpcoming = match.status && match.status.startsWith('upcoming');

  document.getElementById('m-date').innerText = match.match_date || 'Дата не указана';
  document.getElementById('m-team1').innerText = match.team1 || 'Команда 1';
  document.getElementById('m-team2').innerText = match.team2 || 'Команда 2';

  const t1Icon = document.getElementById('m-team1-icon');
  const t2Icon = document.getElementById('m-team2-icon');
  if (t1Icon) t1Icon.innerText = getTeamAbbr(match.team1);
  if (t2Icon) t2Icon.innerText = getTeamAbbr(match.team2);

  const btnT1 = document.getElementById('btn-t1-name');
  const btnT2 = document.getElementById('btn-t2-name');
  if (btnT1) btnT1.innerText = match.team1 || 'Команда 1';
  if (btnT2) btnT2.innerText = match.team2 || 'Команда 2';

  const scoreBox = document.getElementById('m-score');
  const statusPill = document.getElementById('m-status-pill');
  scoreBox.innerText = match.score ? match.score.replace(':', ' - ') : 'VS';

  const statusTop = document.getElementById('m-status-top');
  if (isUpcoming) {
    scoreBox.style.color = 'var(--brand-text)';
    if (statusPill) statusPill.innerText = match.status === 'upcoming_roster' ? 'ЗАЯВКА' : 'ПРЕДСТОЯЩИЙ';
    if (statusTop) statusTop.innerText = 'Матч-центр';
  } else if (match.status === 'friendly') {
    scoreBox.style.color = 'var(--text)';
    if (statusPill) statusPill.innerText = 'ТОВАРИЩЕСКИЙ';
    if (statusTop) statusTop.innerText = 'Товарищеский матч';
  } else {
    scoreBox.style.color = 'var(--text)';
    if (statusPill) statusPill.innerText = 'ЗАВЕРШЕН';
    if (statusTop) statusTop.innerText = 'Матч-центр';
  }

  // Сбрасываем суб-вкладку на «Обзор» при каждом открытии матча
  const firstMatchTab = document.querySelector('#match-details-modal .modal-tab-btn');
  switchMatchSubTab('overview', firstMatchTab);

  renderMatchMvpCard(match);
  renderMatchGoalsTimeline(match);
  selectLineupTeam(1);

  const modal = document.getElementById('match-details-modal');
  modal.style.zIndex = ++modalZCounter;
  modal.classList.add('active');
  syncBodyModalLock();
  requestAnimationFrame(() => updateTabInkBar('#match-details-modal .modal-nav-tabs', true));
}

window.openMatchDetails = openMatchModal;

function closeMatchModal() {
  document.getElementById('match-details-modal').classList.remove('active');
  syncBodyModalLock();
}

window.closeMatchDetails = closeMatchModal;

function renderMatchMvpCard(match) {
  const mvpContainer = document.getElementById('m-mvp-container');
  const potmCard = document.getElementById('m-potm-card');
  if (!mvpContainer) return;

  if (!match.best_player) {
    if (potmCard) potmCard.style.display = (match.status && match.status.startsWith('upcoming')) ? 'none' : 'block';
    mvpContainer.innerHTML = `<div id="m-mvp-name" class="sofa-mvp-name" style="color:var(--hint); font-size:14px;">Не выбран</div>`;
    return;
  }

  if (potmCard) potmCard.style.display = 'block';
  const squadP = findSquadPlayerByName(match.best_player);
  let mvpRating = null;

  [match.lineup1, match.lineup2].forEach(ld => {
    if (!ld) return;
    try {
      const parsed = typeof ld === 'string' ? JSON.parse(ld) : ld;
      (parsed.startingXI || []).forEach(lp => {
        if (isSamePlayerName(lp.name, match.best_player) && lp.rating) {
          mvpRating = parseFloat(lp.rating);
        }
      });
    } catch (e) {}
  });

  const targetName = (squadP ? squadP.name : match.best_player).replace(/'/g, "\\'");
  const posMeta = squadP ? getPlayerPositionsString(squadP) : 'Игрок матча';

  mvpContainer.innerHTML = `
    <div style="display:flex; align-items:center; gap:12px; cursor:pointer;" onclick="openMatchPlayerBreakdownByName('${targetName}')">
      <div class="player-avatar" style="width:46px; height:46px; border-color:var(--border-accent);">
        ${renderAvatarInner(squadP?.photo_url, squadP?.number || '★')}
      </div>
      <div>
        <div id="m-mvp-name" class="sofa-mvp-name">${match.best_player}</div>
        <div style="font-size:12px; color:var(--text-secondary); font-weight:600; margin-top:2px;">${match.team1 || 'ФК Яйц'} • ${posMeta}</div>
      </div>
    </div>
    ${mvpRating ? `<span class="sofa-rating-chip lg" style="background:${getRatingColor(mvpRating)}; cursor:pointer;" onclick="openMatchPlayerBreakdownByName('${targetName}')">${formatMatchRating(mvpRating)}</span>` : ''}
  `;
}

function switchMatchSubTab(tab, btn) {
  document.querySelectorAll('#match-details-modal .modal-tab-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  const dir = MATCH_SUBTAB_ORDER.indexOf(tab) >= MATCH_SUBTAB_ORDER.indexOf(lastMatchSubTab) ? 'right' : 'left';
  const changed = lastMatchSubTab !== tab;
  lastMatchSubTab = tab;

  const ov = document.getElementById('subtab-overview');
  const ln = document.getElementById('subtab-lineups');
  ov.style.display = tab === 'overview' ? 'block' : 'none';
  ln.style.display = tab === 'lineups' ? 'block' : 'none';

  if (changed) {
    playTabAnimation(tab === 'overview' ? ov : ln, dir);
  }
  requestAnimationFrame(() => updateTabInkBar('#match-details-modal .modal-nav-tabs', !changed));
}

function renderMatchGoalsTimeline(match) {
  const timelineContainer = document.getElementById('m-timeline-container');
  const h1 = document.getElementById('m-hero-goals1');
  const h2 = document.getElementById('m-hero-goals2');
  const summaryRow = document.getElementById('m-hero-goals-summary');

  timelineContainer.innerHTML = '';
  h1.innerHTML = '';
  h2.innerHTML = '';

  let goalsList = [];
  if (match.goals_data) {
    try { goalsList = typeof match.goals_data === 'string' ? JSON.parse(match.goals_data) : match.goals_data; }
    catch (e) { goalsList = []; }
  }

  const hasNamedGoals = Array.isArray(goalsList) && goalsList.some(g => cleanGoalName(g.author) || cleanGoalName(g.assist));
  if (hasNamedGoals) {
    let t1Goals = [], t2Goals = [];
    let c1 = 0, c2 = 0;

    goalsList.forEach(g => {
      const teamNum = parseInt(g.team, 10) || 1;
      if (teamNum === 1) c1++;
      else c2++;

      const currentScore = `${c1} - ${c2}`;
      const author = cleanGoalName(g.author) || 'Гол';
      const assist = g.assist ? ` (${cleanGoalName(g.assist)})` : '';

      if (teamNum === 1) t1Goals.push(`${author}${assist}`);
      else t2Goals.push(`${author}${assist}`);

      const card = document.createElement('div');
      card.className = `timeline-goal-card ${teamNum === 1 ? 'left' : 'right'}`;
      card.innerHTML = `
        <div class="timeline-score-badge">${currentScore}</div>
        <div>
          <div style="font-weight:700; font-size:13.5px; color:var(--text);">⚽ ${author}</div>
          ${g.assist ? `<div style="font-size:11.5px; color:var(--hint); margin-top:2px;">Ассист: ${cleanGoalName(g.assist)}</div>` : ''}
        </div>
      `;
      timelineContainer.appendChild(card);
    });

    h1.innerHTML = t1Goals.join('<br>');
    h2.innerHTML = t2Goals.join('<br>');
    if (summaryRow) summaryRow.style.display = (t1Goals.length || t2Goals.length) ? 'flex' : 'none';
    return;
  }

  // Если хронология не заполнена, проверяем индивидуальную статистику игроков из расстановки
  const statContributors = [];
  const t1StatSummary = [];
  const t2StatSummary = [];

  [[match.lineup1, 1], [match.lineup2, 2]].forEach(([ld, tNum]) => {
    if (!ld) return;
    try {
      const parsed = typeof ld === 'string' ? JSON.parse(ld) : ld;
      (parsed.startingXI || []).forEach(p => {
        const g = Number(p.stats?.goals || 0);
        const a = Number(p.stats?.assists || 0);
        if (g > 0 || a > 0) {
          statContributors.push({ team: tNum, name: p.name, goals: g, assists: a });
          if (g > 0) {
            const label = g > 1 ? `${p.name} (×${g})` : p.name;
            if (tNum === 1) t1StatSummary.push(label);
            else t2StatSummary.push(label);
          }
        }
      });
    } catch (e) {}
  });

  if (statContributors.length > 0) {
    statContributors.sort((a, b) => (b.goals - a.goals) || (b.assists - a.assists));
    statContributors.forEach(item => {
      const card = document.createElement('div');
      card.className = `timeline-goal-card ${item.team === 1 ? 'left' : 'right'}`;
      const badges = [];
      if (item.goals > 0) badges.push(`⚽ Голы: ${item.goals}`);
      if (item.assists > 0) badges.push(`👟 Пасы: ${item.assists}`);
      card.innerHTML = `
        <div class="timeline-score-badge">${badges.join(' • ')}</div>
        <div style="font-weight:700; font-size:13.5px; color:var(--text);">${item.name}</div>
      `;
      timelineContainer.appendChild(card);
    });
    h1.innerHTML = t1StatSummary.join('<br>');
    h2.innerHTML = t2StatSummary.join('<br>');
    if (summaryRow) summaryRow.style.display = (t1StatSummary.length || t2StatSummary.length) ? 'flex' : 'none';
  } else {
    if (summaryRow) summaryRow.style.display = 'none';
    timelineContainer.innerHTML = '<div class="sofa-empty-inline">Детализация голов не зафиксирована</div>';
  }
}

function normalizeLineupChanges(lineup) {
  if (!lineup) return lineup;
  if (!Array.isArray(lineup.changes)) lineup.changes = [];
  if (Array.isArray(lineup.altXI) && lineup.altXI.length > 0 && lineup.changes.length === 0) {
    lineup.changes.push({
      players: lineup.altXI,
      formation: lineup.altFormation || null
    });
    delete lineup.altXI;
    delete lineup.altFormation;
  }
  return lineup;
}

function getPhaseTitle(phaseIdx) {
  return phaseIdx === 0 ? 'Стартовая расстановка' : `${phaseIdx} изменение состава`;
}

function selectLineupTeam(teamNum) {
  const changed = currentLineupTeam !== teamNum;
  currentLineupTeam = teamNum;
  currentViewerPhaseIdx = 0;
  closeViewerPhaseMenu();
  document.getElementById('toggle-team1-btn')?.classList.toggle('active', teamNum === 1);
  document.getElementById('toggle-team2-btn')?.classList.toggle('active', teamNum === 2);
  renderMatchLineupView(teamNum);
  if (changed) {
    playTabAnimation(document.getElementById('viewer-pitch-players'), teamNum === 2 ? 'right' : 'left');
  }
}

function toggleViewerPhaseMenu(e) {
  if (e) e.stopPropagation();
  const menu = document.getElementById('viewer-phase-menu');
  if (menu) menu.classList.toggle('open');
}

function closeViewerPhaseMenu() {
  document.getElementById('viewer-phase-menu')?.classList.remove('open');
}

function selectViewerFormationPhase(phaseIdx) {
  const prev = currentViewerPhaseIdx;
  currentViewerPhaseIdx = phaseIdx;
  closeViewerPhaseMenu();
  renderMatchLineupView(currentLineupTeam);
  if (prev !== phaseIdx) {
    playTabAnimation(document.getElementById('viewer-pitch-players'), phaseIdx > prev ? 'right' : 'left');
  }
}

document.addEventListener('click', (e) => {
  const wrap = document.getElementById('viewer-phase-dropdown-wrap');
  if (wrap && !wrap.contains(e.target)) {
    closeViewerPhaseMenu();
  }
});

function renderMatchLineupView(teamNum) {
  if (!currentMatchObject) return;

  const isUpcomingRoster = (currentMatchObject.status === 'upcoming_roster');
  const rosterContainer = document.getElementById('viewer-roster');
  const pitchWrap = document.getElementById('viewer-pitch-wrap');
  const pitchEl = document.getElementById('viewer-pitch');
  const benchCard = document.getElementById('viewer-bench-card');
  const toggleGroup = document.getElementById('viewer-team-toggle-group');

  if (isUpcomingRoster) {
    if (pitchWrap) pitchWrap.style.display = 'none';
    else if (pitchEl) pitchEl.style.display = 'none';
    benchCard.style.display = 'none';
    toggleGroup.style.display = 'none';
    rosterContainer.style.display = 'block';

    let rosterList = [];
    if (currentMatchObject.lineup1) {
      try {
        const l1 = typeof currentMatchObject.lineup1 === 'string' ? JSON.parse(currentMatchObject.lineup1) : currentMatchObject.lineup1;
        if (l1 && l1.roster) rosterList = l1.roster;
      } catch (e) {}
    }

    if (rosterList.length === 0) {
      rosterContainer.innerHTML = '<div class="sofa-empty-inline">Заявка на матч пока не сформирована</div>';
    } else {
      let html = `<div class="sofa-card-title-row"><span class="sofa-card-label">📋 Заявка на матч (${rosterList.length})</span></div>`;
      rosterList.forEach((pName, idx) => {
        const foundInSquad = findSquadPlayerByName(pName);
        const numStr = (foundInSquad && foundInSquad.number) ? `#${foundInSquad.number}` : `•`;
        const posStr = foundInSquad ? getPlayerPositionsString(foundInSquad) : '';
        const safeName = pName.replace(/'/g, "\\'");
        html += `
          <div class="player-row-card clickable-card" onclick="openPlayerProfileByName('${safeName}')">
            <div class="player-left">
              <div style="font-weight:800; color:var(--brand-text); font-size:13px; width:22px;">${idx + 1}</div>
              <div class="player-avatar" style="width:36px; height:36px;">${renderAvatarInner(foundInSquad?.photo_url, foundInSquad?.number || '•')}</div>
              <div>
                <div class="player-info-name">${pName}</div>
                <div class="player-info-meta">${numStr} ${posStr ? '• ' + posStr : ''}</div>
              </div>
            </div>
          </div>
        `;
      });
      rosterContainer.innerHTML = html;
    }
  } else {
    if (pitchWrap) pitchWrap.style.display = 'block';
    if (pitchEl) pitchEl.style.display = 'block';
    benchCard.style.display = 'block';
    toggleGroup.style.display = 'flex';
    rosterContainer.style.display = 'none';

    const pitchContainer = document.getElementById('viewer-pitch-players');
    pitchContainer.innerHTML = '';

    let lineupData = null;
    if (teamNum === 1 && currentMatchObject.lineup1) {
      try { lineupData = typeof currentMatchObject.lineup1 === 'string' ? JSON.parse(currentMatchObject.lineup1) : currentMatchObject.lineup1; } catch (e) {}
    } else if (teamNum === 2 && currentMatchObject.lineup2) {
      try { lineupData = typeof currentMatchObject.lineup2 === 'string' ? JSON.parse(currentMatchObject.lineup2) : currentMatchObject.lineup2; } catch (e) {}
    }

    if (!lineupData || !lineupData.startingXI) {
      lineupData = getDefaultLineup('Команда ' + teamNum);
    }
    normalizeLineupChanges(lineupData);

    const changes = lineupData.changes || [];
    if (currentViewerPhaseIdx > changes.length) currentViewerPhaseIdx = 0;

    const dropdownWrap = document.getElementById('viewer-phase-dropdown-wrap');
    const altBtn = document.getElementById('viewer-alt-formation-btn');
    const phaseMenu = document.getElementById('viewer-phase-menu');
    const phaseLabel = document.getElementById('viewer-pitch-phase-label');

    const hasChanges = changes.length > 0;
    if (dropdownWrap) dropdownWrap.style.display = hasChanges ? 'block' : 'none';
    if (altBtn) {
      altBtn.classList.toggle('active', currentViewerPhaseIdx > 0);
      altBtn.innerText = currentViewerPhaseIdx === 0
        ? '🔄 Смена расстановки ▾'
        : `🔄 ${currentViewerPhaseIdx} изменение ▾`;
    }

    if (phaseMenu && hasChanges) {
      let menuHtml = `
        <button type="button" class="pitch-phase-option ${currentViewerPhaseIdx === 0 ? 'active' : ''}" onclick="selectViewerFormationPhase(0)">
          <span>Стартовая расстановка</span>
          ${lineupData.formation ? `<span class="pitch-phase-option-tag">${lineupData.formation}</span>` : (currentViewerPhaseIdx === 0 ? '<span>✓</span>' : '')}
        </button>
      `;
      changes.forEach((ch, idx) => {
        const pIdx = idx + 1;
        menuHtml += `
          <button type="button" class="pitch-phase-option ${currentViewerPhaseIdx === pIdx ? 'active' : ''}" onclick="selectViewerFormationPhase(${pIdx})">
            <span>${pIdx} изменение состава</span>
            ${ch.formation ? `<span class="pitch-phase-option-tag">${ch.formation}</span>` : (currentViewerPhaseIdx === pIdx ? '<span>✓</span>' : '')}
          </button>
        `;
      });
      phaseMenu.innerHTML = menuHtml;
    }

    const activeChange = currentViewerPhaseIdx > 0 ? changes[currentViewerPhaseIdx - 1] : null;
    const activePlayers = (activeChange && Array.isArray(activeChange.players))
      ? activeChange.players
      : lineupData.startingXI;

    if (phaseLabel) {
      const formName = activeChange ? activeChange.formation : lineupData.formation;
      const baseTitle = getPhaseTitle(currentViewerPhaseIdx);
      phaseLabel.innerText = formName ? `${baseTitle} • ${formName}` : baseTitle;
    }

    activePlayers.forEach((p, idx) => {
      const el = document.createElement('div');
      el.className = 'pitch-player-abs';
      el.style.left = p.x + '%';
      el.style.top = p.y + '%';

      const foundInSquad = findSquadPlayerByName(p.name);
      el.onclick = (e) => {
        e.stopPropagation();
        openMatchPlayerBreakdownModal(teamNum, idx, currentViewerPhaseIdx);
      };

      const pRating = (p.rating !== undefined && p.rating !== null) ? parseFloat(p.rating) : 6.0;
      const ratingColor = getRatingColor(pRating);

      const goals = Number(p.stats?.goals || 0);
      const assists = Number(p.stats?.assists || 0);
      const isMvp = currentMatchObject.best_player && isSamePlayerName(p.name, currentMatchObject.best_player);

      let eventPills = '';
      if (goals > 0 || assists > 0) {
        const ballImg = `<img src="${ASSET_ICON_GOAL}" alt="Гол">`;
        const assistImg = `<img src="${ASSET_ICON_ASSIST}" alt="Ассист">`;
        eventPills = `<div class="pitch-event-badges">
          ${goals > 0 ? `<span class="pitch-mini-event" title="Голы: ${goals}">${ballImg}${goals > 1 ? `<span>${goals}</span>` : ''}</span>` : ''}
          ${assists > 0 ? `<span class="pitch-mini-event" title="Ассисты: ${assists}">${assistImg}${assists > 1 ? `<span>${assists}</span>` : ''}</span>` : ''}
        </div>`;
      }

      el.innerHTML = `
        <div class="pitch-node-head">
          <div class="player-avatar-circle ${p.isGk ? 'gk' : ''}">${renderAvatarInner(foundInSquad?.photo_url, p.num || '•')}</div>
          ${eventPills}
        </div>
        <div class="pitch-rating-row">
          ${isMvp ? `<span class="pitch-mvp-rating-badge" style="background-color: ${ratingColor};" title="Игрок матча (MVP)"><img src="${ASSET_ICON_MVP}" alt="MVP"></span>` : ''}
          <div class="player-rating-badge" style="background-color: ${ratingColor};">${formatMatchRating(pRating)}</div>
        </div>
        <div class="player-name-label">${p.num ? p.num + ' ' : ''}${p.name}</div>
      `;
      pitchContainer.appendChild(el);
    });

    const subsContainer = document.getElementById('subs-list');
    subsContainer.innerHTML = '';
    if (lineupData.bench && lineupData.bench.length > 0) {
      lineupData.bench.forEach(bp => {
        const bEl = document.createElement('div');
        bEl.className = 'sub-item clickable-card';
        const safeName = bp.name.replace(/'/g, "\\'");
        bEl.onclick = () => openPlayerProfileByName(safeName);
        bEl.innerHTML = `<span style="font-weight:800; color:var(--brand-text);">#${bp.num || '•'}</span> <span>${bp.name}</span>`;
        subsContainer.appendChild(bEl);
      });
    } else {
      subsContainer.innerHTML = '<div style="color:var(--hint); font-size:12.5px;">Запасные не указаны</div>';
    }
  }

  const absContainer = document.getElementById('absences-list');
  let absText = '';
  if (currentMatchObject.lineup1) {
    try {
      const l1 = typeof currentMatchObject.lineup1 === 'string' ? JSON.parse(currentMatchObject.lineup1) : currentMatchObject.lineup1;
      absText = l1.absencesText || '';
    } catch (e) {}
  }
  if (absText.trim()) {
    const lines = absText.split('\n').map(s => s.trim()).filter(Boolean);
    absContainer.innerHTML = lines.map(line => `<div class="absence-item">${line}</div>`).join('');
  } else {
    absContainer.innerHTML = '<div style="color:var(--hint); font-size:12.5px;">Отсутствующих нет</div>';
  }
}

/* ==========================================================================
   РАЗБОР РЕЙТИНГА ИГРОКА В МАТЧЕ (SOFASCORE RATING BREAKDOWN)
   ========================================================================== */
function getParsedLineupForMatch(match, teamNum) {
  if (!match) return getDefaultLineup('Команда ' + teamNum);
  const raw = teamNum === 1 ? match.lineup1 : match.lineup2;
  if (raw) {
    try {
      const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
      if (parsed && Array.isArray(parsed.startingXI)) return parsed;
    } catch (e) {}
  }
  return getDefaultLineup('Команда ' + teamNum);
}

function openMatchPlayerBreakdownByName(playerName) {
  if (!currentMatchObject) {
    openPlayerProfileByName(playerName);
    return;
  }
  for (const tNum of [1, 2]) {
    const ld = getParsedLineupForMatch(currentMatchObject, tNum);
    const idx = (ld.startingXI || []).findIndex(p => isSamePlayerName(p.name, playerName));
    if (idx >= 0) {
      openMatchPlayerBreakdownModal(tNum, idx);
      return;
    }
  }
  openPlayerProfileByName(playerName);
}

function toggleStarForBreakdownPlayer(playerId) {
  const isStarred = starredPlayers.some(id => String(id) === String(playerId));
  if (!isStarred) starredPlayers.push(playerId);
  else starredPlayers = starredPlayers.filter(id => String(id) !== String(playerId));
  localStorage.setItem('starred_players', JSON.stringify(starredPlayers));
  renderSubscriptionsList();

  const btn = document.getElementById('mp-breakdown-star');
  if (btn) {
    const nowStarred = !isStarred;
    btn.textContent = nowStarred ? '★' : '☆';
    btn.classList.toggle('active', nowStarred);
  }
}

function openMatchPlayerBreakdownModal(teamNum, playerIdx, phaseIdx = 0, swipeDir = null) {
  if (!currentMatchObject) return;
  const match = currentMatchObject;
  const lineup = normalizeLineupChanges(getParsedLineupForMatch(match, teamNum));
  const changeObj = (phaseIdx > 0 && lineup.changes && lineup.changes[phaseIdx - 1]) ? lineup.changes[phaseIdx - 1] : null;
  const players = (changeObj && Array.isArray(changeObj.players)) ? changeObj.players : (lineup.startingXI || []);
  const p = players[playerIdx];
  if (!p) return;

  currentBreakdownContext = { teamNum, playerIdx, phaseIdx, count: players.length };

  const squadP = findSquadPlayerByName(p.name);
  const displayName = squadP ? squadP.name : p.name;
  const safeName = displayName.replace(/'/g, "\\'");
  const pRating = (p.rating !== undefined && p.rating !== null) ? parseFloat(p.rating) : 6.0;
  const ratingColor = getRatingColor(pRating);
  const isMvp = match.best_player && isSamePlayerName(p.name, match.best_player);
  const isStarred = squadP ? starredPlayers.some(id => String(id) === String(squadP.id)) : false;

  const s = p.stats || {};
  const breakdownItems = [
    { label: '⚽ Голы',               plain: 'Голы',                     count: Number(s.goals || 0),                 weight:  0.5, color: '#00ADC4' },
    { label: '👟 Ассисты',            plain: 'Голевые передачи',         count: Number(s.assists || 0),               weight:  0.3, color: '#00C424' },
    { label: '🧤 Сейвы (вратарь)',    plain: 'Сейвы вратаря',            count: Number(s.saves || 0),                 weight:  0.3, color: '#374DF5' },
    { label: '🛡️ Обор. действия',     plain: 'Оборонительные действия',  count: Number(s.defsaves || s.tackles || 0), weight:  0.2, color: '#22c55e' },
    { label: '❌ Промахи',            plain: 'Промахи с убойных моментов', count: Number(s.misses || 0),              weight: -0.3, color: '#ED7E07' },
    { label: '⚠️ Привозы',            plain: 'Привозы (голевые ошибки)', count: Number(s.bringing || s.badPasses || 0), weight: -0.5, color: '#DC0C00' },
    { label: '🟨 Фолы (штрафной)',    plain: 'Фолы на штрафной',         count: Number(s.fkFouls || 0),               weight: -0.2, color: '#D9AF00' },
    { label: '🟥 Фолы (пенальти)',    plain: 'Фолы на пенальти',         count: Number(s.penFouls || 0),              weight: -0.4, color: '#DC0C00' },
    { label: '🥅 Пропущенные голы',   plain: 'Пропущенные голы',         count: Number(s.conceded || 0),              weight: -0.4, color: '#DC0C00' }
  ];

  const activeItems = breakdownItems.filter(it => it.count > 0);
  let totalBonus = 0;
  let totalPenalty = 0;
  activeItems.forEach(it => {
    const delta = Math.round(it.count * it.weight * 10) / 10;
    it.delta = delta;
    if (delta >= 0) totalBonus += delta;
    else totalPenalty += Math.abs(delta);
  });

  const maxAbsDelta = Math.max(1.5, ...activeItems.map(it => Math.abs(it.delta)));
  const rawTotal = Math.round((6.0 + totalBonus - totalPenalty) * 10) / 10;
  const clampedNote = rawTotal > 10.0 ? ` (макс. 10 из ${rawTotal.toFixed(1)})` : (rawTotal < 2.0 ? ` (мин. 2.0)` : '');

  const rowsHtml = activeItems.length > 0
    ? activeItems.map((it, rowIdx) => {
        const isPos = it.delta >= 0;
        const pct = Math.min(48, Math.max(6, Math.round((Math.abs(it.delta) / maxAbsDelta) * 48)));
        const deltaStr = isPos ? `+${it.delta.toFixed(1)}` : it.delta.toFixed(1);
        return `
          <div class="mp-impact-row mp-anim-block" style="--d:${rowIdx + 3};">
            <div class="mp-impact-label">
              <span>${it.label}</span>
              <span class="mp-impact-count">×${it.count}</span>
            </div>
            <div class="mp-impact-track">
              <div class="mp-impact-zero"></div>
              <div class="mp-impact-fill ${isPos ? 'pos' : 'neg'}" style="--d:${rowIdx}; width:${pct}%; background:${it.color};"></div>
            </div>
            <div class="mp-impact-delta ${isPos ? 'pos' : 'neg'}">${deltaStr}</div>
          </div>
        `;
      }).join('')
    : `<div class="sofa-empty-inline mp-anim-block" style="--d:3; padding:14px 0;">Ключевые действия не зафиксированы — выставлен базовый рейтинг 6.0</div>`;

  // Полный пошаговый текстовый разбор расчета рейтинга
  const detailLines = [
    `<div class="mp-detail-row" style="--d:0;">
      <span class="mp-detail-desc"><strong>Базовая оценка</strong> (старт матча)</span>
      <span class="mp-detail-val neutral">6.0</span>
    </div>`
  ];

  if (activeItems.length > 0) {
    activeItems.forEach((it, idx) => {
      const isPos = it.delta >= 0;
      const wStr = it.weight > 0 ? `+${it.weight.toFixed(1)}` : it.weight.toFixed(1);
      const dStr = isPos ? `+${it.delta.toFixed(1)}` : it.delta.toFixed(1);
      detailLines.push(`
        <div class="mp-detail-row" style="--d:${idx + 1};">
          <span class="mp-detail-desc"><strong>${it.plain}:</strong> ${it.count} × (${wStr})</span>
          <span class="mp-detail-val ${isPos ? 'pos' : 'neg'}">${dStr}</span>
        </div>
      `);
    });
  } else {
    detailLines.push(`
      <div class="mp-detail-row" style="--d:1;">
        <span class="mp-detail-desc">Бонусные и штрафные действия отсутствуют</span>
        <span class="mp-detail-val neutral">0.0</span>
      </div>
    `);
  }

  if (rawTotal > 10.0) {
    detailLines.push(`
      <div class="mp-detail-row" style="--d:${activeItems.length + 1};">
        <span class="mp-detail-desc">Ограничение максимума шкалы (${rawTotal.toFixed(1)} → 10)</span>
        <span class="mp-detail-val neutral">10</span>
      </div>
    `);
  } else if (rawTotal < 2.0) {
    detailLines.push(`
      <div class="mp-detail-row" style="--d:${activeItems.length + 1};">
        <span class="mp-detail-desc">Ограничение минимума шкалы (${rawTotal.toFixed(1)} → 2.0)</span>
        <span class="mp-detail-val neutral">2.0</span>
      </div>
    `);
  }

  detailLines.push(`
    <div class="mp-detail-row total" style="--d:${activeItems.length + 2};">
      <span class="mp-detail-desc"><strong>Итоговый рейтинг TopBin</strong></span>
      <span class="sofa-rating-chip mp-anim-badge" style="background:${ratingColor};">${formatMatchRating(pRating)}</span>
    </div>
  `);

  const posLabel = squadP ? getPlayerPositionsString(squadP) : (p.isGk ? 'GK' : 'Игрок');
  const scoreFormatted = match.score ? match.score.replace(':', ' - ') : 'VS';

  const contentEl = document.getElementById('mp-breakdown-content');
  if (contentEl) {
    contentEl.innerHTML = `
      <div class="mp-header-top mp-anim-block" style="--d:0;">
        <div class="mp-player-main">
          <div class="mp-avatar">${renderAvatarInner(squadP?.photo_url, p.num || '•')}</div>
          <div style="min-width:0;">
            <div class="mp-name-line">
              <span class="mp-name">${displayName}</span>
              ${squadP ? `<button type="button" id="mp-breakdown-star" class="mp-star-btn ${isStarred ? 'active' : ''}" onclick="toggleStarForBreakdownPlayer(${squadP.id})" title="В избранное">${isStarred ? '★' : '☆'}</button>` : ''}
            </div>
            <div class="mp-rating-meta-row">
              <span class="sofa-rating-chip lg mp-anim-badge" style="background:${ratingColor};">${formatMatchRating(pRating)}</span>
              <div class="mp-rating-sub">TopBin<br>Статистический рейтинг</div>
            </div>
          </div>
        </div>

        <div class="mp-header-right">
          <button type="button" class="modal-close-x" onclick="closeMatchPlayerBreakdownModal()" aria-label="Закрыть">✕</button>
          <button type="button" class="mp-profile-pill" onclick="closeMatchPlayerBreakdownModal(); openPlayerProfileByName('${safeName}')">Профиль ›</button>
        </div>
      </div>

      <div class="mp-match-line mp-anim-block" style="--d:1;">
        <span class="mp-match-teams">${match.team1 || 'Команда 1'} ${scoreFormatted} ${match.team2 || 'Команда 2'}</span>
        <span class="mp-match-date">${match.match_date || ''}</span>
      </div>

      <div class="mp-badges-strip mp-anim-block" style="--d:2;">
        ${isMvp ? `<span class="mp-info-pill mvp">⭐ Игрок матча (MVP)</span>` : ''}
        <span class="mp-info-pill">${p.num ? '#' + p.num + ' • ' : ''}${posLabel}</span>
        <span class="mp-info-pill">${teamNum === 1 ? (match.team1 || 'Команда 1') : (match.team2 || 'Команда 2')}</span>
      </div>

      <div class="mp-breakdown-head mp-anim-block" style="--d:2;">
        <div class="mp-breakdown-title">
          <span class="sofa-rating-chip mp-anim-badge" style="background:${ratingColor};">${formatMatchRating(pRating)}</span>
          <span>Разбор рейтинга</span>
        </div>
        <span class="mp-base-note">База: 6.0</span>
      </div>

      <div class="mp-impact-axis mp-anim-block" style="--d:3;">
        <span>Влияние</span>
        <div class="mp-axis-marks"><span>−</span><span>0</span><span>+</span></div>
        <span style="text-align:right;">Итог</span>
      </div>

      <div>${rowsHtml}</div>

      <div class="mp-formula-footer mp-anim-block" style="--d:${activeItems.length + 3};">
        <span>База <strong>6.0</strong> + бонусы <strong style="color:var(--accent);">+${totalBonus.toFixed(1)}</strong> − штрафы <strong style="color:var(--danger);">−${totalPenalty.toFixed(1)}</strong></span>
        <span>Итог: <strong style="color:var(--text);">${formatMatchRating(pRating)}</strong>${clampedNote}</span>
      </div>

      <div class="mp-full-breakdown mp-anim-block" style="--d:${activeItems.length + 4};">
        <div class="mp-full-title">Полный разбор расчета рейтинга</div>
        <div class="mp-detail-list">${detailLines.join('')}</div>
      </div>
    `;
  }

  const switcherEl = document.getElementById('mp-switcher-bar');
  if (switcherEl) {
    switcherEl.innerHTML = players.map((pl, idx) => {
      const sp = findSquadPlayerByName(pl.name);
      const isActive = idx === playerIdx;
      return `
        <button type="button" class="mp-switch-pill ${isActive ? 'active' : ''}" onclick="openMatchPlayerBreakdownModal(${teamNum}, ${idx}, ${phaseIdx})">
          <span class="mp-switch-avatar">${renderAvatarInner(sp?.photo_url, pl.num || '•')}</span>
          <span>${pl.name}</span>
        </button>
      `;
    }).join('');
    const activePill = switcherEl.querySelector('.mp-switch-pill.active');
    if (activePill) {
      requestAnimationFrame(() => activePill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }));
    }
  }

  if (swipeDir && bodyEl) {
    playTabAnimation(bodyEl, swipeDir);
  }

  const modal = document.getElementById('match-player-stats-modal');
  if (modal) {
    modal.style.zIndex = ++modalZCounter;
    modal.classList.add('active');
    syncBodyModalLock();
  }
}

function closeMatchPlayerBreakdownModal() {
  currentBreakdownContext = null;
  document.getElementById('match-player-stats-modal')?.classList.remove('active');
  syncBodyModalLock();
}

/* ==========================================================================
   ПРОФИЛЬ ИГРОКА, ИСТОРИЯ МАТЧЕЙ И КАРЬЕРА
   ========================================================================== */
function openPlayerProfileByName(playerName) {
  const player = findSquadPlayerByName(playerName);
  if (player) {
    openPlayerProfile(player);
  } else {
    openPlayerProfile({
      id: 'temp_' + playerName,
      name: playerName,
      number: '•',
      position: 'FW',
      status: ''
    });
  }
}

function openPlayerProfile(player) {
  if (!player) return;

  currentPlayerViewing = player;
  currentPlayerId = player.id;

  const avatar = document.getElementById('pp-avatar');
  if (avatar) {
    avatar.style.backgroundImage = 'none';
    avatar.innerHTML = renderAvatarInner(player.photo_url, player.number || '⚽');
  }

  const allPos = getPlayerPositionsString(player) || player.position || 'FW';
  document.getElementById('pp-name').innerText = player.name || 'Без имени';
  document.getElementById('pp-number').innerText = player.number || 'Н/У';
  document.getElementById('pp-position').innerText = allPos;
  document.getElementById('pp-nationality').innerHTML = renderNationalityWithFlag(player.nationality || 'RUS');
  document.getElementById('pp-height').innerText = player.height || '180 cm';
  document.getElementById('pp-foot').innerText = player.foot || 'Правая';

  const headerPos = document.getElementById('pp-header-pos');
  if (headerPos) headerPos.innerText = player.position || 'FW';

  const jerseyBanner = document.getElementById('pp-jersey-banner');
  if (jerseyBanner) jerseyBanner.innerText = player.number ? `#${player.number}` : '';

  const ageStr = calculateAgeFormatted(player.dob) || (player.age ? `${player.age} лет` : null);
  document.getElementById('pp-age').innerText = ageStr || 'Н/У';

  // Средний рейтинг в шапке профиля (как в Sofascore)
  const summary = getPlayerSeasonSummary(player);
  const ratBox = document.getElementById('pp-rating-box');
  const ratBadge = document.getElementById('pp-avg-rating');
  const seasonBox = document.getElementById('pp-season-summary-box');

  if (summary && summary.avgRating && ratBox && ratBadge) {
    ratBox.style.display = 'flex';
    ratBadge.innerText = summary.avgRating.toFixed(2);
    ratBadge.style.background = getRatingColor(summary.avgRating);
  } else if (ratBox) {
    ratBox.style.display = 'none';
  }

  if (seasonBox) {
    const activeSeasonName = getActiveSeasonName();
    if (summary && summary.mp > 0) {
      seasonBox.innerHTML = `
        <div class="card" style="margin-bottom:0;">
          <div class="sofa-card-title-row">
            <span class="sofa-card-label">📊 Статистика сезона ${activeSeasonName}</span>
          </div>
          <div class="team-stats-grid" style="grid-template-columns: repeat(4, 1fr);">
            <div class="team-stat-box" style="text-align:center;">
              <div class="team-stat-val">${summary.mp}</div>
              <div class="team-stat-lbl">Матчи</div>
            </div>
            <div class="team-stat-box" style="text-align:center;">
              <div class="team-stat-val" style="color:var(--accent);">${summary.gls}</div>
              <div class="team-stat-lbl">Голы</div>
            </div>
            <div class="team-stat-box" style="text-align:center;">
              <div class="team-stat-val" style="color:var(--brand-text);">${summary.ast}</div>
              <div class="team-stat-lbl">Ассисты</div>
            </div>
            <div class="team-stat-box" style="text-align:center;">
              <div class="team-stat-val" style="color:var(--gold);">${summary.sv}</div>
              <div class="team-stat-lbl">Сейвы</div>
            </div>
          </div>
        </div>
      `;
    } else {
      seasonBox.innerHTML = '';
    }
  }

  const isTempPlayer = String(player.id).startsWith('temp_');
  const ppEditBtn = document.getElementById('pp-edit-btn');
  if (ppEditBtn) ppEditBtn.style.display = (isAdmin && !isTempPlayer) ? 'inline-block' : 'none';

  const isStarred = starredPlayers.some(id => String(id) === String(player.id));
  updateStarUI(isStarred);

  // Сбрасываем вкладку профиля на «Детали» при каждом открытии игрока
  const firstProfileTab = document.querySelector('#player-profile-modal .top-tab-btn');
  switchProfileTab('details', firstProfileTab);

  renderPlayerCareer(player);
  renderPlayerTrophies(player);
  renderPlayerMatchesHistory(player);
  loadMediaPosts(player.id);

  const profileModal = document.getElementById('player-profile-modal');
  if (profileModal) {
    profileModal.style.zIndex = ++modalZCounter;
    profileModal.classList.add('active');
    syncBodyModalLock();
    requestAnimationFrame(() => updateTabInkBar('#player-profile-modal .top-nav-tabs', true));
  }
}

function closePlayerProfile() {
  const modal = document.getElementById('player-profile-modal');
  if (modal) modal.classList.remove('active');
  currentPlayerId = null;
  currentPlayerViewing = null;
  syncBodyModalLock();
}

function switchProfileTab(tab, btn) {
  document.querySelectorAll('#player-profile-modal .top-tab-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  const dir = PROFILE_TAB_ORDER.indexOf(tab) >= PROFILE_TAB_ORDER.indexOf(lastProfileTab) ? 'right' : 'left';
  const changed = lastProfileTab !== tab;
  lastProfileTab = tab;

  document.querySelectorAll('.pp-tab-content').forEach(c => c.classList.remove('active'));
  const targetTab = document.getElementById('pp-tab-' + tab);
  if (targetTab) {
    targetTab.classList.add('active');
    if (changed) playTabAnimation(targetTab, dir);
  }

  requestAnimationFrame(() => updateTabInkBar('#player-profile-modal .top-nav-tabs', !changed));

  if (tab === 'trophies' && currentPlayerViewing) {
    cancelProfileTrophyEdit();
    renderPlayerTrophies(currentPlayerViewing);
  }
  if (tab === 'media' && currentPlayerId) {
    loadMediaPosts(currentPlayerId);
  }
  if (tab === 'matches' && currentPlayerViewing) {
    renderPlayerMatchesHistory(currentPlayerViewing);
  }
}

function parsePlayerTrophies(player) {
  if (!player || !player.trophies) return [];
  try {
    const arr = typeof player.trophies === 'string' ? JSON.parse(player.trophies) : player.trophies;
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

const AWARD_ICON_META = {
  '🏆': { label: 'Кубок', autoTitle: false, raceKey: null, defaultDesc: 'Вручается за командную победу в турнире или серии матчей.' },
  '🌟': { label: 'Лучший средний рейтинг', autoTitle: true, raceKey: 'rating', raceTitle: 'Гонка за лучший средний рейтинг', defaultDesc: 'Вручается игроку с наивысшим средним рейтингом TopBin по итогам сезона.' },
  '⚽': { label: 'Золотая бутса', autoTitle: true, raceKey: 'goals', raceTitle: 'Бомбардирская гонка', defaultDesc: 'Вручается лучшему бомбардиру команды по количеству забитых мячей.' },
  '👟': { label: 'Лучший ассистент', autoTitle: true, raceKey: 'assists', raceTitle: 'Гонка ассистентов', defaultDesc: 'Вручается игроку, отдавшему наибольшее количество голевых передач.' },
  '🧤': { label: 'Золотая перчатка', autoTitle: true, raceKey: 'saves', raceTitle: 'Гонка вратарей (сейвы)', defaultDesc: 'Вручается лучшему вратарю за надежную игру и наибольшее количество сейвов.' },
  '🛡️': { label: 'Лучший защитник', autoTitle: true, raceKey: 'defense', raceTitle: 'Гонка за лучшего защитника', defaultDesc: 'Вручается игроку с наибольшим количеством оборонительных действий.' },
  '🏟️': { label: 'Наибольшее количество проведенных матчей', autoTitle: true, raceKey: 'matches', raceTitle: 'Гонка по количеству матчей', defaultDesc: 'Вручается за стабильность, преданность команде и наибольшее число сыгранных матчей.' },
  '⭐': { label: 'MVP / Лучший игрок', autoTitle: true, raceKey: 'mvp', defaultDesc: 'Вручается самому ценному игроку матча или сезона.' },
  '🏅': { label: 'Медаль / Награда', autoTitle: false, raceKey: null, defaultDesc: 'Специальная индивидуальная награда за вклад в игру команды.' }
};

function onAwardIconChange(prefix) {
  const iconEl = document.getElementById(`${prefix}-trophy-icon`);
  const titleEl = document.getElementById(`${prefix}-trophy-title`);
  if (!iconEl || !titleEl) return;
  const meta = AWARD_ICON_META[iconEl.value];
  if (meta && meta.autoTitle) {
    titleEl.value = meta.label;
  }
}

let editingAdminTrophyIdx = null;
let editingProfileTrophyIdx = null;

function getPlayerMatchRatingFromLineups(match, playerName) {
  let rating = null;
  [match.lineup1, match.lineup2].forEach(ld => {
    if (!ld) return;
    try {
      const parsed = typeof ld === 'string' ? JSON.parse(ld) : ld;
      (parsed.startingXI || []).forEach(lp => {
        if (isSamePlayerName(lp.name, playerName) && lp.rating !== undefined && lp.rating !== null) {
          rating = parseFloat(lp.rating);
        }
      });
    } catch (e) {}
  });
  return rating;
}

function buildAwardExtraHtml(player, t, meta) {
  // 1. Для награды MVP — все официальные матчи, где этот игрок получил MVP (без товарищеских)
  if (t.icon === '⭐' || meta.raceKey === 'mvp') {
    const mvpMatches = allMatches.filter(m => m.status === 'finished' && m.best_player && isSamePlayerName(m.best_player, player.name));
    if (mvpMatches.length === 0) {
      return `
        <div class="award-extra-section">
          <div class="sofa-field-label" style="margin-bottom:8px; text-transform:uppercase; letter-spacing:0.4px;">⭐ Матчи с наградой MVP</div>
          <div class="sofa-empty-inline">Матчи, в которых игрок получил MVP, пока не найдены</div>
        </div>
      `;
    }

    const cardsHtml = mvpMatches.map(m => {
      const pRat = getPlayerMatchRatingFromLineups(m, player.name);
      const ratBadge = (pRat !== null && !isNaN(pRat))
        ? `<span class="sofa-rating-chip" style="background:${getRatingColor(pRat)};">${formatMatchRating(pRat)}</span>`
        : '';
      return `
        <div class="player-match-card" onclick="openMatchModal(${m.id})">
          <div class="pm-top-row">
            <span>${m.match_date || ''}</span>
            <span style="color:var(--brand-text); font-weight:700;">⭐ MVP матча</span>
          </div>
          <div class="pm-body-row">
            <div class="pm-teams-text">${m.team1 || 'Команда 1'} — ${m.team2 || 'Команда 2'}</div>
            <div style="display:flex; align-items:center; gap:8px;">
              <span class="pm-score-pill">${m.score || 'VS'}</span>
              ${ratBadge}
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="award-extra-section">
        <div class="sofa-field-label" style="margin-bottom:8px; text-transform:uppercase; letter-spacing:0.4px;">⭐ Матчи с наградой MVP (${mvpMatches.length})</div>
        ${cardsHtml}
      </div>
    `;
  }

  // 2. Для остальных наград (кроме кубка и медали) — гонка за это звание
  if (meta.raceKey && TOP_CATEGORIES_META[meta.raceKey]) {
    const key = meta.raceKey;
    const unit = TOP_CATEGORIES_META[key].unit;
    const raceList = getSquadStatsList()
      .filter(x => x.matches >= 1)
      .sort((a, b) => (b[key] - a[key]) || (b.rating - a.rating) || (b.matches - a.matches));

    const rowsHtml = raceList.map((item, idx) => {
      const p = item.player;
      const isWinner = String(p.id) === String(player.id);
      const safeName = p.name.replace(/'/g, "\\'");
      const posText = getPlayerPositionsString(p);
      const statHtml = key === 'rating'
        ? `<span class="sofa-rating-chip" style="background:${getRatingColor(item[key])};">${Number(item[key]).toFixed(2)}</span>`
        : `<div class="top-player-stat">${item[key]}</div>`;

      return `
        <div class="top-player-item clickable-card ${isWinner ? 'award-race-winner' : ''}" onclick="closeAwardDetailsModal(); openPlayerProfileByName('${safeName}')">
          <div style="display:flex; align-items:center; gap:10px; min-width:0;">
            <span class="top-rank-num">${idx + 1}</span>
            <div class="player-avatar" style="width:34px; height:34px;">${renderAvatarInner(p.photo_url, p.number || '•')}</div>
            <div style="min-width:0;">
              <div style="font-weight:700; font-size:13px; color:var(--text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                ${p.name}${isWinner ? `<span class="award-winner-tag">${t.icon}</span>` : ''}
              </div>
              <div style="font-size:11px; color:var(--hint); font-weight:600;">${posText}</div>
            </div>
          </div>
          ${statHtml}
        </div>
      `;
    }).join('');

    return `
      <div class="award-extra-section">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <span class="sofa-field-label" style="margin:0; text-transform:uppercase; letter-spacing:0.4px;">🏁 ${meta.raceTitle || meta.label}</span>
          <span class="top-list-unit">${unit}</span>
        </div>
        <div>${rowsHtml}</div>
      </div>
    `;
  }

  return '';
}

function openAwardDetailsModal(playerId, trophyIndex) {
  const player = allSquad.find(p => String(p.id) === String(playerId)) || currentPlayerViewing;
  if (!player) return;
  const trophies = parsePlayerTrophies(player);
  const t = trophies[trophyIndex];
  if (!t) return;

  const meta = AWARD_ICON_META[t.icon] || { label: 'Индивидуальная награда', raceKey: null, defaultDesc: 'Вручается за выдающиеся достижения в составе команды.' };
  const iconContent = t.image
    ? `<img src="${escapeAttr(t.image)}" alt="">`
    : (t.icon || '🏆');
  const reasonText = (t.description && t.description.trim()) ? t.description.trim() : meta.defaultDesc;
  const extraHtml = buildAwardExtraHtml(player, t, meta);

  const body = document.getElementById('award-details-body');
  if (body) {
    body.innerHTML = `
      <div class="card" style="margin-bottom: 0;">
        <div class="award-detail-hero">
          <div class="award-detail-icon">${iconContent}</div>
          <div class="award-detail-title">${t.title || 'Награда'}</div>
          <span class="award-detail-cat">${t.icon || '🏆'} ${meta.label}</span>
        </div>

        <div class="team-stats-grid" style="margin-bottom: 14px;">
          <div class="team-stat-box">
            <div class="team-stat-val" style="font-size:15px;">${player.name}</div>
            <div class="team-stat-lbl">Обладатель</div>
          </div>
          <div class="team-stat-box">
            <div class="team-stat-val" style="font-size:15px;">${t.season || '2026'}${Number(t.count) > 1 ? ` • ×${t.count}` : ''}</div>
            <div class="team-stat-lbl">Сезон / Кол-во</div>
          </div>
        </div>

        <div class="sofa-field-label" style="margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.4px;">За что получена</div>
        <div class="award-detail-reason-box">${reasonText}</div>
        ${extraHtml}
      </div>
    `;
  }

  const modal = document.getElementById('award-details-modal');
  if (modal) {
    modal.style.zIndex = ++modalZCounter;
    modal.classList.add('active');
    syncBodyModalLock();
  }
}

function closeAwardDetailsModal() {
  document.getElementById('award-details-modal')?.classList.remove('active');
  syncBodyModalLock();
}

function renderPlayerTrophies(player) {
  const container = document.getElementById('pp-trophies-list');
  const adminForm = document.getElementById('pp-trophy-admin-form');
  if (!container) return;

  const trophies = parsePlayerTrophies(player);
  const isTempPlayer = String(player?.id || '').startsWith('temp_');

  if (adminForm) {
    adminForm.style.display = (isAdmin && !isTempPlayer) ? 'flex' : 'none';
  }

  if (trophies.length === 0) {
    container.innerHTML = '<div class="empty-card-placeholder">Награды пока не добавлены</div>';
    return;
  }

  container.innerHTML = trophies.map((t, idx) => {
    const iconContent = t.image
      ? `<img src="${escapeAttr(t.image)}" alt="">`
      : (t.icon || '🏆');
    const countBadge = (Number(t.count) > 1)
      ? `<span class="trophy-count-pill">×${t.count}</span>`
      : '';
    const adminBtns = (isAdmin && !isTempPlayer)
      ? `<button type="button" class="btn-sm-edit" onclick="event.stopPropagation(); editProfileTrophy(${idx})">Изм.</button>
         <button type="button" class="btn-sm-delete" onclick="event.stopPropagation(); deletePlayerTrophy(${player.id}, ${idx})">Уд.</button>`
      : '';

    return `
      <div class="trophy-card clickable-card" onclick="openAwardDetailsModal(${player.id}, ${idx})">
        <div class="trophy-left">
          <div class="trophy-icon-box">${iconContent}</div>
          <div style="min-width:0;">
            <div class="trophy-title">${t.title || 'Награда'}</div>
            <div class="trophy-meta">${t.season ? t.season + ' • ' : ''}ФК Яйц</div>
          </div>
        </div>
        <div class="trophy-right">
          ${countBadge}
          ${adminBtns}
        </div>
      </div>
    `;
  }).join('');
}

function populateAdminTrophyPlayerSelect() {
  const sel = document.getElementById('admin-trophy-player');
  if (!sel) return;
  const prevVal = sel.value;
  sel.innerHTML = allSquad.map(p => `<option value="${p.id}">${p.name} ${p.number ? '(#' + p.number + ')' : ''}</option>`).join('');
  if (prevVal && allSquad.some(p => String(p.id) === String(prevVal))) {
    sel.value = prevVal;
  }
  renderAdminTrophiesList();
}

function onAdminTrophyPlayerChange() {
  cancelAdminTrophyEdit();
  renderAdminTrophiesList();
}

function renderAdminTrophiesList() {
  const container = document.getElementById('admin-trophies-list');
  const sel = document.getElementById('admin-trophy-player');
  if (!container || !sel) return;

  const player = allSquad.find(p => String(p.id) === String(sel.value));
  if (!player) {
    container.innerHTML = '<div style="font-size:12px; color:var(--hint);">Выберите игрока</div>';
    return;
  }

  const trophies = parsePlayerTrophies(player);
  if (trophies.length === 0) {
    container.innerHTML = `<div style="font-size:12px; color:var(--hint);">У игрока ${player.name} пока нет наград</div>`;
    return;
  }

  container.innerHTML = `<div style="font-weight:800; font-size:12.5px; margin-bottom:8px;">Награды: ${player.name} (${trophies.length})</div>` +
    trophies.map((t, idx) => `
      <div class="admin-match-item">
        <div style="display:flex; align-items:center; gap:8px;">
          <span style="font-size:18px;">${t.icon || '🏆'}</span>
          <div>
            <strong>${t.title}</strong> ${Number(t.count) > 1 ? `(×${t.count})` : ''}
            <div style="font-size:11.5px; color:var(--hint);">${t.season || '2026'}</div>
          </div>
        </div>
        <div class="action-btns">
          <button type="button" class="edit-btn" onclick="editAdminTrophy(${idx})">✏️</button>
          <button type="button" class="delete-btn" onclick="deletePlayerTrophy(${player.id}, ${idx})">🗑️</button>
        </div>
      </div>
    `).join('');
}

function savePlayerAward(player, { editIndex = null, title, season, icon, count, description = '', fileInputId, onDone }) {
  fileToDataUrl(fileInputId, async (imgUrl) => {
    const trophies = parsePlayerTrophies(player);

    if (editIndex !== null && trophies[editIndex]) {
      const prev = trophies[editIndex];
      trophies[editIndex] = {
        ...prev,
        title,
        season: season || '2026',
        icon,
        count,
        description,
        image: imgUrl || prev.image || null
      };
    } else {
      trophies.unshift({
        id: Date.now(),
        title,
        season: season || '2026',
        icon,
        count,
        description,
        image: imgUrl || null
      });
    }

    const { error } = await _supabase.from('squad').update({ trophies: JSON.stringify(trophies) }).eq('id', player.id);
    if (error) return alert('Ошибка сохранения награды: ' + error.message);

    if (onDone) onDone();
    await loadSquad();
    if (currentPlayerViewing && String(currentPlayerViewing.id) === String(player.id)) {
      const updated = allSquad.find(p => String(p.id) === String(player.id));
      if (updated) {
        currentPlayerViewing = updated;
        renderPlayerTrophies(updated);
      }
    }
  });
}

function editAdminTrophy(idx) {
  const sel = document.getElementById('admin-trophy-player');
  const player = allSquad.find(p => String(p.id) === String(sel?.value));
  if (!player) return;
  const trophies = parsePlayerTrophies(player);
  const t = trophies[idx];
  if (!t) return;

  editingAdminTrophyIdx = idx;
  document.getElementById('admin-trophy-title').value = t.title || '';
  document.getElementById('admin-trophy-season').value = t.season || '';
  document.getElementById('admin-trophy-icon').value = t.icon || '🏆';
  document.getElementById('admin-trophy-count').value = t.count || 1;
  document.getElementById('admin-trophy-desc').value = t.description || '';
  document.getElementById('admin-trophy-image-file').value = '';

  const btn = document.getElementById('admin-trophy-save-btn');
  if (btn) btn.innerText = 'Сохранить изменения';
  const cancelBtn = document.getElementById('admin-trophy-cancel-btn');
  if (cancelBtn) cancelBtn.style.display = 'block';
}

function cancelAdminTrophyEdit() {
  editingAdminTrophyIdx = null;
  document.getElementById('admin-trophy-title').value = '';
  document.getElementById('admin-trophy-season').value = '';
  document.getElementById('admin-trophy-icon').value = '🏆';
  document.getElementById('admin-trophy-count').value = '1';
  document.getElementById('admin-trophy-desc').value = '';
  document.getElementById('admin-trophy-image-file').value = '';

  const btn = document.getElementById('admin-trophy-save-btn');
  if (btn) btn.innerText = 'Добавить награду игроку';
  const cancelBtn = document.getElementById('admin-trophy-cancel-btn');
  if (cancelBtn) cancelBtn.style.display = 'none';
}

function addTrophyFromAdmin() {
  if (!isAdmin) return alert('Только админ может добавлять награды.');
  const sel = document.getElementById('admin-trophy-player');
  const titleEl = document.getElementById('admin-trophy-title');
  const seasonEl = document.getElementById('admin-trophy-season');
  const iconEl = document.getElementById('admin-trophy-icon');
  const countEl = document.getElementById('admin-trophy-count');
  const descEl = document.getElementById('admin-trophy-desc');

  const pid = sel ? sel.value : null;
  const title = titleEl ? titleEl.value.trim() : '';
  const season = seasonEl ? (seasonEl.value.trim() || getActiveSeasonName()) : getActiveSeasonName();
  const icon = iconEl ? iconEl.value : '🏆';
  const count = Math.max(1, parseInt(countEl ? countEl.value : '1', 10) || 1);
  const description = descEl ? descEl.value.trim() : '';

  if (!pid) return alert('Выберите игрока');
  if (!title) return alert('Введите название награды');

  const player = allSquad.find(p => String(p.id) === String(pid));
  if (!player) return;

  savePlayerAward(player, {
    editIndex: editingAdminTrophyIdx,
    title, season, icon, count, description,
    fileInputId: 'admin-trophy-image-file',
    onDone: () => cancelAdminTrophyEdit()
  });
}

function editProfileTrophy(idx) {
  if (!currentPlayerViewing) return;
  const trophies = parsePlayerTrophies(currentPlayerViewing);
  const t = trophies[idx];
  if (!t) return;

  editingProfileTrophyIdx = idx;
  document.getElementById('pp-trophy-title').value = t.title || '';
  document.getElementById('pp-trophy-season').value = t.season || '';
  document.getElementById('pp-trophy-icon').value = t.icon || '🏆';
  document.getElementById('pp-trophy-count').value = t.count || 1;
  document.getElementById('pp-trophy-desc').value = t.description || '';
  document.getElementById('pp-trophy-image-file').value = '';

  const btn = document.getElementById('pp-trophy-save-btn');
  if (btn) btn.innerText = 'Сохранить изменения';
  const cancelBtn = document.getElementById('pp-trophy-cancel-btn');
  if (cancelBtn) cancelBtn.style.display = 'block';
}

function cancelProfileTrophyEdit() {
  editingProfileTrophyIdx = null;
  const titleEl = document.getElementById('pp-trophy-title');
  const seasonEl = document.getElementById('pp-trophy-season');
  const iconEl = document.getElementById('pp-trophy-icon');
  const countEl = document.getElementById('pp-trophy-count');
  const descEl = document.getElementById('pp-trophy-desc');
  const fileEl = document.getElementById('pp-trophy-image-file');

  if (titleEl) titleEl.value = '';
  if (seasonEl) seasonEl.value = '';
  if (iconEl) iconEl.value = '🏆';
  if (countEl) countEl.value = '1';
  if (descEl) descEl.value = '';
  if (fileEl) fileEl.value = '';

  const btn = document.getElementById('pp-trophy-save-btn');
  if (btn) btn.innerText = 'Добавить награду';
  const cancelBtn = document.getElementById('pp-trophy-cancel-btn');
  if (cancelBtn) cancelBtn.style.display = 'none';
}

function addTrophyFromProfile() {
  if (!isAdmin || !currentPlayerViewing) return alert('Только админ может добавлять награды.');
  const titleEl = document.getElementById('pp-trophy-title');
  const seasonEl = document.getElementById('pp-trophy-season');
  const iconEl = document.getElementById('pp-trophy-icon');
  const countEl = document.getElementById('pp-trophy-count');
  const descEl = document.getElementById('pp-trophy-desc');

  const title = titleEl ? titleEl.value.trim() : '';
  const season = seasonEl ? (seasonEl.value.trim() || getActiveSeasonName()) : getActiveSeasonName();
  const icon = iconEl ? iconEl.value : '🏆';
  const count = Math.max(1, parseInt(countEl ? countEl.value : '1', 10) || 1);
  const description = descEl ? descEl.value.trim() : '';

  if (!title) return alert('Введите название награды');

  savePlayerAward(currentPlayerViewing, {
    editIndex: editingProfileTrophyIdx,
    title, season, icon, count, description,
    fileInputId: 'pp-trophy-image-file',
    onDone: () => cancelProfileTrophyEdit()
  });
}

async function deletePlayerTrophy(playerId, trophyIndex) {
  if (!isAdmin) return alert('Только админ может удалять награды.');
  if (!confirm('Удалить эту награду?')) return;

  const player = allSquad.find(p => String(p.id) === String(playerId));
  if (!player) return;

  const trophies = parsePlayerTrophies(player);
  trophies.splice(trophyIndex, 1);

  if (editingAdminTrophyIdx === trophyIndex) cancelAdminTrophyEdit();
  if (editingProfileTrophyIdx === trophyIndex) cancelProfileTrophyEdit();

  const { error } = await _supabase.from('squad').update({ trophies: JSON.stringify(trophies) }).eq('id', player.id);
  if (error) return alert('Ошибка удаления награды: ' + error.message);

  await loadSquad();
  if (currentPlayerViewing && String(currentPlayerViewing.id) === String(player.id)) {
    const updated = allSquad.find(p => String(p.id) === String(player.id));
    if (updated) {
      currentPlayerViewing = updated;
      renderPlayerTrophies(updated);
    }
  }
}

function renderPlayerCareer(player) {
  const tbody = document.getElementById('pp-career-body');
  if (!tbody) return;
  tbody.innerHTML = '';

  let careerData = [];
  if (player.career) {
    try {
      careerData = typeof player.career === 'string' ? JSON.parse(player.career) : player.career;
    } catch (e) { careerData = []; }
  }

  if (!Array.isArray(careerData) || careerData.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="color:var(--hint); text-align:center; padding:18px;">Данные о карьере пока отсутствуют</td></tr>';
  } else {
    careerData.forEach(c => {
      const ratingValue = c.asr || '6.0';
      const bgColor = getRatingColor(ratingValue);

      const tr = document.createElement('tr');
      const sName = c.season || getActiveSeasonName();
      const sStatus = getSeasonStatus(sName);
      const statusDot = sStatus === 'closed'
        ? `<span style="font-size:10px; color:var(--hint); margin-left:4px;" title="Сезон закрыт">🔒</span>`
        : '';
      tr.innerHTML = `
        <td class="left-align" style="font-weight:700;">${sName}${statusDot}</td>
        <td class="left-align">${c.team || 'ФК Яйц'}</td>
        <td>${c.mp || 0}</td>
        <td>${c.gls || 0}</td>
        <td>${c.ast || 0}</td>
        <td>${c.sv || 0}</td>
        <td><span class="career-asr" style="background-color: ${bgColor}; color: #fff;">${ratingValue}</span></td>
      `;
      if (isAdmin) {
        tr.style.cursor = 'pointer';
        tr.onclick = () => openCareerEditModal(c);
      }
      tbody.appendChild(tr);
    });
  }

  const editBtn = document.getElementById('pp-edit-career-btn');
  if (editBtn) {
    const isTempPlayer = String(player.id).startsWith('temp_');
    editBtn.style.display = (isAdmin && !isTempPlayer) ? 'block' : 'none';
  }
}

function renderPlayerMatchesHistory(player) {
  const container = document.getElementById('player-matches-list');
  if (!container) return;

  if (!player || !player.name) {
    container.innerHTML = '<div class="empty-card-placeholder">Информация об игроке недоступна</div>';
    return;
  }

  const entries = [];

  allMatches.forEach(m => {
    let participated = false;
    let matchRating = null;
    let playerGoals = 0;
    let playerAssists = 0;

    if (m.goals_data) {
      try {
        const gList = typeof m.goals_data === 'string' ? JSON.parse(m.goals_data) : m.goals_data;
        if (Array.isArray(gList)) {
          gList.forEach(g => {
            if (isSamePlayerName(g.author, player.name)) { participated = true; playerGoals++; }
            if (isSamePlayerName(g.assist, player.name)) { participated = true; playerAssists++; }
          });
        }
      } catch (e) {}
    }

    [m.lineup1, m.lineup2].forEach(lineupData => {
      if (!lineupData) return;
      try {
        const l = typeof lineupData === 'string' ? JSON.parse(lineupData) : lineupData;
        (l.startingXI || []).forEach(lp => {
          if (isSamePlayerName(lp.name, player.name)) {
            participated = true;
            if (lp.rating !== undefined && lp.rating !== null) matchRating = parseFloat(lp.rating);
            if (lp.stats?.goals && playerGoals === 0) playerGoals = Number(lp.stats.goals);
            if (lp.stats?.assists && playerAssists === 0) playerAssists = Number(lp.stats.assists);
          }
        });
        if (Array.isArray(l.roster) && l.roster.some(rName => isSamePlayerName(rName, player.name))) participated = true;
        if (Array.isArray(l.bench) && l.bench.some(bp => isSamePlayerName(bp.name || bp, player.name))) participated = true;
      } catch (e) {}
    });

    if (participated) {
      entries.push({ match: m, rating: matchRating, goals: playerGoals, assists: playerAssists });
    }
  });

  if (entries.length === 0) {
    container.innerHTML = '<div class="empty-card-placeholder">Игрок еще не принимал участия в зафиксированных матчах</div>';
    return;
  }

  container.innerHTML = entries.map(({ match, rating, goals, assists }) => {
    const isUpcoming = match.status && match.status.startsWith('upcoming');
    const actionTags = [];
    if (goals > 0) actionTags.push(`⚽ ${goals}`);
    if (assists > 0) actionTags.push(`👟 ${assists}`);

    const isMvp = !isUpcoming && match.best_player && isSamePlayerName(match.best_player, player.name);
    const ratColor = (rating !== null && !isNaN(rating)) ? getRatingColor(rating) : 'var(--brand)';
    const mvpBadge = isMvp
      ? `<span class="pm-mvp-badge" style="background:${ratColor};" title="Игрок матча (MVP)"><img src="${ASSET_ICON_MVP}" alt="MVP"></span>`
      : '';

    const ratingBadge = (!isUpcoming && rating !== null && !isNaN(rating))
      ? `<span class="sofa-rating-chip" style="background:${ratColor};">${formatMatchRating(rating)}</span>`
      : '';

    return `
      <div class="player-match-card" onclick="openMatchModal(${match.id})">
        <div class="pm-top-row">
          <span>${match.match_date || ''} • ${isUpcoming ? 'Заявка' : (match.status === 'friendly' ? 'Товарищеский' : 'Завершен')}</span>
          <span>${actionTags.join('  ')}</span>
        </div>
        <div class="pm-body-row">
          <div class="pm-teams-text">${match.team1 || 'Команда 1'} — ${match.team2 || 'Команда 2'}</div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="pm-score-pill">${match.score || 'VS'}</span>
            ${mvpBadge}
            ${ratingBadge}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

/* ==========================================================================
   АДМИНКА: СОСТАВ, МАТЧИ, ПОЛЕ И ПРОФИЛЬ
   ========================================================================== */
function renderSecondaryPosPills() {
  const container = document.getElementById('secondary-pos-pills');
  if (!container) return;
  const primaryPos = document.getElementById('player-pos-input').value;

  const availableKeys = ['CF', 'LW', 'RW', 'CM', 'CDM', 'CAM', 'LM', 'RM', 'CB', 'LB', 'RB', 'GK'];
  container.innerHTML = availableKeys.map(key => {
    const conf = POSITIONS_CONFIG[key];
    const isPrimary = (key === primaryPos);
    const isSelected = selectedSecondaryPositions.includes(key);
    let cls = 'pos-pill-btn';
    if (isPrimary) cls += ' disabled';
    if (isSelected && !isPrimary) cls += ' selected';
    return `<button type="button" class="${cls}" onclick="toggleSecondaryPos('${key}')">${conf.code}</button>`;
  }).join('');
}

function toggleSecondaryPos(key) {
  const primaryPos = document.getElementById('player-pos-input').value;
  if (key === primaryPos) return;
  if (selectedSecondaryPositions.includes(key)) {
    selectedSecondaryPositions = selectedSecondaryPositions.filter(k => k !== key);
  } else {
    selectedSecondaryPositions.push(key);
  }
  setAppTheme(localStorage.getItem('topbin_theme') || 'purple');
  syncDeviceClass();
  initMobileSwipeNavigation();
  const matchDateInput = document.getElementById('match_date');
  if (matchDateInput && !matchDateInput.value) {
    matchDateInput.value = getTodayIsoDate();
  }
  renderSecondaryPosPills();
}

function onPrimaryPosChange() {
  const primaryPos = document.getElementById('player-pos-input').value;
  selectedSecondaryPositions = selectedSecondaryPositions.filter(k => k !== primaryPos);
  setAppTheme(localStorage.getItem('topbin_theme') || 'purple');
  syncDeviceClass();
  initMobileSwipeNavigation();
  const matchDateInput = document.getElementById('match_date');
  if (matchDateInput && !matchDateInput.value) {
    matchDateInput.value = getTodayIsoDate();
  }
  renderSecondaryPosPills();
}

async function saveSquadPlayer() {
  if (!isAdmin) return alert('Только админ может редактировать состав.');
  const name = document.getElementById('player-name-input').value.trim();
  const number = document.getElementById('player-number-input').value.trim();
  const dob = document.getElementById('player-dob-input').value;
  const position = document.getElementById('player-pos-input').value;
  const status = document.getElementById('player-status-input').value.trim();
  const urlPhoto = document.getElementById('player-photo-input').value.trim();

  if (!name) return alert('Введите имя игрока');

  fileToDataUrl('player-photo-file-input', async (fileDataUrl) => {
    const photo_url = fileDataUrl || urlPhoto;
    const payload = { name, number, dob, position, secondary_positions: JSON.stringify(selectedSecondaryPositions), status, photo_url };
    let error = null;

    if (editingSquadPlayerId) {
      const res = await _supabase.from('squad').update(payload).eq('id', editingSquadPlayerId);
      error = res.error;
    } else {
      const res = await _supabase.from('squad').insert([payload]);
      error = res.error;
    }

    if (error) alert('Ошибка сохранения игрока: ' + error.message);
    else { resetSquadForm(); loadSquad(); }
  });
}

function editSquadPlayer(id) {
  const player = allSquad.find(p => String(p.id) === String(id));
  if (!player) return;

  editingSquadPlayerId = player.id;
  document.getElementById('player-name-input').value = player.name || '';
  document.getElementById('player-number-input').value = player.number || '';
  document.getElementById('player-dob-input').value = player.dob || '';
  document.getElementById('player-pos-input').value = player.position || 'CF';
  document.getElementById('player-status-input').value = player.status || '';
  document.getElementById('player-photo-input').value = player.photo_url || '';
  document.getElementById('player-photo-file-input').value = '';

  selectedSecondaryPositions = [];
  if (player.secondary_positions) {
    try { selectedSecondaryPositions = typeof player.secondary_positions === 'string' ? JSON.parse(player.secondary_positions) : player.secondary_positions; }
    catch (e) { selectedSecondaryPositions = typeof player.secondary_positions === 'string' ? player.secondary_positions.split(',') : []; }
  }
  setAppTheme(localStorage.getItem('topbin_theme') || 'purple');
  syncDeviceClass();
  initMobileSwipeNavigation();
  const matchDateInput = document.getElementById('match_date');
  if (matchDateInput && !matchDateInput.value) {
    matchDateInput.value = getTodayIsoDate();
  }
  renderSecondaryPosPills();

  document.getElementById('save-squad-btn').innerText = 'Обновить игрока';
  document.getElementById('cancel-squad-btn').style.display = 'block';

  const card = document.getElementById('card-squad-admin');
  if (card && !card.classList.contains('open')) card.classList.add('open');
}

function resetSquadForm() {
  editingSquadPlayerId = null;
  document.getElementById('player-name-input').value = '';
  document.getElementById('player-number-input').value = '';
  document.getElementById('player-dob-input').value = '';
  document.getElementById('player-status-input').value = '';
  document.getElementById('player-photo-input').value = '';
  document.getElementById('player-photo-file-input').value = '';
  document.getElementById('player-pos-input').value = 'CF';
  selectedSecondaryPositions = [];
  setAppTheme(localStorage.getItem('topbin_theme') || 'purple');
  syncDeviceClass();
  initMobileSwipeNavigation();
  const matchDateInput = document.getElementById('match_date');
  if (matchDateInput && !matchDateInput.value) {
    matchDateInput.value = getTodayIsoDate();
  }
  renderSecondaryPosPills();

  document.getElementById('save-squad-btn').innerText = 'Добавить игрока в состав';
  document.getElementById('cancel-squad-btn').style.display = 'none';
}

function cancelSquadEdit() { resetSquadForm(); }

function renderAdminSquadList() {
  const container = document.getElementById('admin-squad-list');
  if (!container) return;
  if (allSquad.length === 0) {
    container.innerHTML = '<p style="font-size:12px; color:var(--hint);">Состав пуст</p>';
    return;
  }

  let html = '<div style="margin-top:14px; font-weight:800; font-size:13px;">Текущий состав:</div>';
  allSquad.forEach(p => {
    html += `
      <div style="display:flex; justify-content:space-between; align-items:center; padding:9px 0; border-bottom:1px solid var(--border-subtle); font-size:13px;">
        <div>
          <strong>${p.name}</strong> ${p.number ? '(#' + p.number + ')' : ''} — <span style="color:var(--hint);">${p.position}</span>
        </div>
        <div class="action-btns">
          <button class="edit-btn" onclick="editSquadPlayer(${p.id})">✏️</button>
          <button class="delete-btn" onclick="deleteSquadPlayer(${p.id})">🗑️</button>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;
}

async function deleteSquadPlayer(id) {
  if (!isAdmin) return alert('Только админ может удалять игроков.');
  if (!confirm('Удалить игрока из общего состава?')) return;
  const { error } = await _supabase.from('squad').delete().eq('id', id);
  if (error) alert('Ошибка удаления: ' + error.message);
  else loadSquad();
}

function toggleAdminFields() {
  const statusEl = document.getElementById('match_status');
  if (!statusEl) return;
  const status = statusEl.value;
  const isUpcomingRoster = (status === 'upcoming_roster');
  const isUpcomingLineup = (status === 'upcoming_lineup');
  const isUpcoming = isUpcomingRoster || isUpcomingLineup;

  document.getElementById('group-goals').style.display = isUpcoming ? 'none' : 'block';
  document.getElementById('group-mvp').style.display = isUpcoming ? 'none' : 'block';
  document.getElementById('group-roster').style.display = isUpcomingRoster ? 'block' : 'none';
  document.getElementById('group-pitch').style.display = isUpcomingRoster ? 'none' : 'block';

  const scoreLabel = document.getElementById('label-score');
  const scoreInput = document.getElementById('score');

  if (isUpcoming) {
    scoreLabel.innerText = 'Время начала';
    scoreInput.placeholder = 'например, 18:30';
    if (isUpcomingRoster) renderAdminRoster();
    else {
      renderAdminPitch();
      renderAdminBenchList();
    }
  } else {
    scoreLabel.innerText = 'Счет матча';
    scoreInput.placeholder = 'например, 10:5';
    renderAdminPitch();
    renderAdminBenchList();
  }
  populateAbsencePlayerSelect();
  populateBenchPlayerSelect();
}

function renderAdminRoster() {
  const container = document.getElementById('roster-list');
  if (!container) return;
  if (!adminLineup1.roster) adminLineup1.roster = [];

  if (allSquad.length === 0) {
    container.innerHTML = '<div style="color:var(--hint); font-size:12px;">Состав пуст.</div>';
    return;
  }

  container.innerHTML = allSquad.map(p => {
    const isSelected = adminLineup1.roster.includes(p.name);
    const safeName = p.name.replace(/'/g, "\\'");
    return `
      <label style="display:flex; align-items:center; gap:10px; background:var(--card-inner); padding:8px 12px; border-radius:8px; cursor:pointer;">
        <input type="checkbox" style="width:auto; margin:0;" ${isSelected ? 'checked' : ''} onchange="toggleRosterPlayer('${safeName}', this.checked)">
        <span style="font-weight:700; font-size:13.5px;">${p.name}</span>
        <span style="font-size:12px; color:var(--hint);">(${p.position || 'Игрок'})</span>
      </label>
    `;
  }).join('');
}

function toggleRosterPlayer(playerName, isChecked) {
  if (!adminLineup1.roster) adminLineup1.roster = [];
  if (isChecked) {
    if (!adminLineup1.roster.includes(playerName)) adminLineup1.roster.push(playerName);
  } else {
    adminLineup1.roster = adminLineup1.roster.filter(n => n !== playerName);
  }
}

function populateAbsencePlayerSelect() {
  const selectEl = document.getElementById('absence-player-select');
  if (!selectEl) return;
  selectEl.innerHTML = '<option value="">-- Выберите из состава --</option>' +
    allSquad.map(p => `<option value="${escapeAttr(p.name)}">${p.name}</option>`).join('');
}

function renderAdminAbsences() {
  const container = document.getElementById('admin-absences-list');
  if (!container) return;
  if (adminAbsences.length === 0) {
    container.innerHTML = '<div style="font-size:12px; color:var(--hint);">Нет добавленных записей</div>';
    adminLineup1.absencesText = '';
    return;
  }

  container.innerHTML = adminAbsences.map((item, index) => {
    const icon = item.type.includes('Травм') ? '🩹' : '🚫';
    return `
      <div class="absence-item" style="justify-content:space-between;">
        <div><strong>${icon} ${item.player}</strong> (${item.type}) ${item.reason ? '— ' + item.reason : ''}</div>
        <button type="button" class="delete-btn" style="padding:2px 8px; font-size:11px;" onclick="removeAdminAbsence(${index})">✕</button>
      </div>
    `;
  }).join('');

  adminLineup1.absencesText = adminAbsences
    .map(a => `${a.type.includes('Травм') ? '🩹' : '🚫'} ${a.player} (${a.type}${a.reason ? ': ' + a.reason : ''})`)
    .join('\n');
}

function addAbsenceToAdminList() {
  const selectEl = document.getElementById('absence-player-select');
  const customName = document.getElementById('absence-custom-name').value.trim();
  const playerName = customName || (selectEl ? selectEl.value : '');
  const type = document.getElementById('absence-type-select').value;
  const reason = document.getElementById('absence-reason-input').value.trim();

  if (!playerName) return alert('Выберите или укажите имя игрока');

  adminAbsences.push({ player: playerName, type, reason });
  document.getElementById('absence-custom-name').value = '';
  document.getElementById('absence-reason-input').value = '';
  renderAdminAbsences();
}

function removeAdminAbsence(index) {
  adminAbsences.splice(index, 1);
  renderAdminAbsences();
}

function populateBenchPlayerSelect() {
  const selectEl = document.getElementById('bench-player-select');
  if (!selectEl) return;
  selectEl.innerHTML = '<option value="">-- Выберите из состава --</option>' +
    allSquad.map(p => `<option value="${escapeAttr(p.name)}">${p.name}${p.number ? ' (#' + p.number + ')' : ''}</option>`).join('');
}

function renderAdminBenchList() {
  const container = document.getElementById('admin-bench-list');
  const lbl = document.getElementById('admin-bench-label');
  if (lbl) lbl.innerText = `🔄 Скамейка запасных (Команда ${currentAdminTeam})`;
  if (!container) return;

  const lineup = (currentAdminTeam === 1) ? adminLineup1 : adminLineup2;
  if (!lineup.bench) lineup.bench = [];

  if (lineup.bench.length === 0) {
    container.innerHTML = '<div style="font-size:12px; color:var(--hint);">На скамейке никого нет</div>';
    return;
  }

  container.innerHTML = lineup.bench.map((bp, idx) => `
    <div class="absence-item" style="justify-content:space-between;">
      <div><strong style="color:var(--brand-text);">#${bp.num || '•'}</strong> <strong>${bp.name}</strong></div>
      <button type="button" class="delete-btn" style="padding:2px 8px; font-size:11px;" onclick="removeBenchPlayerFromAdmin(${idx})">✕</button>
    </div>
  `).join('');
}

function addBenchPlayerToAdmin() {
  const selectEl = document.getElementById('bench-player-select');
  const customNameEl = document.getElementById('bench-custom-name');
  const customNumEl = document.getElementById('bench-custom-num');

  const customName = customNameEl ? customNameEl.value.trim() : '';
  const selectedName = selectEl ? selectEl.value : '';
  const playerName = customName || selectedName;
  if (!playerName) return alert('Выберите игрока из состава или введите имя');

  const found = findSquadPlayerByName(playerName);
  const customNum = customNumEl ? customNumEl.value.trim() : '';
  const num = customNum || (found && found.number ? found.number : '•');

  const lineup = (currentAdminTeam === 1) ? adminLineup1 : adminLineup2;
  if (!lineup.bench) lineup.bench = [];
  if (lineup.bench.some(bp => isSamePlayerName(bp.name, playerName))) {
    return alert('Этот игрок уже на скамейке запасных');
  }

  lineup.bench.push({ name: playerName, num });
  if (selectEl) selectEl.value = '';
  if (customNameEl) customNameEl.value = '';
  if (customNumEl) customNumEl.value = '';
  renderAdminBenchList();
}

function removeBenchPlayerFromAdmin(idx) {
  const lineup = (currentAdminTeam === 1) ? adminLineup1 : adminLineup2;
  if (!lineup || !Array.isArray(lineup.bench)) return;
  lineup.bench.splice(idx, 1);
  renderAdminBenchList();
}

const FORMATIONS_5V5 = {
  '2-1-2':   [{ x: 50, y: 88 }, { x: 28, y: 69 }, { x: 72, y: 69 }, { x: 50, y: 47 }, { x: 30, y: 22 }, { x: 70, y: 22 }],
  '2-2-1':   [{ x: 50, y: 88 }, { x: 28, y: 70 }, { x: 72, y: 70 }, { x: 28, y: 45 }, { x: 72, y: 45 }, { x: 50, y: 20 }],
  '3-0-2':   [{ x: 50, y: 88 }, { x: 20, y: 68 }, { x: 50, y: 71 }, { x: 80, y: 68 }, { x: 30, y: 24 }, { x: 70, y: 24 }],
  '1-2-2':   [{ x: 50, y: 88 }, { x: 50, y: 70 }, { x: 24, y: 47 }, { x: 76, y: 47 }, { x: 30, y: 22 }, { x: 70, y: 22 }],
  '1-3-1':   [{ x: 50, y: 88 }, { x: 50, y: 71 }, { x: 20, y: 47 }, { x: 50, y: 49 }, { x: 80, y: 47 }, { x: 50, y: 20 }],
  '3-1-1':   [{ x: 50, y: 88 }, { x: 20, y: 70 }, { x: 50, y: 72 }, { x: 80, y: 70 }, { x: 50, y: 46 }, { x: 50, y: 21 }],
  '1-2-1-1': [{ x: 50, y: 88 }, { x: 50, y: 72 }, { x: 22, y: 51 }, { x: 78, y: 51 }, { x: 50, y: 36 }, { x: 50, y: 18 }],
  '2-0-3':   [{ x: 50, y: 88 }, { x: 30, y: 69 }, { x: 70, y: 69 }, { x: 20, y: 25 }, { x: 50, y: 20 }, { x: 80, y: 25 }],
  '1-1-3':   [{ x: 50, y: 88 }, { x: 50, y: 71 }, { x: 50, y: 49 }, { x: 20, y: 24 }, { x: 50, y: 19 }, { x: 80, y: 24 }]
};

function renderAdminFormationPresets() {
  const container = document.getElementById('admin-formation-presets');
  if (!container) return;

  const lineup = normalizeLineupChanges((currentAdminTeam === 1) ? adminLineup1 : adminLineup2);
  const activeKey = currentAdminPhaseIdx > 0
    ? lineup?.changes?.[currentAdminPhaseIdx - 1]?.formation
    : lineup?.formation;

  container.innerHTML = Object.keys(FORMATIONS_5V5).map(key => `
    <button type="button" class="formation-pill-btn ${activeKey === key ? 'active' : ''}" onclick="applyAdminFormationPreset('${key}')">${key}</button>
  `).join('');
}

function applyAdminFormationPreset(formationKey) {
  const coords = FORMATIONS_5V5[formationKey];
  if (!coords) return;

  const lineup = normalizeLineupChanges((currentAdminTeam === 1) ? adminLineup1 : adminLineup2);
  const players = getActiveAdminFormationArray();
  if (!players || players.length === 0) return;

  players.forEach((p, idx) => {
    if (coords[idx]) {
      p.x = coords[idx].x;
      p.y = coords[idx].y;
    }
  });

  if (lineup) {
    if (currentAdminPhaseIdx > 0 && lineup.changes[currentAdminPhaseIdx - 1]) {
      lineup.changes[currentAdminPhaseIdx - 1].formation = formationKey;
    } else {
      lineup.formation = formationKey;
    }
  }

  renderAdminFormationPresets();

  const nodes = document.querySelectorAll('#admin-pitch-players .pitch-player-abs');
  if (nodes.length === players.length) {
    nodes.forEach((node, idx) => {
      node.style.left = players[idx].x + '%';
      node.style.top = players[idx].y + '%';
    });
  } else {
    renderAdminPitch();
  }
}

function getActiveAdminFormationArray() {
  const lineup = normalizeLineupChanges((currentAdminTeam === 1) ? adminLineup1 : adminLineup2);
  if (!lineup) return [];
  if (currentAdminPhaseIdx > 0 && lineup.changes[currentAdminPhaseIdx - 1]) {
    return lineup.changes[currentAdminPhaseIdx - 1].players || [];
  }
  return lineup.startingXI || [];
}

function updateAdminFormationPhaseUI() {
  const lineup = normalizeLineupChanges((currentAdminTeam === 1) ? adminLineup1 : adminLineup2);
  const bar = document.getElementById('admin-phases-bar');
  if (!bar || !lineup) return;

  const changes = lineup.changes || [];
  if (currentAdminPhaseIdx > changes.length) currentAdminPhaseIdx = 0;

  let html = `
    <button type="button" class="admin-phase-pill ${currentAdminPhaseIdx === 0 ? 'active' : ''}" onclick="selectAdminFormationPhase(0)">
      Стартовая
    </button>
  `;

  changes.forEach((_, idx) => {
    const pIdx = idx + 1;
    html += `
      <button type="button" class="admin-phase-pill ${currentAdminPhaseIdx === pIdx ? 'active' : ''}" onclick="selectAdminFormationPhase(${pIdx})">
        ${pIdx} изменение
      </button>
    `;
  });

  html += `
    <button type="button" class="admin-phase-pill add" onclick="addAdminFormationChange()">
      + Добавить изменение
    </button>
  `;

  if (currentAdminPhaseIdx > 0) {
    html += `
      <button type="button" class="delete-btn" style="padding:5px 9px; font-size:12px;" title="Удалить это изменение" onclick="deleteCurrentAdminFormationChange()">🗑️</button>
    `;
  }

  bar.innerHTML = html;
  renderAdminFormationPresets();
}

function selectAdminFormationPhase(phaseIdx) {
  const changed = currentAdminPhaseIdx !== phaseIdx;
  const prev = currentAdminPhaseIdx;
  currentAdminPhaseIdx = phaseIdx;
  updateAdminFormationPhaseUI();
  renderAdminPitch();
  if (changed) {
    playTabAnimation(document.getElementById('admin-pitch-players'), phaseIdx > prev ? 'right' : 'left');
  }
}

function addAdminFormationChange() {
  const lineup = normalizeLineupChanges((currentAdminTeam === 1) ? adminLineup1 : adminLineup2);
  if (!lineup) return;
  const sourcePlayers = getActiveAdminFormationArray();
  const sourceFormation = currentAdminPhaseIdx > 0
    ? lineup.changes[currentAdminPhaseIdx - 1]?.formation
    : lineup.formation;

  lineup.changes.push({
    players: JSON.parse(JSON.stringify(sourcePlayers)),
    formation: sourceFormation || null
  });
  currentAdminPhaseIdx = lineup.changes.length;
  updateAdminFormationPhaseUI();
  renderAdminPitch();
  playTabAnimation(document.getElementById('admin-pitch-players'), 'right');
}

function deleteCurrentAdminFormationChange() {
  if (currentAdminPhaseIdx <= 0) return;
  const lineup = normalizeLineupChanges((currentAdminTeam === 1) ? adminLineup1 : adminLineup2);
  if (!lineup) return;
  lineup.changes.splice(currentAdminPhaseIdx - 1, 1);
  currentAdminPhaseIdx = Math.max(0, currentAdminPhaseIdx - 1);
  updateAdminFormationPhaseUI();
  renderAdminPitch();
}

function selectAdminLineupTeam(teamNum) {
  const changed = currentAdminTeam !== teamNum;
  currentAdminTeam = teamNum;
  currentAdminPhaseIdx = 0;
  document.getElementById('admin-t1-btn')?.classList.toggle('active', teamNum === 1);
  document.getElementById('admin-t2-btn')?.classList.toggle('active', teamNum === 2);
  updateAdminFormationPhaseUI();
  renderAdminPitch();
  renderAdminBenchList();
  if (changed) {
    playTabAnimation(document.getElementById('admin-pitch-players'), teamNum === 2 ? 'right' : 'left');
  }
}

function renderAdminPitch() {
  const pitchContainer = document.getElementById('admin-pitch-players');
  if (!pitchContainer) return;
  pitchContainer.innerHTML = '';
  updateAdminFormationPhaseUI();

  const players = getActiveAdminFormationArray();
  if (!players || players.length === 0) return;

  players.forEach((p, idx) => {
    const el = document.createElement('div');
    el.className = 'pitch-player-abs';
    el.style.left = p.x + '%';
    el.style.top = p.y + '%';

    const foundInSquad = findSquadPlayerByName(p.name);
    const pRating = (p.rating !== undefined && p.rating !== null) ? parseFloat(p.rating) : 6.0;
    const ratingColor = getRatingColor(pRating);

    el.innerHTML = `
      <div class="pitch-node-head">
        <div class="player-avatar-circle ${p.isGk ? 'gk' : ''}">${renderAvatarInner(foundInSquad?.photo_url, p.num || '•')}</div>
      </div>
      <div class="player-rating-badge" style="background-color: ${ratingColor};">${formatMatchRating(pRating)}</div>
      <div class="player-name-label">${p.name}</div>
    `;

    attachAdminPitchPlayerInteractions(el, idx);
    pitchContainer.appendChild(el);
  });
}

function attachAdminPitchPlayerInteractions(el, playerIndex) {
  if (!isAdmin) return;

  let startX = 0;
  let startY = 0;
  let hasDragged = false;
  let isPointerDown = false;
  let activePointerId = null;

  const cancelLongPress = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      longPressTimer = null;
    }
  };

  el.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    isPointerDown = true;
    hasDragged = false;
    isLongPress = false;
    activePointerId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    try { el.setPointerCapture(e.pointerId); } catch (err) {}

    longPressTimer = setTimeout(() => {
      if (!hasDragged && isPointerDown) {
        isLongPress = true;
        isPointerDown = false;
        if (tg.HapticFeedback) tg.HapticFeedback.impactOccurred('heavy');
        openAdminPlayerSelectModal(playerIndex);
      }
    }, 650);
  });

  el.addEventListener('pointermove', (e) => {
    if (!isPointerDown || e.pointerId !== activePointerId) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (!hasDragged && Math.hypot(dx, dy) > 6) {
      hasDragged = true;
      cancelLongPress();
      el.classList.add('dragging');
    }

    if (hasDragged) {
      const pitch = document.getElementById('admin-pitch');
      if (!pitch) return;
      const rect = pitch.getBoundingClientRect();
      const xPct = Math.max(10, Math.min(90, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
      const yPct = Math.max(10, Math.min(90, Math.round(((e.clientY - rect.top) / rect.height) * 100)));

      el.style.left = xPct + '%';
      el.style.top = yPct + '%';

      const players = getActiveAdminFormationArray();
      if (players && players[playerIndex]) {
        players[playerIndex].x = xPct;
        players[playerIndex].y = yPct;
      }
    }
  });

  const endInteraction = (e) => {
    if (activePointerId !== null && e.pointerId !== activePointerId) return;
    cancelLongPress();
    el.classList.remove('dragging');
    try { el.releasePointerCapture(e.pointerId); } catch (err) {}

    const shouldOpenStats = isPointerDown && !hasDragged && !isLongPress;
    isPointerDown = false;
    activePointerId = null;

    if (shouldOpenStats) {
      openAdminPlayerStatsModal(playerIndex);
    }
  };

  el.addEventListener('pointerup', endInteraction);
  el.addEventListener('pointercancel', endInteraction);
}

function openAdminPlayerStatsModal(playerIndex) {
  editingPitchPlayerIndex = playerIndex;
  const players = getActiveAdminFormationArray();
  if (!players || !players[playerIndex]) return;

  const p = players[playerIndex];
  document.getElementById('stat-modal-title').innerText = `Действия: ${p.name}`;

  const s = p.stats || {};
  document.getElementById('stat-goals').value = s.goals || 0;
  document.getElementById('stat-assists').value = s.assists || 0;
  document.getElementById('stat-saves').value = s.saves || 0;
  document.getElementById('stat-defsaves').value = s.defsaves || s.tackles || 0;
  document.getElementById('stat-misses').value = s.misses || 0;
  document.getElementById('stat-bringing').value = s.bringing || s.badPasses || 0;
  document.getElementById('stat-fk-fouls').value = s.fkFouls || 0;
  document.getElementById('stat-pen-fouls').value = s.penFouls || 0;
  document.getElementById('stat-conceded').value = s.conceded || 0;

  liveUpdateStatRating();
  const modal = document.getElementById('admin-player-stats-modal');
  modal.style.zIndex = ++modalZCounter;
  modal.classList.add('active');
  syncBodyModalLock();
}

function closeAdminPlayerStatsModal() {
  document.getElementById('admin-player-stats-modal').classList.remove('active');
  syncBodyModalLock();
}

function openPlayerSelectFromStatsModal() {
  closeAdminPlayerStatsModal();
  openAdminPlayerSelectModal(editingPitchPlayerIndex);
}

function computeRatingFromInputs() {
  const goals = parseFloat(document.getElementById('stat-goals').value) || 0;
  const assists = parseFloat(document.getElementById('stat-assists').value) || 0;
  const saves = parseFloat(document.getElementById('stat-saves').value) || 0;
  const defsaves = parseFloat(document.getElementById('stat-defsaves').value) || 0;
  const misses = parseFloat(document.getElementById('stat-misses').value) || 0;
  const bringing = parseFloat(document.getElementById('stat-bringing').value) || 0;
  const fkFouls = parseFloat(document.getElementById('stat-fk-fouls').value) || 0;
  const penFouls = parseFloat(document.getElementById('stat-pen-fouls').value) || 0;
  const conceded = parseFloat(document.getElementById('stat-conceded').value) || 0;

  let rating = 6.0
    + (goals * 0.5)
    + (assists * 0.3)
    + (saves * 0.3)
    + (defsaves * 0.2)
    - (misses * 0.3)
    - (bringing * 0.5)
    - (fkFouls * 0.2)
    - (penFouls * 0.4)
    - (conceded * 0.4);

  if (rating > 10.0) rating = 10.0;
  if (rating < 2.0) rating = 2.0;
  rating = Math.round(rating * 10) / 10;

  return {
    rating,
    stats: { goals, assists, saves, defsaves, misses, bringing, fkFouls, penFouls, conceded }
  };
}

function liveUpdateStatRating() {
  const res = computeRatingFromInputs();
  const prev = document.getElementById('stat-rating-preview');
  if (prev) {
    prev.innerText = formatMatchRating(res.rating);
    prev.style.background = getRatingColor(res.rating);
  }
}

function getPlayerRatingKey(name) {
  return cleanGoalName(name).toLowerCase();
}

function savePlayerRatingToMatchMap(lineup, playerObj) {
  if (!lineup || !playerObj || !playerObj.name) return;
  if (!lineup.playerRatings || typeof lineup.playerRatings !== 'object') {
    lineup.playerRatings = {};
  }
  const key = getPlayerRatingKey(playerObj.name);
  if (!key) return;
  lineup.playerRatings[key] = {
    rating: (playerObj.rating !== undefined && playerObj.rating !== null) ? parseFloat(playerObj.rating) : 6.0,
    stats: playerObj.stats ? JSON.parse(JSON.stringify(playerObj.stats)) : {}
  };
}

function getAllFormationListsForLineup(lineup) {
  if (!lineup) return [];
  normalizeLineupChanges(lineup);
  const lists = [lineup.startingXI];
  (lineup.changes || []).forEach(ch => {
    if (ch && Array.isArray(ch.players)) lists.push(ch.players);
  });
  return lists;
}

function findPlayerMatchRatingAndStats(lineup, playerName) {
  if (!lineup || !playerName) return null;

  // 1. Ищем среди всех расстановок матча (startingXI и все changes)
  const lists = getAllFormationListsForLineup(lineup);
  for (const list of lists) {
    if (!Array.isArray(list)) continue;
    const found = list.find(p => p && isSamePlayerName(p.name, playerName));
    if (found) {
      return {
        rating: (found.rating !== undefined && found.rating !== null) ? parseFloat(found.rating) : 6.0,
        stats: found.stats ? JSON.parse(JSON.stringify(found.stats)) : {}
      };
    }
  }

  // 2. Ищем в карте рейтингов матча (если игрока временно убрали с позиции при перестановке)
  if (lineup.playerRatings && typeof lineup.playerRatings === 'object') {
    const key = getPlayerRatingKey(playerName);
    if (lineup.playerRatings[key]) {
      const rec = lineup.playerRatings[key];
      return {
        rating: (rec.rating !== undefined && rec.rating !== null) ? parseFloat(rec.rating) : 6.0,
        stats: rec.stats ? JSON.parse(JSON.stringify(rec.stats)) : {}
      };
    }
    for (const [k, rec] of Object.entries(lineup.playerRatings)) {
      if (isSamePlayerName(k, playerName)) {
        return {
          rating: (rec.rating !== undefined && rec.rating !== null) ? parseFloat(rec.rating) : 6.0,
          stats: rec.stats ? JSON.parse(JSON.stringify(rec.stats)) : {}
        };
      }
    }
  }

  return null;
}

function syncPlayerRatingAcrossFormations(lineup, playerName, rating, stats) {
  if (!lineup || !playerName) return;
  savePlayerRatingToMatchMap(lineup, { name: playerName, rating, stats });

  getAllFormationListsForLineup(lineup).forEach(list => {
    if (!Array.isArray(list)) return;
    list.forEach(p => {
      if (p && isSamePlayerName(p.name, playerName)) {
        p.rating = rating;
        p.stats = stats ? JSON.parse(JSON.stringify(stats)) : {};
      }
    });
  });
}

function calculateAndSavePlayerRating() {
  const res = computeRatingFromInputs();
  const lineup = (currentAdminTeam === 1) ? adminLineup1 : adminLineup2;
  const players = getActiveAdminFormationArray();
  if (editingPitchPlayerIndex !== null && players && players[editingPitchPlayerIndex]) {
    const playerObj = players[editingPitchPlayerIndex];
    playerObj.rating = res.rating;
    playerObj.stats = res.stats;
    syncPlayerRatingAcrossFormations(lineup, playerObj.name, res.rating, res.stats);
  }
  renderAdminPitch();
  closeAdminPlayerStatsModal();
}

function openAdminPlayerSelectModal(playerIndex) {
  selectedPitchPlayerIndex = playerIndex;
  const container = document.getElementById('admin-player-select-list');
  container.innerHTML = '';

  if (allSquad.length === 0) {
    container.innerHTML = '<div class="sofa-empty-inline">В общем составе нет игроков</div>';
  } else {
    allSquad.forEach(p => {
      const item = document.createElement('div');
      item.className = 'player-row-card clickable-card';
      item.innerHTML = `
        <div class="player-left">
          <div class="player-avatar">${renderAvatarInner(p.photo_url, p.number || '•')}</div>
          <div>
            <div class="player-info-name">${p.name}</div>
            <div class="player-info-meta">${p.position || ''}</div>
          </div>
        </div>
      `;
      item.onclick = () => {
        assignSquadPlayerToPitch(p);
        closeAdminPlayerSelectModal();
      };
      container.appendChild(item);
    });
  }

  const modal = document.getElementById('admin-player-select-modal');
  modal.style.zIndex = ++modalZCounter;
  modal.classList.add('active');
  syncBodyModalLock();
}

function closeAdminPlayerSelectModal() {
  document.getElementById('admin-player-select-modal').classList.remove('active');
  selectedPitchPlayerIndex = null;
  syncBodyModalLock();
}

function assignSquadPlayerToPitch(squadPlayer) {
  if (selectedPitchPlayerIndex === null) return;
  const lineup = (currentAdminTeam === 1) ? adminLineup1 : adminLineup2;
  const players = getActiveAdminFormationArray();
  if (players && players[selectedPitchPlayerIndex]) {
    const slot = players[selectedPitchPlayerIndex];

    // Сохраняем рейтинг и действия уходящего с позиции игрока в карту матча (чтобы не пропали при перестановке)
    savePlayerRatingToMatchMap(lineup, slot);

    // Ищем существующий рейтинг и действия нового игрока в этом матче
    const existing = findPlayerMatchRatingAndStats(lineup, squadPlayer.name);

    slot.name = squadPlayer.name;
    slot.num = squadPlayer.number || '•';
    slot.rating = existing ? existing.rating : 6.0;
    slot.stats = existing ? existing.stats : {};

    savePlayerRatingToMatchMap(lineup, slot);
    renderAdminPitch();
  }
}

function populateSquadDatalist() {
  const dl = document.getElementById('squad-names-datalist');
  if (!dl) return;
  dl.innerHTML = allSquad.map(p => `<option value="${escapeAttr(p.name)}"></option>`).join('');
}

function renderAdminGoalsBuilder() {
  const container = document.getElementById('goals-builder-container');
  if (!container) return;
  container.innerHTML = '';

  if (adminGoals.length === 0) {
    container.innerHTML = '<div style="font-size:12px; color:var(--hint); margin-bottom:6px;">Голы не добавлены</div>';
    return;
  }

  let c1 = 0, c2 = 0;
  adminGoals.forEach((g, idx) => {
    if (parseInt(g.team, 10) === 1) c1++;
    else c2++;
    const currentScore = `${c1}:${c2}`;

    const row = document.createElement('div');
    row.className = 'goal-builder-row';
    row.innerHTML = `
      <select onchange="updateGoalBuilderTeam(${idx}, this.value)">
        <option value="1" ${parseInt(g.team, 10) === 1 ? 'selected' : ''}>Команда 1</option>
        <option value="2" ${parseInt(g.team, 10) === 2 ? 'selected' : ''}>Команда 2</option>
      </select>
      <input type="text" list="squad-names-datalist" value="${escapeAttr(g.author || '')}" placeholder="Автор гола" onchange="updateGoalBuilderAuthor(${idx}, this.value)">
      <input type="text" list="squad-names-datalist" value="${escapeAttr(g.assist || '')}" placeholder="Ассистент" onchange="updateGoalBuilderAssist(${idx}, this.value)">
      <span style="font-size:12px; font-weight:800; color:var(--brand-text); min-width:36px; text-align:center;">${currentScore}</span>
      <button type="button" class="delete-btn" onclick="removeGoalFromBuilder(${idx})">✕</button>
    `;
    container.appendChild(row);
  });
}

function addGoalToBuilder() {
  adminGoals.push({ team: 1, author: '', assist: '' });
  renderAdminGoalsBuilder();
}
function updateGoalBuilderTeam(idx, val) { adminGoals[idx].team = parseInt(val, 10); renderAdminGoalsBuilder(); }
function updateGoalBuilderAuthor(idx, val) { adminGoals[idx].author = val; }
function updateGoalBuilderAssist(idx, val) { adminGoals[idx].assist = val; }
function removeGoalFromBuilder(idx) { adminGoals.splice(idx, 1); renderAdminGoalsBuilder(); }

function extractMatchGoalsAndAssistsMap(matchObj) {
  const result = {};
  if (!matchObj || matchObj.status !== 'finished') return result;

  const ensureEntry = (playerId) => {
    const k = String(playerId);
    if (!result[k]) result[k] = { timelineGoals: 0, timelineAssists: 0, statsGoals: 0, statsAssists: 0 };
    return result[k];
  };

  // 1. Из хронологии голов (goals_data)
  if (matchObj.goals_data) {
    try {
      const gList = typeof matchObj.goals_data === 'string' ? JSON.parse(matchObj.goals_data) : matchObj.goals_data;
      if (Array.isArray(gList)) {
        gList.forEach(g => {
          if (g.author) {
            const p = findSquadPlayerByName(g.author);
            if (p) ensureEntry(p.id).timelineGoals += 1;
          }
          if (g.assist) {
            const p = findSquadPlayerByName(g.assist);
            if (p) ensureEntry(p.id).timelineAssists += 1;
          }
        });
      }
    } catch (e) {}
  }

  // 2. Из действий игроков на поле (lineup1 / lineup2 -> startingXI, changes, playerRatings)
  [matchObj.lineup1, matchObj.lineup2].forEach(rawL => {
    if (!rawL) return;
    try {
      const parsed = typeof rawL === 'string' ? JSON.parse(rawL) : rawL;
      const lists = getAllFormationListsForLineup(parsed);
      lists.forEach(list => {
        if (!Array.isArray(list)) return;
        list.forEach(lp => {
          if (!lp || !lp.name || !lp.stats) return;
          const p = findSquadPlayerByName(lp.name);
          if (!p) return;
          const entry = ensureEntry(p.id);
          entry.statsGoals = Math.max(entry.statsGoals, Number(lp.stats.goals || 0));
          entry.statsAssists = Math.max(entry.statsAssists, Number(lp.stats.assists || 0));
        });
      });
    } catch (e) {}
  });

  const finalMap = {};
  Object.entries(result).forEach(([pid, vals]) => {
    const goals = Math.max(vals.timelineGoals, vals.statsGoals);
    const assists = Math.max(vals.timelineAssists, vals.statsAssists);
    if (goals > 0 || assists > 0) {
      finalMap[pid] = { goals, assists };
    }
  });
  return finalMap;
}

async function applyMatchGoalsAssistsDeltaToSquad(prevMatchObj, nextMatchObj, seasonName) {
  const oldMap = prevMatchObj ? extractMatchGoalsAndAssistsMap(prevMatchObj) : {};
  const newMap = nextMatchObj ? extractMatchGoalsAndAssistsMap(nextMatchObj) : {};

  const affectedIds = new Set([...Object.keys(oldMap), ...Object.keys(newMap)]);
  if (affectedIds.size === 0) return;

  const targetSeason = seasonName || getActiveSeasonName();

  for (const pid of affectedIds) {
    const oldVals = oldMap[pid] || { goals: 0, assists: 0 };
    const newVals = newMap[pid] || { goals: 0, assists: 0 };
    const deltaG = newVals.goals - oldVals.goals;
    const deltaA = newVals.assists - oldVals.assists;
    if (deltaG === 0 && deltaA === 0) continue;

    const player = allSquad.find(p => String(p.id) === String(pid));
    if (!player) continue;

    let careerArr = [];
    if (player.career) {
      try {
        careerArr = typeof player.career === 'string' ? JSON.parse(player.career) : player.career;
      } catch (e) { careerArr = []; }
    }
    if (!Array.isArray(careerArr)) careerArr = [];

    let seasonEntry = careerArr.find(c => String(c.season) === String(targetSeason));
    if (!seasonEntry) {
      seasonEntry = {
        season: targetSeason,
        team: 'ФК Яйц',
        mp: (!prevMatchObj && nextMatchObj) ? 1 : 0,
        gls: 0,
        ast: 0,
        sv: 0,
        asr: '6.0'
      };
      careerArr.push(seasonEntry);
    }

    seasonEntry.gls = Math.max(0, (parseInt(seasonEntry.gls || 0, 10) || 0) + deltaG);
    seasonEntry.ast = Math.max(0, (parseInt(seasonEntry.ast || 0, 10) || 0) + deltaA);

    await _supabase.from('squad').update({ career: JSON.stringify(careerArr) }).eq('id', player.id);
  }
}

async function saveMatch() {
  if (!isAdmin) return alert('Только админ может сохранять матчи.');

  const status = document.getElementById('match_status').value;
  const team1 = document.getElementById('team1').value.trim();
  const team2 = document.getElementById('team2').value.trim();
  const score = document.getElementById('score').value.trim();
  const rawDate = document.getElementById('match_date').value.trim();
  const match_date = rawDate ? formatIsoDateToRu(rawDate) : formatIsoDateToRu(getTodayIsoDate());
  const best_player = document.getElementById('best_player').value.trim();

  if (!team1 || !team2) return alert('Заполните названия команд');

  const prevMatch = editingMatchId ? allMatches.find(m => String(m.id) === String(editingMatchId)) : null;
  const matchSeason = prevMatch?.season || getActiveSeasonName();

  const payload = {
    status,
    team1,
    team2,
    score,
    match_date,
    season: matchSeason,
    goals_data: JSON.stringify(adminGoals),
    best_player,
    lineup1: JSON.stringify(adminLineup1),
    lineup2: JSON.stringify(adminLineup2)
  };

  let error = null;
  if (editingMatchId) {
    const res = await _supabase.from('matches').update(payload).eq('id', editingMatchId);
    error = res.error;
  } else {
    const res = await _supabase.from('matches').insert([payload]);
    error = res.error;
  }

  if (error) alert('Ошибка сохранения матча: ' + error.message);
  else {
    await applyMatchGoalsAssistsDeltaToSquad(prevMatch, payload, matchSeason);
    resetMatchForm();
    await loadSquad();
    await loadMatches();
  }
}

function editMatch(id) {
  const match = allMatches.find(m => String(m.id) === String(id));
  if (!match) return;

  editingMatchId = match.id;
  document.getElementById('match_status').value = match.status || 'finished';
  document.getElementById('team1').value = match.team1 || '';
  document.getElementById('team2').value = match.team2 || '';
  document.getElementById('score').value = match.score || '';
  document.getElementById('match_date').value = parseMatchDateToIso(match.match_date);
  populateMvpSelect(match.best_player || '');

  adminGoals = [];
  if (match.goals_data) {
    try { adminGoals = typeof match.goals_data === 'string' ? JSON.parse(match.goals_data) : match.goals_data; }
    catch (e) { adminGoals = []; }
  }
  renderAdminGoalsBuilder();

  adminLineup1 = getDefaultLineup(match.team1 || 'Команда 1');
  if (match.lineup1) {
    try { adminLineup1 = typeof match.lineup1 === 'string' ? JSON.parse(match.lineup1) : match.lineup1; } catch (e) {}
  }

  adminLineup2 = getDefaultLineup(match.team2 || 'Команда 2');
  if (match.lineup2) {
    try { adminLineup2 = typeof match.lineup2 === 'string' ? JSON.parse(match.lineup2) : match.lineup2; } catch (e) {}
  }

  currentAdminTeam = 1;
  currentAdminPhaseIdx = 0;
  document.getElementById('admin-t1-btn')?.classList.add('active');
  document.getElementById('admin-t2-btn')?.classList.remove('active');
  updateAdminFormationPhaseUI();

  adminAbsences = [];
  if (adminLineup1 && adminLineup1.absencesText) {
    adminLineup1.absencesText.split('\n').map(s => s.trim()).filter(Boolean).forEach(line => {
      const isInjury = line.includes('🩹') || /травм/i.test(line);
      const cleaned = line.replace(/^[🩹🚫\s]+/, '');
      const matchParts = cleaned.match(/^(.+?)\s*\(([^:)]+)(?::\s*(.+))?\)$/);
      if (matchParts) {
        adminAbsences.push({
          player: matchParts[1].trim(),
          type: matchParts[2].trim(),
          reason: (matchParts[3] || '').trim()
        });
      } else {
        adminAbsences.push({
          player: cleaned,
          type: isInjury ? 'Травмирован' : 'Пропускающий',
          reason: ''
        });
      }
    });
  }
  renderAdminAbsences();
  toggleAdminFields();

  document.getElementById('form-title').innerText = '✏️ Редактировать матч';
  document.getElementById('save-btn').innerText = 'Обновить матч';
  document.getElementById('cancel-btn').style.display = 'block';

  const card = document.getElementById('card-match-form');
  if (card && !card.classList.contains('open')) card.classList.add('open');
}

function cancelEdit() { resetMatchForm(); }

function resetMatchForm() {
  editingMatchId = null;
  document.getElementById('match_status').value = 'finished';
  document.getElementById('team1').value = '';
  document.getElementById('team2').value = '';
  document.getElementById('score').value = '';
  document.getElementById('match_date').value = getTodayIsoDate();
  populateMvpSelect('');

  adminGoals = [];
  adminLineup1 = getDefaultLineup('Команда 1');
  adminLineup2 = getDefaultLineup('Команда 2');
  adminAbsences = [];
  currentAdminTeam = 1;
  currentAdminPhaseIdx = 0;
  document.getElementById('admin-t1-btn')?.classList.add('active');
  document.getElementById('admin-t2-btn')?.classList.remove('active');
  updateAdminFormationPhaseUI();

  renderAdminGoalsBuilder();
  renderAdminAbsences();
  toggleAdminFields();

  document.getElementById('form-title').innerText = '➕ Добавить / Редактировать матч';
  document.getElementById('save-btn').innerText = 'Сохранить матч';
  document.getElementById('cancel-btn').style.display = 'none';
}

function renderAdminMatchesList() {
  const container = document.getElementById('admin-matches-list');
  if (!container) return;

  if (allMatches.length === 0) {
    container.innerHTML = '<p style="font-size:12px; color:var(--hint);">Список матчей пуст</p>';
    return;
  }

  container.innerHTML = allMatches.map(m => `
    <div class="admin-match-item">
      <div>
        <strong>${m.team1 || 'Ком1'} vs ${m.team2 || 'Ком2'}</strong>
        <div style="font-size:11.5px; color:var(--hint);">${m.match_date || ''} • ${m.score || ''}</div>
      </div>
      <div class="action-btns">
        <button class="edit-btn" onclick="editMatch(${m.id})">✏️</button>
        <button class="delete-btn" onclick="deleteMatch(${m.id})">🗑️</button>
      </div>
    </div>
  `).join('');
}

async function deleteMatch(id) {
  if (!isAdmin) return alert('Только админ может удалять матчи.');
  if (!confirm('Вы уверены, что хотите удалить этот матч?')) return;

  const prevMatch = allMatches.find(m => String(m.id) === String(id));
  const { error } = await _supabase.from('matches').delete().eq('id', id);
  if (error) alert('Ошибка удаления: ' + error.message);
  else {
    if (prevMatch) {
      const matchSeason = prevMatch.season || ((prevMatch.match_date || '').match(/\d{4}/)?.[0]) || getActiveSeasonName();
      await applyMatchGoalsAssistsDeltaToSquad(prevMatch, null, matchSeason);
      await loadSquad();
    }
    await loadMatches();
  }
}

/* РЕДАКТИРОВАНИЕ ПРОФИЛЯ И СЕЗОНОВ КАРЬЕРЫ */
function openPlayerEditModal() {
  if (!currentPlayerViewing) return;
  document.getElementById('edit-profile-id').value = currentPlayerViewing.id;
  document.getElementById('edit-profile-number').value = currentPlayerViewing.number || '';
  document.getElementById('edit-profile-dob').value = currentPlayerViewing.dob || '';
  document.getElementById('edit-profile-photo').value = currentPlayerViewing.photo_url || '';
  document.getElementById('edit-profile-nat').value = currentPlayerViewing.nationality || '🇷🇺 RUS';
  document.getElementById('edit-profile-height').value = currentPlayerViewing.height || '180 cm';
  document.getElementById('edit-profile-foot').value = currentPlayerViewing.foot || 'Правая';

  const modal = document.getElementById('player-details-edit-modal');
  modal.style.zIndex = ++modalZCounter;
  modal.classList.add('active');
  syncBodyModalLock();
}

function closePlayerEditModal() {
  document.getElementById('player-details-edit-modal').classList.remove('active');
  syncBodyModalLock();
}

async function savePlayerProfileDetails() {
  const pid = document.getElementById('edit-profile-id').value;
  const number = document.getElementById('edit-profile-number').value.trim();
  const dob = document.getElementById('edit-profile-dob').value;
  const urlPhoto = document.getElementById('edit-profile-photo').value.trim();
  const nationality = document.getElementById('edit-profile-nat').value.trim();
  const height = document.getElementById('edit-profile-height').value.trim();
  const foot = document.getElementById('edit-profile-foot').value.trim();

  fileToDataUrl('edit-profile-photo-file', async (fileUrl) => {
    const photo_url = fileUrl || urlPhoto;
    const payload = { number, dob, photo_url, nationality, height, foot };

    const { error } = await _supabase.from('squad').update(payload).eq('id', pid);
    if (error) {
      alert('Ошибка обновления профиля: ' + error.message);
    } else {
      closePlayerEditModal();
      await loadSquad();
      const updated = allSquad.find(p => String(p.id) === String(pid));
      if (updated) openPlayerProfile(updated);
    }
  });
}

function openCareerEditModal(seasonData = null) {
  const defaultSeason = getActiveSeasonName();
  if (seasonData) {
    document.getElementById('edit-career-season').value = seasonData.season || defaultSeason;
    document.getElementById('edit-career-mp').value = seasonData.mp || 0;
    document.getElementById('edit-career-gls').value = seasonData.gls || 0;
    document.getElementById('edit-career-ast').value = seasonData.ast || 0;
    document.getElementById('edit-career-saves').value = seasonData.sv || 0;
    document.getElementById('edit-career-asr').value = seasonData.asr || '6.0';
  } else {
    document.getElementById('edit-career-season').value = defaultSeason;
    document.getElementById('edit-career-mp').value = 0;
    document.getElementById('edit-career-gls').value = 0;
    document.getElementById('edit-career-ast').value = 0;
    document.getElementById('edit-career-saves').value = 0;
    document.getElementById('edit-career-asr').value = '6.0';
  }
  const modal = document.getElementById('career-edit-modal');
  modal.style.zIndex = ++modalZCounter;
  modal.classList.add('active');
  syncBodyModalLock();
}

function closeCareerEditModal() {
  document.getElementById('career-edit-modal').classList.remove('active');
  syncBodyModalLock();
}

async function saveCareerStats() {
  if (!currentPlayerViewing) return;
  const season = document.getElementById('edit-career-season').value.trim() || getActiveSeasonName();
  const mp = parseInt(document.getElementById('edit-career-mp').value, 10) || 0;
  const gls = parseInt(document.getElementById('edit-career-gls').value, 10) || 0;
  const ast = parseInt(document.getElementById('edit-career-ast').value, 10) || 0;
  const sv = parseInt(document.getElementById('edit-career-saves').value, 10) || 0;
  const asr = document.getElementById('edit-career-asr').value.trim() || '6.0';

  let careerArr = [];
  if (currentPlayerViewing.career) {
    try { careerArr = typeof currentPlayerViewing.career === 'string' ? JSON.parse(currentPlayerViewing.career) : currentPlayerViewing.career; } catch (e) {}
  }
  if (!Array.isArray(careerArr)) careerArr = [];

  const existingIndex = careerArr.findIndex(c => c.season === season);
  const seasonObj = { season, team: 'ФК Яйц', mp, gls, ast, sv, asr };

  if (existingIndex >= 0) careerArr[existingIndex] = seasonObj;
  else careerArr.push(seasonObj);

  const { error } = await _supabase.from('squad').update({ career: JSON.stringify(careerArr) }).eq('id', currentPlayerViewing.id);
  if (error) alert('Ошибка сохранения карьеры: ' + error.message);
  else {
    closeCareerEditModal();
    await loadSquad();
    const updated = allSquad.find(p => String(p.id) === String(currentPlayerViewing.id));
    if (updated) openPlayerProfile(updated);
  }
}

async function deleteCareerSeason() {
  if (!currentPlayerViewing) return;
  const season = document.getElementById('edit-career-season').value.trim();
  let careerArr = [];
  if (currentPlayerViewing.career) {
    try { careerArr = typeof currentPlayerViewing.career === 'string' ? JSON.parse(currentPlayerViewing.career) : currentPlayerViewing.career; } catch (e) {}
  }
  careerArr = careerArr.filter(c => c.season !== season);

  const { error } = await _supabase.from('squad').update({ career: JSON.stringify(careerArr) }).eq('id', currentPlayerViewing.id);
  if (error) alert('Ошибка удаления сезона: ' + error.message);
  else {
    closeCareerEditModal();
    await loadSquad();
    const updated = allSquad.find(p => String(p.id) === String(currentPlayerViewing.id));
    if (updated) openPlayerProfile(updated);
  }
}

async function resetCareerStats() {
  if (!currentPlayerViewing) return;
  const { error } = await _supabase.from('squad').update({ career: JSON.stringify([]) }).eq('id', currentPlayerViewing.id);
  if (error) alert('Ошибка сброса: ' + error.message);
  else {
    closeCareerEditModal();
    await loadSquad();
    const updated = allSquad.find(p => String(p.id) === String(currentPlayerViewing.id));
    if (updated) openPlayerProfile(updated);
  }
}

/* ==========================================================================
   МЕДИА ИГРОКА
   ========================================================================== */
function formatDate(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (isNaN(date.getTime())) return isoString;
  const day = date.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const time = date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  return `${day}, ${time}`;
}

async function loadMediaPosts(playerId) {
  const idToLoad = playerId || currentPlayerId || currentPlayerViewing?.id;
  if (!idToLoad) return;

  try {
    const { data, error } = await supabaseClient
      .from(MEDIA_TABLE)
      .select('*')
      .eq('player_id', String(idToLoad))
      .order('created_at', { ascending: false });

    if (error) throw error;
    mediaPosts = data || [];
    renderMediaFeed();
  } catch (err) {
    console.error('Ошибка загрузки медиа:', err.message);
  }
}

function handleFileSelect(event) {
  const file = event.target.files[0];
  const fileNameElem = document.getElementById('media-file-name');

  if (!file) {
    selectedMediaBase64 = null;
    if (fileNameElem) fileNameElem.innerText = 'Файл не выбран';
    return;
  }

  if (fileNameElem) fileNameElem.innerText = file.name;
  selectedMediaType = file.type.startsWith('video') ? 'video' : 'image';

  const reader = new FileReader();
  reader.onload = function(e) { selectedMediaBase64 = e.target.result; };
  reader.readAsDataURL(file);
}

function renderMediaFeed() {
  const container = document.getElementById('media-feed');
  const adminPanel = document.getElementById('media-admin-form');
  if (!container) return;

  const isTempPlayer = String(currentPlayerId || '').startsWith('temp_');
  if (adminPanel) adminPanel.style.display = (isAdmin && !isTempPlayer) ? 'flex' : 'none';

  if (mediaPosts.length === 0) {
    container.innerHTML = '<div class="empty-card-placeholder">Посты отсутствуют</div>';
    return;
  }

  container.innerHTML = mediaPosts.map(post => {
    let mediaTag = '';
    if (post.src) {
      const isVideo = post.type === 'video';
      mediaTag = isVideo
        ? `<video src="${post.src}" class="media-asset" controls playsinline></video>`
        : `<img src="${post.src}" class="media-asset" alt="media" onclick="window.openLightbox(this.src, false)" style="cursor:pointer;">`;
    }

    const adminButtons = isAdmin ? `
      <div class="media-admin-actions">
        <button class="btn-sm-edit" onclick="editMediaPost(${post.id})">Изм.</button>
        <button class="btn-sm-delete" onclick="deleteMediaPost(${post.id})">Уд.</button>
      </div>
    ` : '<div></div>';

    return `
      <div class="media-card">
        ${mediaTag}
        ${post.caption ? `<div class="media-caption">${post.caption}</div>` : ''}
        <div class="media-footer">
          ${adminButtons}
          <span class="media-date">${formatDate(post.created_at)}</span>
        </div>
      </div>
    `;
  }).join('');
}

async function saveMediaPost() {
  if (!currentPlayerId) return alert('Не удалось определить игрока!');

  const captionInput = document.getElementById('media-caption-input');
  const caption = captionInput ? captionInput.value.trim() : '';
  if (!caption && !selectedMediaBase64) return alert('Напишите текст или выберите файл!');

  if (editingPostId) {
    const updateData = { caption: caption || null };
    if (selectedMediaBase64) {
      updateData.src = selectedMediaBase64;
      updateData.type = selectedMediaType;
    }
    const { error } = await supabaseClient.from(MEDIA_TABLE).update(updateData).eq('id', editingPostId);
    if (error) return alert('Ошибка при обновлении: ' + error.message);

    editingPostId = null;
    const btn = document.getElementById('media-save-btn');
    if (btn) btn.innerText = 'Опубликовать';
  } else {
    const newPost = {
      player_id: String(currentPlayerId),
      type: selectedMediaBase64 ? selectedMediaType : 'text',
      src: selectedMediaBase64 || null,
      caption: caption || null
    };
    const { error } = await supabaseClient.from(MEDIA_TABLE).insert([newPost]);
    if (error) return alert('Ошибка публикации: ' + error.message);
  }

  selectedMediaBase64 = null;
  const fileInput = document.getElementById('media-file-input');
  if (fileInput) fileInput.value = '';
  const fileName = document.getElementById('media-file-name');
  if (fileName) fileName.innerText = 'Файл не выбран';
  if (captionInput) captionInput.value = '';

  await loadMediaPosts(currentPlayerId);
}

function editMediaPost(id) {
  const post = mediaPosts.find(p => String(p.id) === String(id));
  if (!post) return;
  editingPostId = post.id;
  const captionInput = document.getElementById('media-caption-input');
  if (captionInput) captionInput.value = post.caption || '';
  const fileName = document.getElementById('media-file-name');
  if (fileName) fileName.innerText = 'Заменить медиа (необязательно)';
  const btn = document.getElementById('media-save-btn');
  if (btn) btn.innerText = 'Сохранить изменения';
}

async function deleteMediaPost(id) {
  if (!confirm('Удалить эту публикацию?')) return;
  const { error } = await supabaseClient.from(MEDIA_TABLE).delete().eq('id', id);
  if (error) alert('Ошибка при удалении: ' + error.message);
  else await loadMediaPosts(currentPlayerId);
}

/* ==========================================================================
   НОВОСТИ И АНАЛИТИЧЕСКИЕ ОТЧЕТЫ
   ========================================================================== */
function formatSupabaseDate(dateString) {
  if (!dateString) return '';
  const d = new Date(dateString);
  if (isNaN(d.getTime())) return dateString;
  return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}, ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

window.newsPosts = [];

window.fetchNewsPosts = async function() {
  try {
    const { data, error } = await supabaseClient
      .from('news')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    window.newsPosts = data || [];
  } catch (err) {
    console.error('Ошибка загрузки новостей:', err);
  }
  window.renderNewsFeed();
};

window.openLightbox = function(src, isVideo) {
  let modal = document.getElementById('fullscreen-lightbox');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'fullscreen-lightbox';
    modal.onclick = () => { modal.style.display = 'none'; };
    document.body.appendChild(modal);
  }
  modal.innerHTML = isVideo
    ? `<video src="${src}" controls autoplay></video>`
    : `<img src="${src}">`;
  modal.style.display = 'flex';
};

window.updateCarouselDots = function(container, postId) {
  const scrollLeft = container.scrollLeft;
  const width = container.clientWidth || 1;
  const currentIndex = Math.round(scrollLeft / width);
  const dots = document.querySelectorAll(`#dots-${postId} .dot`);
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentIndex);
  });
};

window.renderNewsFeed = function() {
  const feed = document.getElementById('news-feed');
  const adminForm = document.getElementById('news-admin-form');
  if (adminForm) adminForm.style.display = isAdmin ? 'flex' : 'none';
  if (!feed) return;

  const posts = window.newsPosts || [];
  if (posts.length === 0) {
    feed.innerHTML = '<div class="news-empty-card">Посты отсутствуют</div>';
    return;
  }

  feed.innerHTML = posts.map(post => {
    const adminButtonsHtml = isAdmin ? `
      <div class="post-admin-actions-inline">
        <button type="button" class="btn-small btn-small-edit" onclick="editNewsPost(${post.id})">Изм.</button>
        <button type="button" class="btn-small btn-small-delete" onclick="deleteNewsPost(${post.id})">Уд.</button>
      </div>
    ` : '<div></div>';

    let mediaList = [];
    let mf = post.mediaFiles;
    if (typeof mf === 'string') {
      try { mf = JSON.parse(mf); } catch (e) { mf = []; }
    }
    if (Array.isArray(mf) && mf.length > 0) {
      mediaList = mf;
    } else if (post.mediaUrl) {
      mediaList = [{ url: post.mediaUrl, type: post.mediaType || 'image' }];
    }

    let mediaHtml = '';
    if (mediaList.length > 0) {
      const itemsHtml = mediaList.map(item => {
        const isVideo = item.type && item.type.startsWith('video');
        if (isVideo) {
          return `<div class="news-carousel-item"><video src="${item.url}" controls></video></div>`;
        }
        return `<div class="news-carousel-item"><img src="${item.url}" onclick="window.openLightbox(this.src, false)"></div>`;
      }).join('');

      const dotsHtml = mediaList.length > 1 ? `
        <div class="carousel-dots" id="dots-${post.id}">
          ${mediaList.map((_, idx) => `<div class="dot ${idx === 0 ? 'active' : ''}"></div>`).join('')}
        </div>
      ` : '';

      mediaHtml = `
        <div class="news-carousel-wrapper">
          <div class="news-carousel" onscroll="window.updateCarouselDots(this, ${post.id})">${itemsHtml}</div>
          ${dotsHtml}
        </div>
      `;
    }

    const displayDate = post.created_at ? formatSupabaseDate(post.created_at) : (post.date || '');

    return `
      <article class="news-post-card">
        <div class="news-post-header">
          <div class="news-author-row">
            <div class="news-author-badge"><img src="${ASSET_LOGO}" alt="TopBin"></div>
            <div>
              <div class="news-author-name">TopBin Analytics</div>
              <div class="news-author-sub">Статистический отчет ФК Яйц</div>
            </div>
          </div>
          <span class="sofa-season-pill" style="font-size:11px;">Обзор</span>
        </div>
        ${mediaHtml}
        ${post.caption ? `<div class="news-post-caption">${post.caption}</div>` : ''}
        <div class="post-footer">
          ${adminButtonsHtml}
          <div class="news-post-date-right">${displayDate}</div>
        </div>
      </article>
    `;
  }).join('');
};

window.saveNewsPost = async function() {
  const captionInput = document.getElementById('news-caption-input');
  const fileInput = document.getElementById('news-file-input');
  const caption = captionInput ? captionInput.value.trim() : '';
  const files = fileInput && fileInput.files ? Array.from(fileInput.files) : [];

  if (!caption && files.length === 0) return alert('Добавьте текст или выберите файл');

  const mediaFiles = await Promise.all(files.map(file => new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = (e) => resolve({ url: e.target.result, type: file.type });
    reader.readAsDataURL(file);
  })));

  const newPost = {
    id: Date.now(),
    caption,
    mediaFiles
  };

  await supabaseClient.from('news').insert([newPost]);
  await window.fetchNewsPosts();

  if (captionInput) captionInput.value = '';
  if (fileInput) fileInput.value = '';
  const fileNameEl = document.getElementById('news-file-name');
  if (fileNameEl) fileNameEl.textContent = 'Файл не выбран';
};

window.deleteNewsPost = async function(id) {
  if (!confirm('Удалить эту новость?')) return;
  await supabaseClient.from('news').delete().eq('id', id);
  await window.fetchNewsPosts();
};

window.editNewsPost = async function(id) {
  const post = window.newsPosts.find(p => String(p.id) === String(id));
  if (!post) return;
  const newCaption = prompt('Измените текст новости:', post.caption || '');
  if (newCaption !== null) {
    await supabaseClient.from('news').update({ caption: newCaption.trim() }).eq('id', id);
    await window.fetchNewsPosts();
  }
};

/* ==========================================================================
   ОПРЕДЕЛЕНИЕ МОБИЛЬНОГО УСТРОЙСТВА И УПРАВЛЕНИЕ СВАЙПАМИ
   ========================================================================== */
function isMobileDevice() {
  const ua = navigator.userAgent || '';
  const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|Telegram/i.test(ua);
  const tgPlatform = String(tg?.platform || '').toLowerCase();
  const isTgMobile = ['android', 'ios', 'android_x'].includes(tgPlatform);
  const hasCoarsePointer = Boolean(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  const hasTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  const isNarrowViewport = window.innerWidth <= 768;
  const isMiniappFrame = urlParams.get('miniapp') === '1';

  return isTgMobile || isMobileUA || (hasCoarsePointer && hasTouch) || (hasTouch && isNarrowViewport) || (isMiniappFrame && isNarrowViewport);
}

function syncDeviceClass() {
  const mobile = isMobileDevice();
  document.documentElement.classList.toggle('is-mobile-device', mobile);
  document.documentElement.dataset.device = mobile ? 'mobile' : 'desktop';
  window.isMobileDeviceMode = mobile;
}

function triggerSwipeHaptic() {
  try {
    tg?.HapticFeedback?.selectionChanged?.();
  } catch (e) {}
}

function shouldIgnoreSwipeTarget(target) {
  if (!target || typeof target.closest !== 'function') return false;
  if (target.closest('input, textarea, select, option, [contenteditable="true"]')) return true;
  if (target.closest('.news-carousel, .mp-switcher-bar, .top-nav-tabs, .modal-nav-tabs, .form-container, #admin-pitch, #admin-pitch-players, .pitch-phase-menu')) {
    return true;
  }
  // Не перехватываем свайп внутри элементов с собственной горизонтальной прокруткой
  let node = target;
  while (node && node !== document.body && node !== document.documentElement) {
    if (node.scrollWidth > node.clientWidth + 6) {
      const ox = window.getComputedStyle(node).overflowX;
      if (ox === 'auto' || ox === 'scroll') return true;
    }
    node = node.parentElement;
  }
  return false;
}

function attachMobileSwipe(element, { onSwipeLeft, onSwipeRight, onSwipeDown, ignoreFilter } = {}) {
  if (!element || element.dataset.swipeBound === '1') return;
  element.dataset.swipeBound = '1';

  let startX = 0;
  let startY = 0;
  let startTime = 0;
  let tracking = false;

  element.addEventListener('touchstart', (e) => {
    if (!isMobileDevice()) return;
    if (!e.touches || e.touches.length !== 1) return;
    if (ignoreFilter ? ignoreFilter(e.target) : shouldIgnoreSwipeTarget(e.target)) return;

    const t = e.touches[0];
    startX = t.clientX;
    startY = t.clientY;
    startTime = Date.now();
    tracking = true;
  }, { passive: true });

  element.addEventListener('touchcancel', () => {
    tracking = false;
  }, { passive: true });

  element.addEventListener('touchend', (e) => {
    if (!tracking || !isMobileDevice()) return;
    tracking = false;
    if (!e.changedTouches || e.changedTouches.length !== 1) return;

    const t = e.changedTouches[0];
    const dx = t.clientX - startX;
    const dy = t.clientY - startY;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);
    const elapsed = Date.now() - startTime;

    if (elapsed > 700) return;

    // Горизонтальный свайп (строго преобладает по X, чтобы не мешать вертикальному скроллу)
    if (absX >= 52 && absX > absY * 1.45) {
      if (dx < 0 && typeof onSwipeLeft === 'function') {
        onSwipeLeft();
      } else if (dx > 0 && typeof onSwipeRight === 'function') {
        onSwipeRight();
      }
      return;
    }

    // Вертикальный свайп вниз (для закрытия модалки за шапку)
    if (dy >= 65 && absY > absX * 1.5 && typeof onSwipeDown === 'function') {
      onSwipeDown();
    }
  }, { passive: true });
}

function scrollActiveTabIntoView(containerSelector) {
  const activeBtn = document.querySelector(`${containerSelector} .active`);
  if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
    requestAnimationFrame(() => activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }));
  }
}

function initMobileSwipeNavigation() {
  // 1. Вкладки клуба: Детали <-> Матчи <-> Состав <-> Лучшие игроки
  const teamPage = document.getElementById('tab-team');
  if (teamPage) {
    attachMobileSwipe(teamPage, {
      onSwipeLeft: () => {
        if (document.querySelector('.match-modal.active')) return;
        const idx = CLUB_TAB_ORDER.indexOf(lastClubTab);
        if (idx >= 0 && idx < CLUB_TAB_ORDER.length - 1) {
          switchMainTab(CLUB_TAB_ORDER[idx + 1]);
          scrollActiveTabIntoView('.team-header .top-nav-tabs');
          triggerSwipeHaptic();
        }
      },
      onSwipeRight: () => {
        if (document.querySelector('.match-modal.active')) return;
        const idx = CLUB_TAB_ORDER.indexOf(lastClubTab);
        if (idx > 0) {
          switchMainTab(CLUB_TAB_ORDER[idx - 1]);
          scrollActiveTabIntoView('.team-header .top-nav-tabs');
          triggerSwipeHaptic();
        }
      }
    });
  }

  // 2. Матч-центр: Обзор <-> Составы и оценки + свайп вниз по шапке для закрытия
  const matchModal = document.getElementById('match-details-modal');
  if (matchModal) {
    attachMobileSwipe(matchModal, {
      onSwipeLeft: () => {
        const idx = MATCH_SUBTAB_ORDER.indexOf(lastMatchSubTab);
        if (idx >= 0 && idx < MATCH_SUBTAB_ORDER.length - 1) {
          const nextTab = MATCH_SUBTAB_ORDER[idx + 1];
          const btns = matchModal.querySelectorAll('.modal-tab-btn');
          switchMatchSubTab(nextTab, btns[idx + 1]);
          triggerSwipeHaptic();
        }
      },
      onSwipeRight: () => {
        const idx = MATCH_SUBTAB_ORDER.indexOf(lastMatchSubTab);
        if (idx > 0) {
          const nextTab = MATCH_SUBTAB_ORDER[idx - 1];
          const btns = matchModal.querySelectorAll('.modal-tab-btn');
          switchMatchSubTab(nextTab, btns[idx - 1]);
          triggerSwipeHaptic();
        }
      }
    });

    const matchTopBar = matchModal.querySelector('.modal-top-bar');
    if (matchTopBar) {
      attachMobileSwipe(matchTopBar, {
        ignoreFilter: () => false,
        onSwipeDown: () => {
          closeMatchModal();
          triggerSwipeHaptic();
        }
      });
    }
  }

  // 3. Профиль игрока: Детали <-> Матчи <-> Карьера <-> Награды <-> Медиа + свайп вниз по шапке
  const profileModal = document.getElementById('player-profile-modal');
  if (profileModal) {
    attachMobileSwipe(profileModal, {
      onSwipeLeft: () => {
        const idx = PROFILE_TAB_ORDER.indexOf(lastProfileTab);
        if (idx >= 0 && idx < PROFILE_TAB_ORDER.length - 1) {
          const nextTab = PROFILE_TAB_ORDER[idx + 1];
          const btns = profileModal.querySelectorAll('.top-tab-btn');
          switchProfileTab(nextTab, btns[idx + 1]);
          scrollActiveTabIntoView('#player-profile-modal .top-nav-tabs');
          triggerSwipeHaptic();
        }
      },
      onSwipeRight: () => {
        const idx = PROFILE_TAB_ORDER.indexOf(lastProfileTab);
        if (idx > 0) {
          const nextTab = PROFILE_TAB_ORDER[idx - 1];
          const btns = profileModal.querySelectorAll('.top-tab-btn');
          switchProfileTab(nextTab, btns[idx - 1]);
          scrollActiveTabIntoView('#player-profile-modal .top-nav-tabs');
          triggerSwipeHaptic();
        }
      }
    });

    const profileTopNav = profileModal.querySelector('.pp-top-nav');
    if (profileTopNav) {
      attachMobileSwipe(profileTopNav, {
        ignoreFilter: () => false,
        onSwipeDown: () => {
          closePlayerProfile();
          triggerSwipeHaptic();
        }
      });
    }
  }

  // 4. Разбор рейтинга игрока в матче: свайп влево/вправо переключает игроков состава + свайп вниз закрывает
  const breakdownModal = document.getElementById('match-player-stats-modal');
  if (breakdownModal) {
    attachMobileSwipe(breakdownModal, {
      onSwipeLeft: () => {
        if (!currentBreakdownContext) return;
        const { teamNum, playerIdx, phaseIdx, count } = currentBreakdownContext;
        if (playerIdx + 1 < count) {
          openMatchPlayerBreakdownModal(teamNum, playerIdx + 1, phaseIdx, 'right');
          triggerSwipeHaptic();
        }
      },
      onSwipeRight: () => {
        if (!currentBreakdownContext) return;
        const { teamNum, playerIdx, phaseIdx } = currentBreakdownContext;
        if (playerIdx > 0) {
          openMatchPlayerBreakdownModal(teamNum, playerIdx - 1, phaseIdx, 'left');
          triggerSwipeHaptic();
        }
      }
    });

    const mpTopBar = breakdownModal.querySelector('.mp-topbar');
    if (mpTopBar) {
      attachMobileSwipe(mpTopBar, {
        ignoreFilter: () => false,
        onSwipeDown: () => {
          closeMatchPlayerBreakdownModal();
          triggerSwipeHaptic();
        }
      });
    }
  }

  // 5. Свайп вниз по шапке остальных модалок (награды, рейтинг категории)
  const awardModalBar = document.querySelector('#award-details-modal .modal-top-bar');
  if (awardModalBar) {
    attachMobileSwipe(awardModalBar, {
      ignoreFilter: () => false,
      onSwipeDown: () => {
        closeAwardDetailsModal();
        triggerSwipeHaptic();
      }
    });
  }

  const topCatModalBar = document.querySelector('#top-category-modal .modal-top-bar');
  if (topCatModalBar) {
    attachMobileSwipe(topCatModalBar, {
      ignoreFilter: () => false,
      onSwipeDown: () => {
        closeTopCategoryModal();
        triggerSwipeHaptic();
      }
    });
  }
}

window.addEventListener('resize', syncDeviceClass);

/* ==========================================================================
   ИНИЦИАЛИЗАЦИЯ И ГОРЯЧИЕ КЛАВИШИ
   ========================================================================== */
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const lb = document.getElementById('fullscreen-lightbox');
  if (lb && lb.style.display === 'flex') {
    lb.style.display = 'none';
    return;
  }
  const activeModals = Array.from(document.querySelectorAll('.match-modal.active'));
  if (activeModals.length > 0) {
    activeModals.sort((a, b) => (parseInt(b.style.zIndex || 0, 10) - parseInt(a.style.zIndex || 0, 10)));
    activeModals[0].classList.remove('active');
    syncBodyModalLock();
  }
});

window.addEventListener('DOMContentLoaded', () => {
  const newsFileInput = document.getElementById('news-file-input');
  if (newsFileInput) {
    newsFileInput.addEventListener('change', () => {
      const fn = document.getElementById('news-file-name');
      if (fn) {
        const count = newsFileInput.files ? newsFileInput.files.length : 0;
        fn.textContent = count > 0 ? `Выбрано файлов: ${count}` : 'Файл не выбран';
      }
    });
  }

  setAppTheme(localStorage.getItem('topbin_theme') || 'purple');
  syncDeviceClass();
  initMobileSwipeNavigation();
  const matchDateInput = document.getElementById('match_date');
  if (matchDateInput && !matchDateInput.value) {
    matchDateInput.value = getTodayIsoDate();
  }
  renderSecondaryPosPills();
  renderAdminGoalsBuilder();
  renderAdminAbsences();
  toggleAdminFields();
  loadSquad().then(() => loadSeasonsConfig());
  loadMatches();
  window.fetchNewsPosts();

  requestAnimationFrame(() => updateTabInkBar('.team-header .top-nav-tabs', true));
  initAdminAccessOnLoad();
});
