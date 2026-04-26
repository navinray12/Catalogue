import React, { useState } from 'react';
import { buildWhatsAppUrl, openWhatsApp } from '../utils/whatsapp';
import toast from 'react-hot-toast';

const contactInfo = [
  { icon: '📍', label: 'Address', value: '123 Wedding Lane, Celebrations Avenue\nNew Delhi – 110001' },
  { icon: '📱', label: 'WhatsApp', value: '+91 98765 43210' },
  { icon: '✉️', label: 'Email', value: 'hello@shagunweddings.com' },
  { icon: '🕐', label: 'Hours', value: 'Mon – Sat: 10am – 7pm\nSunday: 11am – 5pm' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.message) {
      toast.error('Please fill name and message');
      return;
    }
    // Build WA message from form
    const msg = `Hi Shagun! My name is ${form.name}${form.phone ? `, phone: ${form.phone}` : ''}.\n\n${form.message}`;
    const url = `https://wa.me/919876543210?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSent(true);
    toast.success('Opening WhatsApp with your message!');
    setForm({ name: '', phone: '', message: '' });
  };

  return (
    <div>
      {/* Hero */}
      <div
        className="h-[40vh] flex flex-col items-center justify-center text-center px-4"
        style={{ background: 'linear-gradient(135deg,#1A0A3D,#3D1020)' }}
      >
        <p className="text-xs tracking-[4px] uppercase text-amber-400/80 mb-4">✦ Reach Out</p>
        <h1 className="font-serif text-6xl font-light text-white">
          Get in <em className="text-amber-300">Touch</em>
        </h1>
      </div>

      <section className="py-20 px-6 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <h3 className="font-serif text-3xl text-stone-800 mb-3">We'd love to hear from you</h3>
            <p className="text-stone-400 text-sm leading-relaxed mb-10">
              Whether you're planning a wedding or looking for the perfect gift, our team is here to guide you every step of the way.
            </p>
            {contactInfo.map((c, i) => (
              <div key={i} className="flex gap-4 mb-7">
                <div className="text-2xl mt-0.5">{c.icon}</div>
                <div>
                  <div className="text-[11px] font-semibold tracking-[2px] uppercase text-stone-700 mb-1">{c.label}</div>
                  <div className="text-sm text-stone-500 leading-relaxed whitespace-pre-line">{c.value}</div>
                </div>
              </div>
            ))}
            <button
              onClick={() => openWhatsApp(buildWhatsAppUrl())}
              className="mt-4 bg-green-500 hover:bg-green-600 text-white px-8 py-3 text-xs tracking-[2px] uppercase rounded transition-all flex items-center gap-2"
            >
              💬 Chat on WhatsApp
            </button>
          </div>

          {/* Form */}
          <div className="bg-white rounded-lg p-10 shadow-md border border-amber-100">
            <h4 className="font-serif text-2xl text-stone-800 mb-8">Send an Enquiry</h4>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[11px] font-medium tracking-[2px] uppercase text-stone-400 mb-2">Your Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="Priya Sharma"
                  className="w-full border border-amber-200 rounded px-4 py-3 text-sm text-stone-700 placeholder-stone-300 focus:outline-none focus:border-amber-400 bg-stone-50"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium tracking-[2px] uppercase text-stone-400 mb-2">Phone / WhatsApp</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full border border-amber-200 rounded px-4 py-3 text-sm text-stone-700 placeholder-stone-300 focus:outline-none focus:border-amber-400 bg-stone-50"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium tracking-[2px] uppercase text-stone-400 mb-2">Message *</label>
                <textarea
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  placeholder="I'm looking for wedding gifts for 50 guests..."
                  className="w-full border border-amber-200 rounded px-4 py-3 text-sm text-stone-700 placeholder-stone-300 focus:outline-none focus:border-amber-400 bg-stone-50 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-400 text-stone-900 py-3.5 text-xs tracking-[2px] uppercase rounded transition-all font-medium"
              >
                Send via WhatsApp →
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
