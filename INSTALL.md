# Установка и запуск

## Вариант 1: Установка Bun (рекомендуется)

Если Bun не установлен, выполните:

```bash
# Для macOS/Linux
curl -fsSL https://bun.sh/install | bash

# Или через Homebrew
brew install bun

# После установки перезапустите терминал или выполните:
source ~/.zshrc
```

Затем:
```bash
bun install
bun run dev
```

## Вариант 2: Использование npm (если Bun не установлен)

Проект полностью совместим с npm:

```bash
# Установка зависимостей
npm install

# Запуск dev сервера
npm run dev

# Сборка
npm run build

# Просмотр сборки
npm run preview
```

## Вариант 3: Использование yarn

```bash
# Установка зависимостей
yarn install

# Запуск dev сервера
yarn dev

# Сборка
yarn build
```

## Проверка установки

После установки зависимостей проверьте:

```bash
# Для Bun
bun --version

# Для npm
npm --version

# Для yarn
yarn --version
```

## Запуск проекта

После установки зависимостей:

```bash
# С Bun
bun run dev

# С npm
npm run dev

# С yarn
yarn dev
```

Приложение будет доступно на `http://localhost:3000`


