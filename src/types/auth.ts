
// src/types/auth.ts

/**
 * JWT ile giriş yaptıktan sonra elimizde tutmak isteyeceğimiz kullanıcı bilgileri
 * (FastAPI'den gelen verilere göre ayarlanabilir)
 */
export interface User {
    id: number;
    username: string;
    // İleride eklenebilecek alanlar:
    email?: string; 
    bio?: string;
}

/**
 * Zustand global state yapısı
 */
export interface AuthState {
    token: string | null;
    user: User | null;
    isLoggedIn: boolean;
}
