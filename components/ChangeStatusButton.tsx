'use client'

import { updateMediaStatus } from "@/lib/actions";
import toast from 'react-hot-toast';
import { CheckIcon } from "./Icons";

export default function ChangeStatusButton({id, className = "btn-primary"}: {id: number, className?: string}) {

    return (
        <button 
            className={`btn ${className}`}
            onClick={async () => {
                await updateMediaStatus(id);
                toast.success('Successfully moved!');
            }}>
            <CheckIcon className="size-4" />
            Move to watched
        </button>
    );
}
