'use client';
import { useState } from "react";
import AddMediaModal from "./AddMediaModal";
import { PlusIcon } from "./Icons";

export default function MediaPageClient({
    label, type, hideStatus = false, allowBothTypes = false
    }: {label: string, type: 'movie' | 'tv', hideStatus?: boolean, allowBothTypes?: boolean}) {

    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <button 
                onClick={() => setIsModalOpen(true)}
                className="btn btn-primary"
            >
                <PlusIcon className="size-4" />
                {label}
            </button>
            <AddMediaModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} type={type} hideStatus={hideStatus} allowBothTypes={allowBothTypes} />
        </>
    );
}