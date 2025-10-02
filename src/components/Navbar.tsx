// src/components/Navbar.tsx - NİHAİ DÜZELTME

'use client';

import Link from 'next/link';
import { useAuthStore } from '@/store/authStore';
import { useEffect, useState } from 'react';

export default function Navbar() {
    const token = useAuthStore((state) => state.token);
    const logout = useAuthStore((state) => state.logout);

    // Hydration sorununu çözmek için bu state hala gerekli olabilir, kalsın.
    const [isClient, setIsClient] = useState(false);
    useEffect(() => {
        setIsClient(true);
    }, []);

    // Eğer isClient henüz true değilse, bir 'placeholder' veya hiçbir şey gösterme
    // Bu, sunucu ve istemci arasındaki farktan kaynaklanan hatayı önler.
    if (!isClient) {
        return null; 
    }

    return (
        <nav className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-shrink-0">
                        <Link href="/" className="text-2xl font-bold text-blue-600">
                           Emir&apos;in Blogu
                        </Link>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            {/* KOŞULU BASİTLEŞTİRDİK */}
                            {token ? (
                                // KULLANICI GİRİŞ YAPMIŞSA BUNLARI GÖSTER
                                <>
                                    <Link href="/admin/new-post" className="text-gray-700 hover:bg-gray-200 px-3 py-2 rounded-md text-sm font-medium">
                                        Yazı Oluştur
                                    </Link>
                                    <button
                                        onClick={logout}
                                        className="text-gray-700 hover:bg-gray-200 px-3 py-2 rounded-md text-sm font-medium"
                                    >
                                        Çıkış Yap
                                    </button>
                                </>
                            ) : (
                                // KULLANICI GİRİŞ YAPMAMIŞSA BUNLARI GÖSTER
                                <>
                                    <Link href="/login" className="text-gray-700 hover:bg-gray-200 px-3 py-2 rounded-md text-sm font-medium">
                                        Giriş Yap
                                    </Link>
                                    <Link href="/register" className="bg-blue-600 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-700">
                                        Kayıt Ol
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}