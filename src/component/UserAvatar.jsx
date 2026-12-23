import React, { useState } from 'react';

const UserAvatar = ({ user, textClass = 'text-sm' }) => {
    const [imgIndex, setImgIndex] = useState(0);

    const googlePhoto = user?.providerData?.find(
        (p) => p.providerId === 'google.com'
    )?.photoURL;

    const sources = [user?.photoURL, googlePhoto].filter(
        (src, i, arr) => Boolean(src) && arr.indexOf(src) === i
    );
    const currentSrc = sources[imgIndex];

    return (
        currentSrc ? (
            <img
                src={currentSrc}
                alt={user?.displayName || "User Avatar"}
                referrerPolicy="no-referrer"
                onError={() => setImgIndex((prev) => prev + 1)}
                className="w-full h-full object-cover"
            />
        ) : (
            <div className={`w-full h-full bg-linear-to-r from-blue-600 to-cyan-600 text-white flex items-center justify-center font-bold ${textClass}`}>
                {(user?.displayName || user?.email || 'U').charAt(0).toUpperCase()}
            </div>
        )
    );
};

export default UserAvatar;
