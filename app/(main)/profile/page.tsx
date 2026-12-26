'use client'

import { useState, useEffect } from "react";
import { getCurrentUser, updateUserCredentials } from "@/lib/actions";
import Loader from "@/components/Loader";
import { EditIcon } from "@/components/Icons";

export default function Profile() {
    const [isEditing, setIsEditing] = useState(false);
    const [isDisabled, setIsDisabled] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    useEffect(() => {
        async function loadUserData() {
            try {
                const user = await getCurrentUser();
                if (user) {
                    setEmail(user.email ?? "");
                }
            } catch (error) {
                console.error("Greška pri učitavanju korisnika: ", error)
            } finally {
                setLoading(false);
            }
        }
        loadUserData();
    }, [])

    const handleEdit = () => {
        setIsEditing(prev => !prev)
        setIsDisabled(prev => !prev);
        setMessage("");
    };

    const handleSave = async () => {
        setMessage("");

        try {
            await updateUserCredentials(password);

            setMessage("Updates saved!");
            setIsEditing(false);
            setIsDisabled(true);
            setPassword("");
        } catch (error) {
            console.error("Error", error)
            setMessage('Error, data has not been changed');
        }
    }

    if (loading) return <Loader />;

    return (
        <div className="mx-auto max-w-lg">
            <h1 className="page-title mb-6">Edit profile</h1>

            <div className="panel flex flex-col gap-5 p-5 sm:p-8">
                <div>
                    <label htmlFor="email" className="label">Email</label>
                    <input 
                        type="email" 
                        name="email" 
                        id="email" 
                        value={email}
                        disabled
                        className="field" />
                </div>
                <div>
                    <label htmlFor="password" className="label">Password</label>
                    <input 
                        type="password" 
                        name="password" 
                        id="password"
                        autoComplete="new-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder={isEditing ? 'New password' : '••••••••'}
                        disabled={isDisabled} 
                        className="field" />
                </div>
                {message && <p role="status" className="text-sm text-muted">{message}</p>}
                <div className="flex justify-end gap-3">
                    <button onClick={handleEdit} className="btn btn-secondary">
                        {!isEditing && <EditIcon className="size-4" />}
                        {isEditing ? 'Cancel' : 'Edit profile'}
                    </button>
                    {isEditing && <button onClick={handleSave} className="btn btn-primary">Save</button>}
                </div>
            </div>
        </div>
    );
}
