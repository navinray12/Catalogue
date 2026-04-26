import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { itemsApi } from '../../utils/api';
import toast from 'react-hot-toast';

const TAG_COLORS = {
  featured: 'bg-amber-500/15 text-amber-400',
  trending: 'bg-rose-500/15 text-rose-400',
  new: 'bg-emerald-600/15 text-emerald-400',
};

export default function AdminItems() {
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [deleting, setDeleting] = useState(null);

  const { data, isLoading } = useQuery({
    queryKey: ['adminItems', search, catFilter],
    queryFn: () => itemsApi.adminGetAll({ search, category: catFilter }).then(r => r.data.data),
  });

  const deleteMut = useMutation({
    mutationFn: (id) => itemsApi.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['adminItems'] });
      qc.invalidateQueries({ queryKey: ['analytics'] });
      toast.success('Item deleted');
      setDeleting(null);
    },
    onError: () => toast.error('Delete failed'),
  });

  const toggleActiveMut = useMutation({
    mutationFn: ({ id, isActive }) => {
      const fd = new FormData();
      fd.append('isActive', !isActive);
      return itemsApi.update(id, fd);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['adminItems'] }),
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-3xl text-white font-light">Manage Items</h1>
        <Link
          to="/admin/add"
          className="bg-amber-500 hover:bg-amber-400 text-stone-900 px-5 py-2.5 text-xs tracking-[1.5px] uppercase rounded transition-all font-medium"
        >
          + Add Item
        </Link>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-sm">🔍</span>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search items..."
            className="pl-9 pr-4 py-2.5 text-sm bg-white/5 border rounded text-white/70 placeholder-white/20 focus:outline-none focus:border-amber-500 w-64"
            style={{ borderColor: 'rgba(201,152,42,0.2)' }}
          />
        </div>
        <select
          value={catFilter}
          onChange={e => setCatFilter(e.target.value)}
          className="text-sm bg-white/5 border rounded px-3 py-2.5 text-white/60 focus:outline-none"
          style={{ borderColor: 'rgba(201,152,42,0.2)' }}
        >
          <option value="">All Categories</option>
          <option value="Gift">Gift</option>
          <option value="Card">Card</option>
          <option value="Hall">Hall</option>
        </select>
      </div>

      {/* Table */}
      <div className="rounded-lg border overflow-hidden" style={{ background: '#1A1A1A', borderColor: 'rgba(201,152,42,0.1)' }}>
        {isLoading ? (
          <div className="p-12 text-center text-white/30 text-sm">Loading...</div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b" style={{ borderColor: 'rgba(201,152,42,0.08)' }}>
                {['Item', 'Category', 'Price', 'Tags', 'Views', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-5 py-3.5 text-[10px] tracking-[2px] uppercase text-white/30">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data?.map(item => {
                const tags = [
                  item.tags?.featured && 'featured',
                  item.tags?.trending && 'trending',
                  item.tags?.newArrival && 'new',
                ].filter(Boolean);

                return (
                  <tr key={item._id} className="border-b transition-colors hover:bg-white/2" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
                    <td className="px-5 py-4 text-white/70 text-sm max-w-[200px]">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{item.emoji}</span>
                        <span className="truncate">{item.title}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-white/40 text-xs">{item.category}</td>
                    <td className="px-5 py-4 text-amber-400 text-sm">{item.displayPrice}</td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-1">
                        {tags.map(t => (
                          <span key={t} className={`text-[9px] px-2 py-0.5 rounded uppercase tracking-wider ${TAG_COLORS[t]}`}>{t}</span>
                        ))}
                        {tags.length === 0 && <span className="text-white/20 text-xs">—</span>}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-white/50 text-sm">{item.analytics?.views?.toLocaleString() || 0}</td>
                    <td className="px-5 py-4">
                      <button
                        onClick={() => toggleActiveMut.mutate({ id: item._id, isActive: item.isActive })}
                        className={`text-[10px] px-2.5 py-1 rounded tracking-widest uppercase ${
                          item.isActive ? 'bg-green-500/15 text-green-400' : 'bg-red-500/15 text-red-400'
                        }`}
                      >
                        {item.isActive ? 'Active' : 'Hidden'}
                      </button>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <Link
                          to={`/admin/edit/${item._id}`}
                          className="text-xs px-3 py-1.5 rounded border text-amber-400 border-amber-500/30 hover:bg-amber-500/10 transition-colors"
                        >
                          Edit
                        </Link>
                        {deleting === item._id ? (
                          <div className="flex gap-1">
                            <button onClick={() => deleteMut.mutate(item._id)} className="text-xs px-2 py-1 rounded bg-red-500 text-white">Yes</button>
                            <button onClick={() => setDeleting(null)} className="text-xs px-2 py-1 rounded bg-white/10 text-white/50">No</button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setDeleting(item._id)}
                            className="text-xs px-3 py-1.5 rounded border text-rose-400 border-rose-500/30 hover:bg-rose-500/10 transition-colors"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {data?.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-16 text-white/20 text-sm">No items found</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
