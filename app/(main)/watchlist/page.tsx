import MediaDisplay from "@/components/MediaDisplay";
import MediaPageClient from "@/components/MediaPageClient";
import FilterMedia from "@/components/FilterMedia";

export default async function Watchlist({searchParams}: {searchParams: Promise<{type?: 'movie' | 'tv' | 'all'}>}) {
    const {type: typeParam} = await searchParams;
    const type = typeParam === 'all' ? undefined : typeParam;
    
    return (
        <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h1 className="page-title">Watchlist</h1>
                <MediaPageClient label="Add Entry" type="movie" hideStatus={true} allowBothTypes={true} />
            </div>
            <FilterMedia showTypeFilter={true} />
            <MediaDisplay status="watchlist" type={type} showMediaType={true} />
        </>
    );
}