import Link from "next/link";
import { redirect } from "next/navigation";
import { getArchivedMedia, getCurrentUser } from "@/lib/actions";
import ChangePasswordForm from "@/components/ChangePasswordForm";
import { BookmarkIcon, FilmIcon, StarIcon, TvIcon, UserIcon } from "@/components/Icons";

export default async function Profile() {
    const user = await getCurrentUser().catch(() => null);
    if (!user) redirect('/login');

    const media = await getArchivedMedia();
    const watched = media.filter(item => item.status === 'watched');
    const ratings = media.filter(item => item.user_rating > 0).map(item => item.user_rating);
    const averageRating = ratings.length > 0
        ? (ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length).toFixed(1)
        : '-';

    const stats = [
        { label: 'Movies watched', value: watched.filter(item => item.media_type === 'movie').length, Icon: FilmIcon, href: '/movies?status=watched' },
        { label: 'Series watched', value: watched.filter(item => item.media_type === 'tv').length, Icon: TvIcon, href: '/series?status=watched' },
        { label: 'On watchlist', value: media.filter(item => item.status === 'watchlist').length, Icon: BookmarkIcon, href: '/watchlist' },
        { label: 'Average rating', value: averageRating, Icon: StarIcon },
    ];

    return (
        <div className="mx-auto flex max-w-2xl flex-col gap-6">
            <div className="flex items-center gap-4">
                <div className="grid size-14 shrink-0 place-items-center rounded-full bg-accent text-white">
                    <UserIcon className="size-7" />
                </div>
                <div className="min-w-0">
                    <h1 className="page-title">Profile</h1>
                    <p className="truncate text-muted">{user.email}</p>
                </div>
            </div>

            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {stats.map(({ label, value, Icon, href }) => {
                    const content = (
                        <>
                            <Icon className="size-5 text-accent-text" />
                            <span className="mt-3 block text-2xl font-bold">{value}</span>
                            <span className="block text-[0.8125rem] text-muted">{label}</span>
                        </>
                    );

                    return (
                        <li key={label}>
                            {href ? (
                                <Link href={href} className="panel block h-full p-4 transition-colors hover:bg-raised">{content}</Link>
                            ) : (
                                <div className="panel h-full p-4">{content}</div>
                            )}
                        </li>
                    );
                })}
            </ul>

            <ChangePasswordForm />
        </div>
    );
}
