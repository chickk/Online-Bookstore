# Online Bookstore

An online bookstore project with a separated frontend/backend architecture and transactional order processing.  
The frontend is built with React + TypeScript, and the backend uses Java (Jersey/JAX-RS) + JDBC + MySQL.

## Highlights

- Frontend state management with `Context + Reducer` for cart and order data
- Clean backend layering with DAO/Service separation
- Order workflow protected by validation and DB transactions (`commit / rollback`)
- JNDI DataSource-based database connectivity (container-friendly)
- Complete APIs for categories, books, and order placement

## Tech Stack

### Frontend (`client/`)
- React 18
- TypeScript
- React Router v6
- Axios
- Font Awesome

### Backend (`server/`)
- Java 17
- Gradle (`war`)
- Jakarta REST (Jersey)
- JDBC + MySQL
- JNDI DataSource (`jdbc/ChiaYuBookstore`)

## Architecture (Simplified)

1. Users browse categories/books and add items to cart in the frontend.
2. Checkout form performs client-side validation (name, phone, email, credit card).
3. Frontend sends `POST /api/orders`.
4. Backend `OrderService` validates again and opens a DB transaction.
5. It creates `customer`, `customer_order`, and `customer_order_line_item` records.
6. Success leads to `commit`; any failure triggers `rollback`.
7. Backend returns order details for the confirmation page.

## Project Structure

```text
.
├── client/                     # React frontend
│   ├── src/components/         # UI components and pages
│   ├── src/contexts/           # Category / OrderDetails contexts
│   ├── src/reducers/           # Cart reducer/context
│   └── package.json
├── server/                     # Java REST API + web app
│   ├── src/main/java/api/      # REST resources and filters
│   ├── src/main/java/business/ # DAO/Service/Domain
│   ├── src/main/resources/     # schema.sql / data.sql
│   └── src/main/webapp/        # Web assets and container config
└── README.md
```

## Prerequisites

- Node.js 18+ and npm 9+
- JDK 17
- MySQL 8+
- Servlet container (Tomcat 10+ recommended)

## Quick Start

### 1) Initialize Database

1. Create a database (for example: `ChiaYuBookstoreDB`).
2. Run scripts in order:
   - `server/src/main/resources/schema.sql`
   - `server/src/main/resources/data.sql`

### 2) Configure Backend DataSource

Update database settings in [context.xml](/Users/chia880507/IdeaProjects/ChiaYuBookstoreReactTransact/server/src/main/webapp/META-INF/context.xml):

- `url`
- `username`
- `password`
- `driverClassName`

The JNDI name must remain `jdbc/ChiaYuBookstore`.

### 3) Build and Start Backend (`server`)

Run inside `server/`:

```bash
./gradlew clean build
```

Deploy the generated WAR to Tomcat with context path `/ChiaYuBookstoreReactTransact`.

### 4) Start Frontend (`client`)

Run inside `client/`:

```bash
npm install
npm start
```

## API Overview

Base path: `/ChiaYuBookstoreReactTransact/api`

- `GET /categories`
- `GET /categories/{category-id}`
- `GET /categories/{category-id}/books`
- `GET /categories/{category-id}/suggested-books?limit=3`
- `GET /categories/name/{category-name}`
- `GET /categories/name/{category-name}/books`
- `GET /categories/name/{category-name}/suggested-books?limit=3`
- `GET /books/{book-id}`
- `POST /orders`

`POST /orders` body (sample):

```json
{
  "customerForm": {
    "name": "Monica",
    "address": "123 Main St",
    "phone": "4085551212",
    "email": "monica@email.com",
    "ccNumber": "4444333322221111",
    "ccExpiryMonth": 12,
    "ccExpiryYear": 2030
  },
  "cart": {
    "itemArray": [
      {
        "items": {
          "bookId": 1005,
          "price": "$12.03",
          "categoryId": 1001
        },
        "quantity": 1
      }
    ]
  }
}
```

## Professional Skills Demonstrated

- Frontend state architecture: `Context + Reducer` with `localStorage` persistence
- API integration: Axios workflow, typed models, and error handling
- Backend layering: Resource / Service / DAO / Domain design
- Data consistency: transactional order placement with rollback safety
- Server-side validation for customer data and cart consistency checks
- Deployment readiness: WAR packaging, JNDI DataSource, container context handling

## Common Issues

### 1) API call fails (CORS / 404)

The frontend currently uses hardcoded URLs such as `http://localhost:3000/ChiaYuBookstoreReactTransact/api/...`.  
If your backend runs on `8080`, update frontend URLs accordingly or move the base URL to environment variables.

### 2) `javax` vs `jakarta` compatibility

This project is aligned with Jakarta APIs (Servlet 5 / JAX-RS 3).  
Use a compatible container version (Tomcat 10+).

### 3) Checkout validation errors

Backend validates customer fields, card expiry, and cart-to-database consistency even if frontend validation passes.  
This is expected and part of a secure design.

## Suggested Improvements

- Move API base URL to `.env` to avoid hardcoded endpoints
- Add unit/integration tests (especially for `DefaultOrderService`)
- Add Docker Compose setup (MySQL + Tomcat + client)
- Store prices as numeric values instead of strings like `"$12.03"`
