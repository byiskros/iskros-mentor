# iskros.com/mentor — лендинг менторства на Astro

## Где что менять

| Что поменять | Файл |
|---|---|
| Тексты первого экрана, меню, «Обо мне», подвал | `src/data/site.json` |
| Кейсы и офферы студентов | `src/data/cases.json` |
| Тарифы и что входит (рассрочка считается сама) | `src/data/pricing.json` |
| Отзывы | `src/data/reviews.json` |
| Навыки | `src/data/skills.json` |
| Шаги работы | `src/data/steps.json` |
| Задачи «С чем я помогаю» | `src/data/situations.json` |
| Цвета, шрифт, скругления | `src/styles/global.css` (блок `:root`) |
| Порядок секций | `src/pages/index.astro` |

Картинки кладём в `public/` и указываем путь в данных, например `"image": "/mentor/offers/alfa.png"`.

## Запуск

```bash
npm install
npm run dev     # локально: http://localhost:4321/mentor
npm run build   # готовый сайт в папке dist/
```

## Как править через ИИ

Открыть папку в Claude Code и написать по-человечески:
«Добавь кейс: оффер в Т-Банк на 300к, скрин offers/tbank.png» или «Подними тариф на 2 месяца до 95 000».
