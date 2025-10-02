// src/app/posts/page.tsx

import Link from 'next/link';
import { Post } from '@/types/post';
import { notFound } from 'next/navigation';

// API'den tüm blog yazılarını çeken asenkron fonksiyon
async function getAllPosts(): Promise<Post[]> {
    const res = await fetch('http://127.0.0.1:8000/posts', {
      cache: 'no-store',
    });

    if (!res.ok) {
        // Eğer API'den veri çekilemezse, 404 fırlat
        notFound();
    }

    return res.json();
}

export default async function PostsPage() {
    const posts = await getAllPosts();

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-10 border-b pb-4">Tüm Yazılarımız</h1>
            
            <div className="space-y-8">
                {posts.map((post) => {
                    // Yönlendirme için slug'ı hazırlama
                    const slug = post.title.toLowerCase().replace(/\s/g, '-');
                    
                    return (
                        // Her bir yazıyı saran Link/Card bileşeni
                        <Link 
                            key={post.id} 
                            href={`/posts/${slug}`} 
                            // Animasyon sınıflarını buraya ekliyoruz!
                            className="block border border-gray-200 rounded-xl p-6 shadow-md 
                                transition-all duration-300 
                                hover:shadow-xl 
                                hover:-translate-y-1 
                                hover:scale-[1.005]"
                        >
                            <h2 className="text-2xl font-bold text-gray-900 mb-2 hover:text-blue-700 transition-colors">
                                {post.title}
                            </h2>
                            <p className="text-gray-600 mb-4 line-clamp-2">
                                {post.content}
                            </p>
                            <div className="flex items-center text-sm text-gray-500">
                                <span>Yazar: {post.author}</span>
                                <span className="mx-3">•</span>
                                <span>{post.created_at}</span>
                            </div>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {post.tags.map(tag => (
                                    <span key={tag} className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}