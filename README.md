# ЛНУ мапс — бекенд

Мінімальний проєкт Node.js + TypeScript. Код знаходиться в `backend/src/index.ts`.

## Запуск у Windows PowerShell

Потрібен Node.js LTS (версія 22 або новіша).
З кореня репозиторію:

```powershell
cd backend
npm.cmd ci
npm.cmd run dev
```

Очікуваний результат: `LNU Map: Node.js + TypeScript працює`.

## Інші команди

Виконуються з папки `backend`:

```powershell
npm.cmd run typecheck
npm.cmd run build
npm.cmd start
```

`typecheck` перевіряє типи, `build` створює JavaScript у `dist`, `start` запускає зібраний код.

У цій заготовці ще немає сервера API, бази даних або імпорту PDF. Їх реалізуємо поступово під час навчання.
