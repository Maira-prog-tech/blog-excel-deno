# 📝 Blog Excel Deno - Фуллстэк приложение

Современное фуллстэк приложение для управления блог-статьями с использованием Deno, TypeScript и Excel в качестве базы данных.

## 🏗️ Архитектура

**Backend:**
- **Runtime**: Deno + TypeScript
- **Framework**: Oak (Express-подобный для Deno)
- **Database**: Excel файл (.xlsx) с использованием SheetJS
- **Architecture**: MVC (Model-View-Controller)
- **API**: RESTful API с CRUD операциями

**Frontend:**
- **Technology**: Vanilla HTML5, CSS3, JavaScript (ES6+)
- **Design**: Современный responsive дизайн с градиентами
- **Features**: Real-time CRUD операции, модальные окна, уведомления

## 📁 Структура проекта

```
blog-excel-deno/
├── src/                          # Backend исходники
│   ├── controllers/              # Контроллеры (бизнес-логика)
│   │   └── articles_controller.ts
│   ├── models/                   # Модели данных
│   │   └── article.ts
│   ├── routes/                   # Маршруты API
│   │   ├── articles.routes.ts
│   │   └── index.ts
│   ├── services/                 # Сервисы (работа с данными)
│   │   └── articles_service.ts
│   ├── utils/                    # Утилиты
│   │   └── excel.ts              # Работа с Excel файлами
│   ├── app.ts                    # Настройка приложения
│   └── server.ts                 # Точка входа сервера
├── frontend/                     # Frontend файлы
│   ├── index.html                # Главная страница
│   ├── styles.css                # Стили
│   └── script.js                 # JavaScript логика
├── data/                         # Данные
│   └── articles.xlsx             # Excel база данных
├── deno.json                     # Конфигурация Deno
├── deno.lock                     # Зависимости Deno
└── README.md                     # Документация
```

## 🚀 Быстрый старт

### Предварительные требования
- [Deno](https://deno.land/) v1.40+

### Установка и запуск

1. **Клонирование проекта:**
```bash
git clone <your-repo-url>
cd blog-excel-deno
```

2. **Запуск Backend (порт 8000):**
```bash
deno task dev
# или для продакшена
deno task start
```

3. **Запуск Frontend (порт 3001):**
```bash
cd frontend
deno run --allow-net --allow-read --allow-sys https://deno.land/std@0.224.0/http/file_server.ts --port 3001
```

4. **Открыть в браузере:**
- Frontend: http://localhost:3001
- API: http://localhost:8000

## 🔌 API Endpoints

### Articles API

| Method | Endpoint | Описание |
|--------|----------|----------|
| GET | `/` | Информация о доступных endpoints |
| GET | `/articles` | Получить все статьи |
| POST | `/articles` | Создать новую статью |
| PUT | `/articles/:id` | Обновить статью по ID |
| DELETE | `/articles/:id` | Удалить статью по ID |

### Примеры запросов

**Получить все статьи:**
```bash
curl http://localhost:8000/articles
```

**Создать статью:**
```bash
curl -X POST http://localhost:8000/articles \
  -H "Content-Type: application/json" \
  -d '{"title":"Новая статья","content":"Содержимое статьи"}'
```

**Обновить статью:**
```bash
curl -X PUT http://localhost:8000/articles/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Обновленная статья","content":"Новое содержимое"}'
```

**Удалить статью:**
```bash
curl -X DELETE http://localhost:8000/articles/1
```

## 🎨 Особенности Frontend

- **Responsive дизайн** - адаптируется под все устройства
- **Real-time обновления** - автоматическое обновление списка статей
- **Модальные окна** - подтверждение удаления
- **Уведомления** - успех/ошибка операций
- **Валидация форм** - проверка данных перед отправкой
- **Современный UI** - градиенты, анимации, hover эффекты

## 🛠️ Технические детали

### Backend технологии:
- **Deno**: Современная runtime среда для JavaScript/TypeScript
- **Oak**: Web framework для создания API
- **SheetJS (xlsx)**: Библиотека для работы с Excel файлами
- **TypeScript**: Строгая типизация для надежности кода

### Frontend технологии:
- **Vanilla JavaScript**: Без фреймворков для простоты
- **CSS Grid & Flexbox**: Современная верстка
- **Fetch API**: Для HTTP запросов к backend
- **LocalStorage**: Сохранение черновиков

### Архитектурные решения:
- **MVC паттерн**: Разделение логики на слои
- **RESTful API**: Стандартные HTTP методы
- **CORS поддержка**: Для взаимодействия frontend-backend
- **Error handling**: Обработка ошибок на всех уровнях

## 📊 База данных (Excel)

Структура таблицы `articles`:

| Колонка | Тип | Описание |
|---------|-----|----------|
| id | Number | Уникальный идентификатор |
| title | String | Заголовок статьи |
| content | String | Содержимое статьи |

## 🔧 Команды разработки

```bash
# Запуск в режиме разработки (с автоперезагрузкой)
deno task dev

# Запуск продакшен сервера
deno task start

# Форматирование кода
deno task fmt

# Проверка кода (linting)
deno task lint
```

## 🌐 Деплой

### Backend деплой (Deno Deploy):
1. Создать аккаунт на [Deno Deploy](https://deno.com/deploy)
2. Подключить GitHub репозиторий
3. Указать entry point: `src/server.ts`
4. Настроить переменные окружения

### Frontend деплой (Netlify/Vercel):
1. Создать аккаунт на [Netlify](https://netlify.com) или [Vercel](https://vercel.com)
2. Подключить GitHub репозиторий
3. Указать папку сборки: `frontend`
4. Обновить API URL в `script.js`

## 🧪 Тестирование

Проект включает ручное тестирование всех CRUD операций:

```bash
# Тест получения статей
curl http://localhost:8000/articles

# Тест создания статьи
curl -X POST http://localhost:8000/articles \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","content":"Test content"}'
```

## 📈 Возможности расширения

- Добавление аутентификации пользователей
- Система комментариев к статьям
- Поиск и фильтрация статей
- Категории и теги
- Загрузка изображений
- Markdown поддержка
- Миграция на PostgreSQL/MongoDB

## 🤝 Вклад в проект

1. Fork проекта
2. Создать feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit изменения (`git commit -m 'Add some AmazingFeature'`)
4. Push в branch (`git push origin feature/AmazingFeature`)
5. Открыть Pull Request

## 📄 Лицензия

Этот проект распространяется под лицензией MIT. См. `LICENSE` для подробностей.

## 👨‍💻 Автор

**Maira** - [GitHub](https://github.com/maira-prog-tech)

## 🙏 Благодарности

- [Deno](https://deno.land/) за современную runtime среду
- [Oak](https://oakserver.github.io/oak/) за отличный web framework
- [SheetJS](https://sheetjs.com/) за работу с Excel файлами
