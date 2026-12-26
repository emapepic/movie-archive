'use client';

import { useState, useRef, useEffect } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from 'react-hot-toast';
import { EditIcon, LogoutIcon, UserIcon } from "./Icons";

const itemClass = "flex min-h-10.5 w-full items-center gap-2.5 rounded-lg px-3 text-[0.95rem] font-medium text-muted transition-colors hover:bg-raised hover:text-ink";

export function AccountLinks({onNavigate}: {onNavigate: () => void}) {
    const supabase = createClient();
    const router = useRouter();

    const handleLogout = async () => {
      const { error } = await supabase.auth.signOut();

      if (error) {
        toast.error('Error: ' + error.message);
      } else {
        router.refresh();
        router.push("/login");
      }
    };

    return (
        <>
            <Link href='/profile' className={itemClass} onClick={onNavigate}>
                <EditIcon className="size-4.5" />
                Edit profile
            </Link>
            <button type="button" onClick={handleLogout} className={itemClass}>
                <LogoutIcon className="size-4.5" />
                Logout
            </button>
        </>
    );
}

export default function AccountMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div ref={menuRef} className="relative">
            <button
                type="button"
                aria-label="Account"
                aria-expanded={isOpen}
                onClick={() => setIsOpen(prev => !prev)}
                className="icon-btn border border-line bg-surface"
            >
                <UserIcon />
            </button>

            {isOpen && (
                <div className="panel absolute right-0 mt-2 w-48 p-1.5 shadow-2xl">
                    <AccountLinks onNavigate={() => setIsOpen(false)} />
                </div>
            )}
        </div>
    );
}
