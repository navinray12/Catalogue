import React from 'react';

export default function WaConfirmModal({ item, onConfirm, onCancel }) {
  const previewMsg = item
    ? `"Hi Shagun, I'm interested in ${item.title} (Category: ${item.category}, Price: ${item.displayPrice}). Please share details."`
    : '"Hi Shagun! I would like to know more about your wedding services."';

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
      onClick={onCancel}
    >
      <div
        className="bg-white rounded-lg max-w-sm w-full p-8 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-5xl mb-3">💬</div>
        <h3 className="font-serif text-2xl font-semibold text-stone-800 mb-2">
          Send WhatsApp Enquiry?
        </h3>
        <p className="text-sm text-stone-500 mb-5">
          A pre-filled message will open in WhatsApp.
        </p>
        <div className="bg-stone-50 border border-amber-200 rounded p-4 text-sm text-stone-600 italic text-left leading-relaxed mb-6">
          {previewMsg}
        </div>
        <div className="flex flex-col gap-3">
          <button
            onClick={onConfirm}
            className="w-full bg-green-500 hover:bg-green-600 text-white py-3 text-sm tracking-widest uppercase rounded transition-all flex items-center justify-center gap-2"
          >
            ✓ Yes, Open WhatsApp
          </button>
          <button
            onClick={onCancel}
            className="w-full border border-stone-300 text-stone-500 py-3 text-sm tracking-widest uppercase rounded hover:border-amber-400 transition-all"
          >
            Not Now
          </button>
        </div>
      </div>
    </div>
  );
}
