import Link from "next/link";
import { MailIcon } from "@/components/Icons";

export default function CheckEmailPage() {
    return (
        <div className="flex flex-col items-center gap-4 text-center">
            <MailIcon className="size-12 text-accent-text" />
            <h1 className="text-3xl">Check your email</h1>
            <p className="text-muted">
                We sent you a verification email.
                Click the link in it to activate your account.
            </p>
            <Link href="/login" className="btn btn-primary mt-2 w-full">
                Back to login
            </Link>
        </div>
    );
}
