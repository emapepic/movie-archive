import { getMovieDetails, getTVDetails } from "@/lib/tmdb";
import { getArchivedMedia } from "@/lib/actions";
import Link from "next/link";
import StarDisplay from "./StarDisplay";
import ChangeStatusButton from "./ChangeStatusButton";
import Poster from "./Poster";
import StatusChip from "./StatusChip";
import { BookmarkIcon, FilmIcon, TvIcon } from "./Icons";
import { getYear } from "@/lib/format";

export default async function MediaDisplay({ type, status, limit, orderBy, showStatus = false, showMediaType = false }: 
    { type?: 'movie' | 'tv', status?: string, limit?: number, orderBy?: string, showStatus?: boolean, showMediaType?: boolean }) {
    const dbMovies = await getArchivedMedia(type, status, limit, orderBy);

    const tmdbMovies = await Promise.all(
        dbMovies.map(async item => {
            try {
                const mediaType = type ?? item.media_type;
                const mediaTypeDisplay = mediaType === "movie" ? "Movie" : "Series";

                let details;
                if (mediaType === 'movie') {
                    details = await getMovieDetails(item.tmdb_id);
                }
                else {
                    details = await getTVDetails(item.tmdb_id);
                }

                const mediaTitle = 'title' in details ? details.title : details.name;
                const mediaDate = 'release_date' in details ? details.release_date : details.first_air_date;
               
                return {
                    status: item.status,
                    user_opinion: item.user_opinion,
                    user_rating: item.user_rating,
                    mediaTitle,
                    mediaDate,
                    id: details.id,
                    poster_path: details.poster_path,
                    mediaTypeDisplay
                }
            } catch (error) {
                console.error(`Greška za film ${item.tmdb_id}:`, error);
                return null;
            }
        })
    )

    const media = tmdbMovies.filter(m => m !== null);

    if (media.length === 0) {
        return (
            <div className="panel flex flex-col items-center gap-3 px-6 py-16 text-center text-muted">
                <BookmarkIcon className="size-9 text-accent-text" />
                <p>You don&apos;t have any saved {type === 'movie' ? 'movies' : type === 'tv' ? 'series' : 'movies or series'} here.</p>
            </div>
        );
    }

    return (
        <ul className="media-grid">
            {media.map(item => {
                const isMovie = item.mediaTypeDisplay === 'Movie';

                return (
                    <li key={`${item.mediaTypeDisplay}-${item.id}`} className="flex flex-col gap-3">
                        <Link href={`/${isMovie ? 'movies' : 'series'}/${item.id}`} className="group flex flex-col gap-3 rounded-xl">
                            <div className="relative">
                                <Poster
                                    path={item.poster_path}
                                    title={item.mediaTitle}
                                    sizes="(min-width: 1024px) 210px, (min-width: 640px) 33vw, 50vw"
                                    className="rounded-xl ring-1 ring-line transition duration-200 group-hover:ring-2 group-hover:ring-accent-text"
                                />
                                {showStatus && <StatusChip status={item.status} className="absolute top-2 left-2" />}
                            </div>
                            <div className="flex flex-col gap-1">
                                <h2 title={item.mediaTitle} className="line-clamp-2 text-[0.95rem] leading-snug text-wrap transition-colors group-hover:text-accent-text">{item.mediaTitle}</h2>
                                <p className="flex flex-wrap items-center gap-x-3 text-[0.8125rem] text-muted">
                                    {showMediaType && (
                                        <span className="flex items-center gap-1.5">
                                            {isMovie ? <FilmIcon className="size-3.5" /> : <TvIcon className="size-3.5" />}
                                            {item.mediaTypeDisplay}
                                        </span>
                                    )}
                                    {getYear(item.mediaDate)}
                                </p>
                                {item.user_rating > 0 && <StarDisplay rating={item.user_rating} />}
                            </div>
                        </Link>
                        {item.status === 'watchlist' && (
                            <ChangeStatusButton id={item.id} className="btn-secondary mt-auto w-full px-2" />
                        )}
                    </li>
                );
            })}
        </ul>
    );
}
