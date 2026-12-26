import { ClapperIcon } from "./Icons";

export default function Loader() {
    return (
        <div role="status" className="flex flex-col items-center gap-3 py-24 text-muted">
            <ClapperIcon className="size-10 animate-pulse text-accent-text" />
            Loading...
        </div>
    );
}
