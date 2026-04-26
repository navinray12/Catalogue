import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { itemsApi } from '../../utils/api';

export default function AdminAnalytics() {
  const { data, isLoading } = useQuery({
    queryKey: ['analytics'],
    queryFn: () => itemsApi.getAnalytics().then(r => r.data.data),
    refetchInterval: 30000,
  });

  if (isLoading) return <div className="text-white/30 text-sm pt-8">Loading analytics...</div>;

  const ov = data?.overview || {};

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-3xl text-white font-light">Analytics</h1>
        <span className="text-[11px] text-white/30 tracking-widest uppercase">Auto-refreshes every 30s</span>
      </div>

      {/* Overview cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Active Items', val: ov.activeItems, icon: '✅' },
          { label: 'Total Views', val: (ov.totalViews || 0).toLocaleString(), icon: '👁' },
          { label: 'WA Clicks', val: ov.totalClicks, icon: '💬' },
          { label: 'Conversion', val: `${ov.conversionRate || 0}%`, icon: '🎯' },
        ].map(c => (
          <div key={c.label} className="rounded-lg p-6 border" style={{ background: '#1A1A1A', borderColor: 'rgba(201,152,42,0.1)' }}>
            <div className="text-2xl mb-3">{c.icon}</div>
            <div className="font-serif text-3xl text-white font-light">{c.val}</div>
            <div className="text-[10px] tracking-[2px] uppercase text-white/30 mt-1">{c.label}</div>
          </div>
        ))}
      </div>

      {/* Top by views */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="rounded-lg border overflow-hidden" style={{ background: '#1A1A1A', borderColor: 'rgba(201,152,42,0.1)' }}>
          <div className="px-6 py-4 border-b flex items-center gap-2" style={{ borderColor: 'rgba(201,152,42,0.08)' }}>
            <span>👁</span>
            <h3 className="text-white text-sm font-medium">Top by Views</h3>
          </div>
          <div className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
            {data?.topViewed?.map((item, i) => (
              <div key={item._id} className="px-6 py-4 flex items-center gap-4">
                <span className="text-white/20 text-sm w-4">{i + 1}</span>
                <span className="text-xl">{item.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-white/70 text-sm truncate">{item.title}</div>
                  <div className="text-white/30 text-xs">{item.category}</div>
                </div>
                <div className="text-amber-400 font-serif text-lg">{item.analytics?.views?.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border overflow-hidden" style={{ background: '#1A1A1A', borderColor: 'rgba(201,152,42,0.1)' }}>
          <div className="px-6 py-4 border-b flex items-center gap-2" style={{ borderColor: 'rgba(201,152,42,0.08)' }}>
            <span>💬</span>
            <h3 className="text-white text-sm font-medium">Top by WA Enquiries</h3>
          </div>
          <div className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
            {data?.topClicked?.map((item, i) => (
              <div key={item._id} className="px-6 py-4 flex items-center gap-4">
                <span className="text-white/20 text-sm w-4">{i + 1}</span>
                <span className="text-xl">{item.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-white/70 text-sm truncate">{item.title}</div>
                  <div className="text-white/30 text-xs">{item.category}</div>
                </div>
                <div className="text-green-400 font-serif text-lg">{item.analytics?.whatsappClicks}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Category breakdown */}
      <div className="rounded-lg border overflow-hidden" style={{ background: '#1A1A1A', borderColor: 'rgba(201,152,42,0.1)' }}>
        <div className="px-6 py-4 border-b" style={{ borderColor: 'rgba(201,152,42,0.08)' }}>
          <h3 className="text-white text-sm font-medium">Category Breakdown</h3>
        </div>
        <div className="p-6 space-y-6">
          {data?.categoryStats?.map(cat => {
            const maxViews = Math.max(...(data.categoryStats.map(c => c.totalViews) || [1]));
            const pct = maxViews > 0 ? Math.round((cat.totalViews / maxViews) * 100) : 0;
            const rate = cat.totalViews > 0 ? Math.round((cat.totalClicks / cat.totalViews) * 100) : 0;

            return (
              <div key={cat._id}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white/70 text-sm">{cat._id}</span>
                  <div className="flex gap-4 text-xs text-white/40">
                    <span>👁 {cat.totalViews?.toLocaleString()}</span>
                    <span>💬 {cat.totalClicks}</span>
                    <span className="text-amber-400">{rate}% conv.</span>
                  </div>
                </div>
                <div className="h-2 bg-white/5 rounded overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded transition-all" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
