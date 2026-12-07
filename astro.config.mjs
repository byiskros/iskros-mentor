import { defineConfig } from 'astro/config';

// Сайт собирается в статическую папку dist/ — ее можно залить на любой хостинг.
// По умолчанию адрес iskros.com/mentor. Для теста на GitHub Pages адрес и путь
// подставляются из переменных SITE и BASE (их задает .github/workflows/deploy.yml).
export default defineConfig({
  site: process.env.SITE || 'https://iskros.com',
  base: process.env.BASE || '/mentor',
});
