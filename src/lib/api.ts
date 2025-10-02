// src/lib/api.ts

import { useAuthStore } from "@/store/authStore";

// Bu fonksiyon, tarayıcının fetch fonksiyonunu sarmalayarak her isteğe otomatik token ekler
export async function apiFetch(url: string, options: RequestInit = {}) {
    // Zustand store'undan token'ı alıyoruz
    const token = useAuthStore.getState().token;
console.log('apiFetch içindeki token:', token);
    const headers = new Headers(options.headers || {});
    
    // Eğer token varsa, Authorization başlığını ekle
    if (token) {
        headers.append('Authorization', `Bearer ${token}`);
    }

    // Eğer body bir JSON ise, Content-Type başlığını ekle
    if (options.body && typeof options.body === 'string') {
        if (!headers.has('Content-Type')) {
            headers.append('Content-Type', 'application/json');
        }
    }

    const newOptions: RequestInit = {
        ...options,
        headers,
    };

    // Gerçek fetch isteğini yap ve sonucu döndür
    return fetch(url, newOptions);
}