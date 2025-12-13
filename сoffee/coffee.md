

# 📄 **COFFEE SHOP ORDERING API — REST API DESIGN**

## **1. Опис системи**

**Coffee Shop Ordering API** — REST‑сервіс для керування меню кав’ярні, категоріями товарів, кошиком та замовленнями.  
Система дозволяє клієнтам переглядати каталог напоїв, застосовувати фільтри, додавати товари в кошик та оформлювати замовлення.  
Адміністратор може керувати товарами, категоріями та статусами замовлень.

---

## **2. Функціональні вимоги**

### **2.1. Каталог товарів**
- Отримання списку продуктів
- Фільтрація за категорією
- Пошук за назвою/описом
- Сортування за ціною та назвою
- Пагінація
- Отримання детальної інформації про продукт

### **2.2. Категорії**
- Отримання списку категорій
- Створення, редагування, видалення (ADMIN)

### **2.3. Кошик**
- Додавання товарів
- Зміна кількості
- Видалення
- Збереження між сесіями

### **2.4. Замовлення**
- Створення замовлення
- Розрахунок загальної суми
- Отримання статусу
- Зміна статусу (ADMIN)

### **2.5. Статуси замовлення**
- `NEW`
- `CONFIRMED`
- `IN_PROGRESS`
- `READY`
- `CANCELLED`
- `COMPLETED`

### **2.6. Користувачі (опціонально)**
- Реєстрація
- Авторизація (JWT)
- Перегляд користувачів (ADMIN)

---

## **3. Нефункціональні вимоги**

### **3.1. REST‑архітектура**
- Правильні HTTP‑методи
- Коректні статус‑коди
- JSON‑формат

### **3.2. Richardson Maturity Model**
- Рівень 2: ресурси + методи + статуси

### **3.3. Пагінація**
Параметри: `page`, `size`, `sort`

### **3.4. Кешування**
Кешуються:
- `GET /products`
- `GET /categories`

Заголовки:
- `Cache-Control`
- `ETag`
- `Last-Modified`

### **3.5. Авторизація**
JWT Bearer Token

### **3.6. Обробка помилок**
```json
{
  "timestamp": "2025-01-01T12:00:00Z",
  "status": 400,
  "error": "Bad Request",
  "message": "Field 'name' must not be empty",
  "path": "/api/v1/products"
}
```

---

## **4. Моделі (сутності)**

### **4.1. Category**
```json
{
  "id": "uuid",
  "name": "coffee",
  "description": "Гарячі кавові напої",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

### **4.2. Product**
```json
{
  "id": "uuid",
  "name": "Лате",
  "description": "Ніжний молочний напій",
  "price": 75.0,
  "imageUrl": "https://...",
  "categoryId": "uuid",
  "isAvailable": true,
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

### **4.3. OrderItem**
```json
{
  "productId": "uuid",
  "productName": "Лате",
  "unitPrice": 75.0,
  "quantity": 2,
  "lineTotal": 150.0
}
```

### **4.4. Order**
```json
{
  "id": "uuid",
  "items": "Кавова гуща в пакетиках",
  "totalAmount": 150.0,
  "status": "NEW",
  "customerName": "Віталій",
  "customerPhone": "+380...",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

### **4.5. User**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "passwordHash": "...",
  "role": "CUSTOMER",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

---

## **5. REST API**

---

### **5.1. Categories**

#### **GET /api/v1/categories**
**200 OK**
```json
[
  { "id": "uuid", "name": "coffee" }
]
```

#### **POST /api/v1/categories** (ADMIN)
```json
{
  "name": "tea",
  "description": "Чайні напої"
}
```

#### **PUT /api/v1/categories/{id}**

#### **DELETE /api/v1/categories/{id}**

---

### **5.2. Products**

#### **GET /api/v1/products**
Параметри:
- `search`
- `category`
- `sort`
- `page`
- `size`

**200 OK**
```json
{
  "content": [
    {
      "id": "uuid",
      "name": "Лате",
      "price": 75,
      "category": "coffee"
    }
  ],
  "page": 0,
  "size": 12,
  "totalElements": 20,
  "totalPages": 2
}
```

#### **POST /api/v1/products** (ADMIN)

#### **GET /api/v1/products/{id}**

#### **PUT /api/v1/products/{id}**

#### **DELETE /api/v1/products/{id}**

---

### **5.3. Orders**

#### **POST /api/v1/orders**
```json
{
  "customerName": "Віталій",
  "customerPhone": "+380...",
  "items": [
    { "productId": "uuid1", "quantity": 2 },
    { "productId": "uuid2", "quantity": 1 }
  ]
}
```

**201 Created**
```json
{
  "id": "uuid",
  "status": "NEW",
  "totalAmount": 225
}
```

#### **GET /api/v1/orders/{id}**

#### **PATCH /api/v1/orders/{id}/status** (ADMIN)
```json
{ "status": "IN_PROGRESS" }
```

---

### **5.4. Auth**

#### **POST /api/v1/auth/register**

#### **POST /api/v1/auth/login**

---

## **6. Статус‑коди**

- `200 OK`
- `201 Created`
- `204 No Content`
- `400 Bad Request`
- `401 Unauthorized`
- `403 Forbidden`
- `404 Not Found`
- `409 Conflict`
- `500 Internal Server Error`

---

## **7. Кешування**

```
Cache-Control: public, max-age=60
ETag: "abc123"
Last-Modified: Tue, 10 Jan 2025 10:00:00 GMT
```

---

## **8. Авторизація**

```
Authorization: Bearer <token>
```

---




