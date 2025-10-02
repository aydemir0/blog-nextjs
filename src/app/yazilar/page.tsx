// src/app/yazilar/page.tsx

import { Post } from '@/types/post'; 
import PostCard from '@/components/PostCard'; 

// API'den veri çeken Sunucu Fonksiyonu (Tekrar kullanılabilir)
async function getPosts(): Promise<Post[]> {
  // Front-end ve Back-end'i bağlayan API adresi
  const res = await fetch('http://127.0.0.1:8000/posts', {
    cache: 'no-store', 
  }); 

  if (!res.ok) {
    console.error("API'den veri çekilemedi:", res.status, res.statusText);
    return [];
  }

  const data: Post[] = await res.json();
  return data;
}

// Sayfa Bileşeni
export default async function AllPostsPage() {
  const posts = await getPosts(); 

  return (
    <div className="py-10">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-6 text-center">
        Tüm Blog Yazıları ({posts.length})
      </h1>
      <p className="text-lg text-gray-500 mb-10 text-center">
        Aradığın her şeyi burada bulabilirsin.
      </p>

      {/* Blog Kartlarını Listeleme */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} /> 
        ))}
      </div>
    </div>
  )
}