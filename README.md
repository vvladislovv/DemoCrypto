# Crypto Telegram Mini App

Криптовалютный кошелек для Telegram Mini App на React + Vite + TypeScript.

## Особенности

- 🚀 Быстрая загрузка благодаря Vite
- 💾 Все данные сохраняются в localStorage
- 📱 Адаптивный дизайн для мобильных устройств
- 🎨 Современный UI с темной темой
- 🔒 Без бэкенда - полностью фронтенд приложение

## Функционал

- ✅ Пополнение кошелька
- ✅ Вывод средств
- ✅ Переводы между кошельками
- ✅ Получение средств (показ адреса)
- ✅ Обмен валют
- ✅ История транзакций
- ✅ Профиль пользователя
- ✅ Статистика

## Установка и запуск

```bash
# Установка зависимостей
bun install

# Запуск dev сервера
bun run dev

# Сборка для продакшена
bun run build

# Превью продакшен сборки
bun run preview
```

## Структура проекта

```
src/
├── components/     # Переиспользуемые компоненты
├── pages/         # Страницы приложения
├── store/         # Zustand store для состояния
├── types/         # TypeScript типы
├── utils/         # Утилиты и хелперы
└── styles/         # Глобальные стили
```

## Технологии

- React 18
- TypeScript
- Vite
- Zustand (state management)
- React Router
- CSS Modules

## Деплой на Vercel

Проект готов к деплою на Vercel. Конфигурация уже настроена в `vercel.json`.

### Через Vercel CLI:

```bash
# Установка Vercel CLI (если еще не установлен)
bun add -g vercel

# Деплой
vercel
```

### Через GitHub:

1. Загрузите проект на GitHub
2. Перейдите на [vercel.com](https://vercel.com)
3. Импортируйте репозиторий
4. Vercel автоматически определит настройки из `vercel.json`

## Загрузка на GitHub

Проект готов к загрузке на GitHub:

```bash
# Инициализация git (если еще не инициализирован)
git init

# Добавление всех файлов
git add .

# Коммит
git commit -m "Initial commit"

# Добавление remote репозитория
git remote add origin https://github.com/ваш-username/ваш-репозиторий.git

# Загрузка на GitHub
git push -u origin main
```

**Важно:** Убедитесь, что файл `.gitignore` настроен правильно и не содержит чувствительных данных.


