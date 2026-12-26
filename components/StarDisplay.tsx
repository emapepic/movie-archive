import { StarIcon } from "./Icons";

export default function StarDisplay({rating, className = "size-4"}: {rating: number, className?: string}) {
    return (
        <div className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className={star <= rating ? 'text-accent-text' : 'text-line'}>
                    <StarIcon filled className={className} />
                </span>
            ))}
        </div>
    );
}
