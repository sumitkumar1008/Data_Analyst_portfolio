import { useState } from 'react';
import api from '../../api';

export default function ImageUpload({
  label = 'Image',
  value = '',
  onChange,
  altValue,
  onAltChange,
  accept = 'image/*',
  isFile = false,
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('file', file);
      const { data } = await api.post('/upload', formData);
      onChange(data.url);
    } catch (err) {
      setError(err.response?.data?.error || 'Upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <span className="block text-sm font-medium text-ink">{label}</span>

      <div className="flex flex-wrap items-center gap-2">
        <input
          type="url"
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://..."
          className="min-w-0 flex-1 rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
        />
        <label className="cursor-pointer rounded-lg border border-line bg-white px-3 py-2 text-xs font-medium text-ink hover:border-ink">
          {uploading ? 'Uploading...' : 'Upload'}
          <input type="file" accept={accept} onChange={handleFile} disabled={uploading} className="hidden" />
        </label>
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="rounded-lg border border-line px-2.5 py-2 text-xs text-muted hover:text-red-600"
          >
            Clear
          </button>
        )}
      </div>

      {error && <p className="text-xs text-red-600">{error}</p>}

      {!isFile && value && (
        <img
          src={value}
          alt={altValue || label}
          className="h-28 w-44 rounded-lg border border-line object-cover"
        />
      )}

      {onAltChange && (
        <input
          type="text"
          value={altValue ?? ''}
          onChange={(e) => onAltChange(e.target.value)}
          placeholder="Alt text for accessibility"
          className="w-full rounded-lg border border-line bg-white px-3 py-1.5 text-xs text-ink focus:border-accent focus:outline-none"
        />
      )}
    </div>
  );
}
