import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { itemsApi } from '../../utils/api';
import toast from 'react-hot-toast';

const EMOJIS = {
  Gift: ['🎁', '🧧', '🎀', '💎', '🪔', '🌸', '🎊', '✨', '🏺', '🧿'],
  Card: ['💌', '📜', '🌺', '💐', '🌹', '📋', '🎋', '🏮', '🕌', '🪷'],
  Hall: ['🏛', '🏰', '🌟', '🎭', '🌙', '🎪', '🌿', '🎑', '🏯', '⛩'],
};

const defaultForm = {
  title: '', description: '', category: 'Gift', displayPrice: '',
  actualPrice: '', emoji: '🎁', featured: false, trending: false,
  newArrival: false, order: 0,
};

export default function AdminItemForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const isEdit = !!id;

  const [form, setForm] = useState(defaultForm);
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState('');

  const { data: existingItem } = useQuery({
    queryKey: ['adminItem', id],
    queryFn: () => itemsApi.adminGetAll().then(r => r.data.data.find(i => i._id === id)),
    enabled: isEdit,
  });

  useEffect(() => {
    if (existingItem) {
      setForm({
        title: existingItem.title || '',
        description: existingItem.description || '',
        category: existingItem.category || 'Gift',
        displayPrice: existingItem.displayPrice || '',
        actualPrice: existingItem.actualPrice || '',
        emoji: existingItem.emoji || '🎁',
        featured: existingItem.tags?.featured || false,
        trending: existingItem.tags?.trending || false,
        newArrival: existingItem.tags?.newArrival || false,
        order: existingItem.order || 0,
      });
      if (existingItem.image?.url) setPreview(existingItem.image.url);
    }
  }, [existingItem]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const buildFormData = () => {
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (imageFile) fd.append('image', imageFile);
    return fd;
  };

  const createMut = useMutation({
    mutationFn: () => itemsApi.create(buildFormData()),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['adminItems'] });
      toast.success('Item created!');
      navigate('/admin/items');
    },
    onError: (e) => toast.error(e.response?.data?.message || 'Failed to create item'),
  });

  const updateMut = useMutation({
    mutationFn: () => itemsApi.update(id, buildFormData()),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['adminItems'] });
      toast.success('Item updated!');
      navigate('/admin/items');
    },
    onError: (e) => toast.error(e.response?.data?.message || 'Failed to update item'),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.displayPrice || !form.actualPrice) {
      toast.error('Please fill all required fields');
      return;
    }
    isEdit ? updateMut.mutate() : createMut.mutate();
  };

  const isBusy = createMut.isPending || updateMut.isPending;

  const inputClass = "w-full bg-black/40 border rounded px-4 py-3 text-sm text-white/80 placeholder-white/20 focus:outline-none focus:border-amber-500 transition-colors";
  const borderStyle = { borderColor: 'rgba(201,152,42,0.2)' };
  const labelClass = "block text-[10px] tracking-[2px] uppercase text-white/40 mb-2";

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('/admin/items')} className="text-white/30 hover:text-white/60 text-sm">← Back</button>
        <h1 className="font-serif text-3xl text-white font-light">{isEdit ? 'Edit Item' : 'Add New Item'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="rounded-lg border p-6 space-y-5" style={{ background: '#1A1A1A', ...borderStyle }}>
          <h3 className="text-white/60 text-xs tracking-[2px] uppercase mb-2">Basic Information</h3>

          <div>
            <label className={labelClass}>Title *</label>
            <input type="text" value={form.title} onChange={e => setForm({...form, title: e.target.value})}
              placeholder="Royal Sandalwood Gift Box" className={inputClass} style={borderStyle} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Category *</label>
              <select value={form.category} onChange={e => setForm({...form, category: e.target.value, emoji: EMOJIS[e.target.value][0]})}
                className={inputClass} style={{ ...borderStyle, background: '#111' }}>
                <option value="Gift">Wedding Gift</option>
                <option value="Card">Wedding Card</option>
                <option value="Hall">Marriage Hall</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Emoji Icon</label>
              <div className="flex flex-wrap gap-2 mt-1">
                {(EMOJIS[form.category] || EMOJIS.Gift).map(e => (
                  <button type="button" key={e} onClick={() => setForm({...form, emoji: e})}
                    className={`text-xl p-1.5 rounded border transition-all ${form.emoji === e ? 'border-amber-500 bg-amber-500/10' : 'border-white/10 hover:border-white/30'}`}>
                    {e}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className={labelClass}>Description *</label>
            <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})}
              placeholder="A brief, engaging description of the item..." rows={4}
              className={`${inputClass} resize-none`} style={borderStyle} />
          </div>
        </div>

        {/* Pricing */}
        <div className="rounded-lg border p-6 space-y-5" style={{ background: '#1A1A1A', ...borderStyle }}>
          <h3 className="text-white/60 text-xs tracking-[2px] uppercase mb-2">Pricing</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Display Price * <span className="text-white/20">(shown to users)</span></label>
              <input type="text" value={form.displayPrice} onChange={e => setForm({...form, displayPrice: e.target.value})}
                placeholder="₹499 onwards" className={inputClass} style={borderStyle} />
            </div>
            <div>
              <label className={labelClass}>Actual Price * <span className="text-white/20">(hidden — admin only)</span></label>
              <input type="number" value={form.actualPrice} onChange={e => setForm({...form, actualPrice: e.target.value})}
                placeholder="449" className={inputClass} style={borderStyle} />
            </div>
          </div>
          <div>
            <label className={labelClass}>Display Order</label>
            <input type="number" value={form.order} onChange={e => setForm({...form, order: e.target.value})}
              placeholder="0 = default" className={inputClass} style={borderStyle} />
          </div>
        </div>

        {/* Tags */}
        <div className="rounded-lg border p-6" style={{ background: '#1A1A1A', ...borderStyle }}>
          <h3 className="text-white/60 text-xs tracking-[2px] uppercase mb-5">Section Tags</h3>
          <div className="flex flex-wrap gap-4">
            {[
              { key: 'featured', label: '⭐ Featured', color: 'amber' },
              { key: 'trending', label: '🔥 Trending', color: 'rose' },
              { key: 'newArrival', label: '✨ New Arrival', color: 'emerald' },
            ].map(({ key, label, color }) => (
              <label key={key} className="flex items-center gap-3 cursor-pointer">
                <div
                  onClick={() => setForm({ ...form, [key]: !form[key] })}
                  className={`w-10 h-5 rounded-full relative transition-all cursor-pointer ${
                    form[key] ? (color === 'amber' ? 'bg-amber-500' : color === 'rose' ? 'bg-rose-500' : 'bg-emerald-500') : 'bg-white/10'
                  }`}
                >
                  <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${form[key] ? 'left-5' : 'left-0.5'}`} />
                </div>
                <span className="text-sm text-white/60">{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="rounded-lg border p-6" style={{ background: '#1A1A1A', ...borderStyle }}>
          <h3 className="text-white/60 text-xs tracking-[2px] uppercase mb-5">Product Image</h3>
          <div className="flex gap-6 items-start">
            <div className="w-28 h-28 rounded border flex items-center justify-center text-4xl overflow-hidden"
              style={{ borderColor: 'rgba(201,152,42,0.2)', background: '#111' }}>
              {preview ? <img src={preview} alt="preview" className="w-full h-full object-cover" /> : <span>{form.emoji}</span>}
            </div>
            <div className="flex-1">
              <label className="block text-sm text-white/40 mb-3">Upload image (JPG, PNG — max 5MB)</label>
              <input type="file" accept="image/*" onChange={handleImageChange}
                className="block text-xs text-white/40 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:bg-amber-500/20 file:text-amber-400 hover:file:bg-amber-500/30 cursor-pointer" />
              <p className="text-[11px] text-white/20 mt-2">Leave empty to use emoji icon. Image will be uploaded to Cloudinary.</p>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex gap-3">
          <button type="submit" disabled={isBusy}
            className="flex-1 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-stone-900 py-4 text-sm tracking-[2px] uppercase rounded transition-all font-medium">
            {isBusy ? 'Saving...' : isEdit ? 'Update Item' : 'Create Item'}
          </button>
          <button type="button" onClick={() => navigate('/admin/items')}
            className="px-6 py-4 rounded border text-sm text-white/40 hover:text-white/60 transition-colors"
            style={{ borderColor: 'rgba(201,152,42,0.2)' }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
