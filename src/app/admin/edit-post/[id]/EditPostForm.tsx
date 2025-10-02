// src/app/admin/edit-post/[id]/page.tsx

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { apiFetch } from '@/lib/api';
import Link from 'next/link';

// Sayfanın URL'den alacağı parametrelerin tipini tanımlıyoruz
interface EditPostPageProps {
    params: {
        id: string; // URL'deki [id] kısmı string olarak gelir
    };
}

export default function EditPostPage({ params }: EditPostPageProps) {
    const { id } = params; // URL'den gelen post ID'sini alıyoruz
    const token = useAuthStore((state) => state.token);
    const router = useRouter();

    // Form alanları için state'ler
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [author, setAuthor] = useState('');
    const [tags, setTags] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    // Bu useEffect, sayfa ilk yüklendiğinde yazının mevcut verilerini çekmek için çalışır
    useEffect(() => {
        if (!token) {
            router.push('/login');
            return;
        }

        const fetchPostData = async () => {
            try {
                // Not: Burada normal fetch kullandık çünkü bu public bir endpoint
                const response = await fetch(`http://127.0.0.1:8000/posts/${id}`);
                if (!response.ok) {
                    throw new Error('Yazı verileri getirilemedi.');
                }
                const post = await response.json();
                
                // API'den gelen verilerle formun state'lerini dolduruyoruz
                setTitle(post.title);
                setContent(post.content);
                setAuthor(post.author);
                setTags(post.tags.join(', ')); // Dizi olan etiketleri virgüllü metne çevir
                
            } catch (err: any) {
                setError(err.message);
            } finally {
                setIsLoading(false);
            }
        };

        fetchPostData();
    }, [id, token, router]); // Bu effect, id veya token değiştiğinde çalışır

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        try {
            // Yazıyı GÜNCELLEMEK için PUT metodunu ve apiFetch'i kullanıyoruz
            const response = await apiFetch(`http://127.0.0.1:8000/posts/${id}`, {
                method: 'PUT',
                body: JSON.stringify({
                    title,
                    content,
                    author,
                    tags: tags.split(',').map(tag => tag.trim()),
                }),
            });

            if (!response.ok) {
                throw new Error('Yazı güncellenemedi.');
            }

            // Başarılı olursa anasayfaya yönlendir
            router.push('/');
            router.refresh();

        } catch (err: any) {
            setError(err.message);
        }
    };

    if (isLoading) {
        return <div className="text-center py-20">Yükleniyor...</div>;
    }

    if (!token) {
        return null; // Yönlendirme gerçekleşene kadar hiçbir şey gösterme
    }
    
    // ... (Yeni Yazı Oluştur sayfasındaki formun aynısı)
    return (
        <div>
            <h1 className="text-4xl font-bold mb-8">Yazıyı Düzenle</h1>
            {error && <p className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">Hata: {error}</p>}
            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Form içeriği 'new-post' sayfasıyla aynı */}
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
                    Güncelle
                </button>
            </form>
        </div>
    );
}