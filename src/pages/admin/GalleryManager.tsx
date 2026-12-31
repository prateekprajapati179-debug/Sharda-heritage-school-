import React, { useState } from 'react';
import { Plus, Trash2, Upload } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { CURATED_ASSET_OPTIONS } from '../../data/assets';
import { GalleryCategory } from '../../types/school';
import { SafeImage } from '../../components/SafeImage';

const CATEGORIES: GalleryCategory[] = [
  'Campus',
  'Classrooms',
  'Annual Functions',
  'Sports',
  'Cultural',
  'Educational',
  'Celebrations',
];

export const GalleryManager: React.FC = () => {
  const { gallery, addGalleryItem, deleteGalleryItem } = useSchool();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GalleryCategory>('Campus');
  const [caption, setCaption] = useState('');
  const [imageUrl, setImageUrl] = useState<string>(CURATED_ASSET_OPTIONS[0].url);
  const [filter, setFilter] = useState<'All' | GalleryCategory>('All');
  const [uploadNotice, setUploadNotice] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setUploadNotice('For browser demo storage, please select an image smaller than 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
        setUploadNotice(`Loaded "${file.name}" for demo preview.`);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addGalleryItem({
      title: title.trim(),
      category,
      date: new Date().toISOString().slice(0, 10),
      caption: caption.trim() || `${category} showcase image added in demo mode.`,
      imageUrl,
      aspect: 'landscape',
    });
    setTitle('');
    setCaption('');
    setUploadNotice('Photo added to Gallery.');
    setTimeout(() => setUploadNotice(''), 2500);
  };

  const shown = filter === 'All' ? gallery : gallery.filter((g) => g.category === filter);

  return (
    <div className="space-y-8">
      {/* Add Form */}
      <form
        onSubmit={handleAdd}
        className="border border-[#E4DFD4] bg-white p-6"
      >
        <h2 className="font-serif text-lg font-semibold text-[#0B1F3A]">
          Add Image to Gallery
        </h2>
        <p className="mt-0.5 text-xs text-[#64748B]">
          Upload a local image file from your device or pick one of the curated campus assets.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Photo Title *</label>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Morning Assembly Courtyard"
                  className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as GalleryCategory)}
                  className="mt-1 w-full border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0B1F3A]">Caption</label>
              <input
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Brief descriptive caption for the lightbox viewer..."
                className="mt-1 w-full border border-[#CBD5E1] px-3 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Choose Demo Asset</label>
                <select
                  value={CURATED_ASSET_OPTIONS.some((o) => o.url === imageUrl) ? imageUrl : ''}
                  onChange={(e) => e.target.value && setImageUrl(e.target.value)}
                  className="mt-1 w-full border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
                >
                  <option value="">Custom uploaded file</option>
                  {CURATED_ASSET_OPTIONS.map((o) => (
                    <option key={o.url} value={o.url}>{o.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A]">Or Upload Image File</label>
                <label className="mt-1 flex cursor-pointer items-center justify-center gap-2 border border-dashed border-[#0B1F3A]/40 bg-[#FAF9F6] px-3 py-2 text-xs font-medium text-[#0B1F3A] hover:bg-[#F3F0E9]">
                  <Upload className="h-3.5 w-3.5" />
                  <span>Select JPG / PNG</span>
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </label>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#0B1F3A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1A3B66]"
              >
                <Plus className="h-4 w-4" />
                <span>Add to Gallery</span>
              </button>
              {uploadNotice && (
                <span className="text-xs text-[#8C6B21]">{uploadNotice}</span>
              )}
            </div>
          </div>

          <div className="lg:col-span-4">
            <p className="mb-1.5 text-xs font-semibold text-[#526071]">Preview</p>
            <SafeImage
              src={imageUrl}
              alt="Preview"
              className="aspect-[4/3] w-full border border-[#E4DFD4] object-cover"
            />
          </div>
        </div>
      </form>

      {/* Filter & Grid */}
      <div className="space-y-4">
        <div className="flex flex-wrap gap-1 border border-[#E4DFD4] bg-white p-1">
          {(['All', ...CATEGORIES] as ('All' | GalleryCategory)[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                filter === cat
                  ? 'bg-[#0B1F3A] text-white'
                  : 'text-[#42526B] hover:bg-[#FAF9F6]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((item) => (
            <div key={item.id} className="border border-[#E4DFD4] bg-white">
              <SafeImage
                src={item.imageUrl}
                alt={item.title}
                fallbackTitle={item.title}
                fallbackSubtitle={item.category}
                className="aspect-[4/3] w-full border-b border-[#E4DFD4] object-cover"
              />
              <div className="flex items-start justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="text-xs text-[#8C6B21]">{item.category}</p>
                  <p className="truncate font-serif text-base font-medium text-[#0B1F3A]">
                    {item.title}
                  </p>
                </div>
                <button
                  onClick={() => deleteGalleryItem(item.id)}
                  className="p-1.5 text-[#64748B] hover:text-[#B91C1C]"
                  aria-label={`Remove ${item.title}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
