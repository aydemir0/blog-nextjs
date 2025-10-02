// src/app/page.tsx - TÜM ÖZELLİKLER VE DÜZELTMELER BİRLEŞTİRİLDİ

import Link from 'next/link';
import { Post } from '@/types/post'; 
import { notFound } from 'next/navigation'; // İleride kullanılabilir

// API'den tüm blog yazılarını çeken asenkron fonksiyon
async function getAllPosts(): Promise<Post[]> {
    const res = await fetch('http://127.0.0.1:8000/posts', {
      cache: 'no-store',
    });

    if (!res.ok) {
        console.error("API'den veri çekilemedi");
        return []; 
    }

    return res.json();
}

export default async function Home() {
    
    // Verileri çekiyoruz
    const posts = await getAllPosts(); 
    
    // Yayımlanma tarihine göre en son yazıyı buluyoruz (Basit sıralama)
    const featuredPost = posts.length > 0 ? posts[0] : null; 
    
    // YAZI YOKSA BİLE ANA SAYFA YAPISINI KORUYORUZ (Butonun görünmesi için)
    if (!featuredPost) {
        // Not: Butonu bu return bloğunda kullanmadık. Butonun görünmesi için
        // Ya butonu da buraya taşımalıydık ya da aşağıda kalan yapıyı kullanmalıyız.
        // Şimdilik butonu aşağıda bırakıp, sadece merkezi uyarı mesajını gösteriyoruz.
        return (
            <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <h1 className="text-5xl font-extrabold text-center text-blue-600 mb-12">
                    NEXT-DREAM'e Hoş Geldiniz!
                </h1>
                
                {/* BUTONUN GÖRÜNDÜĞÜ ALANI BURAYA TAŞIMADIK, ÇÜNKÜ AŞAĞIDAKİ RETURN İÇİNDE. */}
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-4xl font-extrabold text-gray-900">
                        Tüm Blog Yazıları ({posts.length})
                    </h1>
                    {/* YENİ YAZI EKLE BUTONU */}
                    <Link href="/admin/new-post" passHref>
                        <span className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors cursor-pointer">
                            + Yeni Yazı Ekle
                        </span>
                    </Link>
                </div>
                
                <div className="text-center py-20">
                    <p className="mt-4 text-xl text-gray-600">Henüz yayınlanmış bir yazı yok. Lütfen yukarıdaki butonu kullanarak bir yazı ekleyin.</p>
                </div>
            </main>
        );
    }

    // Yönlendirme için slug'ı hazırlama
    // featuredPost artık burada KESİNLİKLE tanımlıdır.
    const slug = featuredPost.title.toLowerCase().replace(/\s/g, '-');


    return (
        <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl font-extrabold text-center text-blue-600 mb-12">
                NEXT-DREAM'e Hoş Geldiniz!
            </h1>
            
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-extrabold text-gray-900">
                    Tüm Blog Yazıları ({posts.length})
                </h1>

                {/* YENİ YAZI EKLE BUTONU */}
                <Link href="/admin/new-post" passHref>
                    <span className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors cursor-pointer">
                        + Yeni Yazı Ekle
                    </span>
                </Link>
            </div>

            {/* ÖNE ÇIKAN YAZI BÖLÜMÜ */}
            <section className="bg-gray-50 border border-gray-200 rounded-2xl shadow-xl p-8 
            transition-all duration-300 
            hover:shadow-2xl 
            hover:-translate-y-1 
            hover:scale-[1.005]">
                <h2 className="text-3xl font-bold text-gray-900 border-b-2 border-blue-500 pb-3 mb-6">
                    🔥 Öne Çıkan Yazı
                </h2>
                
                <div className="md:flex md:space-x-8">
                    {/* Görsel/İllüstrasyon Alanı (Şimdilik Boş) */}
                    <div className="md:w-1/3 bg-blue-100 rounded-lg flex items-center justify-center p-6 mb-4 md:mb-0">
                        <span className="text-blue-700 text-lg font-semibold">Görsel Alanı</span>
                    </div>

                    {/* Yazı İçeriği */}
                    <div className="md:w-2/3">
                        <h3 className="text-4xl font-extrabold text-gray-900 hover:text-blue-700 transition-colors duration-200 mb-3">
                            <Link href={`/posts/${slug}`}>{featuredPost.title}</Link>
                        </h3>
                        <p className="text-gray-600 text-lg mb-4 line-clamp-3">
                            {featuredPost.content}
                        </p>
                        <div className="flex items-center text-sm text-gray-500 mb-6">
                            <span>Yazar: {featuredPost.author}</span>
                            <span className="mx-3">•</span>
                            <span>{featuredPost.created_at}</span>
                        </div>
                        
                        <div className="flex space-x-4">
                            <Link 
                                href={`/posts/${slug}`} 
                                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-blue-600 hover:bg-blue-700 transition-transform transform hover:scale-105"
                            >
                                Yazının Tamamını Oku →
                            </Link>

                            {/* DÜZENLEME BUTONU (UPDATE) */}
                            <Link 
                                href={`/admin/edit-post/${featuredPost.id}`} 
                                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-yellow-600 hover:bg-yellow-700 transition-transform transform hover:scale-105"
                            >
                                Düzenle ✏️
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}