import React, { useContext, useState } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { updateProfile } from 'firebase/auth';
import auth from '../firebase/firebase.config';
import { toast } from 'react-toastify';
import PhotoUploadInput from '../component/PhotoUploadInput';


const Profile = () => {
    const { setUser, user } = useContext(AuthContext);
    const [isOpen, setIsOpen] = useState(false);
    const [photoUrl, setPhotoUrl] = useState(user?.photoURL || '');

    const handleOpenform = () => {
        setPhotoUrl(user?.photoURL || '');
        setIsOpen(!isOpen);
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const nextPhoto = photoUrl || '';
        const avatarKey = user?.uid ? `pawmart_avatar_${user.uid}` : null;

        const profilePayload =
            nextPhoto && nextPhoto.length <= 1800
                ? { displayName: name, photoURL: nextPhoto }
                : { displayName: name };

        updateProfile(auth.currentUser, profilePayload)
            .then(() => {
                if (avatarKey) {
                    if (nextPhoto && nextPhoto.length > 1800) {
                        localStorage.setItem(avatarKey, nextPhoto);
                    } else {
                        localStorage.removeItem(avatarKey);
                    }
                }
                setUser({ ...user, displayName: name, photoURL: nextPhoto });
                toast.success('Profile updated!');
                setIsOpen(false);
            })
            .catch((error) => {
                console.log(error);
                toast.error('Failed to update profile.');
            });
    }



    return (
        <div className="flex justify-center items-center min-h-screen px-4 py-10 md:py-20">
             <div className="card w-full max-w-xl md:max-w-lg bg-base-100 shadow-xl p-4 sm:p-6 md:p-8">
                <div className="flex flex-col items-center mb-6">
                    <div className="avatar">
                        <div className="w-28 rounded-full">
                            {user?.photoURL ? (
                                <img src={user.photoURL} alt="User" />
                            ) : (
                                <div className="w-full h-full bg-linear-to-r from-blue-600 to-cyan-600 text-white flex items-center justify-center font-bold text-3xl">
                                    {(user?.displayName || user?.email || 'U').charAt(0).toUpperCase()}
                                </div>
                            )}
                        </div>
                    </div>

                    <p className="text-xl font-semibold mt-3">{user?.displayName}</p>
                    <p className="text-base-content/70">{user?.email}</p>
                </div>

                <button onClick={handleOpenform} className="btn bg-linear-to-r from-blue-600 to-cyan-600 text-white font-semibold w-50 mt-6 mx-auto">
                    Edit Profile
                </button>



                {
                    isOpen && (
                        <form onSubmit={handleUpdate} className="flex flex-col gap-4 mt-6">

                            <div>
                                <label className="label text-sm font-semibold">Name</label>
                                <input
                                    defaultValue={user?.displayName}
                                    name="name"
                                    type="text"
                                    className="input input-bordered w-full"
                                    placeholder="Enter Your Name"
                                />
                            </div>

                            <PhotoUploadInput
                                label="Attach Photo"
                                value={photoUrl}
                                onChange={setPhotoUrl}
                                maxDimension={256}
                            />

                            <button
                                className="btn btn-sm sm:btn-md bg-linear-to-r from-blue-600 to-cyan-600 text-white font-semibold w-50 mt-4 mx-auto"
                                type="submit"
                            >
                                Update
                            </button>
                        </form>
                    )}

            </div>
        </div>
    );
};

export default Profile;
