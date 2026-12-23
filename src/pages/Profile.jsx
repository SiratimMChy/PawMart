import React, { useContext, useState } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { updateProfile } from 'firebase/auth';
import auth from '../firebase/firebase.config';
import axios from 'axios';
import { toast } from 'react-toastify';
import PhotoUploadInput from '../component/PhotoUploadInput';
import UserAvatar from '../component/UserAvatar';

const Profile = () => {
    const { setUser, user } = useContext(AuthContext);
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleOpenform = () => {
        setIsOpen(!isOpen);
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const file = e.target.photoUrl.files[0];

        setLoading(true);
        try {
            let photoURL = user?.photoURL || '';
            if (file) {
                const imgData = new FormData();
                imgData.append('image', file);
                const res = await axios.post(
                    `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`,
                    imgData
                );
                if (!res.data.success) throw new Error('Photo upload failed');
                photoURL = res.data.data.display_url;
            }

            await updateProfile(auth.currentUser, {
                displayName: name,
                photoURL,
            });
            setUser({
                ...user,
                displayName: name,
                photoURL,
                providerData: user?.providerData,
            });
            toast.success('Profile updated!');
            setIsOpen(false);
        } catch (error) {
            console.log(error);
            toast.error('Failed to update profile.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[75vh] px-4 py-10 md:py-16 bg-base-200/40">
            <div className="card w-full max-w-xl md:max-w-lg bg-base-100 rounded-3xl shadow-lg border border-base-content/10 p-6 sm:p-8">
                <div className="flex flex-col items-center mb-6">
                    <div className="avatar">
                        <div className="w-28 rounded-full">
                            <UserAvatar key={user?.photoURL} user={user} textClass="text-3xl" />
                        </div>
                    </div>

                    <p className="text-xl font-semibold mt-3">{user?.displayName}</p>
                    <p className="text-base-content/70">{user?.email}</p>
                </div>

                <button
                    onClick={handleOpenform}
                    className="btn bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-none shadow-none rounded-xl font-semibold w-52 mt-4 mx-auto"
                >
                    {isOpen ? 'Close Form' : 'Edit Profile'}
                </button>

                {isOpen && (
                    <form onSubmit={handleUpdate} className="flex flex-col gap-4 mt-6">
                        <div>
                            <label className="label text-sm font-semibold">Name</label>
                            <input
                                defaultValue={user?.displayName}
                                name="name"
                                type="text"
                                className="input input-bordered rounded-xl w-full"
                                placeholder="Enter Your Name"
                                required
                            />
                        </div>

                        <PhotoUploadInput
                            id="profilePhoto"
                            name="photoUrl"
                            label="Attach Photo"
                            initialPreview={user?.photoURL || ''}
                        />

                        <button
                            disabled={loading}
                            className="btn bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-none shadow-none rounded-xl font-semibold w-52 mt-4 mx-auto disabled:opacity-70"
                            type="submit"
                        >
                            {loading ? <span className="loading loading-spinner loading-sm"></span> : null}
                            <span>{loading ? 'Updating...' : 'Update Profile'}</span>
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Profile;
