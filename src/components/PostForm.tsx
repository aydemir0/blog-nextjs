'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Post, PostCreate } from '@/types/post';
import Link from 'next/link';
// apiFetch yardımcımızı import ediyoruz!
import { apiFetch } from '@/lib/api';

interface PostFormProps {
  initialData?: Post;
}

export default function PostForm({ initialData }: PostFormProps) {
  const router = useRouter();
  const postId = initialData?.id;

  const [title, setTitle] = useState(initialData?.title || '');
  const [content, setContent] = useState(initialData?.content || '');
  const [author, setAuthor] = useState(initialData?.author || 'Aydın'); // Varsayılan bir yazar atayabiliriz
  const [tags, setTags] = useState(initialData?.tags?.join(', ') || '');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isEditing = !!initialData;
  const buttonText = isEditing ? 'Yazıyı Güncelle' : 'Yazıyı Yayınla';
  const apiMethod = isEditing ? 'PUT' : 'POST';
  const apiEndpoint = isEditing ? `http://127.0.0.1:8000/posts/${postId}` : 'http://127.0.0.1:8000/posts/';


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const tagsArray = tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);

    const postData: PostCreate = {
      title,
      content,
      author,
      tags: tagsArray,
    };

    try {
      // ARTIK NORMAL FETCH YERİNE, AKILLI apiFetch KULLANIYORUZ
      const response = await apiFetch(apiEndpoint, {
        method: apiMethod,
        body: JSON.stringify(postData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `Yazı ${isEditing ? 'güncellenirken' : 'eklenirken'} bir hata oluştu.`);
      }

      router.push('/');
      router.refresh();

    } catch (err) {
      console.error(`${isEditing ? 'Güncelleme' : 'Oluşturma'} hatası:`, (err as Error).message);
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };
  
  const handleDelete = async () => {
    if (!postId || !window.confirm('Bu yazıyı kalıcı olarak silmek istediğinizden emin misiniz?')) {
      return; 
    }

    setLoading(true);
    setError(null);

    try {
      // SİLME İŞLEMİ İÇİN DE apiFetch KULLANIYORUZ
      const response = await apiFetch(`http://127.0.0.1:8000/posts/${postId}`, {
        method: 'DELETE',
      });

      if (response.status !== 204) { // 204 No Content başarılı silme demektir
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Yazı silinirken bir hata oluştu.');
      }

      router.push('/');
      router.refresh();

    } catch (err) {
      console.error('Silme hatası:', (err as Error).message);
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };


  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-xl shadow-lg">
      
      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4" role="alert">
          <p className="font-bold">Hata</p>
          <p>{error}</p>
          {error.includes("Yetkiniz yok") && (
             <Link href="/login" className="mt-2 inline-block text-sm font-medium text-red-800 underline">Giriş Sayfasına Git</Link>
          )}
        </div>
      )}

      {/* Form Alanları (değişiklik yok) */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700">Başlık</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      <div>
        <label htmlFor="content" className="block text-sm font-medium text-gray-700">İçerik</label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          rows={10}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      <div>
        <label htmlFor="author" className="block text-sm font-medium text-gray-700">Yazar</label>
        <input
          id="author"
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      <div>
        <label htmlFor="tags" className="block text-sm font-medium text-gray-700">Etiketler (Virgülle Ayırın: örn. nextjs, python)</label>
        <input
          id="tags"
          type="text"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      
      <div className="flex space-x-4">
          <button
            type="submit"
            disabled={loading}
            className={`flex-1 flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white ${
              loading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500'
            }`}
          >
            {loading ? 'İşleniyor...' : buttonText}
          </button>
          
          {isEditing && (
              <button
                type="button" 
                onClick={handleDelete}
                disabled={loading}
                className={`flex-1 flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white ${
                    loading 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500'
                }`}
              >
                {loading ? 'Siliniyor...' : 'Yazıyı Sil'}
              </button>
          )}
      </div>
    </form>
  );
}
