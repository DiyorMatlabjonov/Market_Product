# Grocery Delivery Platform (React + MongoDB)

Полный проект продуктового магазина с доставкой:
- клиентский сайт (`client`) на React с языками `ru/uz/en`
- админ-панель (`admin`) на React
- backend API (`server`) на Express + MongoDB

## Реализовано

### Клиент
- каталог товаров и поиск
- фильтр по категориям
- корзина
- оформление заказа с адресом доставки
- регистрация/логин пользователя
- просмотр своих заказов
- переключение языков `ru / uz / en`

### Админ-панель
- вход администратора
- дашборд со статистикой
- CRUD категорий
- CRUD товаров
- список заказов
- смена статусов заказа

### Сервер
- JWT-аутентификация
- роли `customer` / `admin`
- модели MongoDB: `User`, `Category`, `Product`, `Order`
- REST API для клиента и админки
- автосоздание администратора при первом старте

## Структура

- `server` — Express API
- `client` — клиентский сайт
- `admin` — админ-панель

## Шаги запуска

1. Создать `.env` в корне проекта (можно скопировать из `.env.example`):

```bash
cp .env.example .env
```

2. Установить зависимости для всех workspace:

```bash
npm install
```

3. Запустить всё вместе:

```bash
npm run dev
```

4. Открыть приложения:
- Клиент: `http://localhost:5173`
- Админка: `http://localhost:5174`
- API: `http://localhost:5000/api`

## Доступ в админ-панель

По умолчанию (из `.env`):
- `ADMIN_EMAIL=admin@grocery.local`
- `ADMIN_PASSWORD=admin12345`

Эти данные можно изменить в `.env` до первого запуска сервера.

## Основные API endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/admin/login`
- `GET /api/admin/stats`
- `GET/POST/PUT/DELETE /api/categories`
- `GET/POST/PUT/DELETE /api/products`
- `POST /api/orders`
- `GET /api/orders/mine`
- `GET /api/orders` (admin)
- `PATCH /api/orders/:id/status` (admin)

## Примечание по MongoDB

Убедитесь, что MongoDB запущен локально и доступен по строке из `MONGO_URI`.
