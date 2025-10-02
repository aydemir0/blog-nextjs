// src/app/register/page.tsx

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AuthForm from '@/components/AuthForm'; // @ sembolü src klasörünü temsil eder
import Link from 'next/link';

export default function RegisterPage() {
    const router = useRouter();
    const [error, setError] = useState('');

    // AuthForm bileşenine prop olarak göndereceğimiz fonksiyon
    const handleRegister = async (e: React.FormEvent, username: string, password: string) => {
        e.preventDefault();
        setError(''); // Önceki hataları temizle

        try {
            const res = await fetch('http://127.0.0.1:8000/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });

            if (res.status === 400) {
                setError('Bu kullanıcı adı zaten alınmış. Lütfen başka bir tane seçin.');
                return;
            }

            if (!res.ok) {
                setError('Kayıt sırasında bir hata oluştu. Lütfen tekrar deneyin.');
                return;
            }

            // Kayıt başarılı olursa, kullanıcıyı giriş sayfasına yönlendir
            router.push('/login');

        } catch (err) {
            setError('Sunucuya bağlanılamadı. Lütfen internet bağlantınızı kontrol edin.');
        }
    };

    return (
        <div className="flex min-h-full flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
                    Yeni Hesap Oluştur
                </h2>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
                    <AuthForm formType="register" onSubmit={handleRegister} />

                    {error && <p className="mt-4 text-center text-sm text-red-600">{error}</p>}
                    
                    <p className="mt-6 text-center text-sm text-gray-600">
                        Zaten bir hesabın var mı?{' '}
                        <Link href="/login" className="font-medium text-blue-600 hover:text-blue-500">
                            Giriş Yap
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}