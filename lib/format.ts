// godina iz TMDB datuma, neki naslovi nemaju datum
export function getYear(date?: string | null) {
    return date ? String(new Date(date).getFullYear()) : "Year unknown";
}
