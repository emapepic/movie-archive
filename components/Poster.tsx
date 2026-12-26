import Image from "next/image";
import { ClapperIcon } from "./Icons";

// poster ili zamjena kad ga TMDB nema
export default function Poster({path, title, sizes, small = false, className = ""}: {path: string | null, title: string, sizes: string, small?: boolean, className?: string}) {
    return (
        <div className={`relative aspect-2/3 overflow-hidden bg-raised ${className}`}>
            {path ? (
                <Image
                    src={`https://image.tmdb.org/t/p/${small ? 'w92' : 'w500'}${path}`}
                    alt={title}
                    fill
                    sizes={sizes}
                    className="object-cover"
                />
            ) : (
                <div className="grid h-full place-items-center text-muted">
                    <ClapperIcon className={small ? "size-4" : "size-10"} />
                </div>
            )}
        </div>
    );
}
