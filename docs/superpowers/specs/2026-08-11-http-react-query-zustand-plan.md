# Implementation Plan: HTTP Method dengan React Query + Zustand

## Task Checklist

- [x] **Task 1: Install dependencies** — Install `@tanstack/react-query` dan `axios` via expo
- [x] **Task 2: Axios Client Configuration** — Buat `src/api/client.ts` dengan instance Axios, baseURL, dan interceptor
- [x] **Task 3: Auth Service** — Buat `src/api/services/auth.service.ts` dengan fungsi login/register
- [x] **Task 4: Auth Query Hooks** — Buat `src/hooks/queries/useAuth.ts` dengan useLoginMutation
- [x] **Task 5: Auth Store (Zustand)** — Buat `src/stores/useAuthStore.ts` untuk menyimpan token/user
- [x] **Task 6: QueryClient Provider Setup** — Modifikasi `src/app/_layout.tsx` tambahkan QueryClientProvider
- [x] **Task 7: Barrel Exports** — Update `src/stores/index.ts` untuk export useAuthStore
- [x] **Task 8: Demo Login Integration** — Update `src/app/index.tsx` untuk demo integrasi login mutation
- [x] **Task 9: Verification** — Jalankan TypeScript compiler untuk memastikan tidak ada error
