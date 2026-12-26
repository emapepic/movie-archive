import { BookmarkIcon, CheckIcon } from "./Icons";

export default function StatusChip({status, className = ""}: {status: string, className?: string}) {
    const isWatched = status === 'watched';

    return (
        <span className={`chip ${isWatched ? '' : 'bg-accent text-white'} ${className}`}>
            {isWatched ? <CheckIcon className="size-3.5" /> : <BookmarkIcon className="size-3.5" />}
            {isWatched ? 'Watched' : 'Watchlist'}
        </span>
    );
}
