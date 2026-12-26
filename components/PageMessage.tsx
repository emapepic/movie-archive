import Link from "next/link";
import { ClapperIcon } from "./Icons";

export default function PageMessage({title, text, href, linkLabel, children}: {title: string, text?: string, href?: string, linkLabel?: string, children?: React.ReactNode}) {
    return (
        <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-20 text-center">
            <ClapperIcon className="size-10 text-accent-text" />
            <h1 className="text-2xl">{title}</h1>
            {text && <p className="text-muted">{text}</p>}
            {href && <Link href={href} className="btn btn-primary">{linkLabel}</Link>}
            {children}
        </div>
    );
}
