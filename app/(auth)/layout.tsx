import React from 'react';
import Logo from '@/components/Logo';

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <main className='flex min-h-screen flex-col items-center justify-center gap-7 px-4 py-10'>
            <div className='flex flex-col items-center gap-2 text-center'>
                <Logo className='size-20' />
                <p className='text-2xl font-bold tracking-tight'>My movie archive</p>
            </div>
            <div className='panel w-full max-w-sm p-6 shadow-2xl sm:p-8'>
                {children}
            </div>
        </main>
    )
}
