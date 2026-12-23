import React, { useEffect, useRef, useState } from 'react';
import { Paperclip, ImagePlus, X } from 'lucide-react';
import { toast } from 'react-toastify';

const PhotoUploadInput = ({
    id = 'photoUrl',
    name = 'photoUrl',
    label = 'Attach Photo',
    initialPreview = '',
    required = false,
}) => {
    const inputRef = useRef(null);
    const [photoPreview, setPhotoPreview] = useState('');
    const [fileName, setFileName] = useState('');

    useEffect(() => {
        return () => {
            if (photoPreview) URL.revokeObjectURL(photoPreview);
        };
    }, [photoPreview]);

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            toast.error('Please select a valid image file.');
            e.target.value = '';
            return;
        }

        setFileName(file.name);
        setPhotoPreview(URL.createObjectURL(file));
    };

    const handleClear = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setFileName('');
        setPhotoPreview('');
        if (inputRef.current) inputRef.current.value = '';
    };

    const previewSrc = photoPreview || initialPreview;

    return (
        <div className="form-control w-full">
            {label && (
                <label htmlFor={id} className="label py-1">
                    <span className="label-text text-sm font-semibold flex items-center gap-2">
                        <ImagePlus className="w-4 h-4 text-primary" />
                        {label}
                    </span>
                </label>
            )}

            <input
                ref={inputRef}
                id={id}
                name={name}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                required={required}
                className="sr-only"
            />

            <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="w-full flex items-center justify-between gap-3 px-3.5 py-2 rounded-xl border-2 border-dashed border-base-content/25 hover:border-primary bg-base-200/50 hover:bg-base-200 transition-all text-left cursor-pointer"
            >
                <div className="flex items-center gap-3 min-w-0">
                    {previewSrc ? (
                        <img
                            src={previewSrc}
                            alt="Selected preview"
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-lg object-cover border border-base-content/10 shrink-0"
                        />
                    ) : (
                        <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                            <Paperclip className="w-4 h-4" />
                        </div>
                    )}

                    <div className="min-w-0">
                        <p className="text-sm font-semibold text-base-content truncate">
                            {fileName || (previewSrc ? 'Photo attached (click to change)' : 'Click to attach photo')}
                        </p>
                        <p className="text-xs text-base-content/60">
                            PNG, JPG, WEBP supported
                        </p>
                    </div>
                </div>

                {fileName && (
                    <span
                        role="button"
                        tabIndex={0}
                        aria-label="Remove attached photo"
                        onClick={handleClear}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') handleClear(e);
                        }}
                        className="btn btn-ghost btn-xs btn-circle text-base-content/60 hover:text-error shrink-0"
                    >
                        <X className="w-4 h-4" />
                    </span>
                )}
            </button>
        </div>
    );
};

export default PhotoUploadInput;
