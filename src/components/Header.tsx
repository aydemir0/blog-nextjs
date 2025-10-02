// src/components/Header.tsx

"use client"; // Zustand Hook'unu kullanabilmesi için zorunludur

import Link from 'next/link';
import { useAuthStore } from '@/store/authStore'; 
import { useRouter } from 'next/navigation';

export default function Header() {
    // 1. Zustand Durumunu ve Eylemini Çekme
    const { user, isLoggedIn, logout } = useAuthStore();
    const router = useRouter();

    const handleLogout = () => {
        // Zustand'daki global logout eylemini çağır
        logout();
        // Çıkış yaptıktan sonra ana sayfaya yönlendir
        router.push('/'); 
    };

    return (
        <header className="bg-white shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
                
                {/* Sol Taraf: Logo */}
                <Link href="/" className="text-2xl font-bold text-blue-600 hover:text-blue-800 transition-colors">
                    NEXT-DREAM Blog
                </Link>

                {/* Sağ Taraf: Linkler ve Giriş Butonu */}
                <nav className="flex items-center space-x-4">
                    
                    <Link href="/posts" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">
                        Tüm Yazılar
                    </Link>

                    <Link href="/hakkimizda" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">
                        Hakkımızda
                    </Link>

                    {/* DİNAMİK BÖLGE: Giriş Yaptı/Yapmadı Kontrolü */}
                    {isLoggedIn ? (
                        // Giriş Yaptıysa (Header dinamik olarak değişecek)
                        <div className="flex items-center space-x-3">
                            <span className="text-sm font-semibold text-gray-700">
                                Merhaba, {user?.username || 'Kullanıcı'}
                            </span>
                            <button
                                onClick={handleLogout}
                                className="px-3 py-1 text-sm font-medium text-white bg-red-500 rounded-md hover:bg-red-600 transition-colors"
                            >
                                Çıkış Yap
                            </button>
                        </div>
                    ) : (
                        // Giriş Yapmadıysa (Login sayfasına yönlendir)
                        <Link href="/login" className="px-4 py-2 text-sm font-medium text-white bg-green-500 rounded-md hover:bg-green-600 transition-colors">
                            Giriş Yap (Simülasyon)
                        </Link>
                    )}
                </nav>
            </div>
        </header>
    );
}