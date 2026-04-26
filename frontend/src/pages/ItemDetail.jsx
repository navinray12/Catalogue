import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { itemsApi } from '../utils/api';
import { useWishlistStore } from '../utils/store';
import { buildWhatsAppUrl, openWhatsApp } from '../utils/whatsapp';
import ItemCard from '../components/ItemCard';
import WaConfirmModal from '../components/WaConfirmModal';
import toast from 'react-hot-toast';

const TAG_STYLES = { featured: 'bg-amber-500 text-amber-900', trending: 'bg-rose-500 text-white', new: 'bg-emerald-600 text-white' };

export default function ItemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggle, isWishlisted } = useWishlistStore();
  const [showWa, setShowWa] = useState(false);

  const { data: itemRes, isLoading, error } = useQuery({
    queryKey: ['item', id],
    queryFn: () => itemsApi.getOne(id).then(r => r.data.data),
  });

  const { data: similar } = useQuery({
    queryKey: ['similar', id],
    queryFn: () => itemsApi.getSimilar(id).then(r => r.data.data),
    enabled: !!id,
  });

  // Track view once
  useEffect(() => {
    if (id) itemsApi.trackView(id).catch(() => {});
  }, [id]);

  if (isLoading) return (
    <div className="pt-24 px-6 max-w-5xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 animate-pulse">
        <div className="h-96 bg-stone-100 rounded" />
        <div className="space-y-4">
          <div className="h-4 bg-stone-100 rounded w-1/4" />
          <div className="h-10 bg-stone-100 rounded" />
          <div className="h-6 bg-stone-100 rounded w-1/3" />
          <div className="h-24 bg-stone-100 rounded" />
        </div>
      </div>
    </div>
  );

  if (error || !itemRes) return (
    <div className="pt-32 text-center">
      <div className="text-5xl mb-4">😕</div>
      <h3 className="font-serif text-2xl text-stone-700 mb-2">Item not found</h3>
      <button onClick={() => navigate('/catalogue')} className="text-amber-600 text-sm underline">Back to Catalogue</button>
    </div>
  );

  const item = itemRes;
  const wishlisted = isWishlisted(item._id);
  const tags = [item.tags?.featured && 'featured', item.tags?.trending && 'trending', item.tags?.newArrival && 'new'].filter(Boolean);
  const convRate = item.analytics?.views ? Math.round((item.analytics.whatsappClicks / item.analytics.views) * 100) : 0;

  const handleWishlist = () => {
    const added = toggle(item);
    toast(added ? '❤️ Added to wishlist' : '💔 Removed from wishlist', {
      style: { background: '#1A1208', color: '#FAF3E0', border: '1px solid #C9982A' },
    });
  };

  const handleWaConfirm = () => {
    itemsApi.trackWhatsappClick(item._id).catch(() => {});
    openWhatsApp(buildWhatsAppUrl(item));
    setShowWa(false);
  };

  return (
    <>
      <div className="pt-24 pb-20 px-6 max-w-5xl mx-auto">
        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-amber-600 text-xs tracking-[2px] uppercase mb-10 hover:text-rose-800 transition-colors"
        >
          ← Back
        </button>

        {/* Main grid */}
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Image */}
          <div
            className="rounded-lg h-96 md:h-[460px] flex items-center justify-center text-9xl relative overflow-hidden"
            style={{ background: item.bg || '#2a1a0a' }}
          >
            {item.image?.url ? (
              <img src={item.image.url} alt={item.title} className="w-full h-full object-cover" />
            ) : (
              <span>{item.emoji || '🎁'}</span>
            )}
            {/* Tags */}
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              {tags.map(tag => (
                <span key={tag} className={`text-[10px] font-medium px-2.5 py-1 rounded uppercase tracking-wider ${TAG_STYLES[tag]}`}>
                  {tag === 'new' ? 'New Arrival' : tag.charAt(0).toUpperCase() + tag.slice(1)}
                </span>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="text-[11px] tracking-[3px] uppercase text-amber-500 mb-3">{item.category}</div>
            <h1 className="font-serif text-4xl font-light text-stone-800 leading-tight mb-5">{item.title}</h1>

            <div className="font-serif text-4xl text-rose-800 font-semibold mb-1">{item.displayPrice}</div>
            <p className="text-xs text-stone-400 tracking-widest mb-6">Price may vary based on quantity & customization</p>

            <p className="text-[15px] text-stone-500 leading-relaxed border-l-2 border-amber-400 pl-4 mb-8">{item.description}</p>

            {/* Actions */}
            <div className="flex flex-col gap-3 mb-8">
              <button
                onClick={() => setShowWa(true)}
                className="w-full bg-green-500 hover:bg-green-600 text-white py-4 text-sm tracking-[2px] uppercase rounded transition-all flex items-center justify-center gap-2 font-medium"
              >
                💬 WhatsApp Enquiry
              </button>
              <button
                onClick={handleWishlist}
                className={`w-full border py-3.5 text-xs tracking-[2px] uppercase rounded transition-all ${
                  wishlisted
                    ? 'border-rose-400 text-rose-500 hover:bg-rose-50'
                    : 'border-amber-400 text-amber-600 hover:bg-amber-50'
                }`}
              >
                {wishlisted ? '❤️ Remove from Wishlist' : '🤍 Save to Wishlist'}
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-amber-100">
              <div className="text-center">
                <div className="font-serif text-3xl text-amber-500 font-semibold">{item.analytics?.views?.toLocaleString() || 0}</div>
                <div className="text-[10px] tracking-[2px] uppercase text-stone-400 mt-1">Views</div>
              </div>
              <div className="text-center">
                <div className="font-serif text-3xl text-amber-500 font-semibold">{item.analytics?.whatsappClicks || 0}</div>
                <div className="text-[10px] tracking-[2px] uppercase text-stone-400 mt-1">Enquiries</div>
              </div>
              <div className="text-center">
                <div className="font-serif text-3xl text-amber-500 font-semibold">{convRate}%</div>
                <div className="text-[10px] tracking-[2px] uppercase text-stone-400 mt-1">Interest Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Items */}
        {similar?.length > 0 && (
          <div className="mt-20 pt-16 border-t border-amber-100">
            <div className="mb-8">
              <span className="text-xs tracking-[4px] uppercase text-amber-500">✦ You May Also Like</span>
              <h2 className="font-serif text-3xl font-light text-stone-800 mt-1">Similar <em className="text-rose-800">Items</em></h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {similar.map(s => <ItemCard key={s._id} item={s} />)}
            </div>
          </div>
        )}
      </div>

      {showWa && <WaConfirmModal item={item} onConfirm={handleWaConfirm} onCancel={() => setShowWa(false)} />}
    </>
  );
}
