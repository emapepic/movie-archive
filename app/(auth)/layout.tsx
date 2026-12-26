import React from 'react';
import { ClapperIcon } from '@/components/Icons';

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <main className='flex min-h-screen flex-col items-center justify-center gap-6 px-4 py-10'>
            <div className='flex items-center gap-2.5 font-display text-2xl font-semibold'>
                <ClapperIcon className='size-9 text-accent-text' />
                My movie archive
            </div>
            <div className='panel w-full max-w-sm p-6 shadow-2xl sm:p-8'>
                {children}
            </div>
        </main>
    )
}
