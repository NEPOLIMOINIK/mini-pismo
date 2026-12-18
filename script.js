/* =========================================================
   Мини-письмо с вопросом.
   Отправка идёт через свою serverless-функцию /api/send —
   токен бота НЕ лежит в браузере и не попадает в GitHub.
   ========================================================= */

const API_URL = location.protocol === 'file:'
  ? 'http://localhost:3000/api/send'
  : '/api/send';

const ANSWERS = {
  lepit:     'ой, лепить! тогда я точно рядом 🤍',
  mlbb:      'миллиард матчей в млбб — и всё с тобой ⚔️',
  minecraft: 'строим дом. обязательно с твоей башней ⛏️',
  video:     'тогда включай камеру — и мы снова рядом 📹',
  nothing:   'ох хорошо любовь моя'
};

const elements = {
  choices: document.getElementById('choices'),
  confirm: document.getElementById('confirm'),
  answer: document.getElementById('answer'),
  answerText: document.getElementById('answerText'),
  status: document.getElementById('status'),
  yes: document.getElementById('yesBtn'),
  no: document.getElementById('noBtn'),
  again: document.getElementById('againBtn'),
  sky: document.getElementById('sky')
};

const buttons = [...elements.choices.querySelectorAll('.choice')];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setStatus(text, kind = '') {
  elements.status.textContent = text;
  elements.status.className = `status${kind ? ` status--${kind}` : ''}`;
}

function setBusy(isBusy) {
  buttons.forEach((b) => { b.disabled = isBusy; });
  elements.yes.disabled = isBusy;
  elements.no.disabled = isBusy;
}

function showAnswer(text) {
  elements.answerText.textContent = text;
  elements.confirm.hidden = true;
  elements.choices.hidden = true;
  elements.answer.hidden = false;
  elements.answer.classList.remove('pop');
  void elements.answer.offsetWidth;
  elements.answer.classList.add('pop');
}

async function sendToTelegram(choice, confirmed = false) {
  const time = new Date().toLocaleString('ru-RU', {
    day: '2-digit', month: 'long', hour: '2-digit', minute: '2-digit'
  });

  setBusy(true);
  setStatus('отправляю тебе ответ…');

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ choice, confirmed, time })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) throw new Error(data.error || 'Сервер не ответил');

    setStatus('пришло мне в телеграм 💌', 'ok');
  } catch (err) {
    const offlineHint = location.protocol === 'file:'
      ? 'открой ссылку с Vercel — там отправка работает'
      : 'не получилось отправить… попробуй ещё разок';
    setStatus(offlineHint, 'err');
    console.warn('Send failed:', err);
  } finally {
    setBusy(false);
  }
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const choice = button.dataset.choice;

    if (choice === 'nothing') {
      elements.choices.hidden = true;
      elements.confirm.hidden = false;
      setStatus('');
      return;
    }

    showAnswer(ANSWERS[choice]);
    sendToTelegram(choice);
  });
});

elements.yes.addEventListener('click', () => {
  showAnswer(ANSWERS.nothing);
  sendToTelegram('nothing', true);
});

elements.no.addEventListener('click', () => {
  elements.confirm.hidden = true;
  elements.choices.hidden = false;
  setStatus('тогда выбирай ещё раз, солнышко 🤍');
});

elements.again.addEventListener('click', () => {
  elements.answer.hidden = true;
  elements.choices.hidden = false;
  elements.confirm.hidden = true;
  setStatus('');
});

/* ---------- тихие сердечки на фоне ---------- */
if (!reduceMotion) {
  const hearts = ['♥', '♡', '♥', '♡'];
  for (let i = 0; i < 14; i++) {
    const heart = document.createElement('span');
    heart.className = 'sky__heart';
    heart.textContent = hearts[i % hearts.length];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDuration = `${14 + Math.random() * 16}s`;
    heart.style.animationDelay = `${-Math.random() * 25}s`;
    heart.style.fontSize = `${10 + Math.random() * 16}px`;
    elements.sky.appendChild(heart);
  }
}
