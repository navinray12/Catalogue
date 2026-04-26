import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlistStore } from '../utils/store';
import ItemCard from '../components/ItemCard';

export default function Wishlist() {
  const { items } = useWishlistStore();

  return (
    <div className="pt-24 pb-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <span className="text-xs tracking-[4px] uppercase text-amber-500">✦ Your Saved Items</span>
        <h1 className="font-serif text-5xl font-light text-stone-800 mt-2">
          Your <em className="text-rose-800">Wishlist</em>
        </h1>
        <div className="w-14 h-0.5 bg-gradient-to-r from-amber-500 to-amber-300 mx-auto mt-4" />
      </div>

      {items.length === 0 ? (
        <div className="text-center py-24">
          <div className="text-7xl mb-6">💝</div>
          <h3 className="font-serif text-3xl text-stone-700 mb-3">Your wishlist is empty</h3>
          <p className="text-stone-400 text-sm mb-8">Save items you love by clicking the ❤ button on any product card.</p>
          <Link
            to="/catalogue"
            className="inline-block bg-amber-500 hover:bg-amber-400 text-stone-900 px-10 py-3.5 text-xs tracking-[2px] uppercase rounded transition-all"
          >
            Browse Catalogue
          </Link>
        </div>
      ) : (
        <>
          <p className="text-xs text-stone-400 tracking-widest uppercase mb-8">{items.length} saved item{items.length !== 1 ? 's' : ''}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
            {items.map(item => <ItemCard key={item._id} item={item} />)}
          </div>
        </>
      )}
    </div>
  );
}
