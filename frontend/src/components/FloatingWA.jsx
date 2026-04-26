import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { buildWhatsAppUrl, openWhatsApp } from '../utils/whatsapp';
import WaConfirmModal from './WaConfirmModal';

export default function FloatingWA() {
  const [show, setShow] = useState(false);
  const location = useLocation();

  // Hide on admin pages
  if (location.pathname.startsWith('/admin')) return null;

  return (
    <>
      <button
        onClick={() => setShow(true)}
        title="WhatsApp Us"
        className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-2xl shadow-lg hover:scale-110 transition-transform hover:bg-green-400"
        style={{ boxShadow: '0 4px 20px rgba(37,211,102,0.4)' }}
      >
        💬
      </button>

      {show && (
        <WaConfirmModal
          item={null}
          onConfirm={() => {
            openWhatsApp(buildWhatsAppUrl());
            setShow(false);
          }}
          onCancel={() => setShow(false)}
        />
      )}
    </>
  );
}
