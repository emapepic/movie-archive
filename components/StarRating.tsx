'use client'

import { useState } from "react";
import { StarIcon } from "./Icons";

export default function StarRating({rating, onRate}: {rating: number, onRate: (n: number) => void}) {
    const [hovered, setHovered] = useState(0);
    return (
        <div className="-ml-1.5 flex flex-row">
            {[1, 2, 3, 4, 5].map(star => (
                <button
                    key={star}
                    type="button"
                    aria-label={`Rate ${star} out of 5`}
                    aria-pressed={star === rating}
                    onClick={() => onRate(star)}
                    onMouseEnter={() => setHovered(star)}
                    onMouseLeave={() => setHovered(0)}
                    className={`rounded-md p-1.5 transition-colors ${star <= (hovered || rating) ? 'text-accent-text' : 'text-line'}`}
                >
                    <StarIcon filled className="size-7" />
                </button>
            ))}
        </div>
    );
}
