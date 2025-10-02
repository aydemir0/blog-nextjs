// src/app/posts/[slug]/DeleteButton.tsx

'use client';

import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { apiFetch } from '@/lib/api';

interface DeleteButtonProps {
    postId: number;
}

export default function DeleteButton({ postId }: DeleteButtonProps) {
    const router = useRouter();
    const token = useAuthStore((state) => state.token);

    const handleDelete = async () => {
        // Kullanıcıya silme işlemi için onay sorusu soruyoruz
        if (!window.confirm('Bu yazıyı silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.')) {
            return;
        }

        try {
            const response = await apiFetch(`http://127.0.0.1:8000/posts/${postId}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                throw new Error('Yazı silinemedi.');
            }

            // Başarılı silme sonrası anasayfaya yönlendir ve veriyi yenile
            alert('Yazı başarıyla silindi.');
            router.push('/');
            router.refresh();

        } catch (error) {
            console.error('Silme hatası:', error);
            alert('Bir hata oluştu ve yazı silinemedi.');
        }
    };

    // Eğer kullanıcı giriş yapmamışsa (token yoksa), butonu hiç gösterme
    if (!token) {
        return null;
    }

    // Kullanıcı giriş yapmışsa, butonu göster
    return (
        <button
            onClick={handleDelete}
            className="py-2 px-5 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition-colors"
        >
            Yazıyı Sil
        </button>
    );
}