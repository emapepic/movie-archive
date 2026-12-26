'use client'

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import AccountMenu, { AccountLinks } from "./AccountMenu";
import { BookmarkIcon, CloseIcon, FilmIcon, MenuIcon, TvIcon } from "./Icons";

const links = [
  { href: '/movies', label: 'Movies', Icon: FilmIcon },
  { href: '/series', label: 'Series', Icon: TvIcon },
  { href: '/watchlist', label: 'Watchlist', Icon: BookmarkIcon },
];

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setIsOpen(false);

  const navLinks = links.map(({ href, label, Icon }) => {
    const isActive = pathname.startsWith(href);

    return (
      <li key={href}>
        <Link
          href={href}
          onClick={close}
          aria-current={isActive ? 'page' : undefined}
          className={`flex min-h-10.5 items-center gap-2.5 rounded-lg px-3 text-[0.95rem] font-medium transition-colors hover:bg-raised hover:text-ink ${isActive ? 'text-ink' : 'text-muted'}`}
        >
          <Icon className={`size-4.5 ${isActive ? 'text-accent-text' : ''}`} />
          {label}
        </Link>
      </li>
    );
  });

  return (
    <>
      <nav className='hidden items-center gap-3 md:flex'>
        <ul className='flex gap-1'>{navLinks}</ul>
        <AccountMenu />
      </nav>

      <button type="button" className="icon-btn -mr-2 md:hidden" aria-label="Open menu" aria-expanded={isOpen} onClick={() => setIsOpen(true)}>
        <MenuIcon className="size-6" />
      </button>

      <div
        className={`fixed inset-0 z-40 bg-black/70 transition-opacity duration-300 md:hidden ${
        isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={close}
      />

      <div
        inert={!isOpen}
        className={`fixed top-0 right-0 z-40 flex h-full w-64 flex-col border-l border-line bg-surface px-3 pt-3
        transition-transform duration-300 ease-in-out md:hidden
        ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <button type="button" className="icon-btn mb-2 self-end" aria-label="Close menu" onClick={close}>
          <CloseIcon className="size-6" />
        </button>
        <nav>
          <ul className='flex flex-col gap-1'>{navLinks}</ul>
          <div className="mt-3 border-t border-line pt-3">
            <AccountLinks onNavigate={close} />
          </div>
        </nav>
      </div>
    </>
  );
}
