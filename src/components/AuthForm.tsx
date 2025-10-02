// src/components/AuthForm.tsx

'use client';

import { useState } from 'react';

// Bileşenin dışarıdan alacağı özellikleri (props) tanımlıyoruz
interface AuthFormProps {
    formType: 'login' | 'register'; // Formun tipini belirtir: 'login' mi, 'register' mı?
    onSubmit: (e: React.FormEvent, username: string, password: string) => Promise<void>;
}

export default function AuthForm({ formType, onSubmit }: AuthFormProps) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    return (
        <form onSubmit={(e) => onSubmit(e, username, password)} className="space-y-6">
            <div>
                <label 
                    htmlFor="username" 
                    className="block text-sm font-medium text-gray-700"
                >
                    Kullanıcı Adı
                </label>
                <div className="mt-1">
                    <input
                        id="username"
                        name="username"
                        type="text"
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full border border-gray-300 px-3 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>
            </div>

            <div>
                <label 
                    htmlFor="password" 
                    className="block text-sm font-medium text-gray-700"
                >
                    Şifre
                </label>
                <div className="mt-1">
                    <input
                        id="password"
                        name="password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full border border-gray-300 px-3 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>
            </div>

            <div>
                <button
                    type="submit"
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
                >
                    {formType === 'login' ? 'Giriş Yap' : 'Kayıt Ol'}
                </button>
            </div>
        </form>
    );
}