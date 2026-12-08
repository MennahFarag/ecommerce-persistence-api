# E-Commerce Persistence API

A RESTful E-Commerce API built with Node.js, Express, TypeScript, PostgreSQL, and Prisma ORM.

Developed as Task 3 of the Elevvo Pathways program, focusing on relational database persistence, database integrity, and transactional operations.

## Features

- User and product CRUD operations.
- Order creation and retrieval.
- Persistent data storage using PostgreSQL.
- Type-safe database queries using Prisma ORM.
- One-to-Many and Many-to-Many relationships.
- Database schema migrations.
- Pagination and relational filtering.
- Nested writes for order creation.
- Input validation and centralized Prisma error handling.
- Atomic checkout transactions with automatic rollback.
- Inventory management and stock validation.

## Tech Stack

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Prisma ORM
- Thunder Client
- pgAdmin 4

## Database Design

The database consists of four main models:

| Model | Description |
|---|---|
| User | Stores customer information |
| Product | Stores product details, prices, and inventory |
| Order | Stores customer orders |
| OrderItem | Connects orders and products with quantity and purchase price |

### Relationships

- User → Order: One-to-Many.
- Order → OrderItem: One-to-Many.
- Product → OrderItem: One-to-Many.
- Order ↔ Product: Many-to-Many through OrderItem.

## Project Structure

```text
src/
├── config/
├── controllers/
├── routes/
├── services/
├── utils/
├── app.ts
└── server.ts

prisma/
├── migrations/
└── schema.prisma

.env.example
.gitignore
package.json
prisma.config.ts
tsconfig.json
README.md
```

## Getting Started

### 1. Install Dependencies

```bash
npm ci
```

### 2. Configure PostgreSQL

Create a PostgreSQL database named `ecommerce_db`.

Create a `.env` file using `.env.example` as a template.

```env
PORT=3000
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/ecommerce_db?schema=public"
```

Replace `YOUR_PASSWORD` with your PostgreSQL password, URL-encoding special characters when necessary.

### 3. Apply Database Migrations

```bash
npx prisma migrate deploy
```

### 4. Generate Prisma Client

```bash
npx prisma generate
```

### 5. Run the Application

```bash
npm run dev
```

The API runs at:

```text
http://localhost:3000
```

## API Endpoints

### Users

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/users | Retrieve all users |
| GET | /api/users/:id | Retrieve a specific user |
| POST | /api/users | Create a user |
| PUT | /api/users/:id | Update a user |
| DELETE | /api/users/:id | Delete a user |

### Products

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/products | Retrieve products |
| GET | /api/products/:id | Retrieve a specific product |
| POST | /api/products | Create a product |
| PUT | /api/products/:id | Update a product |
| DELETE | /api/products/:id | Delete a product |

### Orders

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/orders | Retrieve orders |
| GET | /api/orders/:id | Retrieve a specific order |
| POST | /api/orders | Create an order |

## Pagination

```http
GET /api/products?page=1&limit=10
```

Pagination is implemented using Prisma's `skip` and `take` parameters.

## Relational Filtering

Filter orders by user:

```http
GET /api/orders?userId=2
```

Filter orders by product:

```http
GET /api/orders?productId=1
```

Combine both filters:

```http
GET /api/orders?userId=2&productId=1
```

## Transactional Checkout

The checkout process uses Prisma's `$transaction` to ensure atomic execution.

```json
{
  "userId": 2,
  "items": [
    {
      "productId": 1,
      "quantity": 3
    }
  ]
}
```

The user and product IDs must exist in the database.

During checkout, the application:

1. Validates the customer.
2. Validates order items.
3. Checks product availability.
4. Deducts inventory.
5. Creates the order and its related items.
6. Automatically rolls back all changes if any operation fails.

This ensures data consistency and prevents incomplete checkout operations.

## Error Handling

| Status Code | Description |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid input |
| 404 | Resource not found |
| 409 | Data conflict or insufficient stock |
| 500 | Internal server error |

Prisma errors are handled centrally, including:

- P2002: Unique constraint violation.
- P2003: Foreign key constraint violation.
- P2025: Record not found.

## Testing and Validation

The API was manually tested using Thunder Client.

- CRUD operations.
- Database persistence after server restart.
- Pagination.
- Relational filtering.
- Invalid input validation.
- Duplicate email handling.
- Foreign key constraint protection.
- Insufficient stock handling.
- Transaction rollback.

## Build and Validation

```bash
npm run build
npx prisma validate
npx prisma migrate status
npm audit
```

## Learning Outcomes

- Relational database design.
- PostgreSQL integration.
- Prisma ORM and type-safe queries.
- Database migrations.
- RESTful API development.
- Layered backend architecture.
- Relational integrity and ACID transactions.
- Error handling and database consistency.

## Project Scope

This project is an educational backend implementation focused on relational persistence. Authentication and authorization are outside the scope of this task.

## Author

**Mennah Farag**

GitHub: [MennahFarag](https://github.com/MennahFarag)