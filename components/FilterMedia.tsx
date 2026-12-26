'use client'

import { useRouter, useSearchParams } from "next/navigation";

const statusOptions = [
    { value: 'all', label: 'All' },
    { value: 'watched', label: 'Watched' },
    { value: 'watchlist', label: 'Watchlist' },
];

const typeOptions = [
    { value: 'all', label: 'All' },
    { value: 'movie', label: 'Movies' },
    { value: 'tv', label: 'Series' },
];

export default function FilterMedia({showTypeFilter, showStatusFilter}: {showTypeFilter?: boolean, showStatusFilter?: boolean}) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const updateFilter = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set(key, value);
        router.replace(`?${params.toString()}`)
    }

    const renderFilter = (key: string, label: string, options: {value: string, label: string}[]) => (
        <div className="segmented" role="group" aria-label={label}>
            {options.map(option => (
                <button
                    key={option.value}
                    type="button"
                    aria-pressed={(searchParams.get(key) ?? 'all') === option.value}
                    onClick={() => updateFilter(key, option.value)}
                >
                    {option.label}
                </button>
            ))}
        </div>
    );

    return (
        <div className="mb-8 flex flex-wrap gap-3">
            {showStatusFilter && renderFilter('status', 'Filter by status', statusOptions)}
            {showTypeFilter && renderFilter('type', 'Filter by type', typeOptions)}
        </div>
    );
}
