'use client';
import { useEffect, useState, useRef } from "react";
import { Movie, TV } from "@/types/tmdb";
import { searchMovies, searchTV } from "@/lib/tmdb";
import { addMediaToDatabase } from "@/lib/actions";
import { createClient } from "@/utils/supabase/client";
import StarRating from "./StarRating";
import Modal from "./Modal";
import Poster from "./Poster";
import { BookmarkIcon, CheckIcon, FilmIcon, PlusIcon, SearchIcon, TvIcon } from "./Icons";
import { getYear } from "@/lib/format";
import toast from 'react-hot-toast';

function MediaOption({item}: {item: Movie | TV}) {
    const itemName = ("title" in item) ? item.title : item.name;
    const itemDate = ("release_date" in item) ? item.release_date : item.first_air_date;
    return (
      <div className="flex min-w-0 items-center gap-3 text-left">
        <Poster path={item.poster_path} title="" sizes="40px" small className="w-10 shrink-0 rounded" />
        <div className="min-w-0">
          <p className="text-sm font-semibold">{itemName}</p>
          <p className="text-sm text-muted">{getYear(itemDate)}</p>
        </div>
      </div>
    );
}

export default function AddMediaModal({
        isOpen, onClose, type, hideStatus = false, allowBothTypes = false
    }: {isOpen: boolean, onClose: () => void, type: 'movie' | 'tv', hideStatus?: boolean, allowBothTypes?: boolean}) {

    const [activeType, setActiveType] = useState<'movie' | 'tv'>(type);
    const [searchTerm, setSearchTerm] = useState("");
    const [searchResult, setSearchResult] = useState<(Movie | TV)[]>([]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedMedia, setSelectedMedia] = useState<Movie | TV | null>(null);
    const [status, setStatus] = useState(hideStatus ? "watchlist" : "watched");
    const [userOpinion, setUserOpinion] = useState("");
    const [userRating, setUserRating] = useState(0);

    const dropdownRef = useRef<HTMLDivElement>(null);

    const supabase = createClient();

    useEffect(() => {
        const fetchMedia = async() => {
            if(searchTerm.length < 3) {
                setSearchResult([]);
                setIsDropdownOpen(false);
                return;
            }

            setIsLoading(true);
            try {
                let data;
                if (activeType === 'movie') {
                    data = await searchMovies(searchTerm);
                }
                else {
                    data = await searchTV(searchTerm);
                }               
                setSearchResult(data.results || []);
                setIsDropdownOpen(true);
            }
            catch (error) {
                console.error("Error: ", error);
                setSearchResult([]);
            }
            finally {
                setIsLoading(false);
            }
        }

        const timeoutId = setTimeout(()=> {
            fetchMedia();
        }, 500);

        return () => clearTimeout(timeoutId);
    }, [searchTerm, activeType]);

    // zatvaranje dropdowna kad se klikne van njega
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setIsDropdownOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        if (!isOpen) {
            setActiveType(type);
            setSearchTerm("");
            setSearchResult([]);
            setIsDropdownOpen(false);
            setSelectedMedia(null);
            setStatus(hideStatus ? "watchlist" : "watched");
            setUserOpinion("");
            setUserRating(0);
        }
    }, [isOpen, type, hideStatus]);

    const handleAddEntry = async (media: Movie | TV | null, status: string, userOpinion?: string, userRating?: number) => {
        if (!media) return;

        const {data: {user}} = await supabase.auth.getUser();

        if (!user) {
            toast.error('You have to be logged in!');
            return;
        }  

        const result = await addMediaToDatabase(user.id, media.id, activeType, status, userOpinion, userRating);

        if (result.error) {
            toast.error('Something went wrong!');
        } else {
            toast.success('Successfully added!')
            onClose();
        }
    }

    if (!isOpen) return null;

    const typeLabel = allowBothTypes ? 'Media' : type === 'movie' ? 'Movie' : 'Series';

    // izabrani film ne smije ostati izabran kad se predje na serije i obrnuto
    const changeType = (newType: 'movie' | 'tv') => {
        if (newType === activeType) return;
        setActiveType(newType);
        setSelectedMedia(null);
    }

    return (
        <Modal title={`Add ${typeLabel}`} onClose={onClose}>
            <div className="flex flex-col gap-4">
                {allowBothTypes && (
                    <div className="segmented" role="group" aria-label="Type">
                        <button type="button" aria-pressed={activeType === 'movie'} onClick={() => changeType('movie')}>
                            <FilmIcon className="size-4" />
                            Movie
                        </button>
                        <button type="button" aria-pressed={activeType === 'tv'} onClick={() => changeType('tv')}>
                            <TvIcon className="size-4" />
                            Series
                        </button>
                    </div>
                )}

                <div className="relative" ref={dropdownRef}>
                    <SearchIcon className="pointer-events-none absolute top-3 left-3 size-5 text-muted" />
                    <input
                        type="text"
                        aria-label="Search"
                        placeholder={`Search for a ${activeType === 'movie' ? 'movie' : 'series'}...`}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="field pl-10"
                        autoFocus
                    />

                    {isDropdownOpen && (
                        <ul className="absolute top-full right-0 left-0 z-10 mt-1 max-h-72 overflow-y-auto rounded-lg border border-line bg-raised p-1 shadow-2xl">
                            {isLoading && (
                                <li className="px-3 py-2 text-sm text-muted">Searching...</li>
                            )}
                            {!isLoading && searchResult.length === 0 && (
                                <li className="px-3 py-2 text-sm text-muted">No results found.</li>
                            )}
                            {!isLoading && searchResult.map((item) => (
                                <li key={item.id}>
                                    <button
                                        type="button"
                                        onClick={() => {setSelectedMedia(item); setIsDropdownOpen(false);}}
                                        className="w-full rounded-md p-2 transition-colors hover:bg-line"
                                    >
                                        <MediaOption item={item} />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {selectedMedia && (
                    <div className="flex items-center justify-between gap-3 rounded-lg border border-accent bg-accent-soft p-2 pr-3">
                        <MediaOption item={selectedMedia} />
                        <CheckIcon className="size-5 text-accent-text" />
                    </div>
                )}

                {!hideStatus && (
                    <div className="segmented" role="group" aria-label="Status">
                        <button type="button" aria-pressed={status === 'watched'} onClick={() => setStatus('watched')}>
                            <CheckIcon className="size-4" />
                            Watched
                        </button>
                        <button type="button" aria-pressed={status === 'watchlist'} onClick={() => setStatus('watchlist')}>
                            <BookmarkIcon className="size-4" />
                            Watchlist
                        </button>
                    </div>
                )}

                {(status === 'watched') && (
                    <>
                        <textarea 
                            value={userOpinion}
                            onChange={(e) => setUserOpinion(e.target.value)}
                            rows={3} 
                            aria-label="Your opinion"
                            placeholder="Your thoughts..." 
                            className="field"
                        />

                        <div>
                            <span className="label">Your rating</span>
                            <StarRating rating={userRating} onRate={setUserRating} />
                        </div>
                    </>
                )}

                <div className="mt-2 flex justify-end gap-3">
                    <button onClick={onClose} className="btn btn-secondary">
                        Cancel
                    </button>
                    <button 
                        onClick={() => handleAddEntry(selectedMedia, status, userOpinion, userRating)} 
                        disabled={!selectedMedia}
                        className="btn btn-primary"
                    >
                        <PlusIcon className="size-4" />
                        Add {typeLabel}
                    </button>
                </div>
            </div>
        </Modal>
    );
}
