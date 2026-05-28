# Node.js + Prisma Architecture Guide (Laravel Style)

This guide outlines a **Layered Architecture** for Node.js that mirrors the Laravel patterns you're used to, ensuring a clean separation of concerns.

## 🏗️ Layer Mapping

| Laravel Component | Node.js + Prisma Equivalent | Responsibility |
| :--- | :--- | :--- |
| `routes/api.php` | `src/routes/` | Endpoint definitions & middleware attachment. |
| `FormRequest` | **Zod Middleware** | Schema-based validation before hitting the controller. |
| `Controller` | `src/controllers/` | **Thin Layer:** Orchestrates req/res, calls services. |
| `Service` | `src/services/` | **The Brain:** Business logic and calculations. |
| `Repository` | `src/repositories/` | **The Hands:** Direct Prisma queries (`prisma.user.find()`). |
| `Eloquent Model` | `prisma/schema.prisma` | Single source of truth for DB schema and types. |

---

## 📁 Recommended Folder Structure
```text
src/
├── lib/
│   └── prisma.ts         # Singleton Prisma client (avoids connection leaks)
├── middleware/
│   ├── validate.ts       # Generic Zod validation middleware
│   └── errorHandler.ts   # Global error handling (replaces try/catch bloat)
├── modules/
│   └── products/         # Group by Feature (Domain)
│       ├── product.routes.ts
│       ├── product.controller.ts
│       ├── product.service.ts
│       ├── product.repository.ts
│       └── product.schema.ts    # Zod validation schemas
├── app.ts                # Express setup
└── server.ts             # Entry point