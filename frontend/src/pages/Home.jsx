import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { itemsApi } from '../utils/api';
import ItemCard from '../components/ItemCard';
import { buildWhatsAppUrl, openWhatsApp } from '../utils/whatsapp';

const SectionHeader = ({ tag, title, accent }) => (
  <div className="text-center mb-12">
    <span className="text-xs tracking-[4px] uppercase text-amber-500">✦ {tag}</span>
    <h2 className="font-serif text-4xl md:text-5xl font-light text-stone-800 mt-2">
      {title} <em className="text-rose-800">{accent}</em>
    </h2>
    <div className="w-14 h-0.5 bg-gradient-to-r from-amber-500 to-amber-300 mx-auto mt-4" />
  </div>
);

const CategoryCard = ({ emoji, name, bg, count, filter }) => (
  <Link
    to={`/catalogue?category=${filter}`}
    className="relative h-72 rounded overflow-hidden cursor-pointer group block"
    style={{ background: bg }}
  >
    <div className="absolute inset-0 flex items-center justify-center text-7xl opacity-30">
      {emoji}
    </div>
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent flex flex-col justify-end p-6">
      <div className="text-[10px] text-amber-400 tracking-[3px] uppercase mb-1">{count} items</div>
      <div className="font-serif text-2xl font-light text-white">{name}</div>
      <div className="text-amber-400 mt-2 group-hover:translate-x-1 transition-transform">→</div>
    </div>
  </Link>
);

export default function Home() {
  const { data: featured } = useQuery({ queryKey: ['featured'], queryFn: () => itemsApi.getFeatured().then(r => r.data.data) });
  const { data: trending } = useQuery({ queryKey: ['trending'], queryFn: () => itemsApi.getTrending().then(r => r.data.data) });
  const { data: newArrivals } = useQuery({ queryKey: ['newArrivals'], queryFn: () => itemsApi.getNewArrivals().then(r => r.data.data) });
  const { data: allItems } = useQuery({ queryKey: ['allItems'], queryFn: () => itemsApi.getAll().then(r => r.data.data) });

  const catCount = (cat) => allItems?.filter(i => i.category === cat).length || 0;

  return (
    <div>
      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center text-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1A0A0F 0%, #3D1020 40%, #1A1208 100%)' }}>
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'repeating-linear-gradient(45deg,#C9982A 0,#C9982A 1px,transparent 0,transparent 50%)', backgroundSize: '20px 20px' }} />
        <div className="relative z-10 px-4">
          <p className="text-[11px] tracking-[5px] uppercase text-amber-400/80 mb-6">✦ Premium Wedding Services ✦</p>
          <h1 className="font-serif text-6xl md:text-9xl font-light text-white leading-none mb-3">
            The Art of<br /><em className="text-amber-300">Celebration</em>
          </h1>
          <p className="text-sm text-white/50 tracking-[3px] uppercase my-8">Gifts · Cards · Marriage Halls</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/catalogue" className="bg-amber-500 hover:bg-amber-400 text-stone-900 px-10 py-3.5 text-xs tracking-[2px] uppercase font-medium transition-all rounded">
              Explore Collection
            </Link>
            <button
              onClick={() => openWhatsApp(buildWhatsAppUrl())}
              className="border border-white/40 hover:border-white text-white px-10 py-3.5 text-xs tracking-[2px] uppercase transition-all rounded"
            >
              WhatsApp Us
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <SectionHeader tag="Browse By Category" title="Our" accent="Collections" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <CategoryCard emoji="🎁" name="Wedding Gifts" bg="linear-gradient(135deg,#3D2B1A,#1A0A0F)" count={catCount('Gift')} filter="Gift" />
          <CategoryCard emoji="💌" name="Wedding Cards" bg="linear-gradient(135deg,#1A0A3D,#0F1A3D)" count={catCount('Card')} filter="Card" />
          <CategoryCard emoji="🏛" name="Marriage Halls" bg="linear-gradient(135deg,#1A3D1A,#0A1A0A)" count={catCount('Hall')} filter="Hall" />
        </div>
      </section>

      {/* Featured */}
      {featured?.length > 0 && (
        <section className="py-20 px-6 max-w-6xl mx-auto pt-0">
          <SectionHeader tag="Handpicked for You" title="Featured" accent="Items" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {featured.map((item) => <ItemCard key={item._id} item={item} />)}
          </div>
        </section>
      )}

      {/* Trending */}
      {trending?.length > 0 && (
        <section className="py-20 px-6 text-center" style={{ background: 'linear-gradient(135deg,#1A0A0F,#3D1020)' }}>
          <span className="text-xs tracking-[4px] uppercase text-amber-500">✦ Most Popular</span>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-white mt-2 mb-2">
            Trending <em className="text-amber-300">Right Now</em>
          </h2>
          <div className="w-14 h-0.5 bg-gradient-to-r from-amber-500 to-amber-300 mx-auto mt-4 mb-12" />
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trending.map((item) => <ItemCard key={item._id} item={item} />)}
          </div>
        </section>
      )}

      {/* New Arrivals */}
      {newArrivals?.length > 0 && (
        <section className="py-20 px-6 max-w-6xl mx-auto">
          <SectionHeader tag="Just In" title="New" accent="Arrivals" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {newArrivals.map((item) => <ItemCard key={item._id} item={item} />)}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer style={{ background: '#1A1208' }} className="text-white/50 py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="font-serif text-2xl text-amber-500 mb-4">Sha<em className="text-rose-700">gun</em></div>
            <p className="text-sm leading-relaxed">Curating the finest wedding experiences — gifts, cards, and venues — for your most treasured celebration.</p>
          </div>
          <div>
            <h5 className="text-[11px] tracking-[3px] uppercase text-amber-500 mb-5">Explore</h5>
            <ul className="space-y-3 text-sm">
              {[['All Items', '/catalogue'], ['Wedding Gifts', '/catalogue?category=Gift'], ['Wedding Cards', '/catalogue?category=Card'], ['Marriage Halls', '/catalogue?category=Hall']].map(([label, path]) => (
                <li key={path}><Link to={path} className="hover:text-white transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="text-[11px] tracking-[3px] uppercase text-amber-500 mb-5">Company</h5>
            <ul className="space-y-3 text-sm">
              {[['About Shagun', '/about'], ['Contact Us', '/contact'], ['My Wishlist', '/wishlist']].map(([label, path]) => (
                <li key={path}><Link to={path} className="hover:text-white transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between gap-2 text-xs">
          <span>© 2025 Shagun. All rights reserved.</span>
          <span>Made with ❤ for beautiful weddings</span>
        </div>
      </footer>
    </div>
  );
}
