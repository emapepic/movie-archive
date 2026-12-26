// klapa sa favicona, nacrtana kao SVG da bude ostra u svakoj velicini
export default function Logo({className = "size-16"}: {className?: string}) {
    return (
        <svg className={`block shrink-0 ${className}`} viewBox="0 0 100 100" aria-hidden="true">
            <g className="fill-accent">
                <rect x="10" y="43" width="80" height="47" rx="4" />
                <rect x="10" y="28" width="80" height="13" rx="3" transform="rotate(-17 12 41)" />
            </g>
            <g fill="white">
                <path d="M23 43h11l-6 10H17zM43 43h11l-6 10H37zM63 43h11l-6 10H57zM83 43h7v6l-2 4H77z" />
                <path d="M26 30h11l6 9H32zM46 30h11l6 9H52zM66 30h11l6 9H72z" transform="rotate(-17 12 41)" />
                <circle cx="18" cy="34.5" r="2.5" transform="rotate(-17 12 41)" />
            </g>
        </svg>
    );
}
