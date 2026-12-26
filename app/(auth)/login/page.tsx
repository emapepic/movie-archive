'use client';

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from 'react-hot-toast';

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const supabase = createClient();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const {error} = await supabase.auth.signInWithPassword({
            email: email,
            password: password,
        });

        if (error) {
            toast.error('Error: ' + error.message)
        } else {
            router.push("/");
        }

        setLoading(false);
    }

    return (
        <>
            <h1 className="mb-6 text-2xl">Login</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                    <label htmlFor="email" className="label">Email</label>
                    <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="field"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="password" className="label">Password</label>
                    <input
                        id="password"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="field"
                        required
                    />
                </div>
                <button type="submit" disabled={loading} className="btn btn-primary mt-2 w-full">
                    {loading ? 'Logging in...' : 'Login'}
                </button>
            </form>
            <p className="mt-6 text-center text-sm text-muted">
                Don&apos;t have an account?{' '}
                <Link href="/register" className="font-semibold text-accent-text hover:underline">Register here</Link>
            </p>
        </>
    );
}
