import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/content';

export const WhatsAppFloat: React.FC = () => {
  return (
    <a
      href={`https://api.whatsapp.com/send?phone=${BRAND_INFO.whatsappNumber}&text=Hi%20Aus%20Pure%20Foods%2C%20I%27d%20like%20to%20place%20an%20order.`}
      target="_blank"
      rel="noreferrer"
      aria-label="Order on WhatsApp"
      className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#018340] hover:bg-[#006B34] text-white border border-[#8CD9B0]/60 shadow-xl transition-all hover:-translate-y-0.5 text-xs font-bold"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D8F3E4] opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#D8F3E4]" />
      </span>
      <MessageCircle className="w-4 h-4" />
      <span className="hidden sm:inline">Order on WhatsApp</span>
    </a>
  );
};
