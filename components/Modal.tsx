'use client';

import { useEffect } from "react";
import { CloseIcon } from "./Icons";

export default function Modal({title, onClose, children}: {title: string, onClose: () => void, children: React.ReactNode}) {
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        }

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    return (
        <div className="fixed inset-0 z-50 flex overflow-y-auto bg-black/75 p-4" onClick={onClose}>
            <div
                role="dialog"
                aria-modal="true"
                aria-label={title}
                className="panel m-auto w-full max-w-md p-5 shadow-2xl sm:p-6"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="mb-5 flex items-center justify-between gap-4">
                    <h2 className="text-2xl">{title}</h2>
                    <button type="button" onClick={onClose} aria-label="Close" className="icon-btn -mr-2 text-muted hover:text-ink">
                        <CloseIcon />
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
}
