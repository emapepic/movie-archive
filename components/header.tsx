import Nav from './nav';
import Link from 'next/link';
import { ClapperIcon } from './Icons';

export default function Header() {
    return (
        <header className='sticky top-0 z-30 border-b border-line bg-night'>
            <div className='mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:px-6'>
                <Link href="/" className='flex items-center gap-2.5 font-display text-xl font-semibold'>
                    <ClapperIcon className='size-8 text-accent-text' />
                    My movie archive
                </Link>
                <Nav />
            </div>
        </header>
    );
}
