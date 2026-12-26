type IconProps = {
    className?: string;
    filled?: boolean;
};

function Icon({children, className = "size-5", filled = false}: IconProps & {children: React.ReactNode}) {
    return (
        <svg
            className={`block shrink-0 ${className}`}
            viewBox="0 0 24 24"
            fill={filled ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {children}
        </svg>
    );
}

export const ClapperIcon = (props: IconProps) => (
    <Icon {...props}><path d="M4 11h16v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8zM4 11L3.2 7.6 18.8 4l.8 3.4L4 11zM8.2 6.5l2.4 3M13.2 5.3l2.4 3" /></Icon>
);

export const FilmIcon = (props: IconProps) => (
    <Icon {...props}><path d="M4 4h16v16H4zM8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4" /></Icon>
);

export const TvIcon = (props: IconProps) => (
    <Icon {...props}><path d="M4 8h16v12H4zM8 3l4 5 4-5" /></Icon>
);

export const BookmarkIcon = (props: IconProps) => (
    <Icon {...props}><path d="M6 4h12v16l-6-4.5L6 20V4z" /></Icon>
);

export const CheckIcon = (props: IconProps) => (
    <Icon {...props}><path d="M5 12.5l4.5 4.5L19 7.5" /></Icon>
);

export const StarIcon = (props: IconProps) => (
    <Icon {...props}><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8L12 3.5z" /></Icon>
);

export const UserIcon = (props: IconProps) => (
    <Icon {...props}><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" /></Icon>
);

export const LogoutIcon = (props: IconProps) => (
    <Icon {...props}><path d="M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5M15 8l4 4-4 4M19 12H9" /></Icon>
);

export const MenuIcon = (props: IconProps) => (
    <Icon {...props}><path d="M4 7h16M4 12h16M4 17h16" /></Icon>
);

export const CloseIcon = (props: IconProps) => (
    <Icon {...props}><path d="M6 6l12 12M18 6L6 18" /></Icon>
);

export const PlusIcon = (props: IconProps) => (
    <Icon {...props}><path d="M12 5v14M5 12h14" /></Icon>
);

export const SearchIcon = (props: IconProps) => (
    <Icon {...props}><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></Icon>
);

export const EditIcon = (props: IconProps) => (
    <Icon {...props}><path d="M4 20h4L19 9l-4-4L4 16v4z" /><path d="M13 7l4 4" /></Icon>
);

export const DeleteIcon = (props: IconProps) => (
    <Icon {...props}><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" /></Icon>
);

export const ArrowLeftIcon = (props: IconProps) => (
    <Icon {...props}><path d="M20 12H4M10 6l-6 6 6 6" /></Icon>
);

export const MailIcon = (props: IconProps) => (
    <Icon {...props}><path d="M3 6h18v13H3zM3 7l9 7 9-7" /></Icon>
);
