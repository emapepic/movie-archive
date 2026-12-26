import Logo from "./Logo";

export default function Loader() {
    return (
        <div role="status" className="flex flex-col items-center gap-3 py-24 text-muted">
            <Logo className="size-14 animate-pulse" />
            Loading...
        </div>
    );
}
