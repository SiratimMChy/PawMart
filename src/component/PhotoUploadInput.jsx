import React, { useRef, useState } from 'react';
import { Paperclip, ImagePlus, X } from 'lucide-react';
import { toast } from 'react-toastify';
import { processAttachedImage } from '../utils/imageUpload';

const PhotoUploadInput = ({
  value = '',
  onChange,
  label = 'Photo',
  required = false,
  maxDimension = 640,
}) => {
  const inputRef = useRef(null);
  const [fileName, setFileName] = useState('');
  const [processing, setProcessing] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please select a valid image file.');
      return;
    }

    try {
      setProcessing(true);
      const resultUrl = await processAttachedImage(file, { maxDimension });
      setFileName(file.name);
      onChange?.(resultUrl);
    } catch {
      toast.error('Could not process the selected photo.');
    } finally {
      setProcessing(false);
    }
  };

  const handleClear = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setFileName('');
    if (inputRef.current) inputRef.current.value = '';
    onChange?.('');
  };

  return (
    <div className="form-control w-full">
      {label && (
        <label className="label">
          <span className="label-text font-semibold flex items-center gap-2">
            <ImagePlus className="w-4 h-4 text-blue-600" />
            {label}
          </span>
        </label>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={processing}
        className="w-full flex items-center justify-between gap-3 px-3.5 py-2 rounded-xl border-2 border-dashed border-base-content/25 hover:border-primary bg-base-200/50 hover:bg-base-200 transition-all text-left cursor-pointer"
      >
        <div className="flex items-center gap-3 min-w-0">
          {value ? (
            <img
              src={value}
              alt="Selected preview"
              className="w-10 h-10 rounded-lg object-cover border border-base-content/10 shrink-0"
            />
          ) : (
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Paperclip className="w-4 h-4" />
            </div>
          )}

          <div className="min-w-0">
            <p className="text-sm font-semibold text-base-content truncate">
              {processing
                ? 'Processing photo...'
                : fileName || (value ? 'Photo attached (click to change)' : 'Click to attach photo')}
            </p>
            <p className="text-xs text-base-content/60">
              PNG, JPG, WEBP supported
            </p>
          </div>
        </div>

        {value && !processing && (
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

      {required && !value && (
        <input
          type="text"
          value={value}
          onChange={() => {}}
          required
          aria-hidden="true"
          tabIndex={-1}
          className="sr-only"
        />
      )}
    </div>
  );
};

export default PhotoUploadInput;
