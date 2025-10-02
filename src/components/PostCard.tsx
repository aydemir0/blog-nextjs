// src/components/PostCard.tsx

import Link from 'next/link';

// Yazı verisinin nasıl görüneceğini tanımlıyoruz
interface Post {
  id: number;
  slug: string;
  title: string;
  content: string;
  author: string;
  created_at: string;
  tags: string[];
}

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <div className="border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300 bg-white">
      <h2 className="text-2xl font-bold mb-3 text-gray-800">
        <Link href={`/posts/${post.slug}`} className="hover:text-blue-600 transition-colors">
          {post.title}
        </Link>
      </h2>
      <p className="text-gray-600 line-clamp-3">
        {post.content}
      </p>
      <div className="mt-4">
        <Link href={`/posts/${post.slug}`} className="text-blue-500 hover:text-blue-700 font-semibold">
          Devamını Oku →
        </Link>
      </div>
    </div>
  );
}