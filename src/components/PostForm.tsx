// src/components/PostForm.tsx

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Post, PostCreate } from '@/types/post';
// YENİ: Zustand store'dan token'ı çekmek için
import { useAuthStore } from '@/store/authStore'; 
import Link from 'next/link'; // Login/Register linki için eklenebilir

// Formun alabileceği PROPS'lar: initialData ve postId isteğe bağlı
interface PostFormProps {
  initialData?: Post; // Düzenleme için kullanılır
}

export default function PostForm({ initialData }: PostFormProps) {
  const router = useRouter();
  
  // Post ID'sini initialData'dan alıyoruz (Sadece düzenleme modunda var)
  const postId = initialData?.id; 

  // state'ler: initialData varsa onunla, yoksa boş değerlerle başlatılır
  const [title, setTitle] = useState(initialData?.title || '');
  const [content, setContent] = useState(initialData?.content || '');
  const [author, setAuthor] = useState(initialData?.author || '');
  // Etiketler: initialData varsa string'e çevir, yoksa boş string
  const [tags, setTags] = useState(initialData?.tags.join(', ') || ''); 
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // YENİ: Zustand'dan token'ı çekme
  const token = useAuthStore(state => state.token); 
  // NOT: İleride user bilgisini de çekip 'author' alanını otomatik doldurabiliriz.

  // Formun hangi modda olduğunu belirle: DÜZENLEME mi yoksa YENİ mi?
  const isEditing = !!initialData; 
  const buttonText = isEditing ? 'Yazıyı Güncelle' : 'Yazıyı Yayınla';
  const apiMethod = isEditing ? 'PUT' : 'POST';
  const apiEndpoint = isEditing ? `http://127.0.0.1:8000/posts/${postId}` : 'http://127.0.0.1:8000/posts/';


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // GÜVENLİK KONTROLÜ (CRITICAL)
    if (!token) {
        // alert yerine daha zarif bir yöntem kullanın (Modal veya Error State), 
        // ancak şimdilik hızlı test için alert kalsın.
        setError('Bu işlemi yapmak için giriş yapmalısınız!');
        setLoading(false);
        router.push('/login'); // Giriş sayfasına yönlendir
        return;
    }


    const tagsArray = tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);

    const postData: PostCreate = {
      title,
      content,
      author,
      tags: tagsArray,
    };

    try {
      const response = await fetch(apiEndpoint, {
        method: apiMethod, // POST veya PUT
        headers: {
          'Content-Type': 'application/json',
          // CRITICAL: JWT Authorization başlığını ekle!
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify(postData),
      });

      if (!response.ok) {
        // 401 hatasını özel olarak yakalayalım
        if (response.status === 401) {
             setError('Yetkiniz yok. Lütfen tekrar giriş yapın.');
             return;
        }

        const errorData = await response.json();
        throw new Error(errorData.detail || `Yazı ${isEditing ? 'güncellenirken' : 'eklenirken'} bilinmeyen bir hata oluştu.`);
      }

      // Başarılı işlem sonrası
      // alert(`Yazı başarıyla ${isEditing ? 'güncellendi' : 'oluşturuldu'}!`); // Alert yerine router.push ile anasayfada mesaj gösterilebilir.
      router.push('/');
      router.refresh(); 

    } catch (err: any) {
      console.error(`${isEditing ? 'Güncelleme' : 'Oluşturma'} hatası:`, err.message);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  // SİLME MANTIĞI: Sadece düzenleme modunda görünmeli
  const handleDelete = async () => {
    // GÜVENLİK KONTROLÜ (CRITICAL)
    if (!token) {
        setError('Silme işlemi için giriş yapmalısınız!');
        router.push('/login');
        return;
    }

    // NOT: confirm() kullanımı önerilmez (iframe'de görünmez), ama şimdilik hızlı test için kalsın.
    if (!postId || !confirm('Bu yazıyı kalıcı olarak silmek istediğinizden emin misiniz?')) {
      return; 
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`http://127.0.0.1:8000/posts/${postId}`, {
        method: 'DELETE',
        headers: {
            // CRITICAL: Silme işlemi için de token eklenmeli
            'Authorization': `Bearer ${token}` 
        },
      });

      if (response.status !== 204) {
        if (response.status === 401) {
             setError('Yetkiniz yok. Lütfen tekrar giriş yapın.');
             return;
        }
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Yazı silinirken bilinmeyen bir hata oluştu.');
      }

      router.push('/');
      router.refresh();

    } catch (err: any) {
      console.error('Silme hatası:', err.message);
      setError(err.message);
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
          {/* Hata 401 ise giriş sayfasına gitme butonu ekle */}
          {error.includes("Yetkiniz yok") && (
              <Link href="/login" className="mt-2 inline-block text-sm font-medium text-red-800 underline">Giriş Sayfasına Git</Link>
          )}
        </div>
      )}

      {/* Başlık Alanı */}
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

      {/* İçerik Alanı */}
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

      {/* Yazar Alanı */}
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

      {/* Etiket Alanı */}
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
          
          {/* SİLME BUTONU: Sadece düzenleme modunda görünür */}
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
