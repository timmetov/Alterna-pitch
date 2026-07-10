# Alterna Turkish — сайт для инвесторов

Готовый Vite + React проект. Ниже — пошаговая инструкция именно для деплоя через **GitHub Pages** (github.io).

## 0. Один раз: проверь имя репозитория

Открой `vite.config.js` и убедись, что строка `base` совпадает с названием твоего GitHub-репозитория:

```js
base: "/НАЗВАНИЕ-ТВОЕГО-РЕПОЗИТОРИЯ/",
```

Например, если репозиторий называется `alterna-pitch` (`github.com/username/alterna-pitch`), оставь как есть — `base: "/alterna-pitch/"`. Если название другое — поменяй эту строку **до** первого деплоя, иначе картинки, шрифты и скрипты не подгрузятся на github.io.

## 1. Установи зависимости и проверь локально

```bash
npm install
npm run dev
```

Открой ссылку из терминала (обычно `http://localhost:5173`) — сайт должен выглядеть так же, как в Claude.

## 2. Создай репозиторий на GitHub

На github.com → New repository → дай имя (без README/gitignore, они уже есть в архиве) → Create repository.

## 3. Залей код

```bash
git init
git add .
git commit -m "Alterna pitch site"
git branch -M main
git remote add origin https://github.com/ТВОЙ_НИК/НАЗВАНИЕ_РЕПО.git
git push -u origin main
```

## 4. Задеплой на GitHub Pages

Самый простой способ — через уже настроенный скрипт:

```bash
npm run deploy
```

Это соберёт проект (`vite build`) и запушит содержимое `dist/` в отдельную ветку `gh-pages` (пакет `gh-pages` уже в зависимостях, ничего доустанавливать не нужно).

## 5. Включи Pages в настройках репозитория

GitHub → твой репозиторий → **Settings** → **Pages** →
- Source: **Deploy from a branch**
- Branch: **gh-pages** / `(root)`
- Save

Через 1–2 минуты сайт появится на:

```
https://ТВОЙ_НИК.github.io/НАЗВАНИЕ_РЕПО/
```

## 6. Каждое следующее обновление

Когда поменяешь что-то в `src/App.jsx`:

```bash
git add .
git commit -m "update"
git push
npm run deploy
```

`git push` обновляет исходники в `main`, `npm run deploy` — публикует новую сборку на сам сайт. Это два отдельных шага, оба нужны.

## Важно про ИИ-ассистента

Вкладка с чатом Claude использует `fetch("https://api.anthropic.com/v1/messages")` без API-ключа — это работает только внутри Claude.ai через специальный прокси. На github.io этот запрос будет падать с ошибкой сети (обработка ошибки уже есть в коде, сайт не сломается — просто чат покажет сообщение о сбое соединения вместо ответа).

Чтобы чат реально отвечал на живом сайте, нужен свой бэкенд-прокси (например, Cloudflare Worker или Vercel Serverless Function) с настоящим API-ключом Anthropic, который фронтенд будет дёргать вместо `api.anthropic.com` напрямую. Если понадобится — могу собрать такую функцию отдельно.
