# Мини-письмо для принцессы 💌

Одна страничка с одним вопросом: **«что будем делать сегодня принцесса?»**

Варианты: лепить · играть млбб · майнкрафт · созвон по видео · покачто нечего.
Любой выбор приходит в Telegram-бот `@A_love_A_bot` (чат `8626966841`, `@A_luck_A`).

Если выбрать **«покачто нечего»**, появляется подтверждение «точно солнышко? ты уверена?».
Кнопка **«да»** показывает «ох хорошо любовь моя» и тоже отправляет ответ.

## Живые ссылки

- Сайт: https://mini-pismo.vercel.app
- GitHub: https://github.com/NEPOLIMOINIK/mini-pismo
- Vercel: https://vercel.com/aeon-bud/mini-pismo

## Где токен 🔒

Токена нет ни в `script.js`, ни в репозитории. Браузер отправляет выбор на свою
serverless-функцию `/api/send`, а она уже обращается к Telegram, подставляя токен
из переменных окружения Vercel:

- `TELEGRAM_BOT_TOKEN` — токен бота
- `TELEGRAM_CHAT_ID` — `8626966841`

Поэтому репозиторий можно делать публичным: секреты живут только в настройках Vercel.

## Деплой на Vercel через GitHub

```bash
cd mini-pismo
git init
git add .
git commit -m "Мини-письмо"
gh repo create mini-pismo --public --source=. --remote=origin --push

npm i -g vercel
vercel login
vercel link
vercel env add TELEGRAM_BOT_TOKEN production
vercel env add TELEGRAM_CHAT_ID production
vercel --prod
```

При `vercel env add` просто вставь значение и нажми Enter. `vercel link` попросит
выбрать GitHub-репозиторий `mini-pismo`.

Можно и без CLI: зайти на https://vercel.com/new, импортировать репозиторий
`mini-pismo`, добавить те же две переменные в **Settings → Environment Variables**
и нажать Deploy.

## Локально

- Просто открыть `index.html` — дизайн и все кнопки работают, но отправка нет
  (потому что нет `/api/send`). В статусе будет подсказка открыть ссылку с Vercel.
- Чтобы проверить отправку локально: `vercel dev`, затем открыть `http://localhost:3000`.
  Переменные окружения подтянутся автоматически после `vercel link`.

## Файлы

| Файл | Что там |
| --- | --- |
| `index.html` | Вопрос, кнопки, тексты |
| `styles.css` | Цвета, бумажный стиль, анимации, адаптив |
| `script.js` | Логика кнопок и обращение к `/api/send` |
| `api/send.js` | Serverless-функция, которая пишет в Telegram |
| `.gitignore` | Чтобы секреты и мусор не попали в Git |

## Маленькие сюрпризы

- «покачто нечего» → «точно солнышко? ты уверена?» → «да» → «ох хорошо любовь моя».
- Кнопка «↺ выбрать ещё раз» позволяет передумать.
- На фоне медленно плывут сердечки.

Сделано просто так. Без даты. Без повода.
