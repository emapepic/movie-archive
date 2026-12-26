'use client'

import { useState } from "react";
import toast from 'react-hot-toast';
import { updateUserCredentials } from "@/lib/actions";

export default function ChangePasswordForm() {
    const [password, setPassword] = useState("");
    const [confirmation, setConfirmation] = useState("");
    const [loading, setLoading] = useState(false);

    const isMismatch = confirmation !== "" && password !== confirmation;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmation) return;

        setLoading(true);

        try {
            await updateUserCredentials(password);
            toast.success('Password changed!');
            setPassword("");
            setConfirmation("");
        } catch (error) {
            console.error("Error", error);
            toast.error('Password has not been changed');
        }

        setLoading(false);
    }

    return (
        <form onSubmit={handleSubmit} className="panel p-5 sm:p-6">
            <h2 className="mb-4 text-lg">Change password</h2>

            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label htmlFor="password" className="label">New password</label>
                    <input
                        id="password"
                        type="password"
                        autoComplete="new-password"
                        minLength={6}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="field"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="confirmation" className="label">Repeat new password</label>
                    <input
                        id="confirmation"
                        type="password"
                        autoComplete="new-password"
                        value={confirmation}
                        onChange={(e) => setConfirmation(e.target.value)}
                        aria-invalid={isMismatch}
                        aria-describedby="confirmation-error"
                        className="field"
                        required
                    />
                    <p id="confirmation-error" role="status" className="mt-1.5 text-[0.8125rem] text-accent-text">
                        {isMismatch && "Passwords don't match"}
                    </p>
                </div>
            </div>

            <div className="mt-4 flex justify-end">
                <button type="submit" disabled={loading || isMismatch} className="btn btn-primary w-full sm:w-auto">
                    {loading ? 'Saving...' : 'Change password'}
                </button>
            </div>
        </form>
    );
}
