import React, { useRef, useState } from 'react';

const MAX_FILE_SIZE = 2.5 * 1024 * 1024;

const ImageDropzone = ({ id = 'product-image', value, onChange, error }) => {
  const inputRef = useRef(null);
  const [mode, setMode] = useState('upload');
  const [isDragging, setIsDragging] = useState(false);
  const [localError, setLocalError] = useState('');

  const readFile = (file) => {
    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type)) {
      setLocalError('Please choose a JPG, PNG, WebP, or GIF image.');
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setLocalError('Image must be 2.5 MB or smaller.');
      return;
    }

    setLocalError('');
    const reader = new FileReader();
    reader.onloadend = () => onChange(reader.result);
    reader.readAsDataURL(file);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    readFile(event.dataTransfer.files?.[0]);
  };

  return (
    <div className="space-y-4">
      <div className="inline-flex rounded-full border border-white/10 bg-white/[0.02] p-1">
        {[
          { value: 'upload', label: 'Upload' },
          { value: 'url', label: 'Image URL' },
        ].map((tab) => (
          <button
            key={tab.value}
            type="button"
            onClick={() => setMode(tab.value)}
            aria-pressed={mode === tab.value}
            className={`rounded-full px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] transition-all duration-300 focus-visible:ring-offset-ink-900 ${
              mode === tab.value
                ? 'bg-primary-500/15 text-primary-200'
                : 'text-bone/35 hover:text-bone/70'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {mode === 'upload' ? (
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`relative flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed px-6 py-10 text-center transition-all duration-300 ${
            isDragging
              ? 'border-primary-500 bg-primary-500/10'
              : 'border-white/15 bg-white/[0.02] hover:border-primary-500/40'
          }`}
        >
          <input
            ref={inputRef}
            id={id}
            type="file"
            accept=".jpg,.jpeg,.png,.webp,.gif"
            onChange={(event) => readFile(event.target.files?.[0])}
            className="sr-only"
          />
          <svg
            className="h-8 w-8 text-bone/30"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.3}
              d="M12 16V4m0 0L8 8m4-4l4 4M5 16v3a1 1 0 001 1h12a1 1 0 001-1v-3"
            />
          </svg>
          <div>
            <p className="text-sm text-bone/70">
              Drop an image here, or{' '}
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="rounded text-primary-300 underline decoration-primary-500/40 underline-offset-4 transition-colors hover:text-primary-200 focus-visible:ring-offset-ink-900"
              >
                browse files
              </button>
            </p>
            <p className="mt-1 text-[11px] text-bone/30">JPG, PNG, WebP or GIF · up to 8 MB</p>
          </div>
        </div>
      ) : (
        <div>
          <label htmlFor={`${id}-url`} className="sr-only">
            Image URL
          </label>
          <input
            id={`${id}-url`}
            type="url"
            name="image"
            placeholder="https://example.com/image.jpg"
            value={value?.startsWith('data:') ? '' : value || ''}
            onChange={(event) => {
              setLocalError('');
              onChange(event.target.value);
            }}
            className="admin-textarea"
          />
          <p className="mt-2 text-[11px] text-bone/30">
            Paste a direct link to a hosted photograph.
          </p>
        </div>
      )}

      {value && (
        <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-3">
          <img
            src={value}
            alt="Selected product"
            className="h-14 w-14 rounded-xl object-cover ring-1 ring-white/10"
          />
          <div className="min-w-0 flex-1">
            <p className="text-[10px] uppercase tracking-[0.18em] text-bone/35">
              Selected image
            </p>
            <p className="truncate text-xs text-bone/60">
              {value.startsWith('data:') ? 'Uploaded file' : value}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onChange('')}
            className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-bone/40 transition-colors hover:border-semantic-error/40 hover:text-semantic-error focus-visible:ring-offset-ink-900"
          >
            Remove
          </button>
        </div>
      )}

      {(localError || error) && (
        <p className="text-xs text-semantic-error" role="alert">
          {localError || error}
        </p>
      )}
    </div>
  );
};

export default ImageDropzone;
