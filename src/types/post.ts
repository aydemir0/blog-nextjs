// src/types/post.ts

// Yorumun Yapısı
export interface Comment {
    id: number;
    postId: number; // Hangi yazıya ait olduğunu belirtir
    author: string;
    content: string;
    date: string; 
}

// Blog Yazısının Yapısı
export interface Post {
    id: number;
    title: string;
    slug: string; // URL dostu başlık (Örn: "ilk-yazim")
    summary: string; // Ana sayfada gösterilecek kısa özet
    content: string; // Yazının tam içeriği
    authorId: number;
    createdAt: string;
    tags: string[];
}

// Yazarın (Kullanıcının) Yapısı
export interface User {
    id: number;
    username: string;
    email: string;
    bio: string;
}