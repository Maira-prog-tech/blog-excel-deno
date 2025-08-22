# 🚀 Пошаговое руководство по деплою

## 📋 Подготовка к сдаче проекта

### 1. Создание GitHub репозитория

```bash
# Инициализация Git (если еще не сделано)
git init
git add .
git commit -m "Initial commit: Fullstack blog with Deno + Excel"

# Создайте репозиторий на GitHub и добавьте remote
git remote add origin https://github.com/YOUR_USERNAME/blog-excel-deno.git
git branch -M main
git push -u origin main
```

### 2. Деплой Backend на Deno Deploy

1. **Перейдите на [deno.com/deploy](https://deno.com/deploy)**
2. **Войдите через GitHub**
3. **Создайте новый проект:**
   - Выберите ваш репозиторий `blog-excel-deno`
   - Entry point: `src/server.ts`
   - Название проекта: `blog-excel-deno-api`
4. **Скопируйте URL деплоя** (например: `https://blog-excel-deno-api.deno.dev`)

### 3. Деплой Frontend на Netlify

1. **Перейдите на [netlify.com](https://netlify.com)**
2. **Войдите через GitHub**
3. **New site from Git:**
   - Выберите ваш репозиторий
   - Build settings:
     - Publish directory: `frontend`
     - Build command: оставьте пустым
4. **После деплоя обновите URL в коде:**

```javascript
// В frontend/script.js замените:
const API_BASE_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:8000' 
    : 'https://ВАШ-DENO-DEPLOY-URL.deno.dev';
```

### 4. Альтернатива: Деплой Frontend на Vercel

1. **Перейдите на [vercel.com](https://vercel.com)**
2. **Import Git Repository**
3. **Configure Project:**
   - Root Directory: `frontend`
   - Build Command: оставьте пустым
   - Output Directory: `.`

### 5. Обновление CORS настроек

В `src/app.ts` замените URL на реальные:

```typescript
const allowedOrigins = [
  "http://localhost:3001",
  "http://localhost:3000", 
  "https://ваш-сайт.netlify.app",
  "https://ваш-сайт.vercel.app"
];
```

## 🎯 Что сдавать преподавателю

### 1. Ссылки на проект:
- **GitHub репозиторий**: `https://github.com/YOUR_USERNAME/blog-excel-deno`
- **Live Backend API**: `https://your-project.deno.dev`
- **Live Frontend**: `https://your-site.netlify.app`

### 2. Документация:
- ✅ **README.md** - полное описание проекта
- ✅ **API документация** - все endpoints с примерами
- ✅ **Инструкции по запуску** - локально и в продакшене

### 3. Демонстрация функциональности:

**Backend API (Deno + TypeScript):**
- ✅ RESTful API с CRUD операциями
- ✅ MVC архитектура
- ✅ Excel база данных с SheetJS
- ✅ CORS настройки
- ✅ Error handling

**Frontend (HTML/CSS/JS):**
- ✅ Современный responsive дизайн
- ✅ Real-time взаимодействие с API
- ✅ Валидация форм
- ✅ Уведомления пользователю
- ✅ Модальные окна

**Fullstack интеграция:**
- ✅ Frontend-Backend взаимодействие
- ✅ Обработка ошибок
- ✅ Persistence данных в Excel
- ✅ Деплой на облачные платформы

## 📊 Технические характеристики

**Стек технологий:**
- **Backend**: Deno, TypeScript, Oak Framework
- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Database**: Excel (.xlsx) с SheetJS
- **Deploy**: Deno Deploy + Netlify/Vercel
- **Architecture**: MVC, RESTful API

**Особенности реализации:**
- Современный TypeScript код с типизацией
- Асинхронные операции с async/await
- Модульная архитектура с разделением ответственности
- Responsive дизайн с CSS Grid/Flexbox
- Error handling на всех уровнях

## 🔍 Критерии оценки (что покажет проект)

### Backend разработка:
- [x] Создание RESTful API
- [x] Работа с базой данных (Excel)
- [x] Архитектурные паттерны (MVC)
- [x] Обработка HTTP запросов
- [x] CORS настройки
- [x] TypeScript типизация

### Frontend разработка:
- [x] Современная верстка HTML/CSS
- [x] JavaScript для интерактивности
- [x] Работа с API через Fetch
- [x] Responsive дизайн
- [x] UX/UI принципы

### Fullstack интеграция:
- [x] Связь Frontend-Backend
- [x] Обработка состояний загрузки
- [x] Валидация данных
- [x] Деплой и продакшен настройки

### DevOps и инфраструктура:
- [x] Git версионирование
- [x] Деплой на облачные платформы
- [x] CI/CD настройки
- [x] Документация проекта

## 💡 Дополнительные плюсы

- **Современные технологии**: Deno вместо Node.js
- **Уникальная БД**: Excel вместо обычных SQL/NoSQL
- **TypeScript**: Строгая типизация
- **Архитектура**: Правильное разделение на слои
- **Деплой**: Реальный рабочий проект в интернете

Этот проект демонстрирует полное понимание fullstack разработки!
