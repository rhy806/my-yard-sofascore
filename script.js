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

function getTelegramUserId() {
  const webApp = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : tg;
  const unsafeId = webApp?.initDataUnsafe?.user?.id;
  if (unsafeId) return Number(unsafeId);
  try {
    const savedWebUser = JSON.parse(localStorage.getItem('topbin_tg_user') || 'null');
    if (savedWebUser && savedWebUser.id) return Number(savedWebUser.id);
  } catch (e) {}

  // Резервное извлечение user.id из initData или хэша tgWebAppData
  try {
    const rawInit = webApp?.initData || new URLSearchParams((window.location.hash || '').replace(/^#/, '')).get('tgWebAppData') || '';
    if (rawInit) {
      const userJson = new URLSearchParams(rawInit).get('user');
      if (userJson) {
        const parsed = JSON.parse(userJson);
        if (parsed && parsed.id) return Number(parsed.id);
      }
    }
  } catch (e) {}
  return null;
}

function isTelegramAdmin() {
  return getTelegramUserId() === ADMIN_TELEGRAM_ID;
}

const userId = getTelegramUserId();
let isAdmin = isTelegramAdmin();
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
  if (typeof updateLiquidNavPill === 'function') requestAnimationFrame(() => updateLiquidNavPill(true));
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
  if (typeof renderAdminPitch === 'function') renderAdminPitch();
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
  if (isTelegramAdmin()) {
    enableAdminSession(null, false);
    switchMainTab('admin', document.getElementById('admin-nav-btn'));
    return;
  }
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
  if (isTelegramAdmin() || isAdmin) {
    isAdmin = true;
    applyAdminUIVisibility();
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
  const valid = ['purple', 'mint', 'burgundy', 'gray', 'light'];
  if (themeName === 'blue') themeName = 'gray';
  if (themeName === 'green') themeName = 'mint';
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
  document.querySelectorAll('.match-modal.active').forEach(m => m.classList.remove('active', 'from-subscriptions'));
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
    const file = fileInput.files[0];
    const reader = new FileReader();
    reader.onload = function(e) {
      const original = e.target.result;
      if (!file.type || !file.type.startsWith('image/') || file.type === 'image/gif' || file.type === 'image/svg+xml') {
        callback(original);
        return;
      }
      // Сжимаем фото до 512px (JPEG), чтобы сайт не тормозил от многомегабайтных картинок
      const img = new Image();
      img.onload = function() {
        try {
          const MAX = 512;
          const scale = Math.min(1, MAX / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          callback(canvas.toDataURL('image/jpeg', 0.85));
        } catch (err) {
          callback(original);
        }
      };
      img.onerror = function() { callback(original); };
      img.src = original;
    };
    reader.readAsDataURL(file);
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
  if (typeof renderSquadView === 'function') renderSquadView(false);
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
  } else if (tabId === 'profile') {
    document.getElementById('profile-nav-btn')?.classList.add('active');
    syncDesktopNav('profile');
  } else if (tabId === 'admin') {
    document.getElementById('admin-nav-btn')?.classList.add('active');
    syncDesktopNav('admin');
  }

  requestAnimationFrame(() => updateLiquidNavPill(false));
  if (tabId === 'top') renderTopPlayers();
  if (tabId === 'details') renderTeamStats();
  if (tabId === 'subscriptions') renderSubscriptionsList();
  if (tabId === 'news' && typeof window.fetchNewsPosts === 'function') window.fetchNewsPosts();
  if (tabId === 'profile' && typeof renderUserProfileTab === 'function') renderUserProfileTab();
}

function handleSubscriptionsTabClick(btn) {
  const subscribed = allSquad.filter(p => starredPlayers.some(id => String(id) === String(p.id)));
  if (subscribed.length === 1) {
    if (document.documentElement.classList.contains('has-liquid-nav')) {
      switchMainTab('subscriptions', btn);
      openPlayerProfile(subscribed[0]);
      document.getElementById('player-profile-modal')?.classList.add('from-subscriptions');
    } else {
      openPlayerProfile(subscribed[0]);
    }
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

  if (!error && Array.isArray(data)) {
    try { localStorage.setItem('topbin_cache_squad', JSON.stringify(data)); } catch (e) {}
  }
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

let currentSquadFilter = 'general';

function setSquadFilter(filterKey) {
  currentSquadFilter = filterKey || 'general';
  renderSquadView(true);
}

function toggleSquadPlayerStar(playerId, btn, event) {
  if (event) event.stopPropagation();
  const isStarred = starredPlayers.some(id => String(id) === String(playerId));
  if (!isStarred) {
    starredPlayers.push(playerId);
    if (tg?.HapticFeedback) try { tg.HapticFeedback.impactOccurred('medium'); } catch (e) {}
  } else {
    starredPlayers = starredPlayers.filter(id => String(id) !== String(playerId));
    if (tg?.HapticFeedback) try { tg.HapticFeedback.impactOccurred('light'); } catch (e) {}
  }
  localStorage.setItem('starred_players', JSON.stringify(starredPlayers));
  renderSubscriptionsList();

  if (btn) {
    const nowStarred = !isStarred;
    btn.classList.toggle('starred', nowStarred);
    btn.setAttribute('aria-pressed', nowStarred ? 'true' : 'false');
    btn.title = nowStarred ? 'Убрать из избранного' : 'В избранное';
    btn.classList.remove('star-pop');
    void btn.offsetWidth;
    btn.classList.add('star-pop');
  }
}

function renderSquadView(animateList = false) {
  const container = document.getElementById('squad-list-container');
  if (!container) return;
  if (allSquad.length === 0) {
    container.innerHTML = '<div class="empty-card-placeholder">Состав пока не заполнен</div>';
    return;
  }

  const filterPills = [
    { key: 'general', label: 'Общий' },
    { key: 'age',     label: 'Возраст' },
    { key: 'height',  label: 'Рост' },
    { key: 'rating',  label: 'Рейтинг' }
  ];

  const pillsHtml = `
    <div class="squad-filter-bar">
      ${filterPills.map(fp => `
        <button type="button" class="squad-filter-pill ${currentSquadFilter === fp.key ? 'active' : ''}" onclick="setSquadFilter('${fp.key}')">${fp.label}</button>
      `).join('')}
    </div>
  `;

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

  const starSvg = `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;

  let listHtml = '';
  for (const key in groups) {
    const group = groups[key];
    if (group.players.length > 0) {
      listHtml += `
        <div class="sofa-squad-section sofa-squad-sheet">
          <div class="sofa-squad-group-title">${group.title}</div>
      `;

      group.players.forEach(p => {
        const allPos = getPlayerPositionsString(p).split(',').map(s => s.trim()).filter(Boolean);
        const posShort = allPos.slice(0, 2).join(', ');
        const safeName = p.name.replace(/'/g, "\\'");
        const isStarred = starredPlayers.some(id => String(id) === String(p.id));
        const summary = getPlayerSeasonSummary(p);

        let rightExtraHtml = '';
        if (currentSquadFilter === 'age') {
          const ageStr = calculateAgeFormatted(p.dob) || (p.age ? `${p.age} лет` : '—');
          rightExtraHtml = `<span class="sofa-squad-metric">${ageStr}</span>`;
        } else if (currentSquadFilter === 'height') {
          const hStr = p.height ? String(p.height).replace(/cm/i, 'см') : '—';
          rightExtraHtml = `<span class="sofa-squad-metric">${hStr}</span>`;
        } else if (currentSquadFilter === 'rating') {
          rightExtraHtml = (summary && summary.avgRating)
            ? `<span class="sofa-rating-chip" style="background:${getRatingColor(summary.avgRating)};">${summary.avgRating.toFixed(2)}</span>`
            : `<span class="sofa-squad-metric">—</span>`;
        }

        const statusHtml = p.status
          ? `<div class="sofa-squad-status"><span class="sofa-squad-status-cross">+</span><span>${escapeAttr(p.status)}</span></div>`
          : '';

        listHtml += `
          <div class="sofa-squad-row clickable-card" onclick="openPlayerProfileByName('${safeName}')">
            <div class="sofa-squad-avatar">${renderAvatarInner(p.photo_url, p.number || '•')}</div>
            <div class="sofa-squad-info">
              <div class="sofa-squad-name">${p.name}</div>
              <div class="sofa-squad-sub">
                ${p.number ? `<span class="sofa-squad-num">${p.number}</span>` : ''}
                ${posShort ? `<span class="sofa-squad-pos">${posShort}</span>` : ''}
                <span class="sofa-squad-nat">${renderNationalityWithFlag(p.nationality || 'RUS')}</span>
              </div>
              ${statusHtml}
            </div>
            <div class="sofa-squad-right">
              ${rightExtraHtml}
              <button type="button" class="sofa-squad-star-btn ${isStarred ? 'starred' : ''}" aria-pressed="${isStarred ? 'true' : 'false'}" title="${isStarred ? 'Убрать из избранного' : 'В избранное'}" onclick="toggleSquadPlayerStar('${p.id}', this, event)">
                ${starSvg}
              </button>
            </div>
          </div>
        `;
      });

      listHtml += `</div>`;
    }
  }

  container.innerHTML = `${pillsHtml}<div class="sofa-squad-list-wrap">${listHtml}</div>`;
  if (animateList) {
    const wrap = container.querySelector('.sofa-squad-list-wrap');
    if (wrap) playTabAnimation(wrap, 'up');
  }
}

/* ==========================================================================
   МАТЧИ, ПРЕДСТОЯЩИЕ И СТАТИСТИКА КОМАНДЫ
   ========================================================================== */
async function loadMatches() {
  const { data, error } = await _supabase.from('matches').select('*').order('id', { ascending: false });
  allMatches = error || !data ? [] : data;
  window.allMatches = allMatches;
  if (!error && Array.isArray(data)) {
    try { localStorage.setItem('topbin_cache_matches', JSON.stringify(data)); } catch (e) {}
  }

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

    // Если хронология голов пуста — подтягиваем голы игроков прямо из расстановок Матч-центра
    if (!isUpcoming && !scorersPreview) {
      try {
        const lineupScorers = new Map();
        for (const tNum of [1, 2]) {
          const lObj = normalizeLineupChanges(getParsedLineupForMatch(m, tNum));
          const allPhases = [lObj.startingXI || []];
          if (Array.isArray(lObj.changes)) {
            lObj.changes.forEach(ch => {
              if (ch && Array.isArray(ch.players)) allPhases.push(ch.players);
            });
          }
          allPhases.forEach(pList => {
            pList.forEach(pl => {
              const g = Number(pl?.stats?.goals || 0);
              const nm = cleanGoalName(pl?.name);
              if (g > 0 && nm) {
                const prev = lineupScorers.get(nm) || 0;
                if (g > prev) lineupScorers.set(nm, g);
              }
            });
          });
        }
        if (lineupScorers.size > 0) {
          scorersPreview = Array.from(lineupScorers.entries())
            .sort((a, b) => b[1] - a[1])
            .map(([n, c]) => c > 1 ? `⚽ ${n} (${c})` : `⚽ ${n}`)
            .join(' • ');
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
    if (pitchEl) {
      pitchEl.style.display = 'block';
      pitchEl.classList.remove('pitch-split-mode');
    }
    benchCard.style.display = 'block';
    rosterContainer.style.display = 'none';

    const pitchContainer = document.getElementById('viewer-pitch-players');
    pitchContainer.innerHTML = '';

    const lineup1Data = normalizeLineupChanges(getParsedLineupForMatch(currentMatchObject, 1));
    const lineup2Data = normalizeLineupChanges(getParsedLineupForMatch(currentMatchObject, 2));
    const displayMode = lineup1Data.displayMode || 'tabs';

    const renderPlayerNodeOnPitch = (p, idx, tNum, phaseIdx, xPct, yPct, extraAvatarClass = '') => {
      const el = document.createElement('div');
      el.className = 'pitch-player-abs';
      el.style.left = xPct + '%';
      el.style.top = yPct + '%';

      const foundInSquad = findSquadPlayerByName(p.name);
      el.onclick = (e) => {
        e.stopPropagation();
        openMatchPlayerBreakdownModal(tNum, idx, phaseIdx);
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
          <div class="player-avatar-circle ${p.isGk ? 'gk' : ''} ${extraAvatarClass}">${renderAvatarInner(foundInSquad?.photo_url || p.photo_url, p.num || '•')}</div>
          ${eventPills}
        </div>
        <div class="pitch-rating-row">
          ${isMvp ? `<span class="pitch-mvp-rating-badge" style="background-color: ${ratingColor};" title="Игрок матча (MVP)"><img src="${ASSET_ICON_MVP}" alt="MVP"></span>` : ''}
          <div class="player-rating-badge" style="background-color: ${ratingColor};">${formatMatchRating(pRating)}</div>
        </div>
        <div class="player-name-label">${p.num ? p.num + ' ' : ''}${p.name}</div>
      `;
      pitchContainer.appendChild(el);
    };

    const dropdownWrap = document.getElementById('viewer-phase-dropdown-wrap');
    const altBtn = document.getElementById('viewer-alt-formation-btn');
    const phaseMenu = document.getElementById('viewer-phase-menu');
    const phaseLabel = document.getElementById('viewer-pitch-phase-label');

    let lineupData = (displayMode === 'single') ? lineup1Data : (teamNum === 2 ? lineup2Data : lineup1Data);

    if (displayMode === 'split') {
      toggleGroup.style.display = 'none';
      if (pitchEl) pitchEl.classList.add('pitch-split-mode');

      const ch1 = lineup1Data.changes || [];
      const ch2 = lineup2Data.changes || [];
      const maxCh = Math.max(ch1.length, ch2.length);
      if (currentViewerPhaseIdx > maxCh) currentViewerPhaseIdx = 0;

      const hasChanges = maxCh > 0;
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
            ${currentViewerPhaseIdx === 0 ? '<span>✓</span>' : ''}
          </button>
        `;
        for (let i = 1; i <= maxCh; i++) {
          menuHtml += `
            <button type="button" class="pitch-phase-option ${currentViewerPhaseIdx === i ? 'active' : ''}" onclick="selectViewerFormationPhase(${i})">
              <span>${i} изменение состава</span>
              ${currentViewerPhaseIdx === i ? '<span>✓</span>' : ''}
            </button>
          `;
        }
        phaseMenu.innerHTML = menuHtml;
      }

      const ph1 = currentViewerPhaseIdx > 0 && ch1[currentViewerPhaseIdx - 1] ? currentViewerPhaseIdx : 0;
      const ph2 = currentViewerPhaseIdx > 0 && ch2[currentViewerPhaseIdx - 1] ? currentViewerPhaseIdx : 0;
      const act1 = ph1 > 0 ? ch1[ph1 - 1].players : lineup1Data.startingXI;
      const act2 = ph2 > 0 ? ch2[ph2 - 1].players : lineup2Data.startingXI;
      const f1 = ph1 > 0 ? ch1[ph1 - 1].formation : lineup1Data.formation;
      const f2 = ph2 > 0 ? ch2[ph2 - 1].formation : lineup2Data.formation;

      if (phaseLabel) {
        phaseLabel.innerText = getPhaseTitle(currentViewerPhaseIdx);
      }

      const tagTop = document.createElement('div');
      tagTop.className = 'pitch-split-team-tag top';
      tagTop.textContent = `${currentMatchObject.team1 || 'Команда 1'}${f1 ? ' • ' + f1 : ''}`;
      pitchContainer.appendChild(tagTop);

      const tagBot = document.createElement('div');
      tagBot.className = 'pitch-split-team-tag bottom';
      tagBot.textContent = `${currentMatchObject.team2 || 'Команда 2'}${f2 ? ' • ' + f2 : ''}`;
      pitchContainer.appendChild(tagBot);

      // Команда 1 на верхней половине поля (вратарь сверху, атака к центру)
      (act1 || []).forEach((p, idx) => {
        const mappedY = Math.max(7, Math.min(45, 7 + (100 - Number(p.y || 50)) * 0.39));
        renderPlayerNodeOnPitch(p, idx, 1, ph1, p.x, mappedY, '');
      });

      // Команда 2 на нижней половине поля (атака к центру, вратарь снизу)
      (act2 || []).forEach((p, idx) => {
        const mappedY = Math.max(55, Math.min(93, 54 + Number(p.y || 50) * 0.39));
        renderPlayerNodeOnPitch(p, idx, 2, ph2, p.x, mappedY, 'team2-ring');
      });

      lineupData = {
        ...lineup1Data,
        bench: [...(lineup1Data.bench || []), ...(lineup2Data.bench || [])]
      };
    } else {
      const effectiveTeam = (displayMode === 'single') ? 1 : teamNum;
      toggleGroup.style.display = (displayMode === 'single') ? 'none' : 'flex';
      lineupData = (effectiveTeam === 2) ? lineup2Data : lineup1Data;

      const changes = lineupData.changes || [];
      if (currentViewerPhaseIdx > changes.length) currentViewerPhaseIdx = 0;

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

      (activePlayers || []).forEach((p, idx) => {
        renderPlayerNodeOnPitch(p, idx, effectiveTeam, currentViewerPhaseIdx, p.x, p.y, '');
      });
    }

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
  if (typeof renderSquadView === 'function') renderSquadView(false);

  const btn = document.getElementById('mp-breakdown-star');
  if (btn) {
    const nowStarred = !isStarred;
    btn.textContent = nowStarred ? '★' : '☆';
    btn.classList.toggle('active', nowStarred);
  }
}

function openMatchPlayerBreakdownModal(teamNum, playerIdx, phaseIdx = 0, swipeDir = null, hideSwitcher = false) {
  if (!currentMatchObject) return;
  const match = currentMatchObject;
  const lineup = normalizeLineupChanges(getParsedLineupForMatch(match, teamNum));
  const changeObj = (phaseIdx > 0 && lineup.changes && lineup.changes[phaseIdx - 1]) ? lineup.changes[phaseIdx - 1] : null;
  const players = (changeObj && Array.isArray(changeObj.players)) ? changeObj.players : (lineup.startingXI || []);
  const p = players[playerIdx];
  if (!p) return;

  currentBreakdownContext = { teamNum, playerIdx, phaseIdx, count: players.length, hideSwitcher: Boolean(hideSwitcher) };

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
          <div class="mp-avatar">${renderAvatarInner(squadP?.photo_url || p.photo_url, p.num || '•')}</div>
          <div style="min-width:0;">
            <div class="mp-name-line">
              <span class="mp-name">${displayName}</span>
              ${(squadP && !p.isGuest) ? `<button type="button" id="mp-breakdown-star" class="mp-star-btn ${isStarred ? 'active' : ''}" onclick="toggleStarForBreakdownPlayer(${squadP.id})" title="В избранное">${isStarred ? '★' : '☆'}</button>` : ''}
            </div>
            <div class="mp-rating-meta-row">
              <span class="sofa-rating-chip lg mp-anim-badge" style="background:${ratingColor};">${formatMatchRating(pRating)}</span>
              <div class="mp-rating-sub">TopBin<br>Статистический рейтинг</div>
            </div>
          </div>
        </div>

        <div class="mp-header-right">
          <button type="button" class="modal-close-x" onclick="closeMatchPlayerBreakdownModal()" aria-label="Закрыть">✕</button>
          ${(squadP && !p.isGuest) ? `<button type="button" class="mp-profile-pill" onclick="closeMatchPlayerBreakdownModal(); openPlayerProfileByName('${safeName}')">Профиль ›</button>` : ''}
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
    switcherEl.style.display = hideSwitcher ? 'none' : '';
    if (!hideSwitcher) {
    switcherEl.innerHTML = players.map((pl, idx) => {
      const sp = findSquadPlayerByName(pl.name);
      const isActive = idx === playerIdx;
      return `
        <button type="button" class="mp-switch-pill ${isActive ? 'active' : ''}" onclick="openMatchPlayerBreakdownModal(${teamNum}, ${idx}, ${phaseIdx})">
          <span class="mp-switch-avatar">${renderAvatarInner(sp?.photo_url || pl.photo_url, pl.num || '•')}</span>
          <span>${pl.name}</span>
        </button>
      `;
    }).join('');
    const activePill = switcherEl.querySelector('.mp-switch-pill.active');
    if (activePill) {
      requestAnimationFrame(() => activePill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }));
    }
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
  renderPlayerLast12Months(player);
  renderPlayerPositionsMap(player);
  renderPlayerTrophies(player);
  renderPlayerMatchesHistory(player);
  loadMediaPosts(player.id);

  const profileModal = document.getElementById('player-profile-modal');
  if (profileModal) {
    profileModal.classList.remove('from-subscriptions');
    profileModal.style.zIndex = ++modalZCounter;
    profileModal.classList.add('active');
    syncBodyModalLock();
    requestAnimationFrame(() => updateTabInkBar('#player-profile-modal .top-nav-tabs', true));
  }
}

function closePlayerProfile() {
  const modal = document.getElementById('player-profile-modal');
  if (modal) modal.classList.remove('active', 'from-subscriptions');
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

function buildFormationCoordsFromPattern(pattern) {
  // pattern e.g. '4-2-3-1' or '2-3-1' or '1-0' -> GK at (50, 88) + outfield lines from defense to attack
  const rawLines = String(pattern).split('-').map(n => Number(n));
  const nonZeroLines = rawLines.map((cnt, idx) => ({ cnt, idx })).filter(x => x.cnt > 0);
  const coords = [{ x: 50, y: 88 }];

  const totalLines = rawLines.length;
  // Распределяем Y по линиям от обороны (70%) до атаки (19%)
  const lineYs = totalLines === 1
    ? [46]
    : totalLines === 2
      ? [66, 26]
      : totalLines === 3
        ? [70, 46, 21]
        : [72, 54, 36, 18];

  rawLines.forEach((cnt, lineIdx) => {
    if (cnt <= 0) return;
    const baseY = lineYs[lineIdx] ?? 46;
    for (let i = 0; i < cnt; i++) {
      let x;
      if (cnt === 1) {
        x = 50;
      } else if (cnt === 2) {
        x = i === 0 ? 28 : 72;
      } else if (cnt === 3) {
        x = i === 0 ? 20 : (i === 1 ? 50 : 80);
      } else if (cnt === 4) {
        x = [16, 39, 61, 84][i];
      } else {
        const pad = 13;
        x = Math.round(pad + (i * (100 - pad * 2)) / (cnt - 1));
      }
      // Лёгкий естественный изгиб флангов для реалистичности (как на Sofascore)
      const isEdge = cnt >= 3 && (i === 0 || i === cnt - 1);
      const yOffset = (lineIdx === 0 && isEdge) ? -3 : ((lineIdx === totalLines - 1 && isEdge) ? 3 : 0);
      coords.push({ x, y: Math.max(14, Math.min(76, baseY + yOffset)) });
    }
  });
  return coords;
}

const FORMATION_PATTERNS_BY_COUNT = {
  2:  ['1-0', '0-1'],
  3:  ['1-1', '2-0', '0-2'],
  4:  ['1-1-1', '2-1', '1-2', '3-0'],
  5:  ['1-2-1', '2-2', '2-1-1', '1-1-2', '3-1'],
  6:  Object.keys(FORMATIONS_5V5),
  7:  ['2-3-1', '3-2-1', '2-2-2', '3-1-2', '1-3-2', '2-1-3'],
  8:  ['3-3-1', '3-2-2', '2-3-2', '2-4-1', '3-1-3', '4-2-1'],
  9:  ['3-3-2', '3-4-1', '4-3-1', '3-2-3', '2-4-2', '4-2-2'],
  10: ['4-3-2', '4-4-1', '3-4-2', '3-3-3', '4-2-3', '3-5-1'],
  11: ['4-3-3', '4-4-2', '4-2-3-1', '3-5-2', '3-4-3', '5-3-2', '4-1-4-1']
};

function getFormationsMapForCount(playerCount) {
  if (playerCount === 6) return FORMATIONS_5V5;
  const patterns = FORMATION_PATTERNS_BY_COUNT[playerCount];
  if (!patterns) return {};
  const map = {};
  patterns.forEach(pat => {
    map[pat] = buildFormationCoordsFromPattern(pat);
  });
  return map;
}

function renderAdminFormationPresets() {
  const container = document.getElementById('admin-formation-presets');
  if (!container) return;

  const lineup = normalizeLineupChanges((currentAdminTeam === 1) ? adminLineup1 : adminLineup2);
  const players = getActiveAdminFormationArray();
  const count = players ? players.length : 6;
  const map = getFormationsMapForCount(count);
  const keys = Object.keys(map);

  const activeKey = currentAdminPhaseIdx > 0
    ? lineup?.changes?.[currentAdminPhaseIdx - 1]?.formation
    : lineup?.formation;

  if (keys.length === 0) {
    container.innerHTML = `<span style="font-size:12px; color:var(--hint);">Свободная расстановка (${count} игр.)</span>`;
    return;
  }

  container.innerHTML = keys.map(key => `
    <button type="button" class="formation-pill-btn ${activeKey === key ? 'active' : ''}" onclick="applyAdminFormationPreset('${key}')">${key}</button>
  `).join('');
}

function applyAdminFormationPreset(formationKey) {
  const lineup = normalizeLineupChanges((currentAdminTeam === 1) ? adminLineup1 : adminLineup2);
  const players = getActiveAdminFormationArray();
  if (!players || players.length === 0) return;

  const map = getFormationsMapForCount(players.length);
  const coords = map[formationKey] || FORMATIONS_5V5[formationKey];
  if (!coords) return;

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

  const mode = (adminLineup1 && adminLineup1.displayMode) ? adminLineup1.displayMode : 'tabs';
  const nodes = document.querySelectorAll('#admin-pitch-players .pitch-player-abs');
  if (mode !== 'split' && nodes.length === players.length) {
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

function onAdminLineupDisplayModeChange() {
  const sel = document.getElementById('admin-lineup-display-mode');
  const mode = sel ? sel.value : 'tabs';
  if (!adminLineup1) adminLineup1 = getDefaultLineup('Команда 1');
  adminLineup1.displayMode = mode;

  const t2Btn = document.getElementById('admin-t2-btn');
  if (t2Btn) {
    t2Btn.style.display = (mode === 'single') ? 'none' : '';
  }
  if (mode === 'single' && currentAdminTeam === 2) {
    selectAdminLineupTeam(1);
    return;
  }
  if (typeof renderAdminPitch === 'function') renderAdminPitch();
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

function getAdminFormationArrayForTeam(teamNum) {
  const lineup = (teamNum === 1) ? adminLineup1 : adminLineup2;
  normalizeLineupChanges(lineup);
  if (currentAdminPhaseIdx > 0 && lineup.changes[currentAdminPhaseIdx - 1]) {
    return lineup.changes[currentAdminPhaseIdx - 1].players;
  }
  return lineup.startingXI;
}

function renderAdminPitch() {
  const pitchEl = document.getElementById('admin-pitch');
  const pitchContainer = document.getElementById('admin-pitch-players');
  if (!pitchContainer) return;
  pitchContainer.innerHTML = '';
  updateAdminFormationPhaseUI();

  const activeArr = getAdminFormationArrayForTeam(currentAdminTeam) || [];
  const countBadge = document.getElementById('admin-pitch-count-badge');
  if (countBadge) countBadge.textContent = String(activeArr.length);

  const mode = (adminLineup1 && adminLineup1.displayMode) ? adminLineup1.displayMode : 'tabs';
  if (pitchEl) pitchEl.classList.toggle('pitch-split-mode', mode === 'split');

  const appendAdminNode = (p, idx, teamNum, xPct, yPct, isSplit) => {
    const el = document.createElement('div');
    el.className = 'pitch-player-abs';
    el.style.left = xPct + '%';
    el.style.top = yPct + '%';

    const foundInSquad = findSquadPlayerByName(p.name);
    const pRating = (p.rating !== undefined && p.rating !== null) ? parseFloat(p.rating) : 6.0;
    const ratingColor = getRatingColor(pRating);
    const ringCls = (isSplit && teamNum === 2) ? 'team2-ring' : '';

    el.innerHTML = `
      <div class="pitch-node-head">
        <div class="player-avatar-circle ${p.isGk ? 'gk' : ''} ${ringCls}">${renderAvatarInner(foundInSquad?.photo_url || p.photo_url, p.num || '•')}</div>
      </div>
      <div class="player-rating-badge" style="background-color: ${ratingColor};">${formatMatchRating(pRating)}</div>
      <div class="player-name-label">${p.name}</div>
    `;

    attachAdminPitchPlayerInteractions(el, idx, teamNum, isSplit);
    pitchContainer.appendChild(el);
  };

  if (mode === 'split') {
    const t1Name = (document.getElementById('team1')?.value || '').trim() || 'Команда 1';
    const t2Name = (document.getElementById('team2')?.value || '').trim() || 'Команда 2';

    const tagTop = document.createElement('div');
    tagTop.className = 'pitch-split-team-tag top';
    tagTop.textContent = t1Name;
    pitchContainer.appendChild(tagTop);

    const tagBot = document.createElement('div');
    tagBot.className = 'pitch-split-team-tag bottom';
    tagBot.textContent = t2Name;
    pitchContainer.appendChild(tagBot);

    const p1 = getAdminFormationArrayForTeam(1) || [];
    const p2 = getAdminFormationArrayForTeam(2) || [];

    p1.forEach((p, idx) => {
      const mappedY = Math.max(7, Math.min(45, 7 + (100 - Number(p.y || 50)) * 0.39));
      appendAdminNode(p, idx, 1, p.x, mappedY, true);
    });
    p2.forEach((p, idx) => {
      const mappedY = Math.max(55, Math.min(93, 54 + Number(p.y || 50) * 0.39));
      appendAdminNode(p, idx, 2, p.x, mappedY, true);
    });
    return;
  }

  const players = getActiveAdminFormationArray();
  if (!players || players.length === 0) return;

  players.forEach((p, idx) => {
    appendAdminNode(p, idx, currentAdminTeam, p.x, p.y, false);
  });
}

function attachAdminPitchPlayerInteractions(el, playerIndex, teamNum = currentAdminTeam, isSplit = false) {
  let startX = 0;
  let startY = 0;
  let hasDragged = false;
  let isPointerDown = false;
  let activePointerId = null;

  const syncActiveTeamForSlot = () => {
    if (currentAdminTeam !== teamNum) {
      currentAdminTeam = teamNum;
      document.getElementById('admin-t1-btn')?.classList.toggle('active', teamNum === 1);
      document.getElementById('admin-t2-btn')?.classList.toggle('active', teamNum === 2);
      updateAdminFormationPhaseUI();
      renderAdminBenchList();
    }
  };

  const cancelLongPress = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      longPressTimer = null;
    }
  };

  el.addEventListener('pointerdown', (e) => {
    if (!isAdmin) return;
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    syncActiveTeamForSlot();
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
      let yPct = Math.round(((e.clientY - rect.top) / rect.height) * 100);

      let storedY = yPct;
      if (isSplit) {
        if (teamNum === 1) {
          yPct = Math.max(7, Math.min(45, yPct));
          storedY = Math.max(8, Math.min(92, Math.round(100 - (yPct - 7) / 0.39)));
        } else {
          yPct = Math.max(55, Math.min(93, yPct));
          storedY = Math.max(8, Math.min(92, Math.round((yPct - 54) / 0.39)));
        }
      } else {
        yPct = Math.max(10, Math.min(90, yPct));
        storedY = yPct;
      }

      el.style.left = xPct + '%';
      el.style.top = yPct + '%';

      const players = getAdminFormationArrayForTeam(teamNum);
      if (players && players[playerIndex]) {
        players[playerIndex].x = xPct;
        players[playerIndex].y = storedY;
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

let currentCustomPitchExistingPhoto = '';

function openAdminPlayerSelectModal(playerIndex) {
  selectedPitchPlayerIndex = playerIndex;
  const players = getActiveAdminFormationArray();
  const curSlot = (players && players[playerIndex]) ? players[playerIndex] : null;
  const nameIn = document.getElementById('custom-pitch-name');
  const numIn = document.getElementById('custom-pitch-num');
  const fileIn = document.getElementById('custom-pitch-photo-file');
  const statusEl = document.getElementById('custom-pitch-photo-status');

  if (fileIn) fileIn.value = '';
  if (curSlot && (curSlot.isGuest || !findSquadPlayerByName(curSlot.name))) {
    if (nameIn) nameIn.value = (curSlot.name && !/^Игрок\s*\d*$/i.test(curSlot.name) && curSlot.name !== 'Вратарь') ? curSlot.name : '';
    if (numIn) numIn.value = (curSlot.num && curSlot.num !== '•') ? curSlot.num : '';
    currentCustomPitchExistingPhoto = curSlot.photo_url || '';
    if (statusEl) {
      statusEl.style.display = currentCustomPitchExistingPhoto ? 'block' : 'none';
      statusEl.textContent = currentCustomPitchExistingPhoto ? 'Текущее фото сохранено (выберите файл, чтобы заменить)' : '';
    }
  } else {
    if (nameIn) nameIn.value = '';
    if (numIn) numIn.value = '';
    currentCustomPitchExistingPhoto = '';
    if (statusEl) { statusEl.style.display = 'none'; statusEl.textContent = ''; }
  }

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


function addAdminPitchPlayer() {
  const players = getActiveAdminFormationArray();
  if (!players) return;
  if (players.length >= 11) {
    alert('Максимум 11 игроков на поле для одной команды.');
    return;
  }
  const extraSlots = [
    { x: 50, y: 34 },
    { x: 24, y: 36 },
    { x: 76, y: 36 },
    { x: 50, y: 60 },
    { x: 24, y: 58 },
    { x: 76, y: 58 }
  ];
  const pos = extraSlots[(players.length) % extraSlots.length];
  const nextNum = String(players.length + 1);
  players.push({
    name: `Игрок ${nextNum}`,
    num: nextNum,
    x: pos.x,
    y: pos.y,
    isGk: false,
    rating: 6.0,
    stats: {}
  });
  const firstKey = Object.keys(getFormationsMapForCount(players.length))[0];
  if (firstKey) applyAdminFormationPreset(firstKey);
  else renderAdminPitch();
}

function removeLastAdminPitchPlayer() {
  const players = getActiveAdminFormationArray();
  if (!players || players.length <= 1) {
    alert('На поле должен оставаться хотя бы 1 игрок.');
    return;
  }
  // Убираем последнего полевого игрока (не вратаря, если есть полевые)
  let removeIdx = players.length - 1;
  for (let i = players.length - 1; i >= 0; i--) {
    if (!players[i].isGk) {
      removeIdx = i;
      break;
    }
  }
  players.splice(removeIdx, 1);
  const firstKey = Object.keys(getFormationsMapForCount(players.length))[0];
  if (firstKey) applyAdminFormationPreset(firstKey);
  else renderAdminPitch();
}

function removeSelectedAdminPitchPlayer() {
  if (selectedPitchPlayerIndex === null) return;
  const players = getActiveAdminFormationArray();
  if (!players || players.length <= 1) {
    alert('На поле должен оставаться хотя бы 1 игрок.');
    return;
  }
  players.splice(selectedPitchPlayerIndex, 1);
  selectedPitchPlayerIndex = null;
  closeAdminPlayerSelectModal();
  renderAdminPitch();
}

function assignCustomGuestPlayerToPitch() {
  if (selectedPitchPlayerIndex === null) return;
  const nameVal = (document.getElementById('custom-pitch-name')?.value || '').trim();
  const numVal = (document.getElementById('custom-pitch-num')?.value || '').trim();
  if (!nameVal) {
    alert('Введите имя и фамилию игрока!');
    return;
  }

  fileToDataUrl('custom-pitch-photo-file', (uploadedPhoto) => {
    const lineup = (currentAdminTeam === 1) ? adminLineup1 : adminLineup2;
    const players = getActiveAdminFormationArray();
    if (players && players[selectedPitchPlayerIndex]) {
      const slot = players[selectedPitchPlayerIndex];
      savePlayerRatingToMatchMap(lineup, slot);
      const existing = findPlayerMatchRatingAndStats(lineup, nameVal);

      slot.name = nameVal;
      slot.num = numVal || '•';
      slot.isGuest = true;
      if (uploadedPhoto) {
        slot.photo_url = uploadedPhoto;
      } else if (currentCustomPitchExistingPhoto) {
        slot.photo_url = currentCustomPitchExistingPhoto;
      } else {
        delete slot.photo_url;
      }

      slot.rating = existing ? existing.rating : 6.0;
      slot.stats = existing ? existing.stats : {};
      savePlayerRatingToMatchMap(lineup, slot);
      renderAdminPitch();
    }
    closeAdminPlayerSelectModal();
  });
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
    delete slot.isGuest;
    delete slot.photo_url;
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
  const modeSel = document.getElementById('admin-lineup-display-mode');
  if (modeSel) modeSel.value = (adminLineup1 && adminLineup1.displayMode) ? adminLineup1.displayMode : 'tabs';
  onAdminLineupDisplayModeChange();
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
  const modeSel = document.getElementById('admin-lineup-display-mode');
  if (modeSel) modeSel.value = (adminLineup1 && adminLineup1.displayMode) ? adminLineup1.displayMode : 'tabs';
  onAdminLineupDisplayModeChange();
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

    const shareBtnHtml = `<button type="button" class="share-icon-btn sm" onclick="shareMediaPostLink(${post.id})" title="Поделиться ссылкой на пост" aria-label="Поделиться"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg></button>`;
    return `
      <div class="media-card" id="media-post-${post.id}">
        ${mediaTag}
        ${post.caption ? `<div class="media-caption">${post.caption}</div>` : ''}
        <div class="media-footer">
          ${adminButtons}
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="media-date">${formatDate(post.created_at)}</span>
            ${shareBtnHtml}
          </div>
        </div>
        <div class="post-social-slot" id="social-media-${post.id}"></div>
      </div>
    `;
  }).join('');
  if (typeof loadPostSocialForType === 'function') {
    loadPostSocialForType('media', mediaPosts.map(p => String(p.id)));
  }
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
      <article class="news-post-card" id="news-post-${post.id}">
        <div class="news-post-header">
          <div class="news-author-row">
            <div class="news-author-badge"><img src="${ASSET_LOGO}" alt="TopBin"></div>
            <div>
              <div class="news-author-name">TopBin Analytics</div>
              <div class="news-author-sub">Статистический отчет ФК Яйц</div>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="sofa-season-pill" style="font-size:11px;">Обзор</span>
            <button type="button" class="share-icon-btn sm" onclick="shareNewsPostLink(${post.id})" title="Поделиться ссылкой на новость" aria-label="Поделиться"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg></button>
          </div>
        </div>
        ${mediaHtml}
        ${post.caption ? `<div class="news-post-caption">${post.caption}</div>` : ''}
        <div class="post-footer">
          ${adminButtonsHtml}
          <div class="news-post-date-right">${displayDate}</div>
        </div>
        <div class="post-social-slot" id="social-news-${post.id}"></div>
      </article>
    `;
  }).join('');
  if (typeof loadPostSocialForType === 'function') {
    loadPostSocialForType('news', posts.map(p => String(p.id)));
  }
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
function detectClientPlatform() {
  const webApp = (window.Telegram && window.Telegram.WebApp) ? window.Telegram.WebApp : tg;
  const tgPlatform = String(webApp?.platform || '').toLowerCase();
  const hasTgInitData = Boolean(webApp?.initData && String(webApp.initData).length > 0);
  const isTgKnownPlatform = ['android', 'ios', 'android_x', 'tdesktop', 'macos', 'weba', 'webk'].includes(tgPlatform);
  const isMiniappParam = urlParams.get('miniapp') === '1';
  const isMiniappIframe = (window.self !== window.top) && /\/miniapp/i.test(document.referrer || '');

  if (hasTgInitData || isTgKnownPlatform || isMiniappParam || isMiniappIframe) {
    return 'miniapp';
  }

  const ua = navigator.userAgent || '';
  const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(ua);
  const hasCoarsePointer = Boolean(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  const hasTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  const isNarrowViewport = window.innerWidth <= 768;

  if (isMobileUA || (hasCoarsePointer && hasTouch) || isNarrowViewport) {
    return 'mobile-web';
  }

  return 'desktop-web';
}

function isMobileDevice() {
  const p = detectClientPlatform();
  return p === 'miniapp' || p === 'mobile-web';
}

function updateLiquidNavPill(instant = false) {
  const navInner = document.querySelector('.bottom-nav-inner');
  if (!navInner) return;
  let pill = navInner.querySelector('.nav-liquid-pill');
  if (!pill) {
    pill = document.createElement('span');
    pill.className = 'nav-liquid-pill';
    pill.setAttribute('aria-hidden', 'true');
    navInner.insertBefore(pill, navInner.firstChild);
  }
  if (!document.documentElement.classList.contains('has-liquid-nav')) {
    pill.style.opacity = '0';
    return;
  }
  const activeBtn = navInner.querySelector('.nav-item.active');
  if (!activeBtn || activeBtn.offsetWidth === 0) {
    pill.style.opacity = '0';
    return;
  }
  const left = activeBtn.offsetLeft;
  const width = activeBtn.offsetWidth;
  pill.style.opacity = '1';
  if (instant) {
    pill.style.transition = 'none';
    pill.style.width = width + 'px';
    pill.style.transform = `translateX(${left}px)`;
    void pill.offsetWidth;
    pill.style.transition = '';
  } else {
    pill.style.width = width + 'px';
    pill.style.transform = `translateX(${left}px)`;
  }
}

function syncDeviceClass() {
  const platform = detectClientPlatform();
  const isMiniapp = platform === 'miniapp';
  const isMobileWeb = platform === 'mobile-web';
  const isDesktopWeb = platform === 'desktop-web';
  const useLiquidNav = isMiniapp || isMobileWeb;

  const root = document.documentElement;
  root.dataset.platform = platform;
  root.dataset.device = useLiquidNav ? 'mobile' : 'desktop';
  root.classList.toggle('is-miniapp', isMiniapp);
  root.classList.toggle('is-mobile-web', isMobileWeb);
  root.classList.toggle('is-desktop-web', isDesktopWeb);
  root.classList.toggle('is-mobile-device', useLiquidNav);
  root.classList.toggle('has-liquid-nav', useLiquidNav);

  window.clientPlatform = platform;
  window.isMobileDeviceMode = useLiquidNav;
  requestAnimationFrame(() => updateLiquidNavPill(true));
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
        if (!currentBreakdownContext || currentBreakdownContext.hideSwitcher) return;
        const { teamNum, playerIdx, phaseIdx, count } = currentBreakdownContext;
        if (playerIdx + 1 < count) {
          openMatchPlayerBreakdownModal(teamNum, playerIdx + 1, phaseIdx, 'right');
          triggerSwipeHaptic();
        }
      },
      onSwipeRight: () => {
        if (!currentBreakdownContext || currentBreakdownContext.hideSwitcher) return;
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
  const modeSel = document.getElementById('admin-lineup-display-mode');
  if (modeSel) modeSel.value = (adminLineup1 && adminLineup1.displayMode) ? adminLineup1.displayMode : 'tabs';
  onAdminLineupDisplayModeChange();
  renderAdminAbsences();
  toggleAdminFields();
  // Мгновенно поднимаем данные из локального кэша и сразу открываем deep-link (< 50ms)
  hydrateFromLocalCache();
  handleDeepLinkOnLoad();

  // В фоне подтягиваем свежие данные из Supabase; если нужной записи не было в кэше — откроем сразу по готовности её таблицы
  loadSquad().then(() => {
    handleDeepLinkOnLoad();
    return loadSeasonsConfig();
  });
  loadMatches().then(() => handleDeepLinkOnLoad());
  if (!urlParams.get('news')) {
    window.fetchNewsPosts();
  }

  requestAnimationFrame(() => updateTabInkBar('.team-header .top-nav-tabs', true));
  initAdminAccessOnLoad();
  loadAndMaybeShowPopupNews();
  loadTgBotUsername();
});

/* ==========================================================================
   ПЛАВНОЕ ЗАКРЫТИЕ ВСЕХ МОДАЛЬНЫХ ОКОН
   Срабатывает при снятии класса .active — независимо от того, чем закрыли окно.
   ========================================================================== */
(function initModalCloseAnimation() {
  const CLOSE_MS = 210;
  const timers = new WeakMap();

  function watch(modal) {
    modal.dataset.wasActive = modal.classList.contains('active') ? '1' : '0';
    new MutationObserver(() => {
      const isActive = modal.classList.contains('active');
      const wasActive = modal.dataset.wasActive === '1';

      if (isActive) {
        clearTimeout(timers.get(modal));
        if (modal.classList.contains('closing')) modal.classList.remove('closing');
        modal.dataset.wasActive = '1';
        return;
      }

      if (wasActive) {
        modal.dataset.wasActive = '0';
        modal.classList.add('closing');
        clearTimeout(timers.get(modal));
        timers.set(modal, setTimeout(() => { if (modal.classList.contains('closing')) modal.classList.remove('closing'); }, CLOSE_MS));
      }
    }).observe(modal, { attributes: true, attributeFilter: ['class'] });
  }

  function start() {
    document.querySelectorAll('.match-modal').forEach(watch);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

/* UI PNG ICONS REGISTRY */
(function initUiPngIcons() {
  const UI_PNG_ICONS = {"goal":"data:image/png;base64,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","assist":"data:image/png;base64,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","star":"data:image/png;base64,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","trophy":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAFfElEQVR42u2bS4gdVRCGv+q+M3mYmKcuXCkiiLoQQnxsxMTEBMGViu6ESBYiBHEhKIQo7hVEMQSJCIob3bgwmix0EYOShSEoYiQGRWLAydshzPS9/buYOnjS3tfM9O2+IV3Q9Ny+t8+pqlP11+OcgYYaaqihhq5fssUOIKlVswwdM1OzlFVagCQzM0laBuwClgEqw6Lmw4bP96GZnZKUmFk+cgVIMsDMLJe0Fjhb8yJuM7OD7orzdofWPARPXPCOaz+swt/AmhosIAcSYJY5xtrOZ+qfO6UpQFIaBvQJVpnZuWiMVo0KMOdrDTBrZtPRgmmQRSSDzN19qyPpHkn7gB+BY5KWA9mgMSqg1O8fAyckfSZpq5nljlPJQsObhZcl7ZE0o//oH0kr/Lrgz3JVSx2/b3EeDxe+/8Qxin5K6KedxIFuH/AaMOEr3gaujGFEm3HeZoAO8AzwZaQEG1oBweclvQDsDEDjv28B6yv292ForfOW+jULbAT2enhMhlKAayqXdBPwhmtzwkEuBX4Cdrum0ygi1EVh/reBQxEgT7hFPCVpsy9oOnRqK+ll96Us8rcPJE1Ev10j6VzNGLCpwP/z0fdt5+uLOEQOcoHcreCxSLsGTAEvmlkmaXLcAEDSEnfd94CvXbYQmh+QtM6twHoqwFPcHFgF3O0vh0E+N7OLbiHZGIJgGwiRa38hX1jt8vxP5qRPilw0l5O9kHScDMEX8FQkh3rIM1ABRWHXXQtlp1vA2mFlveqhZ04GXAJ+K6S3j0cg0hpD2RMgdQt4OooQCTAN/FqIGj21knph8U0kfA7cAewys7aZjR0GmFlmZrOSHgSecJ4D/z8Df3YrmZMeRQbA+wFY/MqBNyXtl7TZrUFjZPobJO0BDgBLC/7/rgtuww6W+v0dj6kzhVifeR2wUtLlmvOAbc7r94XvM7//IGlSUtINxHuBYO5g8gpwFJj00Je7VVxyVJ0BznTzrYq6WRlw2j9PO2+ZXy3gPPCsmYWegYZSgP9QZnYZ2A585allGqWakz7wt/45p9peAB7ufomepc7nBHDCu0XH+7XLkj6gIk+MzpnZduA54LhPdGO04p/WUBjlUXIWCrUb/NnvwOvAfWZ21LPDfME9weA3UXPhTuBm4HCk9QPAI26CrYqEnwLuBf5y3jb43MfN7ErICRbSKO0LjF2SDiTdHhVF2QiBrx2B7ZN9+EpHkrWGLlE8aaSEjZJOF1C43eXq9BEw7/FOXJFmknYWhQ981ZKuR0q4xVtR7RFZwBFJ9/da+Vq2xmIlBH+TdBewFXjIKzGi8vRW4LZCmh3+Pg8cK4TVNnAEOAh85/6eDtv2rtoSbFAXVtKrXbAiWMyhYa2tLGqVnI9rjkcl0YormqsNLOnHT/RuXqhMBeSlofooqzpnMi+sXO5dZg2q5yVRtqAL2hi5HqhRQKOARgHXN7VGlQ90Cw7hcMUwBzC6jTGKpmxrBML3ytIy/74zIAyKue24vtnmWCrA+wcdPzu0tJDupi7Y8j5DTPhBB+PqUyhBORfH7phccXUk7WBuO315AWOCUEE59NjduVxQAFHH6SPgpXBGaZxqgNBE3VJBM3R3mdVgWVEgdFw3+WrNRnVAt2vQdne3q+0utK3Mmr9V0uq3vUzN3HyTRbiX0X+/MgtAWQYotkoCvZW+azxVNrZ0oTOSVjsOnK97ExJJOyT9IWlK0tkKMOCSzzMl6a1hehDXOuiNFBSTRfrpw11Ar4ozQTEoPrqYnalWiX36qrqxVugU1QKCQdsnopNiVScmuW+BnawAeLuDoPfh99bo/4clrXcgtNpSYUkbgRUVW0AHOGJm7fD/C7W1wutuxddeDJWVly8EB5r/F2qooYYaWgT9C01vIP7ClK+EAAAAAElFTkSuQmCC","medal":"data:image/png;base64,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","glove":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAE2ElEQVR42u2by4scVRTGf6e6e4IhIY4JSELMwriYTVwkGbIRUSQOmoV/QXDjQoQRhAFBhASycxEDbgIu/AeyiC4GzCjiQgZBUNRAIAZUlCFMHONrdKa76nPhKbwUXT2PevTzQFPTde/crvPdc88597unYCITmUhdIskk2bgq38gA0Rg7kCRFkqbD7yFAoeJ5AA2dibvSJmle0k1J9yR9Jmku+J8QiOnw+zAp3sgoHaX3JF1QdzmbAiZpzoG550DNZ8EZBiD2SnowA8xRSeuSOv5JJG06AF96v2dzALqQ4z9sYGberwckvS3pR0m/SLomaSajXBwolvj1d0n7JC0HwCQBWOuSjvo4zYHzEW7mTUk3uszeqgPzRA8A7kp61M0+vB/2fyaj+LSkB8rSISoS1swsAc4BZ4FNIAEEbACHgNeAP3sMY94/7tXHzCTplKQbwG3glqQ3QydbOwD+8ACnXYnIPwY0/d4pYGoHY3WTdUlHgI8d6IPAMeCSpMs+CVE/AEilk6OAeVtR+Rt4HTjgVia3tA7wqqQZM4t3Gy3KAMB22bZdmQIec8UbPmZqbQ3gkSK/NQwxVj7zltPW7osTrFmsx30bBwAqkwkAEwAmAIw3i9PcYqMTmVkcbD7kmddoAyDJzExALGkvMGVm9zNto7kEUgUlHZH0LnAL+E7SdUlnvC3aQfxu7NYKXRolZZRb/3iwvz8MLPumI5UXgHOSnjOzjyS1tpHrbwBrPdoTYNWvebLm49RiAZGb9yVXfsPTzTQdbQLvSNqzxRY2HfdxYKFLNpf+vR+46Ne8Pgs+TrVRK5j9/ZJWnJxIMiRH7PdOpstA0kVva6teSZ/lqSIMUZSzLPb02JgYcNzMkm34gq3IDraxjGIfJ8/HNEtZAu7cGsB94HMfPO7SPwGuSnrJQ+IisO7OSjU5wXQi7gI3A39SnOPz6+nAxLLLIPx+XtJhSWs5fauSdLld9udtlrbNlBS5eT8PfBDMvGW8t/n1Z3eYqjJcdYkeEXAHOAn8kVpxYR/gyjfNbNE9cCNnKaTmXbfy4VI8DjzpipdKicWSWmZ2Bbjm6zTOcXJJzcqHViBgrnRKLEiDDXjFnU3UxdFYH3eUKRt0oogTjHqQ8YknRqvAef7n8AdN4sq2w043N81sCbjia77DcPCFpREisecHC8BXGX+gkSdE3B/IeYEXgb8yycjoU2IeGhtm9jUw70uhDfw0Npxg4A/eA64DLeCT0tLQQaPEeviDyEPjrx4ew8xstFlhM5OZJWa2ArxcJVGxw6OzemlxzxI3i25FS5JWP84F5Fni9yWeAu925n/ox+lw4uHxU18GUR8ToKXaAQjYoDvANznkSdWzb/xXPLFUJCUuVCLj+4U3goeqKzPs+LO/ZWYrnqOob/W/XiInL22rWtLfWJbUKlokVVqFqKSrXcrhqmCC5RWlDw3MuWWXkthOhTP/YUDh28Acj0uaAmZrSNpmgIfLqiGOylgGvlPcBzxd4QlOSsIeA04UrQ+sokBCwD81hcD2uFeIRIMIgHIodEpmgktNugoDEByp/Qa8H4CQlPzp+ObrNvCFR4BkoF6VkXRI0mKFecC3kmaz7xv1jVHtAcisRwVKpr+Xzaw9sGU6dWRmZb9DZFW/I1i2ExylAq2JTGQA5F9WD3EC9Mx48gAAAABJRU5ErkJggg==","shield":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAFXklEQVR42u2aTahVVRTH//uc+zQhKQsVoklk6ChoYAMJLCSaSVGEo7TComHRpFHOHEQ2zSdJUlCDJpKTSCgpJyIGgR9REGRQiD61qPy49/4atHasdufee/Z999yP51twufftc97ee/3Xf+219tpbWpZlWZZbWcIkBgWCpEIS9ikldUIILGkAgEJSEUJo93he2s/uJMBozNpAaVaPbSuB7cAR4DjwIrAuBcMAm2mly6T9QeAt4Cz/l1+Bg8DjQMuzJgVwmhUvKpReD+w2S7edwh37u5O0A5wG9gCbKlhRTqu1C9fWMkseNMt6uWlKp9K1Z13Xdg04DDwHrE7GbE2UFT0ovsksdzpRLlq6Sz2pYsV5YB7YUsW6sYBRhTyw2ix02CzWz6K50jUgUjCOA68D9ybza41t4QS2mEXO97D2qCWC4QH9zYDfDqxsLA8wiwdJ90jaIekpSZ6KHfsuxpRbdCyBarm2c5KOSPpA0pm6iVWoo3wIAWCNpLOS1sdHkrpjVLpyejaHmFnGtsdCCMeAMoTQ6ddBK2OwtvvE/y2nIJX/N3s0ZgRJf9XtYOCCYdYvQgi/GwNaE7T4IDDmJF01d4igLA6AROZmIBEtc5idC8CNGQCgXcfyuQDE9064hWbaJCp9RtJVc1tuSQbkbKWnfQ3ouhyjruREttoARERPjbGQgs2vrAlCnOM3OXPMZcDFMQEQ4/kxSfMGQrfm2pM1x1bmxG4bE+1LSZclPR9C+BH4TtLbztL9lFvVpAv8LOlagwyI4/wp6QlTfkUIYZ+klxwz6JPW/9BUFTdufS+63dmod3s37PeuuL1NvjcDl+zdbkUNAeCRpMA60jVgRYORoGN9vxpCeB+Yq6ger5W0csBasKqpQkgwBvyUID5MdYeKMhnAvCtsBG9J4GHgSh/2xQLMZleCH3lNX8BRV/ioozwDAIvKf+5KXCEZcx1woU8/EZBLwB3ebUftAjmRo239f2mhrHBbaU/7lqSTknZEheMO1BRZY4WOtfZ+MUCfsslTHQGf1WBAtOoJZ5ED1nYjseQCcF8yRnAL3ydJn/RhwAXgzhwG5AAQJ7TX+Vs/2p8w6wmYs+95e3bd3vvD+WxZMda7NZT3xvjKwCuaYECc1Gt9JhVL30eBu7xPu8Vsv3t/p+87Geflmsp7AD7NCYHD5gLrLBeoisVxIvsrVnMPwofAG54difLPOOW7GYvttsYASELSngEsADjgDlA8CCFdVyrC3YL108mw/heNhL8e+cDdwC9mnU6NuJ6eDlcCUSPc9QKgDWxt1PoVlto1IBr0BSE52iqANbZw1s0x/HuHxqK8s15hZ/zn+rCgLhNywl0a+jp2HLexsdV/AAt2ZuQEHoRW/M4Md5O1fg8WnKzhs/8BIenrlSGUj9a/AmwYq/UrWLC1pt/G50eBJ4FtwMfuWc72OoL1ZppHjPWSVDx7sxD0qOXq5YBqT1FRBAlDFE0uS9ooaUESw16qGhVt9tQsXBb2Xic5y8stmQVJ+0IIF//ZO03wRplzhUOZIWwYian2OWCF3zpP+mJUsFB0LfMqTK60kz3EdFyYqmDB9YaU7wLfW/QppubqnMvm7rc8ftSu4EPs01Nl/Yp8/iHg1BCxfRDtF4BnG9/wjMgVfF5/cwTKX6oqnEw7CKuB9xbhDr6s9sBiE56JuEOS5+dke1H5r11ZrZRm8MJ0Ut4atGfoOrbMu83SbCnfwyVesIuNvVzCH6C8U8WmWQahlZS7qLg5HmV3vwLKUgAhDZNVYa6lpSg9wiRWZd68pJXvESY/Ar4FNtwSyldkjQG4feZX+sUctCyZlX4x5wxalmVZlknJ38DL65f95cFfAAAAAElFTkSuQmCC","stadium":"data:image/png;base64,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","spark":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAFY0lEQVR42u2b34tVVRTHP+vcGccfaKWEIma/UJs0irIM+4WVlg8REdRrvRS9+o8Evgb1EBH10k+QEhNLzdFJJNMygrAsiBgjDW3Guffbg98tp8O9c3/MnXvvzNwFw55zzj777LX2+q713T8u9KUvfenLLBdJWd8K83Tkw+XtkgbnnctKCkklSZ9JWps3ynwa/VWSypIe93WpmXayLnV6XRtcNin6hPV40tfR06Pmvw8k3Twdl00wkvSxrsqIpKxnIZAb/WWSLkna0YrLFgy5WtLfkiqSLkta7/tZL0IgfWsrsAjY0qzLpqAHLIgIAZuBZcAEsBB40PcHHRyjlwyQOpOw+pDLSgNKD0gqRYQiohwR4zbEi4BSVWCn6427ngyLga6TJSuyQNJpY/a8pNXNxAFJSyU9K+l1Safs+hW3V3E2OCXpLddb3lN53xidkDTpTj9XKw7kcvwdknZJel/S72pOxswRdknaImlh0dhZh/H/MDAIXPH1Y3XiQAA3AMPAPcCNTX53ObARuAtY5W93niylEZb0oUdm3OVoo8HK76+R9LKkNyWdrQGBs37+kqThXkp/10n6zZ0tu/ynXhzIBbEo3F8k6R0r/q/LdyUtqtLGQK10m3XQ/e8DVjvqZ0AZWAJsLzC7/2MgohIRk4WIPhQRl4H3cvAJYE9EXJY0lCK/pPD75W4ZIHL4z6e9lL62Fa5rN2RjABP2iFHgIrDAXGDE969Y6Yp5QXczgHF+2G4/WYDBD06P0WJm+cjtnGylnWym8R8RFWAlcHfhm5lH/VbgtuTiLfT9c5d7ImKiFpS6xQRTZ7YDi437/AiV7b47W+hPJWcAAV83CqVOGqAezpMxHm228xFRsbv/BBwDvm+EWnea+pbMvs4UcK9c7pakX01zm5rO5lLsDkmLe0npgRz52WTFyzXoanq2KZGm9H4nGFvWBoWvzbZys7XJiCibib1iV9cUMMmAVyUN598v5P7SVGRpujm62fQTxmG58GyFOftO4/peB0LV+VZ6Xga+cUD7AjgUEWNVaHUAFWeYtpCUejjLqn3UndngKL/NZGdFlWidNRjVi/XGgBPAHuBL4Hje6O5bMnBLpCfqBZhio5LWAA8Az3hVZx0wUFCk4razJr1MfjfBomiQ08BRG2NfRPzSSJ+n6wFLgDuBpzx93QIsLVSbbFHhZgxSKrR9CfgO2G8PORkR56ftAbZiAGuBF4DXgFsK1cZdDsyA0lNJ2cYGGCo8uwC8DbwBfNuoF0wFgUEvON7kkd8K3G/qSptcvhkPiCo090/guNngEeBnYMyUuP1ZwGRjow3ytCP+iiqjpJwxmo0Byhm0qPBFs76vHAdOtOL2DRsgB4cM0BRp72kbZaM5f7uywCXgFHDISh+NiHNV0nLWaiaIFlZ3slp52BuUm4FHHDTXt8ADfgRGgE+A0SqRfloKzyT1LS5ZDUoalrS7sA5QlHR/t+sP1toX6PmDELnFj4HcgsUmK9noXCC1UZrVJz9y84Slks4VZn9tmQ12fTJUZ76uq0VcBPblMkS1RY1R14tOYzrr0ILo/hpBNyl7oFt7+zNtgDTCh80esypLZhXgYE+t5sxQLDhWWBVK5Rmv43flYEMnomzJfOFwYZSveUdEjHf6uE4nDZBwvjdHkfN4P9DzZ3vatDd4vaS/cumv4k3SDXP+tGfK75I+tQEmprMrNNsgAJA5v+8t8IEjnrpmc90AKeAd8v+lOvyAuZoOh+z2knSh2TNCs9kDEgzG7QV4nv+HN1A1HwyQRnmf0+FBL7CUYH4dbl5pFvg8LZ4UnQu0eCSX/2M+/sChN3Zz+9L/kVNf+tKXvvRlXst/2MaEr/Vm4jQAAAAASUVORK5CYII=","swap":"data:image/png;base64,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","bandage":"data:image/png;base64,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","ban":"data:image/png;base64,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","list":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAEuUlEQVR42u2bPYhcVRTHf2dmNnGz5osEYuVXYSHRIjFIRAiIlaZaLMQPkIBWQbDQwhBNqVhokUIRW0FcrSQQkJWARcSYSljQYo2NkJC46weumZ33t5hz8fqcmc28d9/MS/YdGO6bufDuveeej//93zPQyOYWq3oASaXGMDPdtNqV1E7xjrJKnLYFzAK3ARpjvLDrMrPVm84FfMcMeB14CZgrMJaAHvAF8BpwtZYuIclyn47/fkLp5Ky7Qjs/3tQswP1bZpYNMftlYK//1Coxx3VgBjhoZheHWFsb6BWxjk7RXTeznj/vjBRpbrq73e/bY/r+IAnvuFPSsiszC+81s19dSWFeqtQCwiCSngKeBw5Hiozft6Pkzufld1+oRUESYAlYAE6bWbeIEsZZfMt9733VT76WtGdc7GHj+LyZ9SSdAt4Eur7Dyu1I/t1lA5VybV5ani22AF8CT3g8yJIpIDL7fR7ctvjAleOIMaTrwfJJMzsTNixVEGy7/x0FZl3jYVc+B74f4JtBHgR2FQBC5ov6NgS5AbIHeBHYGo3/NHCmqixwj7eZK2UFeM7M1qaIQx4AjvicOsDdG7hMKQV0B+zUnKT1ERagG53MEBe1DXy/t8Eckypg0GQyM1uvNP0MyUhmlg2I+GPFpRabXDa9AjoVnv//d07w/vIHGLP1OirA8nk3jgvx+eGWtAAPSI8BrwCXgbfM7EdJLbcGSZp3XJAVcL8QYK+a2ek6KaDlO7zfoWgw8UclHQDWXDnzwGeJXO0uM3u1VgoAnvGdve5KuA942MwWvf8RR3RrDlmLSM8B2JE6ZYFgmud8coED/A1YchcA+MkVfrtD1yKfbd5eqpML9DwGnJV0AjgOXANOmtkvEav7gcPUA2VjAHA8AKFJoa7A853ys/d1b69J2h2QmbdzIR1WSWdH4y36XP72djHun2QalB9B/4z5g0E8YgIeM6slEHLCxMLzoP663DhVooAosA48AaaadMpDV2ooHLPF/wlSKU+LN+rfk0aCAfIeBlbMbCletCNBK8AO5VmiNTP7K5USOqmu1yRtpU9PHwW6kt42s5Me+DLgDuATYH+JuwIBq5KeBc5PknYalQb3et+xXF8m6f7g95LeSEiBfxXNbeppMOzkPv69ysLh7s7I77d5G6CwCowTrslm6wSFQ2r7CPjZJzdD/1b3fIQEFxzFhSuzzpiftsPgFvBhnYJgCHKXJT0EvABcAT6OGGTM7IKkQ/SZ5axgDDBg1cy+SwWFO4lJyivAOyP6l+lfrNx6adChcLiqJn9d7ZxAitskRe+qHRTWiFscJnZ6a0jRhhRtSNGGFG1I0YYUbUjRhhRtSNHJHocnTopGNckTU4AGfO8FjC9JqQnQEdL2wsj1DeaYVAGdXN3eDLC96pL2IRLcYFfOEjtVKCAs+oIPFALMduCcpEsjiqSqlB3AwZwCLkYpPktWKOmPc8AP9AnOLDr6TlvCfws6wCEnX9IVSjqOb5vZH5JeBj6Niic1hZ3Pl9GZr+W9cRZfJvcek7RSs2Lpd+OC7irL5UPR9L3APPB4hO1twmYffH7BzL6ZWK1iin+D1WVOVtIdWilRWZnL2DqSLY000kgjtZd/ANfHL1QYL6iBAAAAAElFTkSuQmCC","pitch":"data:image/png;base64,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","news":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAEaklEQVR42u2ay4scVRTGf19XJUp8JI5EEEVxExCEgBLxgW587UTFf0A0jAqKO1eCCG4EwaUbN2qQiAqiEHGhqOBrRrMMBjEbN0LUJAbJOF31uZhTUDY9PV2P6arB+qAomO65fe93zz3nO+dcGDBgwIABAwb8X6EqX7Y9AkY9X1MuKW99VNvJTtlV2yPbas0CbEuSbV8D3A9cV8eCtnPN8T4DfCrpRHneTZhUmD22X7R9zv3H2PY7tpeKNdS2ANsjSbnt14Hl+PO4xHgffVoS7xXgXuA84MqWUJx52w8Hs2u283j6irw0V9t+bSv/pS0IyIFjwH2x68VAZ+Mz9cQainlcUUSCeP8OHJB0ZjN/kM5wepntfcChCH3j+Ph94Mn4wbwnpj+KuTwBvBJzE7AfOAh8Ed/J5iJggllNeNpVSad7Gv6+mhIZZobvtMbv7AnPmgJZE9EREcabOLK5hU/8TwZcMiNEtkZAHppAESEuAx4H9s6pDYoJ/yLprSJMlc5n5aNlO405Vd6MtIHF5RFrjwG31rSAO4GnS36nGPOp0tw0g8gR8KGk43UXUZsASWPbj8Xi1yqabeGkloE3JK3YTmxfDHwE3FFhrGds3y7pZJ08JW3od/bFTiQ1xsrjuTwILaLOzUGo5zhOGbAEHABO1pHmTQkYl0JQ3fCVlRziGnAauLbiOL/N4/C2g4A2kqFijETSeduPAi+VJK1m7H4CvC1pZUIALYyAVvP4OArfAQ9Ule2SsoU6we3M5eNobOUD3IYU7x0BRYSpkrI3qVKlPVx8bnvvHFbgja/rzzoCqI8EjGIhh4GXY+GjLXzGyPa7wHPAhR1NgKT10AGvApdW+Ndl4CjweUUx1hoBbuj5NaEL0ghxniN8ZsBu4KImeXQbcTyr+ZSFUAqcA94sKctZTxKL/x74ceE6IMLVUeDZUiWmChLgW+CHGCuLjHDZ9pE5zLlwkKuS/upCCaaSTti+B3ghNL2qpMPA86H+/lOukvRljXR4vGgnmMfEjwOPNCm9T9bqKjZh8iZ+KG3ouR3mW0eRqSiuTBk3q0hip0rQNXfA8zQu5tmEzqRw49ZTO7mDmmSlaTPyN2qDURjxgnuFZSmcdUGAbV8dofCmDgjoVgpHTfAwcFfHKrpTKbwn3heAXQtuk7UihZsqwffYaEdd2dHuJ51J4ajhrdo+BNwwJbFZiBPsUgo77g+cAk51HAo7kcJF9WbU8VWZhUthTZJA94XU2mX6tEbBYz12PWlSi6P9cpqB9ba7w9Na1VfFrq9Bv3oKtvdvEimoc0WmqM9/DdxSuiKzDnwz7bZFD3CQjV5hYZl/AzdK+rXSFZnCrELtHWHjmsw/QcAu4G76jSzm+VksftPOkebIsnaHzLwtdl89uhs0rcbpWPwfMeefI2nK66aa2F6y/Yl3Dn4KgVYc5frd3fLZsf0g8BBwfY+vyn4MfCDpbHHRs5WiQ9PKTUdN1tavyyctNEO2O0NUqcQ+YMCAAQMGDBiwKf4FSyUn8ggAccwAAAAASUVORK5CYII=","folder":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABq0lEQVR42u2aPU7DQBBG3ySmSEERGmrOQE0HLUdB3IeSCyBRUlIjoKRAHICfiFQgEn8U3kgGESVxbMUh35OsVX4cS29mdzaaBWOMMcYYYzaSmPUFSVmNz8sjIt9o45Ki9RkgKSJCknrACdADNE/GTIs80AEuIuJOUqctmTBLwA7wWuPznoB94B1QRGjVAjqzMhZ4BkbAVxqrXp/AHnCWot9t/TyV1Jf0poJcy/OVxtPJAisp6rzaLiAvSThqKniSuvMKyVaw5nTS1DqXdAC8pPeXXQ8EREQMgPG8N2UrWncE7AL3wEdNAlIC6AE4Ay5T9RlGxKhqFegDj0B/yTI4NWINih6k3z+OiGtJ3YgYtyEDyvKbKIOT/UU/jVttmwILbcUrMCmv49J0q7wPWPf/ObHsRujfYwEWYAEWYAEWYAEWYAEWYAEWYAEWYAEWYAEWYAEWYAEWYAGbQzZnry2naDE13dCkxqarSq8rCwhge80zJVv4w9LhpSFwSNFhFcUBp6PSfdHCyN8AVxTnkgBuf3WNzaInRbt/9PRFuxd2/TqdKofaGGOMMcb85BtY4oRgfgoe9gAAAABJRU5ErkJggg==","settings":"data:image/png;base64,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","key":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAETklEQVR42u2ZPYgdVRTH/+fNe6wSsoSNHyCGWGiKKEgKNSIqKsHCxk4QFF21UCxE0lgpdkLAwkb8WEEEKzsbgx8YBTVEI6JhUbERC4PZ7KKFu+/N/CxyLhzHeR/z9oPsev9wmXnzzr13zrn/e865Z6SMjIyMjIyMjIyMjIyMjIz/G2w9nQGT1GkYB0mVmbEjrQYYUEwgVwCdHcUAoDCz0u+7kg5Jul7SfhdZlnRa0mkz+zP12RGMSKsJXAm8AJxhOH4FXgduqG2Z7U154HHg96BoBQyAfmhl+H8VeBnoRSNuV+VfDYrVFa28xd/98PtzYG7bGaFB+X5QNK1+2aB4lFnz+5PALqCzLbZDUH7eFVirKRaxDJyvPYuGSUZYiGNf7NQ34DJXrgwKVYENC8A9wOXAHHAz8HzwE2Vt2wDcddEbwUOcXJn48mmvnwNuG9H/Kqd8NMLA+34MdIEZv25WK9bLgBngJ3/pMlxXgVtdrucJT2JMJ3j8OeDn0C/6iH1bGbpbJUJAx8wq4JCkUy5nkkpJhaS3zGwe6JlZf8gYPTPrAw9Jejv0rTx9fl/S1z7uRidIaY7PzOwjwFolYYH+jwXqElhwu690MYEPmQX+GOI4twIPjPI34+LxNeFwg8uvSFo0s8ot3UytCxY3SX9J+iGsTEIpabCJ7W9/56eCDv9BdxwZhtCrP/Fh48JWWmv4q9iCc87Y7TXOAEu1AZE0K2k/sOKMKEcclQEukXSgwedULRXqDFkgagrXsTLK33XGrPypmlzlRrvfKT5qC3Vc5rCkq4NjinO3acNWuTOkJpHw5jRRwMwMYI+kRUlXNDDjoJmd9ZA3SF42FElkZiXwqaQ7QhRIxn1S0o8uW414PyTtlvSOX6M/+lbSsy77iKSHG6LNnWZ2Ih7j26bBb9QSoTLk9Xtj6KzHXOC1Wp+UTZ5pm5R54hXPHwDHg8xzQ97z7mmjQFqpY25VC5avJN0k6QvgUWCvmVXu8HYBR4APJT1Ro366fykkWsWIlrK5PUPYmpKwQtKlLRz5eCfoyhRmtgi8IukZ9/69YITrJC1IWgK+d0NdK2lfCHVFuO9K+krSu67Q2qgEJWzFYdQlVKfKDTVAWjGn9VF3ZocbjICkOd/n/yqKBuUHPtd5SQ+a2ZpnmxuZAfbcyImtlV+7bUNLPZlJytwn6WTDRMmxpWdVeF4F5Zck3Wtmv6RUu21aP+bZWZ9zxq89f4/lSZgwaS1w1ut81I64fXdMg1Aeq2rVoANtj8CpaOKHquUw9qrfnwjV5x5wzE+aH/h1fsMqUHEQd3LHayWvJnznxZTeNOf/cJ7YDfzWMP57660r2BQfQizRFzgo6YikG2tl8W8kfSLpyyA7De3jyfQWSS86vU3SOUlPey6SnGVRo7q1iv1tcoRJa3ptZLfjp7GUhjbl5Bv6ecznsto8O/fzW0ZGRkZGRkZGRkZGRkZGRkZGRsam4B/8Uigsgx2hRQAAAABJRU5ErkJggg==","logout":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAEG0lEQVR42u2bvYtcVRjGf8+d2bCxiLuronZisFiLiEVEEGEhRbDxD9DaIDZqJYgItoJoq2JjI6RXErGIoCB+YBCJRbSOze6iCSHJzr2PRd4rh3HY2blfc8eZBw5nlt2995znnPf7HVhhhRVWWGF5oVn/wbYaX4TkhWDL9qCt57ZBbKM3wLYkOUg4AbjKDUofGfMdSTfTd/SKgPJkYvNvAS8AD9bcfErCDeBL4A1Je7YzSUWfrn0W4yO3i+9t3x/vUq9k3vabscjbtnPbRcx1RxHjdjz/Ykn63EUgOYV14Ffgkfi5rcXlMZ+SdKUrURhOM0+2jwP3xcadyO7fQBEkugLxBu4BSstSPuth4EpDOqYeAclm8+SzgL+AJ2Ougiw2fAk4NeF3nWFYUVQM7Eq6XlPHvAc8mpy+gN/HzGQvCJiEtdATqrpYSZ8e8rui7wQ4dERlVzaszPjtyrt0hobMEZLyeZv6jAWCbTXtIywUAZIsqWgyKMsW5eRj3rC9LSm3PVy6GxA662vb5ySNmgijF42AO+Gaf2j7bUl5WKJsWQgYBAkG3okIdVhHLywaAeWaFUS8BFyyvVVVLywiAf96ohGjPAN8Z/t06IW1XjpCIadVCb/rcv53vQNgBDwGXLT9sqTz8S7X8igT07Npey8SFnnMe7Y328oST1nXbqyhSLJJo+Tza2kma+43oExs2N4BdiLyq3oT1iOHMB6hDkIxFsD7th+XdK6MNyq53E3dgFIx2X7X3eAg5gu2N6atsUsleCPk9VbMVcdRbvUIOBtO085hecas4xT8oIExi3XbBk4elv8cduzEKMxXmxjFvq4Bz0v6MfRQPm8CbgL7YbsHFZOoGXerUpqy+d+AM5KuTVOCOkIpbBP4A9hMNPg+cFLS/lHLWbbXgeM1S2r3Aj8DG2PPcULQeeBVSX8exQIMO4zlb4UCrGNSRxPyj2VCNQM+kPR6Yn7zPnmCqqlAPUF/5Ik3+IqkjyMo8lGTql3eANcgryzSeEze14C9UHbfRmQ4YgmCoSI2/wPwdGx+MOvmF5EAJ4r4AnBW0tU4+XxZ8gFbwCeSngsrlFU5+V7UBSrgGPCipM9K17a1ClJfw+Gm37lwIhDKzktLQNPltOG8+48muMXFMhVHiz5UWiqLT3mCYx7aLK7tExHYpLg8S5DVRT1uM0lEllZg1/axBt7xzYSU1pk2u1Kr3AAlyrKU1xPAVxGd1cF2eHZuoPO0NQIOIowtkgUOgWdpvk0uA67ThwaJsi84GqE+j789GFtw3eGE5AFwFbgc8p/3piPD9gPRyuoGu0TTUeqV0113is6iDLdsfzFWhWkKv9h+ah6b1yzVnfi8DTxEs/WCn6J61K9O8QnioJa9woX4ykzWgrkqFuZrMyussMIKK/yP8A834L58IbkeRQAAAABJRU5ErkJggg==","user":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAEDklEQVR42u2bz4scRRTHP69nD4pk10RQ40X0EHQNxkAwYCAHY/APyIq3CILkKuLdXMVDriGB3CV4yykeRBAiIWRxiV4UxAT1mh8mbrIz/fWwr6QsZt2emere7kl/odlZdqamv9+qV/3e+9ZCjx49evR4fGFNf6EkA4ox3y2gNDPNpdKSTNKgwvsGkoq5WgGSBmY28tcLwEHgNeBFf8ttYBVYNbN76We6PvMD//mspNOSftLWuCXpvKT9/pnCQ6bz5N+V9HtEtJQ0lLQRXaPo7w8lfdxpEXypI+mjiFhKNEXp7yn993NhrE6JEM38B05kuA3xcUI88tdn4zG7QL7wn29Iuu/EJyEfI4jwYWdE8JgtJH0bzf60COLd9k3UcodCUcPjrgQOAUeBETCY8f5KYAk46UnSoLUCRHnF+1F2l2NMAe/5xlq2WYDSl+jhjIlWSJtfBXabWZkzDIqcqa4v/yVgX8bxzWf9KRch630XNaXXCzWMW+SO/zoFqCtpKVo7oJnJY/Mu8GvGTVAu6APgl4zj1qJoYWZDYC3U9xkFuAX8Ge01rQ0BgIsZQyGQvWRmj+rYB3I3PUzSk5J+jrK5aRGqxqGk5TjV7kIhdCLK58sZa4EzXSuIgghnovq+nJL8ldAm60xJ7GEQ+gHnoqJoWLEACuSvStpTRxHUlAihNP4sIRm6QMPo2khWyZeS9nQi7iuKcEzSZSf6f1gL9X8T5HeiK7wMHAcO8N+u8HXgG+D7uOCZG5/ANzKbZBNlHnwBJ21J0qW05+9LfRCluY04RVZzb9DGmRs+w4sRWQPWzezvrVZDXSaJ1U3cH4f7gDc97l8H9gLPJx+958XOb8APwBXghpk9iD3F1rpFqfcn6RV3gn6ssPNvhZueR7yVNl1bmfn56/2SLkhaT8gMo2f/yJ/58TVK3KI0c7ws6fhObJRV094XnPjDhPRohlogiFImQhxuhW2WeH9/JMRL5UXsLm1E3qE1HhJJhncqSXFzEx8nxL/eYVRzWKPGp4twdkrvb1aU0cb6naRnGguHSPHTDc76diXz1424yFHMr2RoduQWYaqmiU2Y4Ah4CbgGPL1TB63GYMimF7FiZl9NcrymmKzzbQI+B3Z7s7ItTYowOV9IWtqcr2qhUExSzkp6G1hhdte3DgFGvjo/8bZ5UUdb/NOcpkRmhErylKRdPmE2swBuRIwk7QWO1Own5LDRn2PzbEKl+ywqKot3cRZbFvtsYaKs5HSGwpJ/J7cvV6N5ekTSE1WsuYVqe6AMeDnp1rS2++ZhsMvM1j2ENdUKSA49LEfev7X0CqdJFv1+t+U4yUGGO3Tj9HsZ5QV5MkEPgcVoYGt5CAD85VZ9j1y1QKe8ubn9x4sePXr06NGjRzb8A4keh5IUoJGUAAAAAElFTkSuQmCC","calendar":"data:image/png;base64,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","edit":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAClklEQVR42u2az2rVQBjFzzcJFVd6BRXtA7hyI/cKogvBN/AV1L6CL+FeqBt9AffdKmoVhfqnKN269m6Eom3uHBd+wWFIbJKmMDOZA2WSdErzO9+fSYYAWVlZWVlZWaGLpJA0k4V3js3U4I2Ol0le0+NyavAzkjsk90nOJ2GCB/+O/7QkuUjahBb4Q5Kr5E1w4M948LXSNcGBv0RytwF+dBNMSPAiYkmuAzgP4O0R920BzABskVyISBVtJjiRP11HVM83/5MFaZSDA3+R5CPnqa9M3gSv228ryOMaImkTWpa6XzpujmSCiW2dJ8mDEUz4QfJOkC9QR8DTO+9rgnWub+j8Ijb4oSZYkpUe3w+uBHrC9zXBhX8QXBMcCN/HhINU4fuYcC9V+DYTirrLk7wde8MbaoIJcqvshODp1ftTzYLiOJEvT/CtbgZgC8ACQDXS/6LzBvtRzyEidgqRb1rqJpP2Sa/zGT7DZ/gMHxW86M+5ycHX0Sd5iuSrScLrONcbrWKHNwPn39LHUI70eGsBFAA2ROQJyVJEqhA3Mwsdn4+UAeGnfUMDXCP51duFnQR8Xf9XSP5WgOjhzYC5NwCsad2mXfMt9f/sGMtfXGnfUP8FyQ8D6z9ueB3XSf50gNKH99L/bsflz2qGHHrf9gQH3/VG6g8V504ja2ps1LmFjm6TDbLhdTXAahlcd66tnE1Ko9Du7/YAbAP4DOCliLwnWYTW7csu9a+7vGcBXNVI+3+3D+ALgNcAPuHv9z17LqzuFq9CK++y4/q/AnATwAW9tgSwA+CFQn8Tke8tvUMA2GC2rgcYQGfuQwBvAOyKyLJhpajLwAJgiBFva25DH41N/VYYaoRHM8CJMDWliaysrKysrKysiPUHLagIFH5IndcAAAAASUVORK5CYII=","trash":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAD+ElEQVR42u2bvW7UQBDHf7PnQIKA8KGUVBRQIYUeIUTBKyBKeAOgjUTFU1BQ0BBqJAroQECRdAgRIUGBoCCAkiAicnceisxG1il3Z3vX9h3xSFbuJvaO97/zvXvQUksttXSASaoWoKoCdEo+nopIOrXo2uRDx3BTqQGqKiKiqnoMuAXM55SpdqXAsois+bGmauVV1anqKVV9q+VpXVUv+vGmCYDE/t6xiWyrarfAxPv2jKrqUxurU8W7JhVjMW+qnAAO+Grfx9ECMGOmcCRjGpMBQA7nJnZPajYvNoF1oD/GJylwwgCQXXEqmTGHP1zCTyQlJt8Rkf6Y27p2by8zqQS4UECUl6E2sX6eiFE0bCYlPHtfVeeAWZuYjFjJF8BtW1EtoMZea/rAE1U9aSaUDokaHqiNysKgR1dVbwL3zDbdmLF3gOMGVqlECPgOHMoROlPgkQEuURMo74FV9apOPi0ViRquoKZcNaR3Mio97grGP+fVM5O5ViRqFHWCfw00zRnO6qTUIkcvug+wLEyB88Ar4OQE52HXReRxzmhVygkuAkvm3DoBlV40F2VhNwUeiMhymXBYW3VXQxruKq0GTUDHHM4V4LKh7xqweQd8Bh5635RH7WMWO/cnIOy9CekbJAF2B/AcuGvf69aAnr3/s0xIT+uuBsVCTxMmQKbKrL0c9hqwaSvRyXn/oN8pyt/Pf/0MAcAFArBmIMiYzEsyVwh/PwBWQ/oFoSbQyTFGD9iyzzPA0ZL8YXSoCQ3wOUEX2BiyAj4cvQbO2nUj8/8i/HSIBvRGyK9OA6zb60RkS1U/AGdGvEBXRH4ZaBsB/EETFJv8WpMmQI5aP9vKSgL4w9Q/acQEMk7oYx6NsbaWhvD3ccJfgD8hKXpMAOrcuNgDQES2rQOkdQPgaa7B2mc2dAAXYRVW6tpo3Uf2aqjsGBqw3gAA0WTHAODwQTeBD5a5SY2OUAbMT5sEwBdEdZqAl/WjSQ3IvkyfZnqB0hgAPh22dPTdiJy9iolHkxusAZaANBEBomiemxRbLOt7QjvVsQBYrTEd3os+IrIVkgYTsY8324AJRMk/3KRkZE3JTCKp46h6QDJb1S6AH70OiHlIapQJdP1ujar+DuBXUoXG0oAvwPbAsRm/MguqesU+L2aeLcKXqvoQEvE06CfgdKwMjfF7gpdE5GXebfCqTWBUb26wteVK8iuJPC40C7REZFR3VkyOG3R2BfnZ/H/LqtBgE4hSDIlIcH++oNl2Y8mLeVR2xnLzfg0VoMR69ySSGaXAe3YPS9RxZOYbsBnjKEwSMTd/BZwzDagKBD/2ioj0puoIPf/7b4b8ie7aXnyaf0vUUksttdTShNA/zdKH3tvNHJYAAAAASUVORK5CYII=","plus":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACj0lEQVR42u2bTYoUQRCFX1TXRtAZx63ulPEALjyBzF0EVx5gPIBLwQsIIt5DXAjunAuIKPgDg4wy01Wfi4kaimZ+MrO72urueJBUd9GZlfEqIiviZbUUCAQCgcDGwv7nxYGz65sZG8M6MOkb353bFOOr3ucdb9VGGQ/sAe+AH8B34BPwBLC1JaNzceARF2N/bcMBqIAa+ODGHgOtt6m3I+DO7AI5JKplrfZm1kraknTPT9f+FDJJEz9ek3R/mXNbdrwhqbniN80yJ1SNMPewdSdgVAgCgoAgIAgIAoKAIGBzUc+r5KRmf0Bqlmc+vpUURLnKUl1Q0rYF8hXe/yTht1Mff1padptZs3ACgKobGNhxo3Lv0HZCn20fv5LUZhBskg5zjE8uPNz4FtiTtO8lq2VeBzdq64q+vyWd9PrkeNk3SS8lvTiNBmu1JCVnbEhWlixRx6skvZf0wO9OreHK4Xnk8e6OH0vaNbPPLsZQ9BjsKTk3JN09R8kpaSkElbZsZalahQ2UQuXJ5k6EzAx/Fh9J+qVTuaodueHd/L6khFSKB1Rm9lfSc3exSY+IkpYSx6UND9G3kg48J2gXJWkb8Aw4HPHqPwVeA7d8vraw2O5WU+C2pN2ClR9fTF/5cTZOu+9PJX3seVoOvprZQX++g+zuzNG/9u0wfEOkj8aPDxfhrYPUAmbWeF5ghR5wM6HvdSe6xAPIjfm6oNpqC3eGAFIMap1o5eb1oQcEAUFAEBAEBAFBQBAQBIycADScJDZ6AjrZ6jLj67UkwCu0P5J+nqMsZSs5WuEXJR/PCBhNrxR+40LGer43fImylK3krOzr8hcoS8MqOWMNh3mUnJX/w8SMssRC1NtAIBAIBAI5+Afo7k35uNwgtgAAAABJRU5ErkJggg==","lock":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAEpUlEQVR42u1bTYgcRRT+vu6ZRRc0CfHgCh5ETcRDYEWyrIIg6CEIevCUS0QRFm8ac5Ogd4m5GMhBxIPgQYPkJIboQRBEkEB0RREUFD3kYIxuEtmZ7s/DvoKi6NnZnq2t6h3nQTEzdPfrel+99+r91AAzmtGMZvQ/JqZ+oSQCKBreLQAiWU8lAJJKACBZjbnPgVOT1K4HwFacbmUl3QZg0cZem8MAwNcAvif5uw9Gao3YkVW3709KelfSbxpN1ySdl3RMUj/ksSuFl3SXpA8CQStJg2BUwT1fSVryzGJXCd+zz0cl/REIXXtC1t5wv4d2n+xzxee5m1b+2UAQbQKETPBh8NtpxaldAYJTVUmHJP3pragvlE9XbQwbtMJ9d+A912mfIImSCklzki41COyE+lbSCUmHJe2z8aCk5yV92nB/ZeO6pHs76xM81X8tUHtfC05LmhvD50XbDSoPBPf8BQO56Nzquz1e0hWbeBVM/hVPU3omCD3N6XkgLns+IARhqXOm4E38qWCy7vMju953YG3Ca84+Xw54OMf5ZuccogfAew3q/6+kA1u1XU8jSkk/Bn5Akn4wPxMlio1lS7WtyCGPb2Vh7iqAn7Ya1lr8X1jO8Injb7wE4G4ACyQVwxcUMezfJn07gHu8HMMlMhedUO3YigAuePN0POcB3Bcrl4npTeUJ7dN+7/rWs7QN0O4Y8Wy0BKlIkGkenACA7TzbGQAcrWd6tjMAEB2uV/RiFj3GXW+xdXEMT8baBnsRkp+C5FDSYNRt5tCqFqwHxn/UM0PbBktJY8tsOwKApNJeXFsgtH/EivUl7Qu2xnFUGmDzI67vkTRP8kYwlzQ25oIaSQcBnADwCIAFAHsa/MoQwD8tAXD33grglobtdg3AVQDfADhD8jMvHkkW9r5gWVsX6LQLoVMJ/4T38kGQtTVRvY2xGT+/fPb6JFki26a8ppaXANxvEVnutNQ5WAFYJLnappzeRmUKs7FlAAfshWWHult9AEfbylVM8KJlE77uWItPAA63zRUmcRr9HD3FLYLQTxEHxNpqam+lGMmclCUUnlD4ItDAOlFukh0AJ+jPAM4D+BvAEbNfpTavIpPw7wN4iORxkm+QXALwqmuLTysArq73C4AVktesSty3WP4tAB979cSpBeAcyRuS+iQHJAeW3hYA3kltjzk6LGsWVarBe19PfXKlyAD2kab6gIWuz8QuenYNgBrAkqTjLnGxuL2S9BiAl1KH2L0MJjcEcArAOsm3DYiHAVy0SE7TagJhxLbg/d5rwlfTHgf4cft6UDVSjhwjZ4e19IoXZcuS2VQAcNMVMiWt5ZpEL2MB4wFJj9v3xVxHd3Okw07tj9mI2QlKkg6XkWw17CbHcMjlTgLgJnvZVooRTIGRW/OrQdAVdRusLYb/AhtNCXSwLniurSkULQ8sFCSvADhp6ubKWkK+gGrdNPlDkp+3bZNx0p6gpLMAVnbi1MYEJvQlgKcB/OU1Y5MciT0q6XJwFjgl/SrppHe0nskOIHgN0gIbR1nuTF1XAPAdyZvBYa08f4hAxjOK2zkswYinQ3I0S+rkqz6jGc1oRtNE/wHvrSQnSTuoiQAAAABJRU5ErkJggg==","unlock":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAERUlEQVR42u2bv6scVRTHv2d29oFF1JBGrRQxAQshFnk+BW20CIoW2qRRFOEhNhrTSYj/QEwlWIhaKBYaJJUIaqEIIsRA9FkqKFqkMMaYqG935mPhuXC5zMt7s86v3bcHLrO7M9y553vOPT/vSkta0pJ2M1nXLwRMUlbxbiRhZuVCAgCMJMnMim2eC+CUZsbcA+AStyBZYI+kgz5u9DVMJH0t6Xsz+yUGo2uNaEXq/vkh4E3gZ7amS8AZ4ElgnM4xl8wDtwDvJYwWwCQZRfLMV8BqtC3mivncr/cBvyZMlxGTZTTC96k/h1/X4znnSfKPJ4xwDSBwxqfJ96AVJ+cChKCqwF3Ab5FEY6ZiuuhjWqEV4XMA76lB2wTAgAxYAc5VMByY+hY4BhwC9vq4E3ga+Lji+cLHFeD2wdqESPVfTtQ+1oJTwMo28zzr3qCIQAhzfTRIANzXC9gDXPCFF4kWvBhpSu7aYpHm5BGIa5FNSO3FA4PbCtHCH06YDtcP/P44gHWNuVb8+kJiLzaAE8CtAbghAvB2hfr/DezfqepGGjECvgDeAu4ZtAeI1PqbyHAF6Z8NTM3qVWKgm5Z83gTzZgZwvaTbohwjxPCf+P1R9NvOEhWzMtrr5XaJVC8ApOlsxe/7ovuzgFu0qb1ZB5nmgVkB6CId7sKfbg45es0Wseo0NAAGTXmTVZ/t7jftwpqwEXkD2V9mZlNgstVjvtCirzpjKwAAI39x8NX7ttCCMbDX7zVh1cMcm2Z2NVlLNwYqFCuBA5KOSbpX0s2SbqiwK1NJlxsEINBlSWclvWZmn4aArMu4/xlPW4dAp2YNt2dl/sHo5ZMkd6+isqUxiRKvE7OkyVY355d0naRzku7w2L7vvDwYWCQdNLONOv2EOiqT+R5bk7TfXzgaUHtvLOlIXb6yGV605syXA+txIulQyBzbjATHAw1vzdfWehzQlKspI0lZQ9uJPusBdZnPEg0s+8hN8h6Z/0HSGUl/SDrs+5eut1fWE/PvSLrbzI6a2StmtirppaSUtnAAlM7gj5LWzeySl8nHHsu/KulDX1OxyACcNrOrwNjMJmY28VQ5k/TGbiiI/OlRJRXW+0rXVaSsB7APe0RJ1A7LPXR9rG4gM28AlJJWgaNmVpjZ1K//APdLeq7rEDvvYcuVkk4Ca5Le9bz+EUnPeyTXqSvMeyrEIukJH2kkZ4seCAUjVyRttFEfOUafHdfREMrzu74vsASgx3RYLZXHWgdgNGAQRm0CEJg+79baBiZ5JG20WRMsPYb/XNLFrkPWHbrW03W3QlazEZmZ2QVJx13dQlmLHiW/6e78fTP7rG6bzGbtCQKvS1pP0t2uJR7W/6WkRyX9HjVjOzkTfAQ4nxyG7pJ+Ao5H/y2wzk5vRA3STP+dA7qp67qCpO/M7K/4tFpv/wjp85Dm/zl4YQ2eDunDLZadS31JS1rSkhaJ/gUjWw/OUkhVHgAAAABJRU5ErkJggg==","chart":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACrUlEQVR42u2asWoVURCGv9ndBIWoEUwKfQVBMVjZaCOIvY1YaOMLiI0+gJ2Fj2BhYyNI8A1srMRGBAsLwSJC7JLcu7/NLFyWu3vPTdY1u5kfDnu5ezjM/Duz55+zA4FAIBAInFjYEI2W1Gi3mWnUT0xSfpT7Y4mA08ApQO5Ddd01s1KSjS4SJJmkTNJzST8k7Uj67WPHx2dJ93x+Nrqwl/RMabh1mHQ4zk/eJJ2R9EvSxEc5Z+z59X0qAcUgtiozSVoBVoF8JufryP3/tYq/RWsPKU8ElIlzp6mLZiPVLTZWAjrHiSegOE5S9n+Il6JnxzNATY76tlX2SUTR51M3s9J/n6/JWJyY3VFGgKTMNfo14AWwVXtbC5i6gHkK7PSVEkVP+S5Jm8AHYKNl+kPgEnAnVcgMYRfI/Uk+cOf33bF54wC4DWx5xORjegmuu5NZi1CpZO7ZMeqASaJCs2Wk7JAIMI7hQU1I4SAgCIhiaFlR07Y3T4d2GlssK2d9O1uk+TUqAqpCRtIGcB84N7NdlX79Drwxs8mQSCiWKGSuANvAxZbpjyXdBf4MhYQsMQIK4JU7v+dpUB/7wA3giTueDT4CZkJ/HbjqOn21QalNPR1u9lXJ9bkNVpWaJay3P1Yd0PmRdAihICAICAKCgCAgCAgCgoAgIAgYBAFdVHdKnGP/0IZDV4P5gi828vu2oFBqc6Js+TLUlQ3pBHh7Wg7sAu9mDChrY+r3cuB1rSqsOrveuoErDWtM/HziG/DJD2DLjmzopFHxgqTtlu7MPUkvvZ01m9MZgqRH3uzYhC+SrtdbXbuwobPa3Q1cm5OzP83sa8LZ4iZweU4qTIGPZnaw6DzxsDZ0EgkJPUBHamVvW6MLG7qIgCYnVPUAJXxcaTIyqUHqqDYEAoFAIBAA4C/dTka/9Jbb0AAAAABJRU5ErkJggg==","flag":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADG0lEQVR42u2bP2sUURTFf3dm1liYNJJeEAw2FmKTQu3tLPzTWQgi6AdIa6dYiCC2tlaCpSIptbAQC79AiJUR1yxKwJ05FrmDmzWzO7szzs6678Dwkp0d3nvn3XvfufftQEBAQMACwyZ9QFIERAMfpWamhWBLki2sBUgyM5OkU8AVt4Jd4JmZ7bpl2DRWVdf6mFn6r1Y+kmSSTkva0UG8lbTSBuvIxznJM0nJ70Vm1pd0DTgO7PmzGbAOrJnZe0mXgTPTxpdp5uxtH9g0s3eD1lonAcOdJn7JOz8n6SFwccYW8By4BfyQRBkSkopxI/f5R8ASkA6syjBpRfeGx1PFcq4DX83srqTY+6ydgGHEfqXeFqHTgDv0gZuS7pvZdhlXSGrsfNTk94DH3hZZlYAbwAn/26awzAg4CqwB2/5/2gQBNoIYA36a2UYJH153ArIxhI5DWvcuUJkgSavAt4HVPrDL+KSPNK1vmiIAoO9b6V9+KSkys0xS45I6WvRkaOEJSFo2Hg1dtWSwbSEgyhOmQ3w98o9yIZT8bxYgoGdmWcH9zINh13eK7BD3zHeP5TrHnTSUbq8AbyT1R2iFHnC7hFh6CZwvoTxbZQGJD3rkNumC6fsYsfRrXmNAOkYtdoHY8/lRYmlug2A8hoDYqzo6LJXVvoKqXSsFIRSEULsQeyGjSCvYPMeAMlqhO6Kym877LjAOHeCSpN6YXWC1hCRuPB1WBdPMn1t2kVNH/Gq8IGLeaVTRR7MShdOiPvJJ7wAfPV5kTRDQZ7/+dmJQ11es85fJGIt0xj0z60qKy5wUJTWYfgTcAS54e2xGMeQz8MDMnniFKW3CBXICema2IekpcHIGk0+BD2bW85Jb1nQM6LjJbQFbMzwZiic9IE3qPJmV1KkYA6ogm+Z0OGnDIEIuEAgIBAQCAgGBgEBAICAQEAgIBAQCAgGBgHYTUPQrUC0KAUv8+dlrflkLT5hqJyBf4U2f8BL7VdgO8AX4VLYMzRy/LRJ5e1XSK0mvJb2QdHbwPov4ysw8v0ozzUtT8dBxmCYpQwcEBAQEtAi/AcZUafXUH2+WAAAAAElFTkSuQmCC","miss":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAFQklEQVR42u2av2/bRhTH37s7yZDtWJYDB0WWInOHAkm0FEYli6SlZNfcobXRzv0DGP0THZwx3Yz8AW5kJUo7JegPtAUCBOhgoDWa2I4kxxYl8+5eFykQHCcWJR7ZovyOgsTj96PHd+SXDyBRokSJEiVKlGhCEQDGuXac678xT67L/k/gYdT0n5Z1OWoIw7V+LxTmXQAWeSVQoSAAAA5LpS97lcpfe6urN0Y/j8J8q1BYPHGcX1u2fQ8AgKpVHgmEN+Zte/20XCavXCbPcQ73LStvGsLQ/O7KSu614zxRlQpRpUIdy9qcFAILah6bTXlo2+tZITa7SumuUpIQl+Y4396zrDw2m9IEBHJdhrWa3l1ZyV3OZLbnOM+3pZQtKeXCzMx6x7I2cWtLQbXKgkDAIE0HAWho/kRKJQEYB0BFpDKccwBotZUqX93ZeTqEZcL8LOf5lpSSAYjBuclcOi2O+v272Z2djdHzDQUAuS579OgR+ziVWp/j/BtPKa0AkI38XhPpDOcsbAgXmR/5g2QulRJHvr/Z8/2vrxSLXajV6CIIOO5286JUujLL2PMZzheOlZIcQJw9ctgQxjUPAKABSADIhXQ6ddDrlZYbjYdUrXLc2lJT9QAEIHBd/KDReNEnspXWrzKMCU301oEZIvOU0gCQW5yyJ0xgXs8KkTrs9b5YbjQekuuyi8wH6wGDE9q3rPwc59sAkPOU0gzxLYjTVsIk5ueE4B0pNy7X63fH+ecDAxjdBfYsK79oCMLU5gNecoG2wWE5X93ZedpWqgwArQznTBPpMC6HqM0HBmASQhzmJwJgAkJc5gP3ABM9AYpFHZf5qQGEAWF4bx+H+VAATAoBAVrK91dfed7zpUuXHs9yfjNq86EBmATCvBCsK+UeIf69KMT1lu8rhsijNB8qgAkgUJoxTCHCybu+Y9h86ACCQiAAAiLCmMwbARAUwnmKyrwxAGch5Dj/jiEuHktJDBEvePokgYjznEPLsHmjAEYhvCyVrs8LcV8RfegTAb5jXQIgBkAznHueUl8t1ev3TJqf+E5wbBWLGgCg1+0+U0QHAhGA6P0BBSKS1v1j3/85ioCXmQww39zhLSx8P8f5za5S5za8kXJEqTUA4tLyzMwP+wYzRqMAzt7bZxi7MdjnL1yPIaKnlCaArOmg1cw2GODBhgZ53Xk9wVTGaLQCApoHBECBiPqcvhBmvBYJgMCPtIhEAFoRHWc4x7BClVgATPQ8zzlyrT8jgE8AoB1mshQpgEnDjLaUG9lG49ulev23E6XWwo7XIgEQRpJDhYJYNpQxGgUQVoxlOmg1AiDsDC9OCCxu83FDYP8G83FCCPJ6nCFAJOnt1GlzgFdjLMBsgP7DtrNRpLeTVkKO8+391dUbuLWlxp1ZGu/1OBF0yuUcav14XoiP2hGlt0ErIc0YY4ier/Wn2Xr9R3BdxFpNT98D7txBj6hPiD8xxHOpGXlpEaASEFFnOAcgeka+fwAAALVaSBMiI+MmHcfZXEil1lunpxIHVWA6w7uoEjSAzAkhuko93T89XbvWbLbHHZEZ9zohAkCqVnn2wYONo37/bi6dFgQgI4mu31MJo+YPPa98rdlsk+uyccxPNpparXIAgI5lbdKtW9RxnFO/UqFD2143PiY3OPaeZeW7a2uvXjsOyXKZjh3nye7KSi6Sgc2zENTt23RQKn0e2aDkYI19277ZXVvrHtn2L5GZPzukTACsZVnF4ZAiRKSHAwgvS6Xru7Z9Na555bcmOONaM7bB6dHLIS7wsU+NJ0qUKFGiRIn+s/oHA2pungiXFgwAAAAASUVORK5CYII=","warn":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAIOklEQVR42u2bXYxUZxnH///nPV+zAuvCzAKG+lG6bqS2GqmmlqSsMdJEkyamLlCJqdGkVRFwlyLJmro7IWijobRcVBOvmjSx7sYb441VY2nU2piaVAIq1SZcEUqBdik7M+ec9328OLOwC7vsfKN0nmQuZpKZ877v8/U7/+cM0LWuda1rXbsxpgAVYPcg3m2HoMMwCjDZ139/abRQnP3sRqxFbtQhEFBn8V0Rjume3vdiEk6185EgN8L7nIJNRvs/ZzzeEwT0yhI8SkIx1fn1sOO5Pg7iPPwk6H/V8ziYpmppYG3F3hk+ee4kJkAW4W7OCJiEsAgXe4VtfiSDcaLWKdTzGagxYyQUJzrrFHbc++W+5YnzXxHy1jRVJSEEnHhIXOo2+Yfe/BvGOxcFnYuAcRgW4eLYG/EjWZ+masns+k6hxjBU8BDR2SjoyIV0HIIJ6KWdhdXhe3gMwEprQXLe9a3v01TK7r7ck2efny2WN0cE3A6SUBPxcS+QfGqhV20eqiAUMIZHdBdCbIB2ApCkE97nVtjy7vyA72N7UnZuNvTnhSIhcaLWj2Qw9grbWITDZPvX1/4IqOYzfTloDEOnUC7uWdpElR6/r/v7enG8/VEg7YYeTMEle1cPBQGH44pacnHkJSFpqtaPZH2ceiMswmG8vYgsnUBeq248S/OazNiycyLcqd/s7cMEbDsRuW0HoJNZFa+MFoaDUIbiWB0xx5tiAPGqLzM3CphaqBcwX4nCAyQUW9u3TrYTel47D/8DQf8x3+NAnOiV4kcByheBtAKQAA3Q0wto9m0FVAClwNnYfjR86tzJdsGR1zbk3QpbGi08GEQyUCm5K7lPAqW3IXd8HvzQ3dmGz52Ce/lZwPiAGFCVVuGigJ61ZozAQ3qiPVHQ8ghQBTEBXjy9dmXUa48RWG2zvi8Qk21+09fhbT8y73vupWeQPrcbCHoAvexo6/lEpWI/mzv85osYhrQajlp/qhMZ8gbL7E4/lDXWIkNeErAJsCwP7/5ilihpDNgUcCnk0w+B6+/JUqNaE1QBERghJ1hNkP/pIlhFXlsaKdxmDEaSsnOY2/bUAX6U1QAwC3njZe9VwXDZXO+DhIkraoNQhiqjhWFOwepka9uitAN5KXzMC6XXugWgRxULOpME1C6cUg4AefDkLoSthiNpOfLuWTVoDLYlJeeEi/0+ay5Js4gcRDJwi194sNWILC1HXs8c8QxDl7m5VZ5iGjs1hj/Une9bhePQVsGRtFLnK2XIuyWO1c6DnmZ3T4i1sH4oa8pBsotFOEy05velpWKnarEO5K3XjK04Zwy//c63CmswAavjza9fWoW88brCjjAn91YqVyFv66KAiYX6oawyER8nobi9+TSQppH3OFTH4VE45lLVdqpMJCQpO+f72F7enR/g1uajoLkIGM5U3uRi4RE/lMFkLu+3B1s5qx/Sl4Nzi2/HD0AVxAbo9MNr8xAeSBOnHbm9noWjgMPJ3tVDmIJrZqwmLUHeSPqqyMsOSexAVWdoFpGlYeQF3KLIW0P41PTZ4qlg4lhdKxBZGkbeIhx5HeS93ua9AHB2/otEPc6ci8g6Dq9RRJZGkTfem99ofGxLys5KLYVPFTABMH0a9uVnszs+U1WDjA899Qrc638Brrohul5HiBO1QciB5GLhERbhMFz/frxGkVfBQ75hWEm09txXBfwe2F/uBy5dAG/blHn93CmkvxoH4hnAz9V0ALMOTBNVCA9MP7z2F1h7+rxqdkPWlgOYRd6Zkfxm35fNS6m8C5ODAF4A++uJTA8EAJdmQkh9mwcJWos07JE+5+xOFlHUbE9pyxWhuTrfB8P+P3keN1ZiddJo3zd+Ne+rkeHShiBaARVCSVxMU70reuLsf+oZsUu9o+11QWG7H8nGOFbb8ObFAJVLwPQbwPQZoPR2VSRpDI6sg3qh9FL4WL2IzLpG2yfgJe/v/7t4/HCaZKPt+ldsgNJb4NqPQO74AhAth/vn76EnXwSi5Q2jAQGlQWIr9mPRU+f+peOZw1pTA6oq78xofl8uksF5Km+9np95C3L3V+B96cdAtCLLhi37YI/+JCuOYU8jqUAHuNAwdJ45AuC+WhGZNfVbABhd0Zd40WsE+mzWtuvruRQgKYH5W+Hv/3OmDdokW4Jks4H0ma/B/fXnQE9fxgb1mw0CmnKMz+QOnXmhlhH70iE8BSGhZYR7/UBWphauIeSlAJVLkI9/Mdu8S66IoqqAOsinvlwdpjWHyFQt1np/IEsi7zBcec+qQc/no4uNtuuyyyHOawMxyFUlcW20IJpKRV2Yk3vjdYUdtSCyLAU9JBTGjHk+A6t1IO815gA/hP7jd9X2x6z1XUZhgZ74bTYrYFNnTJeqUjimwwiWQmRZarQ9M5Lf7AfcEZfVCptQepwDwhVwJ4/CvvD0nOGoAbwA+vpLsEd/CuR6F5TH6xJNEnV+JIOlW/L7llKRuRT1lUcLfwgjGaqUtbHKv5DFJcgnHoDcNQyEy6Ennof948+yKdFsTWhuPKfGAApc8NPyAJ6YvlA9HK3pAC6rvN8pbAkj+U2SqEUrdT4SKE1XJ8OSdYNoBSDSMknVKWyUE1OesT/IHT77PZ2E4dZrOwIXhB4FMASTfLLwqjEcTBI4tFrq4pxiRzba9q7XElQESkGaJnpn7vDZfy8ER96C0EPY0t7CN6Ll3gbMOIRhOx5TcVc1MLbnEj3iu+n0Rwo8sBAccZHxtkneKTxtfK5PEtUb+VR5U0Gm0GwOy9iv4Ks88saZWm+X+W75UwaXetDhZjmATj6B3rWuda1rXeva/4n9F7bmxqijA8vCAAAAAElFTkSuQmCC","yellow_card":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACsElEQVR42u3bz45MQRTH8e+pe7vbTOYPw7Cx4BEsEJGIHUFiY8TG2jNYGe8g8QoyI7ERNhIWRMgQsZHMxsqGGaYHw/StWz8LhEgk+vZ1u8M5D1B/PnVSVYtzwMPD438Oq3Mwqd7xfrtoQyOlKJFJhAbnM90lrwM8r2MxZpQAWto2TZYMoPuh/myYnkBkmFn3HRB/ml9DAfg+efF09oy1OF9EDlF+HXN8rP6T70UIgvLZzheluP788esrZhSDINgAmw+Aek9mr7anwwWi0Gf9GFV/6cYSWNtgzIjrepBvfjptB9+vVkWolAFaIDOj3Hw0O9/eFS4UK6n4BtLIPaAo2YZieyYc7sUt17T0/gRQVmG3qmmvhzt3xY5eBqMdI8GsmRfglyhaU6EVu+XJ1v6VW1ogs7Nf76M/jf5P7B4ZQC9Pp/LxMBYjDGnzCIwkycI5AOb6H6N6ysr2kgHDfZMNYZL2/DBpCEBYMUJfkcprCdV/YzJG5z9rjQP8K+EADuAADuAADuAADuAADuAADuAADuAADuAADuAADuAADuAADuAADuAADuAADuAADuAADsDv6gVtdCq2Vb1SbYAqMeWMTpFU1jhAFmxtEPmaz38dgMX+q8X6BzhKAkipvFluiABDK5dTQrTMCNwAYLYBADOSFsg6+1eXU6HFfCZkSvTUYDZIKCWKzoTlsZtetkPvhoRxtL864crl8hLGPNY9NrV1YrxzO5sKB7QuikKpgfpg8kDIJgNpM62WG+l4++DqkkQwIzXZL2BmaOXWzNS23dllmZ3JArub6HIqe1on2J2Pa+ni9JGV5aqbH7hp6ucmhTf3t0/umLR9JGWx/Hv7zzs5xGLZ9r199b1xo+rm62tgUvVnaJCOFV0a/COX19TCVkoYiw38LOeAeTTUU/fw8Phn4gsjlxMMvbcwdAAAAABJRU5ErkJggg==","red_card":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACx0lEQVR42u3bz08TQRQH8O93drtFi7TgwQsxeuWmJiRyAWm5KAkXarx45m/wtO3/YOJ/YExq4kU9UX4cPHKtCTFyIjEYWmiC0O7OPA/Qi1ETynap8l6y15mdz5vZncN7gIaGxlUOJjmYJDzeX15ahkpRymVPwtCkNh9AmZ31kwBnEi/Ty0izVMqPRxEPALStTXw3jHmeFEZHyQ8fWr+bP3WA3uTthYXlDPm869xDAXwHYBDbwYnAJ2HIzwK8fd1svlzZ2oougtA3gIShQbUqB6XSq0Ims2JFcGxtGtsfWWMQeB6O4viTtXYpX6/v94vAfs88azW7XyxWJkZGwlanE4mIIZnOd0BEBIgnstngsNtd/dJqPX6wuGhZrbqBA/Skv83P37rueTsQCWLAMKU/wC8O0XgQZNonJ0/y6+sfe4k5zxjnz9jsrAcAWWAx53nXIhFcxuJP00c6EXHGPOt3CHOBye8aEiQv758sQgEI8g4AYGpKUgMQMhqaewgQpb4DKELg37/RGlzxUAAFUAAFUAAFUAAFUAAFUAAFUAAFUAAFUAAFUAAFUAAFUAAFUAAFUAAFUAAFUAAFUAAFwB+LpIapYlvSBwD8YVk9SS91AAMcYDjq9gUibQBAo8HBA8zNOQCIrX1/FMcwl1guJ4B4JAG8AwDs7TG1YmnUaq5VLL4Zz2afNjudLslMWiWzclouHY/5fuaHtTsuiu4XNjYOQZ67m6Svs1NpNIAwZHd3t26tfZQPgtvWOVoRd3YsBvYIID5pCkHgdZ3bPxZZurm+/rUCGG5uSnr9AmdV49vT02OT+XyV5LIhJzngT70BcOJc2yNXm9a+mKzXtyUMTT+l8ol1jADA95mZG7lc7p4lvTiOB4Yw6vvoxvF2bm1tt9e40e/ik2tgKpe91OcNQyMJXOSYaMtcuZzKzbJSq0kVuLysa2ho/DfxE94jLgpEK2axAAAAAElFTkSuQmCC","net":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADV0lEQVR42u2ay2oUURCGv+rugIEJUXwDfQDBqCBuVFDcCW7cKoJLEUF8BVcu3PgOLtwJgqAgXjaKl5X4CjHEoAnEmelykTrSHPtyepIJGVMFQ/p0/vn7nL/P5a+kwMPDw8PDw8Njn4a0/VJVBchnfIyliJS9v2WD/y9CVbNeM0BVRURUVReAG8BiyozZS2O2Twk8FpFvYUydAtibFxv0M+DUjE+AFeAC8AmQeDkUNV/IRWSkqjdt8JszvA+MgMPAfeBS3QuvEyAodNGui0gATdxYlfRNWOm3aaf2ITfsCWBRRH7ES6HoIMmAcZ+TYwLcJHtLX25p+k4xwZT6aWQaPUSBOWDQgovxC9aHX8CwAZ/KHdrzwIHUAaUKMLbp9A64XPPwzJbLaeAp8Bq4kiDAE+AscNW4s8oS7MudWz/v2WeUsnf1nQFDEVltOW/XUnAV/NAu17rwqdyqutFnQH0FEDsm4zcV1C86cPFbDeuyqLjOeM9J5S5S3/p2BMAMklZ30tBWVW3D1eD/3mrCp3LX4VIi2+/J0L4XYJI9IAOyaKZlNvWyDlwVXz3Pswpea7Ap3IFDpinAyLx0WeceVXW9AxfjR9Zeb8Gncv823OY0BAjqL6nq8xYTcsjaJxtwMf64tR+p6mqHEeriDu0jldOjv6VU1UxESlV9AZyrmKCZ/FOAjXEVOCoiq31ygXgaZsBH4HaLDzgGPAQ+AHcSfMADYAm4BXzu8AFd3AF3Hbhm19lOLYGg2HcReZXgwpbbcBX8sl2+E5H3HdgkblU90yfD7LsJzqlq3qL+oAMXz4A5aw8M3zYDuriDE5yf5imgIjI211VWVMful224yLWVlSOvNDwiMo6wSdy2tqs4N0IugAvgAngu4LmA5wKeC3gu4LmA5wKeC7gRcgFcABfABXABdkEAtTM79SgqDa9T4N62DwidG9fUD7Xx5RXT0hUDwxeJfU3hjvstNeYqSYDQuTy612aVV4CX5tfb7Gi4/5atKrSVFnxf7vmafh/sUyMUiN8AGxX1ckuG/nl4cGQi8gU4X/0/flONgf28W8czIXdofzWhQjIkbNUUDXeiOiulvFaaBtNSwqpNYk3Kve1ys6b62p18+JTqgmtL4vZ6vz08PDw8PDw8dj3+APmx2xFmmjljAAAAAElFTkSuQmCC","desktop":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADBElEQVR42u2bv2sUURDHP7N3MUYEk8JSUbRVbOxsRLGytlJBSP4JewXBRuwEQbC0ENJEEAU7sbK1sNNSQhR/xNzt1yLzZDnv197umV0yX1jesrf79s135s2bfTMHgUAgEAgE9itsmpskGdBpmWy5meWVe5GUtVW704zdJnTQMbO+pKPAVeB4GcvZC5m93QI2zOxDkmFm9iSdl/RZ7cO2pLWkyFIW4MILOAe8AlaAnZb5to63t8zsiaRsmE8YRUAHyIEXwBUXfqFtTtDl2wRO+bTAzDSWAElmZpK0DHx07ad7fwE//VwN1LpcUYcHSLhoZm+G+YPuhA7TkSzgAXDPzavfMAIyF/gCsF4YXzZuCe+WfMkPM9ts+NK3NWZ1qExAx4OiLtBrmOzJKkvJVJYAuX/QoDNpgOb/jq3svNnXCAKCgCAgCAgCgoAgIAgIAoKAICAICAKCgCAgCAgC9hvK7gmaZ42yBiZNM98PzOokYHCDcdvTS79pZiYISd/r2ha3ApspsbAq6XJDM0MJy4XprYHxl0qOZsA7dhOkeQsLJOTj7gGnzexTSvtNYwFmZj1Jd4Fnfq1XNDWq5fCyCYOuo/8+cAB46MKXqxMo1Aesqb14lGTxjNbMFSKXgOvAsULCdNbs7QngpJ9bQfMplf2+otkL+Ao8N7OnSfCZM1l1L3eSbrt2dgqa6nn7suZ3WeU4wMzyQomJKsYcPWBx3D0FB5xX9ANmZr1aAqGZioz+1UbuZGpC8jWXRC0lbnOIBKuYnvl1m+JZG9bHPDLS3XnU5o3Q3o7/3p+Ufh9VfVLZof0PAtyEjxQ0bQMFDIfGPL4gaWVIpCmf05t7UipbYrUw4L4vmdlA/0moJeDgiG56wLdRBABvgZvAl3lNiVmF73h74z8EN48nFT/uxRRImj7rWpxUV2glvkAT+v7cmRqW5No3RNJgNpzUJW9HHZ0xx6hnFj22X69z+lrd3l/SNWC14AOspm/9DHgN3GnU/C8betLGP0zM4hDntGFidUSlgUAgEAjs4g8jCTWHiUXqhwAAAABJRU5ErkJggg=="};
  const COLORED_KEYS = new Set(['bandage', 'ban', 'miss', 'warn', 'yellow_card', 'red_card']);
  const EMOJI_MAP = {
    '⚽': 'goal',
    '👟': 'assist',
    '⭐': 'star',
    '🏆': 'trophy',
    '🏅': 'medal',
    '🧤': 'glove',
    '🛡️': 'shield',
    '🛡': 'shield',
    '🏟️': 'stadium',
    '🏟': 'stadium',
    '🌟': 'spark',
    '🔄': 'swap',
    '🩹': 'bandage',
    '🚫': 'ban',
    '📋': 'list',
    '📐': 'pitch',
    '📰': 'news',
    '📂': 'folder',
    '📁': 'folder',
    '⚙️': 'settings',
    '⚙': 'settings',
    '🔑': 'key',
    '🚪': 'logout',
    '👤': 'user',
    '📅': 'calendar',
    '✏️': 'edit',
    '✏': 'edit',
    '🗑️': 'trash',
    '🗑': 'trash',
    '➕': 'plus',
    '🔒': 'lock',
    '🔓': 'unlock',
    '📊': 'chart',
    '🏁': 'flag',
    '❌': 'miss',
    '⚠️': 'warn',
    '⚠': 'warn',
    '🟨': 'yellow_card',
    '🟥': 'red_card',
    '🥅': 'net',
    '🖥️': 'desktop',
    '🖥': 'desktop'
  };

  const keysSorted = Object.keys(EMOJI_MAP).sort((a, b) => b.length - a.length);
  const emojiRe = new RegExp(keysSorted.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g');
  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'OPTION', 'SELECT', 'TEXTAREA', 'INPUT', 'TITLE', 'NOSCRIPT']);

  window.renderUiPngIcon = function(keyOrEmoji, extraClass) {
    const key = EMOJI_MAP[keyOrEmoji] || keyOrEmoji;
    const src = UI_PNG_ICONS[key];
    if (!src) return keyOrEmoji || '';
    const cls = 'ui-png-icon' + (COLORED_KEYS.has(key) ? ' ui-png-colored' : '') + (extraClass ? ' ' + extraClass : '');
    return `<img src="${src}" alt="" class="${cls}">`;
  };

  function replaceTextNode(node) {
    const val = node.nodeValue;
    if (!val) return;
    emojiRe.lastIndex = 0;
    if (!emojiRe.test(val)) return;
    emojiRe.lastIndex = 0;

    const frag = document.createDocumentFragment();
    let lastIdx = 0;
    let m;
    while ((m = emojiRe.exec(val)) !== null) {
      if (m.index > lastIdx) {
        frag.appendChild(document.createTextNode(val.slice(lastIdx, m.index)));
      }
      const key = EMOJI_MAP[m[0]];
      const img = document.createElement('img');
      img.src = UI_PNG_ICONS[key];
      img.alt = '';
      img.className = 'ui-png-icon' + (COLORED_KEYS.has(key) ? ' ui-png-colored' : '');
      frag.appendChild(img);
      lastIdx = m.index + m[0].length;
    }
    if (lastIdx < val.length) {
      frag.appendChild(document.createTextNode(val.slice(lastIdx)));
    }
    if (node.parentNode) node.parentNode.replaceChild(frag, node);
  }

  function walkAndReplace(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      if (root.parentNode && !SKIP_TAGS.has(root.parentNode.nodeName)) replaceTextNode(root);
      return;
    }
    if (root.nodeType !== 1 || SKIP_TAGS.has(root.nodeName) || (root.classList && (root.classList.contains('tg-reaction-emoji') || root.classList.contains('tg-reaction-picker')))) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        if (!n.parentNode || SKIP_TAGS.has(n.parentNode.nodeName) || (n.parentNode.closest && n.parentNode.closest('.tg-reaction-emoji, .tg-reaction-picker'))) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const textNodes = [];
    let cur;
    while ((cur = walker.nextNode())) textNodes.push(cur);
    for (let i = 0; i < textNodes.length; i++) replaceTextNode(textNodes[i]);
  }

  function startIconObserver() {
    if (!document.body) return;
    walkAndReplace(document.body);
    const obs = new MutationObserver((mutations) => {
      for (let i = 0; i < mutations.length; i++) {
        const mut = mutations[i];
        if (mut.type === 'characterData') {
          if (mut.target.parentNode && !SKIP_TAGS.has(mut.target.parentNode.nodeName)) {
            replaceTextNode(mut.target);
          }
        } else if (mut.addedNodes && mut.addedNodes.length) {
          for (let j = 0; j < mut.addedNodes.length; j++) {
            walkAndReplace(mut.addedNodes[j]);
          }
        }
      }
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startIconObserver);
  else startIconObserver();
})();

/* LIQUID GLASS FINGER SCRUBBING */
(function initLiquidNavScrub() {
  function setup() {
    const nav = document.getElementById('bottom-nav');
    const navInner = nav ? nav.querySelector('.bottom-nav-inner') : null;
    if (!nav || !navInner || navInner.dataset.scrubBound === '1') return;
    navInner.dataset.scrubBound = '1';

    let pointerId = null;
    let startX = 0;
    let dragging = false;
    let suppressNextClick = false;
    let hoveredBtn = null;

    function getVisibleItems() {
      return Array.from(navInner.querySelectorAll('.nav-item')).filter(b => b.offsetWidth > 0);
    }

    function getPill() {
      let pill = navInner.querySelector('.nav-liquid-pill');
      if (!pill) {
        updateLiquidNavPill(true);
        pill = navInner.querySelector('.nav-liquid-pill');
      }
      return pill;
    }

    function movePillToClientX(clientX) {
      const pill = getPill();
      const items = getVisibleItems();
      if (!pill || !items.length) return;

      const rect = navInner.getBoundingClientRect();
      const relX = clientX - rect.left;
      const pillW = pill.offsetWidth || items[0].offsetWidth;
      const maxLeft = Math.max(0, rect.width - pillW);
      const clampedLeft = Math.max(0, Math.min(maxLeft, relX - pillW / 2));

      pill.style.opacity = '1';
      pill.style.width = pillW + 'px';
      pill.style.transform = `translateX(${clampedLeft}px) scale(1.04)`;

      // Определяем кнопку под пальцем
      let target = items[0];
      let bestDist = Infinity;
      const pillCenter = clampedLeft + pillW / 2;
      for (const btn of items) {
        const center = btn.offsetLeft + btn.offsetWidth / 2;
        const dist = Math.abs(center - pillCenter);
        if (dist < bestDist) {
          bestDist = dist;
          target = btn;
        }
      }

      if (target !== hoveredBtn) {
        if (hoveredBtn) hoveredBtn.classList.remove('scrub-hover');
        hoveredBtn = target;
        if (hoveredBtn) hoveredBtn.classList.add('scrub-hover');
        if (typeof triggerSwipeHaptic === 'function') triggerSwipeHaptic();
      }
    }

    function finishScrub(commit) {
      if (pointerId === null) return;
      const wasDragging = dragging;
      const targetBtn = hoveredBtn;

      pointerId = null;
      dragging = false;
      nav.classList.remove('is-scrubbing');
      if (hoveredBtn) {
        hoveredBtn.classList.remove('scrub-hover');
        hoveredBtn = null;
      }

      if (wasDragging) {
        suppressNextClick = true;
        setTimeout(() => { suppressNextClick = false; }, 160);

        if (commit && targetBtn) {
          const hasOpenModal = Boolean(document.querySelector('.match-modal.active'));
          if (!targetBtn.classList.contains('active') || hasOpenModal) {
            targetBtn.click();
          }
          requestAnimationFrame(() => updateLiquidNavPill(false));
        } else {
          updateLiquidNavPill(false);
        }
      }
    }

    navInner.addEventListener('pointerdown', (e) => {
      if (!document.documentElement.classList.contains('has-liquid-nav')) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      pointerId = e.pointerId;
      startX = e.clientX;
      dragging = false;
      hoveredBtn = null;
    });

    navInner.addEventListener('pointermove', (e) => {
      if (pointerId === null || e.pointerId !== pointerId) return;
      if (!document.documentElement.classList.contains('has-liquid-nav')) return;
      const dx = Math.abs(e.clientX - startX);
      if (!dragging && dx >= 7) {
        dragging = true;
        nav.classList.add('is-scrubbing');
        try { navInner.setPointerCapture(pointerId); } catch (err) {}
      }
      if (dragging) {
        movePillToClientX(e.clientX);
      }
    });

    navInner.addEventListener('pointerup', (e) => {
      if (pointerId === null || e.pointerId !== pointerId) return;
      try { navInner.releasePointerCapture(pointerId); } catch (err) {}
      finishScrub(true);
    });

    navInner.addEventListener('pointercancel', (e) => {
      if (pointerId === null || e.pointerId !== pointerId) return;
      finishScrub(false);
    });

    navInner.addEventListener('click', (e) => {
      if (e.isTrusted && suppressNextClick) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();

/* PLAYER PROFILE: LAST 12 MONTHS & POSITIONS MAP */
let currentLast12Metric = 'rating';
let hideLast12Hint = false;

const RU_MONTH_SHORT = ['янв.', 'февр.', 'марта', 'апр.', 'мая', 'июня', 'июля', 'авг.', 'сент.', 'окт.', 'нояб.', 'дек.'];
const RU_MONTH_PARSE = [
  ['янв', 0], ['фев', 1], ['мар', 2], ['апр', 3], ['мая', 4], ['май', 4],
  ['июн', 5], ['июл', 6], ['авг', 7], ['сен', 8], ['окт', 9], ['ноя', 10], ['дек', 11]
];

function parseMatchDateToYM(dateStr) {
  if (!dateStr) return null;
  const s = String(dateStr).trim().toLowerCase();
  const iso = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (iso) return { year: Number(iso[1]), month: Number(iso[2]) - 1, day: Number(iso[3]) };

  const dmy = s.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})/);
  if (dmy) return { year: Number(dmy[3]), month: Number(dmy[2]) - 1, day: Number(dmy[1]) };

  const yMatch = s.match(/(20\d{2})/);
  const dMatch = s.match(/^(\d{1,2})/);
  for (const [prefix, mIdx] of RU_MONTH_PARSE) {
    if (s.includes(prefix)) {
      return { year: yMatch ? Number(yMatch[1]) : new Date().getFullYear(), month: mIdx, day: dMatch ? Number(dMatch[1]) : 1 };
    }
  }
  return null;
}

function toggleLast12Menu(e) {
  if (e) e.stopPropagation();
  const menu = document.getElementById('pp-last12-menu');
  if (menu) menu.classList.toggle('open');
}

function setLast12Metric(metric) {
  currentLast12Metric = metric || 'rating';
  const menu = document.getElementById('pp-last12-menu');
  if (menu) menu.classList.remove('open');
  if (currentPlayerViewing) renderPlayerLast12Months(currentPlayerViewing);
}

function dismissLast12Hint() {
  hideLast12Hint = true;
  const el = document.getElementById('pp-last12-hint-box');
  if (el) el.style.display = 'none';
}

function openMatchBreakdownFromProfileTile(matchId, teamNum, playerIdx, phaseIdx = 0) {
  const m = allMatches.find(item => String(item.id) === String(matchId));
  if (!m) return;
  currentMatchObject = m;
  openMatchPlayerBreakdownModal(teamNum, playerIdx, phaseIdx, null, true);
}

function renderPlayerLast12Months(player) {
  const box = document.getElementById('pp-last12-box');
  if (!box || !player) return;

  const officialMatches = allMatches
    .filter(m => m.status === 'finished')
    .map(m => ({ match: m, ym: parseMatchDateToYM(m.match_date) }))
    .filter(x => x.ym !== null);

  // Определяем опорный (самый свежий) месяц
  let anchorYear = new Date().getFullYear();
  let anchorMonth = new Date().getMonth();
  if (officialMatches.length > 0) {
    let best = officialMatches[0].ym;
    officialMatches.forEach(({ ym }) => {
      if (ym.year > best.year || (ym.year === best.year && ym.month > best.month)) best = ym;
    });
    anchorYear = best.year;
    anchorMonth = best.month;
  }

  // Строим 12 месяцев сверху вниз (от самого свежего)
  const months = [];
  for (let i = 0; i < 9; i++) {
    let m = anchorMonth - i;
    let y = anchorYear;
    while (m < 0) { m += 12; y -= 1; }
    months.push({ year: y, month: m, key: `${y}-${m}`, label: RU_MONTH_SHORT[m], tiles: [] });
  }
  const monthMap = new Map(months.map(mo => [mo.key, mo]));

  let ratingSum = 0, ratingCount = 0, totalGoals = 0, totalAssists = 0;

  // Сортируем матчи по дате (внутри месяца слева направо от ранних к поздним)
  const sorted = [...officialMatches].sort((a, b) => {
    if (a.ym.year !== b.ym.year) return a.ym.year - b.ym.year;
    if (a.ym.month !== b.ym.month) return a.ym.month - b.ym.month;
    return (a.ym.day || 0) - (b.ym.day || 0);
  });

  sorted.forEach(({ match, ym }) => {
    const bucket = monthMap.get(`${ym.year}-${ym.month}`);
    if (!bucket) return;

    let playedEntry = null;
    let onBench = false;

    for (const tNum of [1, 2]) {
      const lineup = normalizeLineupChanges(getParsedLineupForMatch(match, tNum));
      const xi = lineup.startingXI || [];
      let pIdx = xi.findIndex(pl => isSamePlayerName(pl.name, player.name));
      let phaseIdx = 0;
      let pl = pIdx >= 0 ? xi[pIdx] : null;
      if (!pl && Array.isArray(lineup.changes)) {
        for (let ci = 0; ci < lineup.changes.length; ci++) {
          const chPlayers = lineup.changes[ci]?.players || [];
          const idx2 = chPlayers.findIndex(x => isSamePlayerName(x.name, player.name));
          if (idx2 >= 0) {
            pl = chPlayers[idx2];
            pIdx = idx2;
            phaseIdx = ci + 1;
            break;
          }
        }
      }
      if (pl) {
        const r = (pl.rating !== undefined && pl.rating !== null) ? parseFloat(pl.rating) : 6.0;
        const g = Number(pl.stats?.goals || 0);
        const a = Number(pl.stats?.assists || 0);
        playedEntry = { type: 'played', matchId: match.id, teamNum: tNum, playerIdx: pIdx, phaseIdx, rating: r, goals: g, assists: a, title: `${match.team1} ${match.score || ''} ${match.team2}` };
        break;
      }
      if (Array.isArray(lineup.bench) && lineup.bench.some(bn => isSamePlayerName(bn.name || bn, player.name))) {
        onBench = true;
      }
    }

    if (playedEntry) {
      ratingSum += playedEntry.rating;
      ratingCount++;
      totalGoals += playedEntry.goals;
      totalAssists += playedEntry.assists;
      bucket.tiles.push(playedEntry);
      return;
    }

    if (onBench) {
      bucket.tiles.push({ type: 'bench', title: `На скамейке • ${match.team1} — ${match.team2}` });
      return;
    }

    // Проверяем пропуски и травмы из Матч-центра (lineup1.absencesText / lineup2.absencesText)
    let foundAbs = null;
    for (const tNum of [1, 2]) {
      const lObj = getParsedLineupForMatch(match, tNum);
      const rawText = (lObj && lObj.absencesText) ? String(lObj.absencesText) : '';
      if (!rawText.trim()) continue;
      const lines = rawText.split('\n').map(s => s.trim()).filter(Boolean);
      for (const line of lines) {
        const isInj = line.includes('🩹') || /травм/i.test(line);
        const cleaned = line.replace(/^[🩹🚫\s]+/, '');
        const parts = cleaned.match(/^(.+?)\s*\(([^:)]+)(?::\s*(.+))?\)$/);
        const absPlayer = parts ? parts[1].trim() : cleaned;
        const absType = parts ? parts[2].trim() : (isInj ? 'Травмирован' : 'Пропускающий');
        const absReason = parts && parts[3] ? parts[3].trim() : '';
        if (isSamePlayerName(absPlayer, player.name)) {
          foundAbs = { isInj, type: absType, reason: absReason };
          break;
        }
      }
      if (foundAbs) break;
    }

    if (foundAbs) {
      const reasonStr = foundAbs.reason ? ` (${foundAbs.reason})` : '';
      bucket.tiles.push({
        type: foundAbs.isInj ? 'injury' : 'absent',
        matchId: match.id,
        title: `${foundAbs.type}${reasonStr} • ${match.team1} — ${match.team2}`
      });
    }
  });

  const avgRating = ratingCount > 0 ? (ratingSum / ratingCount) : null;
  const metricLabels = { rating: 'Рейтинг', goals: 'Голы', assists: 'Голевые передачи' };
  const activeMetricLabel = metricLabels[currentLast12Metric] || 'Рейтинг';

  let summaryLeft = 'Средний рейтинг TopBin';
  let summaryRight = avgRating !== null
    ? `<span class="pp-last12-swatch" style="background:${getRatingColor(avgRating)};"></span><span>${avgRating.toFixed(2)}</span>`
    : `<span style="color:var(--hint);">—</span>`;

  if (currentLast12Metric === 'goals') {
    summaryLeft = 'Всего голов за 9 мес.';
    summaryRight = `<span>${totalGoals}</span>`;
  } else if (currentLast12Metric === 'assists') {
    summaryLeft = 'Голевые передачи за 9 мес.';
    summaryRight = `<span>${totalAssists}</span>`;
  }

  const benchSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 11h16"/><path d="M5 7h14"/><path d="M6 11v6"/><path d="M18 11v6"/></svg>`;
  const banSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="9"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;

  const rowsHtml = months.map((mo, idx) => {
    // Схлопываем подряд идущие травмы в "+ 2", как в Sofascore
    const collapsed = [];
    for (const tile of mo.tiles) {
      if (tile.type === 'injury' && collapsed.length && collapsed[collapsed.length - 1].type === 'injury') {
        collapsed[collapsed.length - 1].count = (collapsed[collapsed.length - 1].count || 1) + 1;
      } else {
        collapsed.push({ ...tile, count: 1 });
      }
    }

    const tilesHtml = collapsed.map(tile => {
      if (tile.type === 'played') {
        if (currentLast12Metric === 'goals') {
          const hasG = tile.goals > 0;
          const bg = hasG ? (tile.goals >= 3 ? '#374DF5' : '#00ADC4') : '';
          return `<button type="button" class="pp-l12-tile ${hasG ? '' : 'muted'}" ${bg ? `style="background:${bg};"` : ''} title="${escapeAttr(tile.title)} • Голы: ${tile.goals}" onclick="openMatchBreakdownFromProfileTile(${tile.matchId}, ${tile.teamNum}, ${tile.playerIdx}, ${tile.phaseIdx || 0})">${tile.goals}</button>`;
        }
        if (currentLast12Metric === 'assists') {
          const hasA = tile.assists > 0;
          const bg = hasA ? (tile.assists >= 3 ? '#374DF5' : '#00C424') : '';
          return `<button type="button" class="pp-l12-tile ${hasA ? '' : 'muted'}" ${bg ? `style="background:${bg};"` : ''} title="${escapeAttr(tile.title)} • Ассисты: ${tile.assists}" onclick="openMatchBreakdownFromProfileTile(${tile.matchId}, ${tile.teamNum}, ${tile.playerIdx}, ${tile.phaseIdx || 0})">${tile.assists}</button>`;
        }
        return `<button type="button" class="pp-l12-tile" style="background:${getRatingColor(tile.rating)};" title="${escapeAttr(tile.title)} • Рейтинг: ${formatMatchRating(tile.rating)}" onclick="openMatchBreakdownFromProfileTile(${tile.matchId}, ${tile.teamNum}, ${tile.playerIdx}, ${tile.phaseIdx || 0})">${formatMatchRating(tile.rating)}</button>`;
      }
      if (tile.type === 'bench') {
        return `<span class="pp-l12-tile bench" title="${escapeAttr(tile.title)}">${benchSvg}</span>`;
      }
      if (tile.type === 'injury') {
        return `<span class="pp-l12-tile injury ${tile.count > 1 ? 'wide' : ''}" title="${escapeAttr(tile.title)}">+${tile.count > 1 ? ` ${tile.count}` : ''}</span>`;
      }
      return `<span class="pp-l12-tile absent" title="${escapeAttr(tile.title)}">${banSvg}</span>`;
    }).join('');

    return `
      <div class="pp-l12-row ${idx === 0 ? 'is-current' : ''}">
        <span class="pp-l12-month">${mo.label}</span>
        <div class="pp-l12-track">${tilesHtml}</div>
      </div>
    `;
  }).join('');

  box.innerHTML = `
    <div class="pp-last12-card">
      <div class="pp-last12-head">
        <div class="pp-last12-title">Последние 9 месяцев</div>
        <div class="pp-last12-select-wrap">
          <button type="button" class="pp-last12-dropdown-btn" onclick="toggleLast12Menu(event)">
            <span>${activeMetricLabel}</span>
            <span>▾</span>
          </button>
          <div class="pp-last12-menu" id="pp-last12-menu">
            <button type="button" class="pp-last12-menu-item ${currentLast12Metric === 'rating' ? 'active' : ''}" onclick="setLast12Metric('rating')">Рейтинг</button>
            <button type="button" class="pp-last12-menu-item ${currentLast12Metric === 'goals' ? 'active' : ''}" onclick="setLast12Metric('goals')">Голы</button>
            <button type="button" class="pp-last12-menu-item ${currentLast12Metric === 'assists' ? 'active' : ''}" onclick="setLast12Metric('assists')">Голевые передачи</button>
          </div>
        </div>
      </div>

      <div class="pp-last12-summary">
        <span class="pp-last12-summary-lbl">${summaryLeft}</span>
        <span class="pp-last12-summary-val">${summaryRight}</span>
      </div>

      ${!hideLast12Hint ? `
        <div class="pp-last12-hint" id="pp-last12-hint-box">
          <span class="pp-last12-hint-icon">i</span>
          <span>Нажмите на любую плитку матча, чтобы увидеть статистику игрока</span>
          <button type="button" class="pp-last12-hint-close" onclick="dismissLast12Hint()" aria-label="Скрыть">✕</button>
        </div>
      ` : ''}

      <div class="pp-last12-grid">${rowsHtml}</div>

      <div class="pp-last12-legend">
        <div class="pp-l12-legend-item"><span class="pp-l12-legend-mark" style="color:#f87171;">+</span><span>Матчи, пропущенные из-за травмы</span></div>
        <div class="pp-l12-legend-item"><span class="pp-l12-legend-mark" style="color:#f87171;">⊘</span><span>Матчи, пропущенные / дисквалификация</span></div>
      </div>
    </div>
  `;
}

document.addEventListener('click', (e) => {
  const menu = document.getElementById('pp-last12-menu');
  if (menu && menu.classList.contains('open') && !e.target.closest('.pp-last12-select-wrap')) {
    menu.classList.remove('open');
  }
});

const POS_PITCH_COORDS = {
  GK:  { left: 12, top: 50 },
  LB:  { left: 28, top: 20 },
  CB:  { left: 28, top: 50 },
  DF:  { left: 28, top: 50 },
  RB:  { left: 28, top: 80 },
  CDM: { left: 44, top: 50 },
  LM:  { left: 52, top: 18 },
  CM:  { left: 54, top: 50 },
  MF:  { left: 54, top: 50 },
  RM:  { left: 52, top: 82 },
  CAM: { left: 66, top: 50 },
  LW:  { left: 76, top: 20 },
  CF:  { left: 84, top: 50 },
  FW:  { left: 84, top: 50 },
  RW:  { left: 76, top: 80 }
};

function classifyCoordToPos(pl, fallbackPos) {
  if (pl.isGk) return 'GK';
  const x = Number(pl.x);
  const y = Number(pl.y);
  if (isNaN(x) || isNaN(y)) return fallbackPos || 'CM';
  if (y >= 82) return 'GK';
  if (y >= 62) return x < 34 ? 'LB' : (x > 66 ? 'RB' : 'CB');
  if (y >= 46) return x < 28 ? 'LM' : (x > 72 ? 'RM' : 'CDM');
  if (y >= 32) return x < 28 ? 'LM' : (x > 72 ? 'RM' : 'CM');
  if (y >= 21) return x < 32 ? 'LW' : (x > 68 ? 'RW' : 'CAM');
  return x < 32 ? 'LW' : (x > 68 ? 'RW' : 'CF');
}

function renderPlayerPositionsMap(player) {
  const box = document.getElementById('pp-positions-map-box');
  if (!box || !player) return;

  const counts = {};
  let matchAppearances = 0;

  allMatches.filter(m => m.status === 'finished').forEach(match => {
    for (const tNum of [1, 2]) {
      const lineup = normalizeLineupChanges(getParsedLineupForMatch(match, tNum));
      const phases = [lineup.startingXI || []];
      if (Array.isArray(lineup.changes)) {
        lineup.changes.forEach(ch => {
          if (ch && Array.isArray(ch.players) && ch.players.length > 0) {
            phases.push(ch.players);
          }
        });
      }

      const matchPositions = [];
      phases.forEach(playersList => {
        const found = playersList.find(pl => isSamePlayerName(pl.name, player.name));
        if (found) {
          matchPositions.push(classifyCoordToPos(found, player.position));
        }
      });

      if (matchPositions.length > 0) {
        matchAppearances++;
        const weight = 1 / matchPositions.length;
        matchPositions.forEach(code => {
          counts[code] = (counts[code] || 0) + weight;
        });
        break;
      }
    }
  });

  if (matchAppearances === 0) {
    box.innerHTML = '';
    return;
  }

  const entries = Object.entries(counts)
    .map(([code, cnt]) => ({ code, pct: (cnt / matchAppearances) * 100 }))
    .sort((a, b) => b.pct - a.pct)
    .slice(0, 4);

  const subtitle = `На основе ${matchAppearances} ${pluralizeRu(matchAppearances, 'последнего матча', 'последних матчей', 'последних матчей')}`;
  const nodesHtml = entries.map((item, idx) => {
    const coords = POS_PITCH_COORDS[item.code] || { left: 54, top: 50 };
    const isPrimary = idx === 0;
    const pctText = item.pct >= 99.95 ? '100%' : `${item.pct.toFixed(1)}%`;
    return `
      <div class="pp-posmap-node ${isPrimary ? 'primary' : ''}" style="left:${coords.left}%; top:${coords.top}%;">
        <div class="pp-posmap-code">${item.code}</div>
        <div class="pp-posmap-pct">${pctText}</div>
      </div>
    `;
  }).join('');

  box.innerHTML = `
    <div class="pp-posmap-card">
      <div class="pp-posmap-head">
        <div>
          <div class="pp-posmap-title">Позиции</div>
          <div class="pp-posmap-sub">${subtitle}</div>
        </div>
      </div>

      <div class="pp-posmap-pitch">
        <svg class="pp-posmap-svg" viewBox="0 0 320 188" preserveAspectRatio="none" aria-hidden="true">
          <line x1="160" y1="0" x2="160" y2="188" stroke="rgba(255,255,255,0.26)" stroke-width="1.5"/>
          <circle cx="160" cy="94" r="28" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="1.5"/>
          <circle cx="160" cy="94" r="2.5" fill="rgba(255,255,255,0.4)"/>
          <rect x="0" y="38" width="46" height="112" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="1.5"/>
          <rect x="0" y="64" width="18" height="60" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.5"/>
          <circle cx="33" cy="94" r="2" fill="rgba(255,255,255,0.35)"/>
          <rect x="274" y="38" width="46" height="112" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="1.5"/>
          <rect x="302" y="64" width="18" height="60" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.5"/>
          <circle cx="287" cy="94" r="2" fill="rgba(255,255,255,0.35)"/>
        </svg>
        ${nodesHtml}
      </div>

      <div class="pp-posmap-legend">
        <span><span class="pp-posmap-dot primary"></span>Основная</span>
        <span><span class="pp-posmap-dot other"></span>Другие</span>
      </div>
    </div>
  `;
}

/* ENTRY POPUP NEWS (ADMIN + VISITOR) */
const POPUP_NEWS_SEEN_KEY = 'topbin_seen_popup_news_id';
let popupNewsConfig = {
  id: '',
  enabled: false,
  title: '',
  text: '',
  image: '',
  buttonText: 'Понятно',
  showOnce: true
};
let activeEntryPopupId = null;

function syncPopupNewsAdminForm() {
  const banner = document.getElementById('popup-news-status-banner');
  const enEl = document.getElementById('popup-news-enabled');
  const titleEl = document.getElementById('popup-news-title');
  const textEl = document.getElementById('popup-news-text');
  const btnEl = document.getElementById('popup-news-btn-text');
  const onceEl = document.getElementById('popup-news-once');
  const fileEl = document.getElementById('popup-news-image-file');
  const prevWrap = document.getElementById('popup-news-img-preview-wrap');
  const prevImg = document.getElementById('popup-news-img-preview');

  if (enEl) enEl.checked = Boolean(popupNewsConfig.enabled);
  if (titleEl) titleEl.value = popupNewsConfig.title || '';
  if (textEl) textEl.value = popupNewsConfig.text || '';
  if (btnEl) btnEl.value = popupNewsConfig.buttonText || 'Понятно';
  if (onceEl) onceEl.checked = popupNewsConfig.showOnce !== false;
  if (fileEl) fileEl.value = '';

  if (prevWrap && prevImg) {
    if (popupNewsConfig.image) {
      prevImg.src = popupNewsConfig.image;
      prevWrap.style.display = 'block';
    } else {
      prevImg.src = '';
      prevWrap.style.display = 'none';
    }
  }

  if (banner) {
    banner.textContent = popupNewsConfig.enabled
      ? `Статус: активно («${popupNewsConfig.title || 'Без заголовка'}»)`
      : 'Статус: выключено';
  }
}

function clearPopupNewsImage() {
  popupNewsConfig.image = '';
  const fileEl = document.getElementById('popup-news-image-file');
  if (fileEl) fileEl.value = '';
  syncPopupNewsAdminForm();
}

function showEntryPopupModal(cfg, isPreview = false) {
  const modal = document.getElementById('entry-popup-modal');
  if (!modal) return;

  const titleEl = document.getElementById('entry-popup-title');
  const textEl = document.getElementById('entry-popup-text');
  const btnEl = document.getElementById('entry-popup-btn');
  const imgWrap = document.getElementById('entry-popup-img-wrap');
  const imgEl = document.getElementById('entry-popup-img');

  if (titleEl) {
    titleEl.textContent = cfg.title || '';
    titleEl.style.display = cfg.title ? 'block' : 'none';
  }
  if (textEl) {
    textEl.textContent = cfg.text || '';
    textEl.style.display = cfg.text ? 'block' : 'none';
  }
  if (btnEl) btnEl.textContent = (cfg.buttonText || '').trim() || 'Понятно';

  if (imgWrap && imgEl) {
    if (cfg.image) {
      imgEl.src = cfg.image;
      imgWrap.style.display = 'block';
    } else {
      imgEl.src = '';
      imgWrap.style.display = 'none';
    }
  }

  activeEntryPopupId = isPreview ? null : (cfg.id || null);
  modal.style.zIndex = ++modalZCounter;
  modal.classList.add('active');
  syncBodyModalLock();
}

function closeEntryPopupModal() {
  const modal = document.getElementById('entry-popup-modal');
  if (modal) modal.classList.remove('active');
  if (activeEntryPopupId) {
    localStorage.setItem(POPUP_NEWS_SEEN_KEY, String(activeEntryPopupId));
    activeEntryPopupId = null;
  }
  syncBodyModalLock();
}

function previewPopupNewsModal() {
  fileToDataUrl('popup-news-image-file', (uploaded) => {
    const draft = {
      title: (document.getElementById('popup-news-title')?.value || '').trim(),
      text: (document.getElementById('popup-news-text')?.value || '').trim(),
      buttonText: (document.getElementById('popup-news-btn-text')?.value || '').trim() || 'Понятно',
      image: uploaded || popupNewsConfig.image || ''
    };
    if (!draft.title && !draft.text && !draft.image) {
      alert('Заполните заголовок, текст или выберите картинку для предпросмотра.');
      return;
    }
    showEntryPopupModal(draft, true);
  });
}

async function persistPopupNewsConfig() {
  const valStr = JSON.stringify(popupNewsConfig);
  const { data } = await _supabase.from('app_settings').select('id').eq('key', 'popup_news');
  if (Array.isArray(data) && data.length > 0) {
    const { error } = await _supabase.from('app_settings').update({ value: valStr }).eq('id', data[0].id);
    if (error) throw error;
  } else {
    const { error } = await _supabase.from('app_settings').insert([{ key: 'popup_news', value: valStr }]);
    if (error) throw error;
  }
}

function savePopupNewsSettings() {
  if (!isAdmin) return alert('Только админ может редактировать всплывающую новость.');
  const enabled = Boolean(document.getElementById('popup-news-enabled')?.checked);
  const title = (document.getElementById('popup-news-title')?.value || '').trim();
  const text = (document.getElementById('popup-news-text')?.value || '').trim();
  const buttonText = (document.getElementById('popup-news-btn-text')?.value || '').trim() || 'Понятно';
  const showOnce = Boolean(document.getElementById('popup-news-once')?.checked);

  fileToDataUrl('popup-news-image-file', async (uploaded) => {
    const finalImage = uploaded || popupNewsConfig.image || '';
    if (enabled && !title && !text && !finalImage) {
      alert('Добавьте хотя бы заголовок, текст или картинку!');
      return;
    }

    popupNewsConfig = {
      id: String(Date.now()),
      enabled,
      title,
      text,
      image: finalImage,
      buttonText,
      showOnce
    };

    try {
      await persistPopupNewsConfig();
      syncPopupNewsAdminForm();
      alert(enabled ? 'Всплывающая новость опубликована!' : 'Настройки сохранены (новость выключена).');
    } catch (e) {
      alert('Ошибка сохранения: ' + (e.message || e));
    }
  });
}

async function disablePopupNewsSettings() {
  if (!isAdmin) return;
  popupNewsConfig = { id: '', enabled: false, title: '', text: '', image: '', buttonText: 'Понятно', showOnce: true };
  try {
    await persistPopupNewsConfig();
    syncPopupNewsAdminForm();
    alert('Всплывающая новость отключена.');
  } catch (e) {
    alert('Ошибка: ' + (e.message || e));
  }
}

async function loadAndMaybeShowPopupNews() {
  try {
    const { data } = await _supabase.from('app_settings').select('value').eq('key', 'popup_news');
    if (Array.isArray(data) && data.length > 0 && data[0].value) {
      const parsed = JSON.parse(data[0].value);
      if (parsed && typeof parsed === 'object') {
        popupNewsConfig = { ...popupNewsConfig, ...parsed };
      }
    }
  } catch (e) {}

  syncPopupNewsAdminForm();

  // Не перекрываем окно входа в /admin
  if (wantsAdmin) return;
  if (!popupNewsConfig.enabled) return;
  if (!popupNewsConfig.title && !popupNewsConfig.text && !popupNewsConfig.image) return;

  if (popupNewsConfig.showOnce !== false) {
    const seenId = localStorage.getItem(POPUP_NEWS_SEEN_KEY);
    if (seenId && String(seenId) === String(popupNewsConfig.id)) return;
  }

  setTimeout(() => {
    if (!document.querySelector('.match-modal.active')) {
      showEntryPopupModal(popupNewsConfig, false);
    }
  }, 450);
}

/* ==========================================================================
   ССЫЛКИ И ШЕРИНГ (ИГРОКИ, МАТЧИ, МЕДИА-ПОСТЫ, НОВОСТИ)
   ========================================================================== */
function getShareBaseUrl() {
  return window.location.origin + '/';
}

let shareToastTimer = null;
function showShareToast(message) {
  let toast = document.getElementById('share-toast-el');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'share-toast-el';
    toast.className = 'share-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message || 'Ссылка скопирована!';
  toast.classList.add('show');
  clearTimeout(shareToastTimer);
  shareToastTimer = setTimeout(() => toast.classList.remove('show'), 2100);
}

async function copyShareUrl(url, label) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(url);
    } else {
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    showShareToast(label ? `Ссылка скопирована (${label})` : 'Ссылка скопирована!');
    try { tg?.HapticFeedback?.notificationOccurred?.('success'); } catch (e) {}
  } catch (e) {
    prompt('Скопируйте ссылку:', url);
  }
}

function isInsideTelegramMiniApp() {
  return detectClientPlatform() === 'miniapp' && Boolean(tgBotUsername);
}

function buildTgMiniAppLink(startParam) {
  // Поддерживает как @bot_username (Main Mini App), так и bot_username/shortname
  const cleanBot = String(tgBotUsername || '').trim().replace(/^@/, '').replace(/\/+$/, '');
  return `https://t.me/${cleanBot}?startapp=${encodeURIComponent(startParam)}`;
}

function shareCurrentPlayerLink() {
  if (!currentPlayerViewing || !currentPlayerViewing.id) return;
  const pid = currentPlayerViewing.id;
  const hasTab = lastProfileTab && lastProfileTab !== 'details';
  const url = isInsideTelegramMiniApp()
    ? buildTgMiniAppLink(hasTab ? `player_${pid}_${lastProfileTab}` : `player_${pid}`)
    : `${getShareBaseUrl()}?player=${encodeURIComponent(pid)}${hasTab ? '&ptab=' + encodeURIComponent(lastProfileTab) : ''}`;
  copyShareUrl(url, currentPlayerViewing.name || 'Игрок');
}

function shareCurrentMatchLink() {
  if (!currentMatchObject || !currentMatchObject.id) return;
  const mid = currentMatchObject.id;
  const hasSub = lastMatchSubTab && lastMatchSubTab !== 'overview';
  const url = isInsideTelegramMiniApp()
    ? buildTgMiniAppLink(hasSub ? `match_${mid}_${lastMatchSubTab}` : `match_${mid}`)
    : `${getShareBaseUrl()}?match=${encodeURIComponent(mid)}${hasSub ? '&subtab=' + encodeURIComponent(lastMatchSubTab) : ''}`;
  copyShareUrl(url, `${currentMatchObject.team1 || ''} — ${currentMatchObject.team2 || ''}`);
}

function shareMediaPostLink(postId) {
  const pid = currentPlayerId || currentPlayerViewing?.id;
  if (!pid || !postId) return;
  const url = isInsideTelegramMiniApp()
    ? buildTgMiniAppLink(`media_${pid}_${postId}`)
    : `${getShareBaseUrl()}?player=${encodeURIComponent(pid)}&media=${encodeURIComponent(postId)}`;
  copyShareUrl(url, 'Медиа-пост');
}

function shareNewsPostLink(postId) {
  if (!postId) return;
  const url = isInsideTelegramMiniApp()
    ? buildTgMiniAppLink(`news_${postId}`)
    : `${getShareBaseUrl()}?news=${encodeURIComponent(postId)}`;
  copyShareUrl(url, 'Новость');
}

function scrollAndHighlightEl(el) {
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.classList.remove('deep-link-highlight');
  void el.offsetWidth;
  el.classList.add('deep-link-highlight');
}

let deepLinkHandled = false;

function hydrateFromLocalCache() {
  let hydrated = false;
  try {
    const cachedSquad = localStorage.getItem('topbin_cache_squad');
    if (cachedSquad) {
      const arr = JSON.parse(cachedSquad);
      if (Array.isArray(arr) && arr.length > 0 && allSquad.length === 0) {
        allSquad = arr;
        const countEl = document.getElementById('header-squad-count');
        if (countEl) countEl.innerText = `${allSquad.length} ${pluralizeRu(allSquad.length, 'игрок', 'игрока', 'игроков')}`;
        renderSquadView();
        hydrated = true;
      }
    }
  } catch (e) {}

  try {
    const cachedMatches = localStorage.getItem('topbin_cache_matches');
    if (cachedMatches) {
      const arr = JSON.parse(cachedMatches);
      if (Array.isArray(arr) && arr.length > 0 && allMatches.length === 0) {
        allMatches = arr;
        window.allMatches = allMatches;
        renderMatches();
        renderUpcomingWidget();
        renderTeamStats();
        hydrated = true;
      }
    }
  } catch (e) {}

  return hydrated;
}

function getDeepLinkParams() {
  let matchId = urlParams.get('match');
  let playerId = urlParams.get('player');
  let mediaId = urlParams.get('media');
  let newsId = urlParams.get('news');
  let tabId = urlParams.get('tab');
  let subtab = urlParams.get('subtab');
  let ptab = urlParams.get('ptab');

  const startParam = (window.Telegram?.WebApp?.initDataUnsafe?.start_param) || urlParams.get('tgWebAppStartParam') || '';
  if (startParam && !matchId && !playerId && !newsId && !tabId) {
    if (startParam.startsWith('match_')) {
      const parts = startParam.slice(6).split('_');
      matchId = parts[0];
      if (parts[1]) subtab = parts[1];
    } else if (startParam.startsWith('player_')) {
      const parts = startParam.slice(7).split('_');
      playerId = parts[0];
      if (parts[1]) ptab = parts[1];
    } else if (startParam.startsWith('media_')) {
      const parts = startParam.slice(6).split('_');
      playerId = parts[0];
      mediaId = parts[1] || null;
      ptab = 'media';
    } else if (startParam.startsWith('news_')) {
      newsId = startParam.slice(5);
    } else if (startParam.startsWith('tab_')) {
      tabId = startParam.slice(4);
    }
  }
  return { matchId, playerId, mediaId, newsId, tabId, subtab, ptab };
}

async function handleDeepLinkOnLoad() {
  if (deepLinkHandled) return;
  const { matchId, playerId, mediaId, newsId, tabId, subtab, ptab } = getDeepLinkParams();

  if (tabId && ['details', 'matches', 'squad', 'top', 'news', 'profile', 'subscriptions'].includes(tabId)) {
    switchMainTab(tabId);
    if (!matchId && !playerId && !newsId) {
      deepLinkHandled = true;
      return;
    }
  }

  if (!matchId && !playerId && !newsId) {
    deepLinkHandled = true;
    return;
  }

  if (matchId) {
    const found = allMatches.find(m => String(m.id) === String(matchId));
    if (found) {
      deepLinkHandled = true;
      openMatchModal(found.id);
      if (subtab && MATCH_SUBTAB_ORDER.includes(subtab)) {
        const idx = MATCH_SUBTAB_ORDER.indexOf(subtab);
        const btn = document.querySelectorAll('#match-details-modal .modal-tab-btn')[idx];
        switchMatchSubTab(subtab, btn);
      }
    }
    return;
  }

  if (playerId) {
    const foundP = allSquad.find(p => String(p.id) === String(playerId));
    if (foundP) {
      deepLinkHandled = true;
      openPlayerProfile(foundP);
      const targetPTab = mediaId ? 'media' : (ptab && PROFILE_TAB_ORDER.includes(ptab) ? ptab : null);
      if (targetPTab) {
        const idx = PROFILE_TAB_ORDER.indexOf(targetPTab);
        const btn = document.querySelectorAll('#player-profile-modal .top-tab-btn')[idx];
        switchProfileTab(targetPTab, btn);
        if (mediaId) {
          await loadMediaPosts(foundP.id);
          setTimeout(() => scrollAndHighlightEl(document.getElementById(`media-post-${mediaId}`)), 120);
        }
      }
    }
    return;
  }

  if (newsId) {
    deepLinkHandled = true;
    const newsBtn = document.querySelectorAll('.bottom-nav .nav-item')[2];
    switchMainTab('news', newsBtn);
    const tryScroll = () => {
      const el = document.getElementById(`news-post-${newsId}`);
      if (el) {
        scrollAndHighlightEl(el);
        return true;
      }
      return false;
    };
    if (!tryScroll() && typeof window.fetchNewsPosts === 'function') {
      await window.fetchNewsPosts();
      setTimeout(tryScroll, 120);
    }
  }
}

/* ==========================================================================
   ВКЛАДКА «ПРОФИЛЬ» И ВХОД ЧЕРЕЗ TELEGRAM
   ========================================================================== */
const TG_USER_STORAGE_KEY = 'topbin_tg_user';
let tgBotUsername = '';

async function loadTgBotUsername() {
  try {
    const { data } = await _supabase.from('app_settings').select('value').eq('key', 'tg_bot_username');
    if (Array.isArray(data) && data.length > 0 && data[0].value) {
      tgBotUsername = String(data[0].value).trim().replace(/^@/, '');
    }
  } catch (e) {}
}

async function saveTgBotUsernameFromProfile() {
  if (!isAdmin) return;
  const raw = (document.getElementById('admin-tg-bot-username')?.value || '').trim().replace(/^@/, '');
  const { data } = await _supabase.from('app_settings').select('id').eq('key', 'tg_bot_username');
  if (Array.isArray(data) && data.length > 0) {
    await _supabase.from('app_settings').update({ value: raw }).eq('id', data[0].id);
  } else {
    await _supabase.from('app_settings').insert([{ key: 'tg_bot_username', value: raw }]);
  }
  tgBotUsername = raw;
  showShareToast(raw ? `Бот @${raw} сохранён` : 'Имя бота очищено');
  renderUserProfileTab();
}

function getCurrentTelegramUser() {
  const webAppUser = window.Telegram?.WebApp?.initDataUnsafe?.user;
  if (webAppUser && webAppUser.id) {
    return { ...webAppUser, source: 'miniapp' };
  }
  try {
    const saved = JSON.parse(localStorage.getItem(TG_USER_STORAGE_KEY) || 'null');
    if (saved && saved.id) return { ...saved, source: 'web' };
  } catch (e) {}
  return null;
}

window.onTelegramAuth = function(user) {
  if (!user || !user.id) return;
  const cleanUser = {
    id: Number(user.id),
    first_name: user.first_name || '',
    last_name: user.last_name || '',
    username: user.username || '',
    photo_url: user.photo_url || '',
    auth_date: user.auth_date || Math.floor(Date.now() / 1000)
  };
  try { localStorage.setItem(TG_USER_STORAGE_KEY, JSON.stringify(cleanUser)); } catch (e) {}
  if (cleanUser.id === ADMIN_TELEGRAM_ID) {
    enableAdminSession(null, false);
  }
  showShareToast(`Добро пожаловать, ${cleanUser.first_name || 'игрок'}!`);
  renderUserProfileTab();
};

function logoutTelegramUser() {
  localStorage.removeItem(TG_USER_STORAGE_KEY);
  if (isAdmin && !(window.Telegram?.WebApp?.initDataUnsafe?.user?.id === ADMIN_TELEGRAM_ID) && !sessionStorage.getItem(ADMIN_AUTH_STORAGE_KEY) && !localStorage.getItem(ADMIN_AUTH_STORAGE_KEY)) {
    isAdmin = false;
    applyAdminUIVisibility();
  }
  showShareToast('Вы вышли из профиля Telegram');
  renderUserProfileTab();
}

async function renderUserProfileTab() {
  const container = document.getElementById('user-profile-container');
  if (!container) return;

  if (!tgBotUsername) await loadTgBotUsername();

  const tgUser = getCurrentTelegramUser();
  const favCount = starredPlayers.length;
  const activeSeason = getActiveSeasonName();

  const tgIconSvg = `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.9 4.6c.3-1.2-.8-2.1-1.9-1.7L2.8 9.6c-1.2.5-1.1 2.2.1 2.6l4.4 1.4 1.7 5.3c.3 1 1.6 1.3 2.3.5l2.5-2.6 4.7 3.4c.9.7 2.2.2 2.4-.9l3-14.7zM9.2 13.4l8.3-5.2-6.6 6.6-.3 3.1-1.4-4.5z"/></svg>`;

  if (tgUser) {
    const fullName = [tgUser.first_name, tgUser.last_name].filter(Boolean).join(' ') || 'Пользователь Telegram';
    const initials = (tgUser.first_name ? tgUser.first_name[0] : 'T').toUpperCase();
    const isOwner = Number(tgUser.id) === ADMIN_TELEGRAM_ID;
    const roleLabel = isOwner ? 'Администратор TopBin' : 'Участник TopBin';
    const sourceLabel = tgUser.source === 'miniapp' ? 'Вход через Telegram Mini App' : 'Вход через Telegram';

    container.innerHTML = `
      <div class="user-profile-card">
        <div class="user-tg-header">
          <div class="user-tg-avatar">
            ${tgUser.photo_url ? `<img src="${escapeAttr(tgUser.photo_url)}" alt="">` : `<span>${initials}</span>`}
          </div>
          <div style="min-width:0; flex:1;">
            <div class="user-tg-name">${escapeAttr(fullName)}</div>
            <div class="user-tg-meta">${tgUser.username ? '@' + escapeAttr(tgUser.username) + ' • ' : ''}ID: ${tgUser.id}</div>
            <span class="user-tg-role-pill">${roleLabel}</span>
          </div>
        </div>

        <div class="user-profile-stats-row">
          <div class="user-profile-stat-box clickable-card" onclick="handleSubscriptionsTabClick(document.querySelectorAll('.bottom-nav .nav-item')[1])">
            <div class="user-profile-stat-val">${favCount}</div>
            <div class="user-profile-stat-lbl">Избранных игроков</div>
          </div>
          <div class="user-profile-stat-box">
            <div class="user-profile-stat-val">${activeSeason}</div>
            <div class="user-profile-stat-lbl">Текущий сезон</div>
          </div>
        </div>

        <div style="margin-top:14px; font-size:12px; color:var(--hint); font-weight:600;">${sourceLabel}</div>
        ${tgUser.source === 'web' ? `<button type="button" class="cancel-btn" style="margin-top:12px;" onclick="logoutTelegramUser()">Выйти из Telegram</button>` : ''}
      </div>
    `;
    return;
  }

  // Пользователь не авторизован (веб-браузер)
  const adminBotConfigHtml = isAdmin ? `
    <div class="user-profile-card">
      <div class="sofa-field-label" style="margin-top:0;">Настройка Telegram Login (только для админа)</div>
      <div style="font-size:12px; color:var(--hint); margin-bottom:8px; line-height:1.4;">
        Укажите @username вашего Telegram-бота (и привяжите домен через <strong>/setdomain</strong> в @BotFather), чтобы на сайте работала официальная кнопка входа Telegram.
      </div>
      <div class="sofa-two-inputs">
        <input type="text" id="admin-tg-bot-username" value="${escapeAttr(tgBotUsername)}" placeholder="например, topbin_bot">
        <button type="button" class="form-btn" style="margin-top:5px;" onclick="saveTgBotUsernameFromProfile()">Сохранить бота</button>
      </div>
    </div>
  ` : '';

  container.innerHTML = `
    <div class="user-profile-card user-tg-login-box">
      <div class="user-tg-login-icon">${tgIconSvg}</div>
      <h3 class="user-tg-login-title">Вход через Telegram</h3>
      <p class="user-tg-login-desc">Войдите через свой аккаунт Telegram, чтобы видеть профиль, статус и избранных игроков. В Telegram Mini App вход выполняется автоматически.</p>
      <div id="tg-login-widget-wrap" class="tg-login-widget-wrap"></div>
      ${tgBotUsername
        ? `<a class="tg-open-bot-btn" href="https://t.me/${encodeURIComponent(tgBotUsername)}" target="_blank" rel="noopener">Открыть в Telegram (@${escapeAttr(tgBotUsername)})</a>`
        : `<div style="font-size:12.5px; color:var(--hint); font-weight:600;">Чтобы включить кнопку входа на сайте, укажите имя бота в админке (или откройте портал через Telegram Mini App).</div>`
      }
    </div>
    ${adminBotConfigHtml}
  `;

  if (tgBotUsername) {
    const widgetWrap = document.getElementById('tg-login-widget-wrap');
    if (widgetWrap) {
      const s = document.createElement('script');
      s.async = true;
      s.src = 'https://telegram.org/js/telegram-widget.js?22';
      s.setAttribute('data-telegram-login', tgBotUsername);
      s.setAttribute('data-size', 'large');
      s.setAttribute('data-radius', '12');
      s.setAttribute('data-onauth', 'onTelegramAuth(user)');
      s.setAttribute('data-request-access', 'write');
      widgetWrap.appendChild(s);
    }
  }
}

/* ==========================================================================
   РЕАКЦИИ И КОММЕНТАРИИ КАК В TELEGRAM (НОВОСТИ И МЕДИА-ПОСТЫ)
   ========================================================================== */
const TG_REACTION_CHOICES = ['🔥', '❤️', '👍', '👏', '😂', '😮', '⚽'];
const postReactionsCache = {}; // key: `${type}:${id}` -> array of rows
const postCommentsCache = {};  // key: `${type}:${id}` -> array of rows
const openCommentDrawers = new Set();

function socialKey(type, id) {
  return `${type}:${String(id)}`;
}

function goToTelegramLoginFromSocial() {
  closeAllModals();
  switchMainTab('profile', document.getElementById('profile-nav-btn'));
}

async function loadPostSocialForType(targetType, ids) {
  if (!Array.isArray(ids) || ids.length === 0) return;
  const cleanIds = ids.map(String);

  // Мгновенно рисуем панель реакций и комментариев (из кэша или пустую) до ответа сети
  cleanIds.forEach(id => renderPostSocialSlot(targetType, id));

  try {
    const [reactRes, commRes] = await Promise.all([
      _supabase.from('post_reactions').select('*').eq('target_type', targetType).in('target_id', cleanIds),
      _supabase.from('post_comments').select('*').eq('target_type', targetType).in('target_id', cleanIds).order('created_at', { ascending: true })
    ]);

    cleanIds.forEach(id => {
      postReactionsCache[socialKey(targetType, id)] = [];
      postCommentsCache[socialKey(targetType, id)] = [];
    });

    if (Array.isArray(reactRes.data)) {
      reactRes.data.forEach(r => {
        const k = socialKey(targetType, r.target_id);
        if (!postReactionsCache[k]) postReactionsCache[k] = [];
        postReactionsCache[k].push(r);
      });
    }

    if (Array.isArray(commRes.data)) {
      commRes.data.forEach(c => {
        const k = socialKey(targetType, c.target_id);
        if (!postCommentsCache[k]) postCommentsCache[k] = [];
        postCommentsCache[k].push(c);
      });
    }

    cleanIds.forEach(id => renderPostSocialSlot(targetType, id));
  } catch (e) {
    console.error('Ошибка загрузки реакций/комментариев:', e);
  }
}

function renderPostSocialSlot(targetType, targetId, popEmoji = null) {
  const slot = document.getElementById(`social-${targetType}-${targetId}`);
  if (!slot) return;

  const key = socialKey(targetType, targetId);
  const reactions = postReactionsCache[key] || [];
  const comments = postCommentsCache[key] || [];
  const me = getCurrentTelegramUser();
  const myId = me ? Number(me.id) : null;
  const isDrawerOpen = openCommentDrawers.has(key);

  // Группируем реакции по эмодзи
  const grouped = new Map();
  reactions.forEach(r => {
    const cur = grouped.get(r.emoji) || { count: 0, mine: false };
    cur.count += 1;
    if (myId && Number(r.tg_user_id) === myId) cur.mine = true;
    grouped.set(r.emoji, cur);
  });

  const pillsHtml = Array.from(grouped.entries()).map(([em, info]) => `
    <button type="button" class="tg-reaction-pill ${info.mine ? 'active' : ''} ${popEmoji === em ? 'pop' : ''}" onclick="togglePostReaction('${targetType}', '${targetId}', '${em}')">
      <span class="tg-reaction-emoji">${em}</span>
      <span>${info.count}</span>
    </button>
  `).join('');

  const pickerItemsHtml = TG_REACTION_CHOICES.map(em => {
    const mine = grouped.get(em)?.mine;
    return `<button type="button" class="tg-reaction-pick-item ${mine ? 'active' : ''}" onclick="togglePostReaction('${targetType}', '${targetId}', '${em}')">${em}</button>`;
  }).join('');

  const commentsListHtml = comments.length === 0
    ? `<div style="font-size:12px; color:var(--hint); padding:4px 2px;">Комментариев пока нет. Будьте первым!</div>`
    : comments.map(c => {
        const initials = (c.tg_user_name ? c.tg_user_name[0] : 'T').toUpperCase();
        const canDel = isAdmin || (myId && Number(c.tg_user_id) === myId);
        const timeStr = c.created_at ? formatSupabaseDate(c.created_at) : '';
        const safeUid = Number(c.tg_user_id) || 0;
        const safeNameAttr = escapeAttr(c.tg_user_name || 'Пользователь').replace(/'/g, "\'");
        const safeUserAttr = escapeAttr(c.tg_username || '').replace(/'/g, "\'");
        const safePhotoAttr = escapeAttr(c.tg_photo_url || '').replace(/'/g, "\'");
        const openAttr = `onclick="openTopBinUserProfileModal(${safeUid}, '${safeNameAttr}', '${safeUserAttr}', '${safePhotoAttr}')" title="Открыть профиль TopBin"`;
        return `
          <div class="tg-comment-item">
            <div class="tg-comment-avatar clickable" ${openAttr}>
              ${c.tg_photo_url ? `<img src="${escapeAttr(c.tg_photo_url)}" alt="">` : `<span>${initials}</span>`}
            </div>
            <div class="tg-comment-body">
              <div class="tg-comment-head">
                <span class="tg-comment-author clickable" ${openAttr}>${escapeAttr(c.tg_user_name)}${c.tg_username ? `<span class="tg-comment-handle">@${escapeAttr(c.tg_username)}</span>` : ''}</span>
                <span class="tg-comment-time">${timeStr}</span>
              </div>
              <div class="tg-comment-text">${escapeAttr(c.content)}</div>
            </div>
            ${canDel ? `<button type="button" class="tg-comment-del" title="Удалить" onclick="deletePostComment('${targetType}', '${targetId}', ${c.id})">✕</button>` : ''}
          </div>
        `;
      }).join('');

  const composerHtml = me
    ? `
      <form class="tg-comment-form" onsubmit="submitPostComment(event, '${targetType}', '${targetId}')">
        <input type="text" id="comment-input-${targetType}-${targetId}" placeholder="Написать комментарий..." maxlength="500" autocomplete="off">
        <button type="submit" class="tg-comment-send-btn" title="Отправить" aria-label="Отправить">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
        </button>
      </form>
    `
    : `
      <div class="tg-comment-login-prompt">
        <span>Войдите через Telegram, чтобы комментировать</span>
        <button type="button" class="tg-comment-login-btn" onclick="goToTelegramLoginFromSocial()">Войти</button>
      </div>
    `;

  const commentIconSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`;

  slot.innerHTML = `
    <div class="tg-social-bar">
      <div class="tg-reactions-row">
        ${pillsHtml}
        <div class="tg-reaction-add-wrap">
          <button type="button" class="tg-reaction-add-btn" title="Добавить реакцию" onclick="toggleReactionPicker(event, '${targetType}', '${targetId}')">+</button>
          <div class="tg-reaction-picker" id="rpicker-${targetType}-${targetId}">${pickerItemsHtml}</div>
        </div>
      </div>

      <button type="button" class="tg-comments-toggle-btn ${isDrawerOpen ? 'open' : ''}" onclick="togglePostCommentsDrawer('${targetType}', '${targetId}')">
        ${commentIconSvg}
        <span>${comments.length > 0 ? comments.length : 'Комментарии'}</span>
      </button>
    </div>

    <div class="tg-comments-drawer ${isDrawerOpen ? 'open' : ''}" id="cdrawer-${targetType}-${targetId}">
      <div class="tg-comments-list">${commentsListHtml}</div>
      ${composerHtml}
    </div>
  `;
}

function toggleReactionPicker(e, targetType, targetId) {
  if (e) e.stopPropagation();
  const pickerId = `rpicker-${targetType}-${targetId}`;
  document.querySelectorAll('.tg-reaction-picker.open').forEach(p => {
    if (p.id !== pickerId) p.classList.remove('open');
  });
  const el = document.getElementById(pickerId);
  if (el) el.classList.toggle('open');
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.tg-reaction-add-wrap')) {
    document.querySelectorAll('.tg-reaction-picker.open').forEach(p => p.classList.remove('open'));
  }
});

function togglePostCommentsDrawer(targetType, targetId) {
  const key = socialKey(targetType, targetId);
  if (openCommentDrawers.has(key)) openCommentDrawers.delete(key);
  else openCommentDrawers.add(key);
  renderPostSocialSlot(targetType, targetId);
  if (openCommentDrawers.has(key)) {
    setTimeout(() => document.getElementById(`comment-input-${targetType}-${targetId}`)?.focus(), 60);
  }
}

async function togglePostReaction(targetType, targetId, emoji) {
  document.querySelectorAll('.tg-reaction-picker.open').forEach(p => p.classList.remove('open'));
  const me = getCurrentTelegramUser();
  if (!me || !me.id) {
    showShareToast('Войдите через Telegram в разделе Профиль');
    goToTelegramLoginFromSocial();
    return;
  }

  const key = socialKey(targetType, targetId);
  if (!postReactionsCache[key]) postReactionsCache[key] = [];
  const list = postReactionsCache[key];
  const myId = Number(me.id);
  const existingIdx = list.findIndex(r => Number(r.tg_user_id) === myId && r.emoji === emoji);

  try { tg?.HapticFeedback?.selectionChanged?.(); } catch (e) {}

  if (existingIdx >= 0) {
    const removed = list.splice(existingIdx, 1)[0];
    renderPostSocialSlot(targetType, targetId);
    const { error } = await _supabase
      .from('post_reactions')
      .delete()
      .eq('target_type', targetType)
      .eq('target_id', String(targetId))
      .eq('tg_user_id', myId)
      .eq('emoji', emoji);
    if (error && removed) {
      list.push(removed);
      renderPostSocialSlot(targetType, targetId);
    }
  } else {
    const fullName = [me.first_name, me.last_name].filter(Boolean).join(' ') || me.username || 'Игрок';
    const row = { target_type: targetType, target_id: String(targetId), emoji, tg_user_id: myId, tg_user_name: fullName };
    list.push(row);
    renderPostSocialSlot(targetType, targetId, emoji);
    const { error } = await _supabase.from('post_reactions').insert([row]);
    if (error) {
      const idx = list.indexOf(row);
      if (idx >= 0) list.splice(idx, 1);
      renderPostSocialSlot(targetType, targetId);
    }
  }
}

async function submitPostComment(event, targetType, targetId) {
  if (event) event.preventDefault();
  const me = getCurrentTelegramUser();
  if (!me || !me.id) {
    goToTelegramLoginFromSocial();
    return;
  }
  const input = document.getElementById(`comment-input-${targetType}-${targetId}`);
  const text = (input?.value || '').trim();
  if (!text) return;

  input.disabled = true;
  const fullName = [me.first_name, me.last_name].filter(Boolean).join(' ') || me.username || 'Пользователь';
  const payload = {
    target_type: targetType,
    target_id: String(targetId),
    tg_user_id: Number(me.id),
    tg_user_name: fullName,
    tg_username: me.username || '',
    tg_photo_url: me.photo_url || '',
    content: text
  };

  try {
    const { data, error } = await _supabase.from('post_comments').insert([payload]).select('*');
    if (error) throw error;
    const key = socialKey(targetType, targetId);
    if (!postCommentsCache[key]) postCommentsCache[key] = [];
    postCommentsCache[key].push((data && data[0]) ? data[0] : { ...payload, id: Date.now(), created_at: new Date().toISOString() });
    openCommentDrawers.add(key);
    renderPostSocialSlot(targetType, targetId);
    try { tg?.HapticFeedback?.impactOccurred?.('light'); } catch (e) {}
  } catch (e) {
    alert('Ошибка отправки комментария: ' + (e.message || e));
    if (input) input.disabled = false;
  }
}

async function deletePostComment(targetType, targetId, commentId) {
  if (!confirm('Удалить комментарий?')) return;
  const { error } = await _supabase.from('post_comments').delete().eq('id', commentId);
  if (error) {
    alert('Не удалось удалить: ' + error.message);
    return;
  }
  const key = socialKey(targetType, targetId);
  if (postCommentsCache[key]) {
    postCommentsCache[key] = postCommentsCache[key].filter(c => String(c.id) !== String(commentId));
  }
  renderPostSocialSlot(targetType, targetId);
}

function closeTopBinUserProfileModal() {
  document.getElementById('tg-user-profile-modal')?.classList.remove('active');
  syncBodyModalLock();
}

async function openTopBinUserProfileModal(tgUserId, userName, username, photoUrl) {
  const modal = document.getElementById('tg-user-profile-modal');
  const body = document.getElementById('tg-user-profile-body');
  if (!modal || !body) return;

  const uid = Number(tgUserId) || 0;
  const displayName = userName || 'Пользователь TopBin';
  const initials = displayName[0] ? displayName[0].toUpperCase() : 'T';
  const isOwner = uid === ADMIN_TELEGRAM_ID;
  const roleLabel = isOwner ? 'Администратор TopBin' : 'Участник TopBin';
  const matchedSquad = findSquadPlayerByName(displayName);
  const safeMatchedName = matchedSquad ? matchedSquad.name.replace(/'/g, "\\'") : '';

  const renderBody = (commentsArr, reactionsCount, loading = false) => {
    const recentHtml = loading
      ? `<div style="font-size:12.5px; color:var(--hint); padding:6px 0;">Загрузка активности...</div>`
      : (commentsArr.length === 0
          ? `<div style="font-size:12.5px; color:var(--hint); padding:6px 0;">Комментариев пока нет</div>`
          : commentsArr.slice(0, 5).map(cm => `
              <div class="tg-comment-item">
                <div class="tg-comment-body">
                  <div class="tg-comment-head">
                    <span class="tg-comment-author">${cm.target_type === 'news' ? 'Новость' : 'Медиа-пост'}</span>
                    <span class="tg-comment-time">${cm.created_at ? formatSupabaseDate(cm.created_at) : ''}</span>
                  </div>
                  <div class="tg-comment-text">${escapeAttr(cm.content)}</div>
                </div>
              </div>
            `).join('')
        );

    body.innerHTML = `
      <div class="user-profile-card" style="margin-bottom:12px;">
        <div class="user-tg-header">
          <div class="user-tg-avatar">
            ${photoUrl ? `<img src="${escapeAttr(photoUrl)}" alt="">` : `<span>${initials}</span>`}
          </div>
          <div style="min-width:0; flex:1;">
            <div class="user-tg-name">${escapeAttr(displayName)}</div>
            <div class="user-tg-meta">${username ? '@' + escapeAttr(username) + ' • ' : ''}ID: ${uid || '—'}</div>
            <span class="user-tg-role-pill">${roleLabel}</span>
          </div>
        </div>

        <div class="user-profile-stats-row">
          <div class="user-profile-stat-box">
            <div class="user-profile-stat-val">${loading ? '…' : commentsArr.length}</div>
            <div class="user-profile-stat-lbl">Комментариев</div>
          </div>
          <div class="user-profile-stat-box">
            <div class="user-profile-stat-val">${loading ? '…' : reactionsCount}</div>
            <div class="user-profile-stat-lbl">Реакций</div>
          </div>
        </div>

        ${matchedSquad ? `<button type="button" class="form-btn" style="margin-top:12px;" onclick="closeTopBinUserProfileModal(); openPlayerProfileByName('${safeMatchedName}')">Открыть карточку игрока</button>` : ''}
      </div>

      <div class="user-profile-card" style="margin-bottom:0;">
        <div class="sofa-field-label" style="margin-top:0; margin-bottom:8px;">Последние комментарии</div>
        <div class="tg-comments-list" style="margin-bottom:0;">${recentHtml}</div>
      </div>
    `;
  };

  renderBody([], 0, true);
  modal.style.zIndex = ++modalZCounter;
  modal.classList.add('active');
  syncBodyModalLock();

  if (!uid) {
    renderBody([], 0, false);
    return;
  }

  try {
    const [cRes, rRes] = await Promise.all([
      _supabase.from('post_comments').select('*').eq('tg_user_id', uid).order('created_at', { ascending: false }).limit(20),
      _supabase.from('post_reactions').select('id').eq('tg_user_id', uid)
    ]);
    const cList = Array.isArray(cRes.data) ? cRes.data : [];
    const rCount = Array.isArray(rRes.data) ? rRes.data.length : 0;
    renderBody(cList, rCount, false);
  } catch (e) {
    renderBody([], 0, false);
  }
}
