const SUPABASE_URL = 'https://ssriiiiuljdeftigdiyl.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_jWUTsulzCMEQV6O26zac-g_04tBxiy4';

function escHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function parseStarredIds(raw) {
  if (!raw) return [];
  try {
    const arr = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return Array.isArray(arr) ? arr.map(String) : [];
  } catch (e) {
    return [];
  }
}

async function sendTgMessage(token, chatId, text, buttonUrl) {
  const body = {
    chat_id: chatId,
    text,
    parse_mode: 'HTML',
    disable_web_page_preview: true
  };
  if (buttonUrl) {
    body.reply_markup = {
      inline_keyboard: [[{ text: 'Открыть в TopBin', url: buttonUrl }]]
    };
  }
  const resp = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await resp.json().catch(() => ({}));
  return Boolean(resp.ok && data.ok);
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const botToken = process.env.TG_BOT_TOKEN;
  if (!botToken) {
    return res.status(500).json({ ok: false, error: 'TG_BOT_TOKEN is not configured in Vercel Environment Variables' });
  }

  const payload = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const type = payload.type || '';
  const botUsername = String(payload.botUsername || 'yaits_team_bot').replace(/^@/, '').trim();

  // Загружаем всех зарегистрированных пользователей и их подписки из Supabase
  const usersResp = await fetch(`${SUPABASE_URL}/rest/v1/tg_users?select=tg_user_id,starred_players`, {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`
    }
  });
  if (!usersResp.ok) {
    return res.status(502).json({ ok: false, error: 'Failed to load tg_users from Supabase' });
  }
  const users = await usersResp.json();
  if (!Array.isArray(users) || users.length === 0) {
    return res.status(200).json({ ok: true, sent: 0, skipped: 0, total: 0 });
  }

  const players = Array.isArray(payload.players) ? payload.players : [];
  const tasks = [];

  for (const u of users) {
    const chatId = Number(u.tg_user_id);
    if (!chatId) continue;
    const starred = parseStarredIds(u.starred_players);

    if (type === 'news') {
      const snippet = payload.caption ? `\n\n${escHtml(String(payload.caption).slice(0, 260))}${String(payload.caption).length > 260 ? '…' : ''}` : '';
      const text = `<b>Новая публикация в TopBin Analytics</b>${snippet}`;
      const url = payload.postId
        ? `https://t.me/${botUsername}?startapp=news_${encodeURIComponent(payload.postId)}`
        : `https://t.me/${botUsername}?startapp=tab_news`;
      tasks.push({ chatId, text, url });
      continue;
    }

    const matched = players.filter(p => p && p.id !== undefined && starred.includes(String(p.id)));
    if (matched.length === 0) continue;

    if (type === 'match_roster') {
      const names = matched.map(p => `<b>${escHtml(p.name)}</b>`).join(', ');
      const verb = matched.length > 1 ? 'попали в заявку' : 'попал в заявку';
      const teams = `${escHtml(payload.team1 || 'ФК Яйц')} — ${escHtml(payload.team2 || 'Соперник')}`;
      const when = [payload.matchDate, payload.score].filter(Boolean).map(escHtml).join(' • ');
      const text = `${names} ${verb} на матч!\n\n<b>${teams}</b>${when ? `\n${when}` : ''}`;
      const url = payload.matchId
        ? `https://t.me/${botUsername}?startapp=match_${encodeURIComponent(payload.matchId)}_lineups`
        : `https://t.me/${botUsername}?startapp=tab_matches`;
      tasks.push({ chatId, text, url });
    } else if (type === 'match_finished') {
      const teams = `${escHtml(payload.team1 || 'ФК Яйц')} ${escHtml(payload.score || '')} ${escHtml(payload.team2 || 'Соперник')}`;
      const lines = matched.map(p => {
        const parts = [];
        if (p.rating) parts.push(`рейтинг <b>${escHtml(p.rating)}</b>`);
        if (Number(p.goals) > 0) parts.push(`голов: ${Number(p.goals)}`);
        if (Number(p.assists) > 0) parts.push(`ассистов: ${Number(p.assists)}`);
        if (p.isMvp) parts.push('MVP матча');
        return `• <b>${escHtml(p.name)}</b>${parts.length ? ` — ${parts.join(', ')}` : ''}`;
      }).join('\n');
      const text = `<b>Итоги матча: ${teams}</b>\n\n${lines}`;
      const url = payload.matchId
        ? `https://t.me/${botUsername}?startapp=match_${encodeURIComponent(payload.matchId)}_lineups`
        : `https://t.me/${botUsername}?startapp=tab_matches`;
      tasks.push({ chatId, text, url });
    } else if (type === 'trophy') {
      const p = matched[0];
      const seasonPart = payload.trophySeason ? ` (${escHtml(payload.trophySeason)})` : '';
      const text = `<b>${escHtml(p.name)}</b> получил новую награду!\n\n<b>${escHtml(payload.trophyTitle || 'Награда')}</b>${seasonPart}`;
      const url = `https://t.me/${botUsername}?startapp=player_${encodeURIComponent(p.id)}_trophies`;
      tasks.push({ chatId, text, url });
    } else if (type === 'media') {
      const p = matched[0];
      const cap = payload.caption ? `\n\n${escHtml(String(payload.caption).slice(0, 220))}` : '';
      const text = `Новый медиа-пост у игрока <b>${escHtml(p.name)}</b>${cap}`;
      const url = payload.postId
        ? `https://t.me/${botUsername}?startapp=media_${encodeURIComponent(p.id)}_${encodeURIComponent(payload.postId)}`
        : `https://t.me/${botUsername}?startapp=player_${encodeURIComponent(p.id)}_media`;
      tasks.push({ chatId, text, url });
    }
  }

  let sent = 0;
  let skipped = 0;
  for (const t of tasks) {
    try {
      const ok = await sendTgMessage(botToken, t.chatId, t.text, t.url);
      if (ok) sent++;
      else skipped++;
    } catch (e) {
      skipped++;
    }
  }

  return res.status(200).json({ ok: true, sent, skipped, total: tasks.length });
};
