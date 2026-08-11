# Base — Expo React Native Starter

Aplikasi mobile **Expo Router + React Native** dengan arsitektur lengkap, siap digunakan sebagai fondasi untuk project selanjutnya.

## ✨ Fitur

### Arsitektur Inti
- **[Expo Router](https://docs.expo.dev/router/introduction/)** — File-based routing dengan typed routes
- **[NativeWind](https://www.nativewind.dev/)** — TailwindCSS untuk React Native, dark/light mode
- **[Zustand](https://zustand.docs.pmnd.rs/)** — Client state management (4 stores)
- **[TanStack Query](https://tanstack.com/query)** + **[Axios](https://axios-http.com/)** — Server state & HTTP client

### Proteksi & UX
- **Auth Guard** — Route protection, redirect otomatis
- **Error Boundary** — Menangkap crash dengan fallback UI & retry
- **Offline Indicator** — Bar notifikasi animasi saat koneksi terputus
- **Loading Screen** — Spinner custom untuk lazy loading & splash

### Komponen Siap Pakai
| Komponen | Deskripsi |
|----------|-----------|
| `Input` | Text input dengan label, error, helper text, password toggle (eye icon), dark/light |
| `ThemeToggle` | Toggle bulat untuk header + baris switch untuk konten |
| `StatusBar` | Wrapper StatusBar otomatis mengikuti tema |
| `AuthGuard` | Proteksi halaman yang perlu login |
| `ErrorBoundary` | Crash handler dengan tombol "Muat ulang" |
| `LoadingScreen` | Spinner + pesan loading |
| `OfflineIndicator` | Notifikasi offline animasi slide |

### Konfigurasi Environment
```
.env              # Production (di-gitignore)
.env.example      # Template untuk developer baru (di-commit)
.env.local        # Development override (di-gitignore)
```

## 🚀 Memulai

### Prasyarat
- Node.js 18+
- npm / yarn
- Expo Go di device fisik, atau Android/iOS emulator

### Instalasi

```bash
git clone <repo-url> base
cd base

# Copy env dari template
cp .env.example .env
# Edit EXPO_PUBLIC_API_URL di .env sesuai backend Anda

npm install
npx expo start
```

### Menjalankan

```bash
npm start        # Expo dev server (scan QR code)
npm run android  # Buka di Android
npm run ios      # Buka di iOS
npm run web      # Buka di browser
```

## 📁 Struktur Proyek

```
src/
├── api/
│   ├── client.ts                    # Axios instance + interceptor token
│   └── services/
│       └── auth.service.ts          # Login/register service
├── app/
│   ├── _layout.tsx                  # Root layout (providers + guards)
│   ├── index.tsx                    # Public: Login screen
│   └── (tabs)/
│       ├── _layout.tsx              # Protected tabs (AuthGuard)
│       ├── index.tsx                # Tab: Home
│       └── settings.tsx             # Tab: Settings
├── components/
│   ├── auth-guard.tsx
│   ├── error-boundary.tsx
│   ├── input.tsx
│   ├── loading-screen.tsx
│   ├── offline-indicator.tsx
│   ├── status-bar.tsx
│   └── theme-toggle.tsx
├── hooks/
│   ├── queries/
│   │   └── useAuth.ts               # useLoginMutation
│   └── useNetworkMonitor.ts         # Network listener
└── stores/
    ├── useAppStore.ts               # Theme (dark/light)
    ├── useAuthStore.ts              # Token + user
    ├── useCounterStore.ts           # Counter (demo)
    ├── useNetworkStore.ts           # Network status
    └── index.ts                     # Barrel export
```

## 🔐 Autentikasi

### Login Flow

1. User memasukkan email/password di halaman login (`/`)
2. `useLoginMutation` memanggil `POST /auth/login` via Axios
3. Jika sukses → token & user disimpan ke `useAuthStore`, redirect ke `/(tabs)`
4. Jika gagal → error ditampilkan sebagai banner merah

### Route Protection

- **Public**: `/` — halaman login (auto-redirect ke tabs jika sudah login)
- **Protected**: `/(tabs)/*` — semua tab dibungkus `AuthGuard`
- Belum login mengakses tab → redirect ke `/`

### Membuat Protected Route Baru

```tsx
import { AuthGuard } from '@/components/auth-guard';

export default function MyPage() {
  return (
    <AuthGuard>
      {/* Konten halaman */}
    </AuthGuard>
  );
}
```

## 🎨 Theme (Dark / Light)

- State theme disimpan di `useAppStore`
- Sinkronisasi otomatis antara Zustand ↔ NativeWind
- `userInterfaceStyle: "automatic"` di `app.json`
- Semua komponen support `dark:` prefix Tailwind

## 🌐 HTTP Layer

**Interceptor otomatis:**
- **Request** → menyisipkan `Authorization: Bearer <token>` dari `useAuthStore`
- **Response** → normalisasi error dengan pesan Bahasa Indonesia
- **Network error** → "Gagal terhubung ke server..."

### Membuat Service Baru

```ts
// src/api/services/user.service.ts
import apiClient from '@/api/client';

export const userService = {
  getProfile: () => apiClient.get('/user/profile'),
  updateProfile: (data) => apiClient.put('/user/profile', data),
};
```

### Membuat Query Hook Baru

```ts
// src/hooks/queries/useUser.ts
import { useQuery } from '@tanstack/react-query';
import { userService } from '@/api/services/user.service';

export function useProfile() {
  return useQuery({
    queryKey: ['profile'],
    queryFn: () => userService.getProfile().then(r => r.data),
  });
}
```

## 📱 Offline Detection

- Memanfaatkan `@react-native-community/netinfo`
- `useNetworkMonitor()` dipanggil di root layout
- Status koneksi tersimpan di `useNetworkStore`
- `OfflineIndicator` menampilkan animasi bar merah di atas layar

## 🛠️ Tech Stack

| Package | Version | Deskripsi |
|---------|---------|-----------|
| expo | ~57.0.12 | Framework React Native |
| expo-router | ~57.0.12 | File-based routing |
| react | 19.2.3 | UI library |
| react-native | 0.86.2 | Native runtime |
| nativewind | ^4 | TailwindCSS untuk React Native |
| zustand | ^5.0.14 | State management |
| @tanstack/react-query | latest | Server state & caching |
| axios | latest | HTTP client |
| @expo/vector-icons | ^15.0.2 | Icon library (Feather) |
| @react-native-community/netinfo | latest | Network detection |

## 📄 Lisensi

MIT
