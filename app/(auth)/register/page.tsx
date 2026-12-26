'use client';

import { createClient } from "@/utils/supabase/client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from 'react-hot-toast';

export default function RegisterPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const supabase = createClient();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const { data, error } = await supabase.auth.signUp({ email, password });

        if (error) {
            toast.error('Error: ' + error.message);
        } else if (data.user && data.user.identities?.length === 0) {
            toast.error('Account already exists. Check your email.');
        } else {
            toast.success('Check your email to confirm your account!');
            router.push("/check-email");
        }
        
        setLoading(false);
    }

    return (
        <>
            <h1 className="mb-6 text-3xl">Register</h1>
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
                        autoComplete="new-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="field"
                        required
                    />
                </div>
                <button type="submit" disabled={loading} className="btn btn-primary mt-2 w-full">
                    {loading ? 'Registering...' : 'Register'}
                </button>
            </form>
            <p className="mt-6 text-center text-sm text-muted">
                Already have an account?{' '}
                <Link href="/login" className="font-semibold text-accent-text hover:underline">Login</Link>
            </p>
        </>
    );
}
