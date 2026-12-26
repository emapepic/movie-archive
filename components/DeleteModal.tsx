import { deleteMedia } from '@/lib/actions';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import Modal from './Modal';
import { DeleteIcon } from './Icons';

export default function DeleteModal({isOpen, onClose, id, title}: {isOpen: boolean, onClose: () => void, id: number, title: string}) {
    const router = useRouter();
    
    const handleDelete = async (id: number) => {
        try {
            await deleteMedia(id);
            toast.success('Successfully deleted!');
            router.back();

        } catch (error) {
            toast.error('Something went wrong!');
            console.error('Error', error)
        }
    }
    
    if (!isOpen) return null;

    return (
        <Modal title="Delete from archive?" onClose={onClose}>
            <p className="text-muted">
                <span className="font-semibold text-ink">{title}</span> will be removed together with your rating and opinion.
            </p>
            <div className="mt-6 flex justify-end gap-3">
                <button onClick={onClose} className="btn btn-secondary">Cancel</button>
                <button onClick={async () => await handleDelete(id)} className="btn btn-primary">
                    <DeleteIcon className="size-4" />
                    Delete
                </button>
            </div>
        </Modal>
    )
}
