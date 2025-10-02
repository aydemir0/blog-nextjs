import { Post } from '@/types/post';
import PostCard from '@/components/PostCard'; // PostCard bileşenini import ediyoruz

// API'den gelen veriyi çeken fonksiyonu (Tekrar kullanılabilirlik için dışarıda)
async function getPosts(): Promise<Post[]> {
    try {
        const res = await fetch('http://127.0.0.1:8000/posts/', {
            cache: 'no-store' // Verilerin her zaman güncel gelmesini sağlar
        });
        
        if (!res.ok) {
            console.error('API responded with an error:', res.status);
            return [];
        }

        const data = await res.json();
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error('Failed to fetch posts:', error);
        return [];
    }
}

export default async function YazilarPage() {
    const posts = await getPosts();

    return (
        <div>
            <h1 className="text-4xl font-bold mb-8">Tüm Yazılar</h1>

            {posts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map(post => (
                        <PostCard key={post.id} post={post} />
                    ))}
                </div>
            ) : (
                <p className="text-gray-600">Henüz yayınlanmış bir yazı yok. Lütfen daha sonra tekrar kontrol edin.</p>
            )}
        </div>
    );
}
