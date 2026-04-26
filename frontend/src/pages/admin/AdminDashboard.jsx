import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { itemsApi } from '../../utils/api';

const MetricCard = ({ label, value, sub, icon }) => (
  <div className="rounded-lg p-6 border" style={{ background: '#1A1A1A', borderColor: 'rgba(201,152,42,0.1)' }}>
    <div className="flex items-start justify-between">
      <div>
        <div className="text-[10px] tracking-[2px] uppercase text-white/40 mb-2">{label}</div>
        <div className="font-serif text-4xl text-white font-light">{value}</div>
        {sub && <div className="text-xs text-amber-500 mt-1">{sub}</div>}
      </div>
      <div className="text-2xl opacity-60">{icon}</div>
    </div>
  </div>
);

export default function AdminDashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ['analytics'],
    queryFn: () => itemsApi.getAnalytics().then(r => r.data.data),
    refetchInterval: 30000,
  });

  if (isLoading) return (
    <div>
      <div className="h-8 w-48 bg-white/5 rounded animate-pulse mb-8" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => <div key={i} className="h-32 bg-white/5 rounded animate-pulse" />)}
      </div>
    </div>
  );

  const ov = data?.overview || {};

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-3xl text-white font-light">Dashboard</h1>
        <span className="text-[11px] text-white/30 tracking-widest uppercase">Live Analytics</span>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <MetricCard label="Total Items" value={ov.totalItems || 0} sub="Active catalogue" icon="📦" />
        <MetricCard label="Total Views" value={(ov.totalViews || 0).toLocaleString()} sub="All time" icon="👁" />
        <MetricCard label="WA Enquiries" value={ov.totalClicks || 0} sub="All time clicks" icon="💬" />
        <MetricCard label="Conversion Rate" value={`${ov.conversionRate || 0}%`} sub="Views → Enquiries" icon="📈" />
      </div>

      {/* Tag Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Featured', val: data?.tagStats?.featured || 0, color: 'text-amber-400' },
          { label: 'Trending', val: data?.tagStats?.trending || 0, color: 'text-rose-400' },
          { label: 'New Arrivals', val: data?.tagStats?.newArrivals || 0, color: 'text-emerald-400' },
        ].map(t => (
          <div key={t.label} className="rounded-lg p-5 border text-center" style={{ background: '#1A1A1A', borderColor: 'rgba(201,152,42,0.1)' }}>
            <div className={`font-serif text-3xl font-light ${t.color}`}>{t.val}</div>
            <div className="text-[10px] tracking-[2px] uppercase text-white/40 mt-1">{t.label}</div>
          </div>
        ))}
      </div>

      {/* Top Viewed */}
      <div className="rounded-lg border overflow-hidden mb-6" style={{ background: '#1A1A1A', borderColor: 'rgba(201,152,42,0.1)' }}>
        <div className="px-6 py-4 border-b" style={{ borderColor: 'rgba(201,152,42,0.08)' }}>
          <h3 className="text-white text-sm font-medium">Top Performing Items</h3>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
              {['Item', 'Category', 'Views', 'Enquiries', 'Conversion'].map(h => (
                <th key={h} className="text-left px-6 py-3 text-[10px] tracking-[2px] uppercase text-white/30">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data?.topViewed?.map((item, i) => {
              const rate = item.analytics?.views ? Math.round((item.analytics.whatsappClicks / item.analytics.views) * 100) : 0;
              return (
                <tr key={item._id} className="border-b hover:bg-white/2 transition-colors" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
                  <td className="px-6 py-4 text-white/70 text-sm">{item.emoji} {item.title}</td>
                  <td className="px-6 py-4 text-white/40 text-xs">{item.category}</td>
                  <td className="px-6 py-4 text-amber-400 text-sm">{item.analytics?.views?.toLocaleString()}</td>
                  <td className="px-6 py-4 text-green-400 text-sm">{item.analytics?.whatsappClicks}</td>
                  <td className="px-6 py-4">
                    <div className="text-white/60 text-xs mb-1">{rate}%</div>
                    <div className="h-1 bg-white/10 rounded overflow-hidden w-24">
                      <div className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded" style={{ width: `${Math.min(100, rate)}%` }} />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Category Stats */}
      <div className="rounded-lg border overflow-hidden" style={{ background: '#1A1A1A', borderColor: 'rgba(201,152,42,0.1)' }}>
        <div className="px-6 py-4 border-b" style={{ borderColor: 'rgba(201,152,42,0.08)' }}>
          <h3 className="text-white text-sm font-medium">Category Performance</h3>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
              {['Category', 'Items', 'Total Views', 'Enquiries', 'Conversion'].map(h => (
                <th key={h} className="text-left px-6 py-3 text-[10px] tracking-[2px] uppercase text-white/30">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data?.categoryStats?.map(cat => {
              const rate = cat.totalViews ? Math.round((cat.totalClicks / cat.totalViews) * 100) : 0;
              return (
                <tr key={cat._id} className="border-b" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
                  <td className="px-6 py-4">
                    <span className="text-xs px-2.5 py-1 rounded text-amber-400" style={{ background: 'rgba(201,152,42,0.1)' }}>{cat._id}</span>
                  </td>
                  <td className="px-6 py-4 text-white/60 text-sm">{cat.count}</td>
                  <td className="px-6 py-4 text-white/60 text-sm">{cat.totalViews?.toLocaleString()}</td>
                  <td className="px-6 py-4 text-green-400 text-sm">{cat.totalClicks}</td>
                  <td className="px-6 py-4 text-white/40 text-sm">{rate}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
