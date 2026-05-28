# Warehouse Frontend Architecture

> React + TypeScript frontend for the Warehouse Management System.  
> Mirrors the backend's module-based structure for a clean, predictable codebase.

---

## 🎯 Design Philosophy

| Principle | Approach |
| :--- | :--- |
| **Keep it thin** | Components only handle rendering and local UI state |
| **Mirror the backend** | One frontend module per backend module (`auth`, `users`, `roles`) |
| **Separation of concerns** | API calls live in services, not components |
| **Type safety** | Shared types derived from Prisma schema shape |
| **Simple state** | Context + `useReducer` for auth; React Query for server state |

---

## 📁 Folder Structure

```
src/
├── api/
│   └── client.ts             # Axios instance with base URL + JWT interceptor
│
├── modules/
│   ├── auth/
│   │   ├── AuthContext.tsx    # Global auth state (user, token, login, logout)
│   │   ├── auth.service.ts   # POST /api/auth/register, /api/auth/login
│   │   ├── LoginPage.tsx
│   │   └── RegisterPage.tsx
│   │
│   ├── users/
│   │   ├── user.service.ts   # GET /api/users, GET /api/users/:id, DELETE
│   │   ├── UsersPage.tsx     # Admin-only list view
│   │   └── UserDetailPage.tsx
│   │
│   └── roles/
│       ├── role.service.ts   # GET /api/roles, POST /api/roles
│       └── RolesPage.tsx
│
├── components/
│   ├── layout/
│   │   ├── AppShell.tsx      # Sidebar + topbar wrapper
│   │   ├── Sidebar.tsx       # Role-aware nav links
│   │   └── Topbar.tsx        # User info + logout
│   │
│   └── ui/
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Table.tsx
│       ├── Badge.tsx         # Role badge (ADMIN / MANAGER / WORKER)
│       └── ProtectedRoute.tsx
│
├── hooks/
│   ├── useAuth.ts            # Consumes AuthContext
│   └── useRole.ts            # Returns current user role
│
├── types/
│   └── index.ts              # Shared TS interfaces (User, Role, AuthResponse)
│
├── router/
│   └── index.tsx             # React Router v6 routes + role guards
│
├── App.tsx
└── main.tsx
```

---

## 🔌 Layer Mapping (Backend → Frontend)

| Backend Layer | Frontend Equivalent | Responsibility |
| :--- | :--- | :--- |
| `auth.routes.ts` | `router/index.tsx` | Defines page routes, attaches guards |
| `auth.middleware` | `ProtectedRoute.tsx` + `useRole.ts` | Guards pages by auth status / role |
| `*.controller.ts` | `*Page.tsx` / `*Component.tsx` | Renders UI, handles local state |
| `*.service.ts` | `*.service.ts` (frontend) | Calls API client, transforms responses |
| `*.repository.ts` | `api/client.ts` + React Query | Handles HTTP transport and caching |
| `prisma.schema` | `types/index.ts` | Mirrors DB shape as TS interfaces |

---

## 🔐 Auth Flow

```
1. User submits LoginPage form
2. auth.service.ts → POST /api/auth/login
3. JWT token stored in AuthContext (memory) + localStorage
4. api/client.ts interceptor attaches token to every request
5. ProtectedRoute checks AuthContext before rendering a page
6. requireRole guard checks user.role against allowed roles
```

### `api/client.ts` — Axios Interceptor Pattern

```ts
import axios from 'axios';

const client = axios.create({ baseURL: import.meta.env.VITE_API_URL });

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default client;
```

---

## 📦 Module Pattern

Every frontend module mirrors its backend counterpart:

### `modules/users/user.service.ts`
```ts
import client from '../../api/client';
import type { User } from '../../types';

export const getUsers = () =>
  client.get<User[]>('/api/users').then(r => r.data);

export const getUserById = (id: string) =>
  client.get<User>(`/api/users/${id}`).then(r => r.data);

export const deleteUser = (id: string) =>
  client.delete(`/api/users/${id}`).then(r => r.data);
```

### `modules/users/UsersPage.tsx`
```tsx
import { useQuery } from '@tanstack/react-query';
import { getUsers } from './user.service';

export default function UsersPage() {
  const { data: users, isLoading } = useQuery({ queryKey: ['users'], queryFn: getUsers });
  // render table — NO business logic here
}
```

---

## 🧬 Shared Types (`types/index.ts`)

```ts
export interface Role {
  id: number;
  name: 'ADMIN' | 'MANAGER' | 'WORKER';
}

export interface User {
  id: string;
  email: string;
  role: Role;
}

export interface AuthResponse {
  token: string;
  user: User;
}
```

> These mirror the Prisma schema directly. Update both when the schema changes.

---

## 🛡️ Role-Based Route Guards

```tsx
// components/ui/ProtectedRoute.tsx
import { useAuth } from '../../hooks/useAuth';
import { Navigate } from 'react-router-dom';

interface Props {
  children: React.ReactNode;
  allowedRoles?: Array<'ADMIN' | 'MANAGER' | 'WORKER'>;
}

export default function ProtectedRoute({ children, allowedRoles }: Props) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(user.role.name))
    return <Navigate to="/unauthorized" />;
  return <>{children}</>;
}
```

```tsx
// router/index.tsx
<Route path="/users" element={
  <ProtectedRoute allowedRoles={['ADMIN']}>
    <UsersPage />
  </ProtectedRoute>
} />
```

---

## ⚙️ Tech Stack

| Layer | Library |
| :--- | :--- |
| Framework | React 18 + TypeScript |
| Routing | React Router v6 |
| Server State | TanStack Query (React Query) v5 |
| HTTP Client | Axios |
| Forms | React Hook Form + Zod (mirrors backend validation) |
| Styling | Tailwind CSS |
| Build Tool | Vite |
| Icons | Lucide React |

---

## 📏 Coding Rules

- **Components are thin** — no API calls directly inside components
- **Services are pure** — only axios calls and response mapping
- **Types are shared** — always import from `types/index.ts`
- **No raw `fetch()`** — always use `api/client.ts`
- **No `any`** — TypeScript strict mode on
- **Role checks** — always via `ProtectedRoute` or `useRole`, never inline conditionals scattered across pages

---

## 🗺️ Page Map

| Route | Page | Role Required |
| :--- | :--- | :--- |
| `/login` | `LoginPage` | Public |
| `/register` | `RegisterPage` | Public |
| `/dashboard` | `DashboardPage` | Any authenticated |
| `/users` | `UsersPage` | ADMIN |
| `/users/:id` | `UserDetailPage` | Any authenticated |
| `/roles` | `RolesPage` | ADMIN |

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Set environment variable
echo "VITE_API_URL=http://localhost:3000" > .env

# Start dev server
npm run dev
```

---

## 🧩 Optional Enhancements (matching backend optionals)

- Refresh token logic in `api/client.ts` (401 interceptor → silent refresh)
- Pagination hook wrapping React Query for `/api/users`
- Toast notifications for API errors (react-hot-toast)
- Dark mode toggle stored in localStorage
