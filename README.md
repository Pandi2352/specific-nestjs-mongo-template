# 🚀 specific-nestjs-mongo-template

A production-ready, enterprise-grade **NestJS + MongoDB** starter template designed for scalability, security, and developer productivity.

## 🌟 Features

### 🏗 Core Architecture
- **Framework**: Built on [NestJS](https://nestjs.com/) (Modular, Testable, Scalable).
- **Database**: [MongoDB](https://www.mongodb.com/) with **Mongoose**.
- **Configuration**: Centralized config management using `@nestjs/config`.
- **UUIDs Everywhere**: pure UUIDv4 implementation. No more exposing internal MongoDB `_id` ObjectIds.

### 🛡 Security & Performance
- **Helmet**: Secure HTTP headers out of the box.
- **Rate Limiting**: `ThrottlerModule` configured to prevent abuse (DDoS/Brute-force protection).
- **CORS**: Enabled and configurable.
- **Compression**: Gzip compression for smaller response bodies.

### 📝 Observability & Logging
- **Winston Logger**: Professional structured logging (JSON/Console).
- **Request Logging**: Middleware that logs `Method`, `URL`, `Status`, `Duration`, `IP`, and `User-Agent` for every request.

### 🔌 API Standards
- **Swagger UI**: Auto-generated API documentation available at `/api/docs`.
- **Standard Responses**: Global Interceptor wraps all successful responses in a unified structure:
  ```json
  {
    "success": true,
    "data": { ... },
    "timestamp": "2023-10-10T10:00:00.000Z"
  }
  ```
- **Standard Errors**: Global Exception Filter maps errors to a consistent format:
  ```json
  {
    "statusCode": 404,
    "path": "/users/123",
    "message": "User not found",
    "timestamp": "..."
  }
  ```
- **Validation**: Global ValidationPipe with `class-validator` (strips unknown properties automatically).
- **Pagination**: Reusable `PaginationQueryDto`.

---

## 📂 Project Structure

```
src/
├── common/                  # Shared utilities, filters, interceptors
│   ├── constants/           # Response messages, magic strings
│   ├── dto/                 # Shared DTOs (e.g., Pagination)
│   ├── enums/               # Error codes, systematic enums
│   ├── filters/             # Global Exception Filters
│   ├── interceptors/        # Global Response Interceptors
│   ├── middleware/          # Logger, Auth middleware
│   ├── schemas/             # Base Mongoose Schemas (UUID logic)
│   └── utils/               # Helper functions (UUID, Date, etc.)
├── config/                  # Configuration files (DB, Logger, Swagger)
├── users/                   # Example Feature Module
│   ├── dto/                 # Input Validation (Request Bodies)
│   ├── schemas/             # Database Models
│   ├── users.controller.ts  # API Endpoints
│   ├── users.service.ts     # Business Logic
│   └── users.module.ts      # Dependency Injection
├── app.module.ts            # Main Application Module
└── main.ts                  # Application Entry Point
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)

### 2. Installation
```bash
# Clone the repository
git clone <your-repo-url> my-new-project

# Navigate into the project
cd my-new-project

# Install dependencies
npm install
```

### 3. Configuration
Duplicate the `.env.example` (if created) or create a `.env` file in the root:
```env
# Server
PORT=3000

# Database
MONGO_URI=mongodb://localhost:27017/my-database
```

### 4. Running the App
```bash
# Development (Watch Mode)
npm run dev

# Production Build
npm run build
npm run start:prod
```

### 5. Accessing Documentation
Once the server is running, visit:
👉 **[http://localhost:3000/api/docs](http://localhost:3000/api/docs)**

---

## 🛠 Development Workflow

### Creating a New Resource
Use the NestJS CLI to generate a new module (e.g., `Products`):
```bash
npx nest g resource products --no-spec
```

### Applying the Template Patterns
1. **Schema**: Extend `BaseSchema` in your new schema to get UUIDs automatically.
   ```typescript
   export class Product extends BaseSchema { ... }
   ```
2. **Controller**: Use `ParseUUIDPipe` for ID parameters.
   ```typescript
   @Get(':id')
   findOne(@Param('id', new ParseUUIDPipe()) id: string) { ... }
   ```
3. **Service**: Use `NotFoundException` and standard error checking.

---

## 🧪 Testing
```bash
# Unit Tests
npm run test

# E2E Tests
npm run test:e2e

# Test Coverage
npm run test:cov
```

## 📜 License
This project is licensed under the MIT License.
