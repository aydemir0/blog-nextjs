// src/app/posts/[slug]/Comments.tsx

'use client'; // Bu bileşenin bir Client Component olduğunu belirtir

import { useState } from 'react';
import { useRouter } from 'next/navigation';

// Yorum verisinin tipini tanımlayalım
interface Comment {
    id: number;
    author: string;
    content: string;
    created_at: string;
    post_id: number;
}

// Bileşenin alacağı props'ları tanımlayalım
interface CommentsProps {
    initialComments: Comment[];
    postId: number;
}

export default function Comments({ initialComments, postId }: CommentsProps) {
    const router = useRouter();
    const [comments, setComments] = useState<Comment[]>(initialComments);
    const [newCommentAuthor, setNewCommentAuthor] = useState('');
    const [newCommentContent, setNewCommentContent] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!newCommentAuthor || !newCommentContent) {
            setError('Yazar ve yorum alanı boş bırakılamaz.');
            return;
        }

        try {
            const res = await fetch(`http://127.0.0.1:8000/posts/${postId}/comments/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    author: newCommentAuthor,
                    content: newCommentContent,
                }),
            });

            if (!res.ok) {
                throw new Error('Yorum gönderilemedi.');
            }

            // Formu temizle
            setNewCommentAuthor('');
            setNewCommentContent('');
            setError('');
            
            // Yorum listesini yenilemek için sayfayı yeniden yükle
            router.refresh();

       // ...
} catch (err) {
    setError((err as Error).message); // err'in bir Error objesi olduğunu belirtmek daha iyidir
}
    };

    return (
        <div className="mt-12 pt-8 border-t">
            <h2 className="text-2xl font-bold mb-6">Yorumlar ({comments.length})</h2>

            {/* Yorum Ekleme Formu */}
            <div className="mb-8 p-4 border rounded-lg bg-gray-50">
                <h3 className="text-lg font-semibold mb-2">Yorum Bırak</h3>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <input
                            type="text"
                            placeholder="Adınız"
                            value={newCommentAuthor}
                            onChange={(e) => setNewCommentAuthor(e.target.value)}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                    <div className="mb-4">
                        <textarea
                            placeholder="Yorumunuz..."
                            value={newCommentContent}
                            onChange={(e) => setNewCommentContent(e.target.value)}
                            className="w-full p-2 border rounded"
                            rows={4}
                        />
                    </div>
                    {error && <p className="text-red-500 mb-4">{error}</p>}
                    <button type="submit" className="py-2 px-4 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700">
                        Gönder
                    </button>
                </form>
            </div>


            {/* Mevcut Yorumlar Listesi */}
            <div className="space-y-6">
                {comments.map((comment) => (
                    <div key={comment.id} className="p-4 border rounded-lg shadow-sm">
                        <div className="flex justify-between items-center mb-2">
                            <p className="font-bold text-gray-800">{comment.author}</p>
                            <p className="text-sm text-gray-500">
                                {new Date(comment.created_at).toLocaleString()}
                            </p>
                        </div>
                        <p className="text-gray-700">{comment.content}</p>
                    </div>
                ))}
                {comments.length === 0 && <p className="text-gray-500">Henüz hiç yorum yapılmamış. İlk yorumu sen yap!</p>}
            </div>
        </div>
    );
}