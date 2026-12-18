/* Serverless-функция Vercel.
   Токен и chat ID берутся из переменных окружения —
   в репозитории и в браузере их нет. */

const LABELS = {
  lepit: 'лепить',
  mlbb: 'играть млбб',
  minecraft: 'майнкрафт',
  video: 'созвон по видео',
  nothing: 'покачто нечего'
};

function applyCors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
}

module.exports = async function handler(req, res) {
  applyCors(res);

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'method_not_allowed' });
    return;
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  const choice = String(body.choice || '');
  const confirmed = Boolean(body.confirmed);
  const time = String(body.time || '').slice(0, 80);

  if (!Object.prototype.hasOwnProperty.call(LABELS, choice)) {
    res.status(400).json({ ok: false, error: 'bad_choice' });
    return;
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    res.status(500).json({ ok: false, error: 'server_not_configured' });
    return;
  }

  const text = `💌 Мини-письмо · ${time}\nПринцесса выбрала: «${LABELS[choice]}»${confirmed ? '\n(и правда уверена)' : ''}`;

  try {
    const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text })
    });
    const data = await tg.json().catch(() => ({}));

    if (!tg.ok || !data.ok) {
      res.status(502).json({ ok: false, error: data.description || 'telegram_error' });
      return;
    }

    res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Telegram request failed:', err);
    res.status(502).json({ ok: false, error: 'telegram_unreachable' });
  }
};
