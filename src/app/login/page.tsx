// src/app/login/page.tsx

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AuthForm from '@/components/AuthForm';
import Link from 'next/link';
import { useAuthStore } from '@/store/authStore'; // <-- 1. YENİ IMPORT

export default function LoginPage() {
    const router = useRouter();
    const [error, setError] = useState('');
    const setToken = useAuthStore((state) => state.setToken); // <-- 2. STORE'DAN setToken EYLEMİNİ ALIYORUZ

    const handleLogin = async (e: React.FormEvent, username: string, password: string) => {
        e.preventDefault();
        setError('');

        try {
            const formData = new URLSearchParams();
            formData.append('username', username);
            formData.append('password', password);

            const res = await fetch('http://127.0.0.1:8000/token', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: formData.toString(),
            });
            
            if (!res.ok) {
                setError('Kullanıcı adı veya şifre hatalı.');
                return;
            }

            const data = await res.json();
            
            // --- 3. DEĞİŞİKLİK ---
            // Eski localStorage kodunu siliyoruz:
            // localStorage.setItem('token', data.access_token); 

            // Yerine Zustand store'umuzu güncelliyoruz:
            setToken(data.access_token);
            //-------------------------
console.log('LOGIN SAYFASI: Token store\'a gönderildi:', data.access_token);
            router.push('/');

        } catch (err) {
            setError('Sunucuya bağlanılamadı.');
        }
    };

    return (
        <div className="flex min-h-full flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
                    Hesabınıza Giriş Yapın
                </h2>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                    <AuthForm formType="login" onSubmit={handleLogin} />

                    {error && <p className="mt-4 text-center text-sm text-red-600">{error}</p>}
                    
                    <p className="mt-6 text-center text-sm text-gray-600">
                        Hesabın yok mu?{' '}
                        <Link href="/register" className="font-medium text-blue-600 hover:text-blue-500">
                            Kayıt Ol
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}