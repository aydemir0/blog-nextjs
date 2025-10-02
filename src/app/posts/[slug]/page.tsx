// src/app/posts/[slug]/page.tsx

import Link from 'next/link';
import { notFound } from 'next/navigation';
import DeleteButton from './DeleteButton';
import Comments from './Comments'; // Yeni Comments bileşenini import et

// Tipleri tanımlayalım
interface Post {
    id: number;
    title: string;
    content: string;
    author: string;
    slug: string;
    tags: string[];
    created_at: string;
}

interface Comment {
    id: number;
    author: string;
    content: string;
    created_at: string;
    post_id: number;
}


// Veri çekme fonksiyonları
async function getPostBySlug(slug: string): Promise<Post | null> {
    const res = await fetch(`http://127.0.0.1:8000/posts/slug/${slug}`, { cache: 'no-store' });
    if (!res.ok) return null;
    return res.json();
}

async function getCommentsForPost(postId: number): Promise<Comment[]> {
    const res = await fetch(`http://127.0.0.1:8000/posts/${postId}/comments/`, { cache: 'no-store' });
    if (!res.ok) return [];
    return res.json();
}


export default async function PostPage({ params }: { params: { slug: string } }) {
    
    const post = await getPostBySlug(params.slug);
    
    if (!post) {
        notFound();
    }

    // Yazı verisini çektikten sonra, o yazıya ait yorumları da çek
    const comments = await getCommentsForPost(post.id);
    
    return (
        <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            {/* ... Yazı içeriği (title, content, tags vb.) aynı kalıyor ... */}
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                {post.title}
            </h1>
            <div className="text-lg text-gray-600 mb-8 border-b pb-4">
                <p>Yazar: **{post.author}** | Yayın Tarihi: {new Date(post.created_at).toLocaleDateString()}</p>
            </div>
            <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed">
                <p>{post.content}</p>
            </div>
            <div className="mt-8 pt-4 border-t flex flex-wrap gap-2">
                {post.tags.map(tag => (
                    <span key={tag} className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                        #{tag}
                    </span>
                ))}
            </div>

            {/* ... Yönetici Butonları aynı kalıyor ... */}
            <div className="mt-10 pt-6 border-t flex items-center gap-4">
                <Link href={`/admin/edit-post/${post.id}`} passHref>
                    <span className="inline-block py-2 px-5 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors cursor-pointer">
                        Yazıyı Düzenle
                    </span>
                </Link>
                <DeleteButton postId={post.id} />
            </div>

            {/* YENİ EKLENDİ: Yorumlar bileşeni */}
            <Comments initialComments={comments} postId={post.id} />
        </div>
    );
}