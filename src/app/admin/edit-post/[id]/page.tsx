// src/app/admin/edit-post/[id]/page.tsx - Nihai Temiz Sürüm

import { notFound } from 'next/navigation';
import { Post } from '@/types/post';
import PostForm from '@/components/PostForm'; // PostForm'un adının doğru olduğundan emin olun

interface EditPostPageProps {
  params: {
    id: string; 
  };
}

// API'den tek bir yazıyı çeken fonksiyon
async function getPostById(id: string): Promise<Post> {
  const res = await fetch(`http://127.0.0.1:8000/posts/${id}`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    if (res.status === 404) {
      notFound();
    }
    // API'den gelen hatayı loglayalım ki nerede olduğunu görelim
    console.error(`API'den hata kodu döndü: ${res.status}`); 
    throw new Error('Yazı verisi çekilirken bir hata oluştu');
  }

  return res.json();
}

export default async function EditPostPage({ params }: EditPostPageProps) {
  
  // Sadece bir kez tanımlıyoruz
  const postId = params.id; 
  
  // Veriyi çekiyoruz
  const initialData = await getPostById(postId);

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Yazı Düzenle: {initialData.title} (ID: {postId})
      </h1>

      {/* initialData'yı forma gönderiyoruz. */}
      <PostForm initialData={initialData} /> 
    </div>
  );
}