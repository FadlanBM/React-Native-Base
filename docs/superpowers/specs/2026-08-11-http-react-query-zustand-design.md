# Implementasi HTTP Method dengan React Query dan Zustand

## Tujuan
Membangun arsitektur pemanggilan API (HTTP methods) yang robust pada aplikasi React Native (Expo) dengan memisahkan *server state* (dikelola oleh TanStack Query) dan *client state* (dikelola oleh Zustand).

## Pustaka yang Digunakan
- `@tanstack/react-query`: Menangani manajemen *server state* (caching, query, mutation, loading, error).
- `axios`: HTTP client standar untuk kemudahan penggunaan interceptors.
- `zustand`: (Sudah ada) Menangani *client state* seperti token autentikasi atau tema UI.

## Arsitektur dan Struktur Direktori

Kode akan dipisah menjadi 3 lapisan:

1. **Client Configuration (`src/api/client.ts`)**
   Memuat *instance* Axios global. Termasuk pengaturan `baseURL` dan interseptor request untuk secara dinamis membaca token otorisasi langsung dari *store* Zustand dan menyematkannya ke dalam _headers_.

2. **Services (`src/api/services/`)**
   Fungsi-fungsi HTTP murni (GET, POST) yang langsung berinteraksi dengan API.
   *Contoh:* `auth.service.ts`

3. **Query Hooks (`src/hooks/queries/`)**
   *Custom hooks* pembungkus `useQuery` dan `useMutation` dari React Query. Hook ini akan memanggil fungsi dari *Services*.
   *Contoh:* `useAuth.ts` untuk `useLoginMutation`. Jika `useLoginMutation` berhasil, maka hook ini akan memicu *action* di Zustand untuk menyimpan token/sesi.

## Provider Setup
File `src/app/_layout.tsx` akan dimodifikasi untuk membungkus seluruh navigasi `<Stack />` di dalam `<QueryClientProvider>` sehingga kapabilitas React Query dapat digunakan di seluruh aplikasi.

## Alur Data Auth (Contoh)
1. User memasukkan email & password di UI dan menekan "Login".
2. UI memanggil *method* `mutateAsync(payload)` yang diekspos oleh `useLoginMutation()` (React Query).
3. `useLoginMutation` memanggil `authService.login(payload)` (Axios).
4. Jika API mengembalikan sukses (HTTP 200), opsi `onSuccess` di dalam `useLoginMutation` akan berjalan dan menyimpan *token* yang didapat ke Zustand (`useAuthStore.getState().setToken(token)`).
5. Interceptor di `src/api/client.ts` otomatis membaca token baru ini untuk panggilan API selanjutnya.
