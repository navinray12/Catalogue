import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { itemsApi } from '../utils/api';
import ItemCard from '../components/ItemCard';

const FILTERS = [
  { label: 'All', value: '' },
  { label: 'Gifts', value: 'Gift' },
  { label: 'Cards', value: 'Card' },
  { label: 'Halls', value: 'Hall' },
  { label: 'Featured', value: 'featured' },
  { label: 'Trending', value: 'trending' },
  { label: 'New Arrivals', value: 'new' },
];

const SORTS = [
  { label: 'Default', value: '' },
  { label: 'Most Viewed', value: 'views' },
  { label: 'Most Enquired', value: 'clicks' },
  { label: 'Price: Low → High', value: 'price_asc' },
  { label: 'Price: High → Low', value: 'price_desc' },
  { label: 'Newest First', value: 'newest' },
];

export default function Catalogue() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initCat = searchParams.get('category') || '';
  const [activeFilter, setActiveFilter] = useState(initCat);
  const [sort, setSort] = useState('');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 350);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    if (initCat) setActiveFilter(initCat);
  }, [initCat]);

  const buildParams = () => {
    const params = {};
    if (['Gift', 'Card', 'Hall'].includes(activeFilter)) params.category = activeFilter;
    if (['featured', 'trending', 'new'].includes(activeFilter)) params.tag = activeFilter;
    if (sort) params.sort = sort;
    if (debouncedSearch) params.search = debouncedSearch;
    return params;
  };

  const { data, isLoading } = useQuery({
    queryKey: ['catalogue', activeFilter, sort, debouncedSearch],
    queryFn: () => itemsApi.getAll(buildParams()).then(r => r.data),
  });

  const setFilter = (val) => {
    setActiveFilter(val);
    setSearchParams(val && ['Gift', 'Card', 'Hall'].includes(val) ? { category: val } : {});
  };

  return (
    <div className="pt-24 pb-20 px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="text-xs tracking-[4px] uppercase text-amber-500">✦ Browse All</span>
        <h1 className="font-serif text-5xl font-light text-stone-800 mt-2">
          Our <em className="text-rose-800">Catalogue</em>
        </h1>
        <div className="w-14 h-0.5 bg-gradient-to-r from-amber-500 to-amber-300 mx-auto mt-4" />
      </div>

      {/* Search */}
      <div className="flex justify-center mb-8">
        <div className="relative w-full max-w-md">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400">🔍</span>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search gifts, cards, halls..."
            className="w-full pl-11 pr-4 py-3 border border-amber-200 rounded text-sm focus:outline-none focus:border-amber-400 bg-white text-stone-700 placeholder-stone-300"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600">✕</button>
          )}
        </div>
      </div>

      {/* Filters + Sort */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map(f => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-4 py-1.5 text-xs tracking-[1.5px] uppercase rounded border transition-all ${
                activeFilter === f.value
                  ? 'bg-amber-500 border-amber-500 text-stone-900'
                  : 'border-amber-200 text-stone-500 hover:border-amber-400 hover:text-amber-600'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <select
          value={sort}
          onChange={e => setSort(e.target.value)}
          className="text-xs border border-amber-200 rounded px-3 py-2 text-stone-500 focus:outline-none focus:border-amber-400 bg-white"
        >
          {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>

      {/* Results count */}
      {data && (
        <p className="text-xs text-stone-400 tracking-widest uppercase mb-6">
          {data.total || data.count} items found
        </p>
      )}

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-96 bg-stone-100 rounded animate-pulse" />
          ))}
        </div>
      ) : data?.data?.length === 0 ? (
        <div className="text-center py-24">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="font-serif text-2xl text-stone-700 mb-2">No items found</h3>
          <p className="text-stone-400 text-sm">Try a different filter or search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
          {data?.data?.map(item => <ItemCard key={item._id} item={item} />)}
        </div>
      )}
    </div>
  );
}
