import MediaPageClient from "@/components/MediaPageClient";
import MediaDisplay from "@/components/MediaDisplay";
import FilterMedia from "@/components/FilterMedia";

export default async function Series({searchParams}: {searchParams: Promise<{status?: string}>}) {
    const {status: statusParam} = await searchParams;
    const status = statusParam === 'all' ? undefined : statusParam;
    
    return (
        <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h1 className="page-title">Series</h1>
                <MediaPageClient label="Add Series" type="tv" />
            </div>
            <FilterMedia showStatusFilter={true} />
            <MediaDisplay type="tv" status={status} showStatus={true} />
        </>
    );
}