// src/app/admin/new-post/page.tsx

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { apiFetch } from '@/lib/api'; // Yeni API yardımcımızı import ediyoruz
import Link from 'next/link';

export default function NewPostPage() {
    const token = useAuthStore((state) => state.token);
    const router = useRouter();

    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [author, setAuthor] = useState('Aydın'); // Varsayılan yazar
    const [tags, setTags] = useState('');
    const [error, setError] = useState('');

    // Sayfa yüklendiğinde token yoksa, kullanıcıyı login sayfasına at
    useEffect(() => {
        if (!token) {
            // Kısa bir gecikme sonrası yönlendirme, ani geçişleri önler
            const timer = setTimeout(() => {
                router.push('/login');
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [token, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        try {
            const response = await apiFetch('http://127.0.0.1:8000/posts/', {
                method: 'POST',
                body: JSON.stringify({
                    title,
                    content,
                    author,
                    tags: tags.split(',').map(tag => tag.trim()), // Etiketleri virgülle ayır
                }),
            });

            if (!response.ok) {
                throw new Error('Yazı oluşturulamadı. Lütfen tüm alanları doldurduğunuzdan emin olun.');
            }

            // Başarılı olursa anasayfaya yönlendir
            router.push('/');
            router.refresh();

        } catch (err: any) {
            setError(err.message);
        }
    };

    // Eğer token yoksa, kullanıcıya yetkisi olmadığını söyleyen bir mesaj göster
    if (!token) {
        return (
            <div className="text-center py-20">
                <h1 className="text-3xl font-bold text-red-600 mb-4">Hata: Yetkiniz Yok</h1>
                <p className="text-lg">Bu sayfayı görüntülemek için lütfen giriş yapın.</p>
                <Link href="/login" className="mt-6 inline-block py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                    Giriş Sayfasına Git
                </Link>
            </div>
        );
    }
    
    // Token varsa, formu göster
    return (
        <div>
            <h1 className="text-4xl font-bold mb-8">Yeni Yazı Oluştur</h1>
            
            {error && <p className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">Hata: {error}</p>}
            
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700">Başlık</label>
                    <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" />
                </div>
                <div>
                    <label htmlFor="content" className="block text-sm font-medium text-gray-700">İçerik</label>
                    <textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} required rows={10} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" />
                </div>
                <div>
                    <label htmlFor="author" className="block text-sm font-medium text-gray-700">Yazar</label>
                    <input type="text" id="author" value={author} onChange={(e) => setAuthor(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100" />
                </div>
                <div>
                    <label htmlFor="tags" className="block text-sm font-medium text-gray-700">Etiketler (Virgülle Ayırın)</label>
                    <input type="text" id="tags" value={tags} onChange={(e) => setTags(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" />
                </div>
                <button type="submit" className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
                    Yayınla
                </button>
            </form>
        </div>
    );
}