// src/store/authStore.ts

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Store'umuzun state'inin (durumunun) nasıl görüneceğini tanımlıyoruz
interface AuthState {
  token: string | null; // Token bir string olabilir veya başlangıçta null olabilir
  setToken: (token: string) => void; // Token'ı ayarlayacak fonksiyon
  logout: () => void; // Çıkış yapıp token'ı temizleyecek fonksiyon
}

// Zustand store'umuzu oluşturuyoruz
export const useAuthStore = create<AuthState>()(
  // `persist` middleware'i, state'in otomatik olarak localStorage'a kaydedilmesini sağlar.
  persist(
    (set) => ({
      // --- STATE (Değişkenler) ---
      token: null, // Başlangıç değeri

      // --- ACTIONS (State'i değiştiren fonksiyonlar) ---
      setToken: (newToken) => set({ token: newToken }),

      logout: () => set({ token: null }),
    }),
    {
      name: 'auth-storage', // localStorage'da verinin saklanacağı anahtarın adı
    }
  )
);