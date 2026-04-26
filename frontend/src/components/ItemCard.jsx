import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWishlistStore } from '../utils/store';
import { itemsApi } from '../utils/api';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import toast from 'react-hot-toast';
import WaConfirmModal from './WaConfirmModal';

const TAG_STYLES = {
  featured: 'bg-amber-500 text-amber-900',
  trending: 'bg-rose-500 text-white',
  new: 'bg-emerald-600 text-white',
};

export default function ItemCard({ item }) {
  const navigate = useNavigate();
  const { toggle, isWishlisted } = useWishlistStore();
  const [showWaModal, setShowWaModal] = useState(false);
  const wishlisted = isWishlisted(item._id);

  const tags = [
    item.tags?.featured && 'featured',
    item.tags?.trending && 'trending',
    item.tags?.newArrival && 'new',
  ].filter(Boolean);

  const handleView = () => {
    itemsApi.trackView(item._id).catch(() => {});
    navigate(`/item/${item._id}`);
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    const added = toggle(item);
    toast(added ? '❤️ Added to wishlist' : '💔 Removed from wishlist', {
      style: { background: '#1A1208', color: '#FAF3E0', border: '1px solid #C9982A' },
    });
  };

  const handleWaClick = (e) => {
    e.stopPropagation();
    setShowWaModal(true);
  };

  const confirmWa = () => {
    itemsApi.trackWhatsappClick(item._id).catch(() => {});
    window.open(buildWhatsAppUrl(item), '_blank', 'noopener,noreferrer');
    setShowWaModal(false);
  };

  return (
    <>
      <div
        onClick={handleView}
        className="group bg-white rounded border border-amber-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden"
      >
        {/* Image */}
        <div
          className="h-52 flex items-center justify-center text-7xl relative"
          style={{ background: item.bg || '#2a1a0a' }}
        >
          {item.image?.url ? (
            <img
              src={item.image.url}
              alt={item.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <span>{item.emoji || '🎁'}</span>
          )}

          {/* Tags */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1">
            {tags.map((tag) => (
              <span
                key={tag}
                className={`text-[10px] font-medium px-2 py-0.5 rounded uppercase tracking-wider ${TAG_STYLES[tag]}`}
              >
                {tag === 'new' ? 'New' : tag.charAt(0).toUpperCase() + tag.slice(1)}
              </span>
            ))}
          </div>

          {/* Wishlist */}
          <button
            onClick={handleWishlist}
            className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform text-base"
          >
            {wishlisted ? '❤️' : '🤍'}
          </button>
        </div>

        {/* Body */}
        <div className="p-5">
          <div className="text-[10px] font-medium tracking-[2px] uppercase text-amber-600 mb-1">
            {item.category}
          </div>
          <h3 className="font-serif text-lg font-semibold text-stone-800 mb-2 leading-tight line-clamp-1">
            {item.title}
          </h3>
          <p className="text-sm text-stone-500 leading-relaxed mb-4 line-clamp-2">
            {item.description}
          </p>
          <div className="font-serif text-xl text-rose-800 font-semibold mb-4">
            {item.displayPrice}
            <span className="text-sm font-sans font-normal text-stone-400 ml-1">/ starting</span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={(e) => { e.stopPropagation(); handleView(); }}
              className="flex-1 border border-amber-500 text-amber-600 text-[11px] tracking-widest uppercase py-2.5 rounded transition-all hover:bg-amber-500 hover:text-white"
            >
              View Details
            </button>
            <button
              onClick={handleWaClick}
              className="flex-1 bg-green-500 text-white text-[11px] tracking-widest uppercase py-2.5 rounded transition-all hover:bg-green-600 flex items-center justify-center gap-1.5"
            >
              💬 Enquire
            </button>
          </div>
        </div>
      </div>

      {showWaModal && (
        <WaConfirmModal
          item={item}
          onConfirm={confirmWa}
          onCancel={() => setShowWaModal(false)}
        />
      )}
    </>
  );
}
