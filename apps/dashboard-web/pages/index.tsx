import React, { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';

export default function Login() {
    const [email, setEmail] = useState('');
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        router.push('/dashboard');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <Head>
                <title>Login | ReunionVR</title>
            </Head>
            <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-100">
                <h1 className="text-3xl font-bold text-center text-brand-700 mb-2">ReunionVR</h1>
                <p className="text-slate-500 text-center mb-8">Psychologist Portal</p>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                        <input
                            type="email"
                            className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 outline-none transition"
                            placeholder="doctor@reunionvr.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                        <input
                            type="password"
                            className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 outline-none transition"
                            placeholder="••••••••"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-brand-600 text-white p-3 rounded-lg font-semibold hover:bg-brand-700 transition shadow-md"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}
