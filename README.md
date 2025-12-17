## ⚙️ Требования

Перед началом убедись, что установлено:

* **Node.js** (рекомендуется через nvm)
* **Bun**
* Git

---

## 🚀 Запуск проекта локально

### 1. Клонировать репозиторий

```bash
git clone <YOUR_GIT_URL>
cd <PROJECT_NAME>
```

---

### 2. Установить зависимости

```bash
bun install
```

---

### 3. Запуск приложения

#### В браузере (быстро для тестов)

```bash
bun run start-web
```

#### В мобильном режиме (Expo / Rork)

```bash
bun run start
```

После запуска:

* отсканируй QR-код через **Expo Go** или **Rork App**
* или открой Web-версию в браузере

---

## 📲 Тестирование

### На телефоне (рекомендуется)

* iOS: Expo Go или Rork App (App Store)
* Android: Expo Go (Google Play)
* Сканируй QR-код из терминала

### В браузере

```bash
bun run start-web
```

⚠️ Некоторые нативные функции могут быть недоступны в web-режиме.

---

## 🔐 Аутентификация

В проекте используется **Clerk**:

* Google OAuth
* Apple Sign In

Работает сразу в Expo / Rork окружении.

---

## 🧱 Стек проекта

* React Native
* Expo
* Expo Router
* TypeScript
* Clerk (Auth)
* TanStack Query
* NativeWind (Tailwind)
* Supabase (backend / DB)

---

## ☁️ Сборка и деплой

### iOS / Android

```bash
bun i -g @expo/eas-cli
eas build --platform ios
eas build --platform android
```

### Web

* EAS Hosting
* Vercel
* Netlify

---

## 📝 Примечания

* Проект **готов к продакшену**
* Можно использовать как основу для:

  * маркетплейса
  * стартапа
  * соцсети
  * мобильного MVP
* Все изменения через Git автоматически синхронизируются с Rork
