import React from 'react';
import { Link } from 'react-router-dom';

const values = [
  { icon: '✨', title: 'Premium Quality', desc: 'Every item is carefully curated for its craftsmanship and elegance.' },
  { icon: '💛', title: 'Personal Touch', desc: 'Customization options for a truly personal celebration experience.' },
  { icon: '🤝', title: 'Trusted Service', desc: 'Over a decade of serving families across their most cherished occasions.' },
  { icon: '🚀', title: 'Swift Delivery', desc: 'Pan-India delivery with careful packaging for every order.' },
  { icon: '🎯', title: 'Expert Guidance', desc: 'Our team helps you choose the perfect products for every budget.' },
  { icon: '🌸', title: 'Endless Variety', desc: 'From traditional to modern — a collection for every taste.' },
];

export default function About() {
  return (
    <div>
      {/* Hero */}
      <div
        className="h-[50vh] flex flex-col items-center justify-center text-center px-4"
        style={{ background: 'linear-gradient(135deg,#7B1535,#1A0A0F)' }}
      >
        <p className="text-xs tracking-[4px] uppercase text-amber-400/80 mb-4">✦ Our Story</p>
        <h1 className="font-serif text-6xl md:text-8xl font-light text-white">
          About <em className="text-amber-300">Shagun</em>
        </h1>
        <p className="text-white/40 text-xs tracking-[3px] uppercase mt-4">Crafting Memories Since 2010</p>
      </div>

      {/* Story */}
      <section className="py-20 px-6 max-w-3xl mx-auto text-center">
        <p className="text-[17px] leading-[1.9] text-stone-500 mb-6">
          <strong className="text-stone-800 font-medium">Shagun</strong> is born from a deep love for the beautiful rituals and celebrations that mark life's most precious moments. We curate the finest wedding gifts, invitation cards, and marriage hall references to make your special day truly unforgettable.
        </p>
        <p className="text-[17px] leading-[1.9] text-stone-500 mb-6">
          Our mission is simple — to bring elegance, tradition, and modernity together in perfect harmony. Every item in our catalogue is carefully selected for its craftsmanship, quality, and the joy it brings to both giver and receiver.
        </p>
        <p className="text-[17px] leading-[1.9] text-stone-500">
          We believe a wedding is not just an event — it is a story. And every story deserves the finest details.
        </p>
        <div className="w-14 h-0.5 bg-gradient-to-r from-amber-500 to-amber-300 mx-auto mt-10" />
      </section>

      {/* Values */}
      <section className="py-16 px-6 max-w-5xl mx-auto pt-0">
        <div className="text-center mb-12">
          <span className="text-xs tracking-[4px] uppercase text-amber-500">✦ Why Choose Us</span>
          <h2 className="font-serif text-4xl font-light text-stone-800 mt-2">Our <em className="text-rose-800">Values</em></h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <div key={i} className="text-center p-8 rounded border border-amber-100 hover:border-amber-300 transition-colors">
              <div className="text-4xl mb-4">{v.icon}</div>
              <h4 className="font-serif text-xl font-semibold text-stone-800 mb-3">{v.title}</h4>
              <p className="text-sm text-stone-500 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 px-6 text-center"
        style={{ background: 'linear-gradient(135deg,#1A0A0F,#3D1020)' }}
      >
        <p className="text-xs tracking-[4px] uppercase text-amber-400/80 mb-4">✦ Ready to Begin?</p>
        <h2 className="font-serif text-4xl text-white font-light mb-6">
          Let's Plan Your <em className="text-amber-300">Perfect Wedding</em>
        </h2>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            to="/catalogue"
            className="bg-amber-500 hover:bg-amber-400 text-stone-900 px-10 py-3.5 text-xs tracking-[2px] uppercase rounded transition-all font-medium"
          >
            View Catalogue
          </Link>
          <Link
            to="/contact"
            className="border border-white/30 hover:border-white text-white px-10 py-3.5 text-xs tracking-[2px] uppercase rounded transition-all"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
