'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaPhone, FaCode } from 'react-icons/fa6';

export default function DeveloperCredit() {
  const phone = "+917717244100";
  const whatsappUrl = `https://wa.me/917717244100?text=${encodeURIComponent(
    "Hi Akshat, I saw your work on Ratan Jewellers website and would like to discuss building a website."
  )}`;

  return (
    <motion.footer 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative z-30 w-full py-6 px-4 mt-8 flex justify-center"
    >
      <div className="w-full max-w-3xl flex flex-col md:flex-row items-center justify-between gap-4 p-4 md:px-6 rounded-2xl bg-white/95 border border-amber-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.06)] text-stone-900">
        
        {/* Left / Top info block */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100/80 border border-amber-300/60 text-[10px] font-bold text-amber-950 uppercase tracking-wider">
            <FaCode className="text-amber-700 text-[11px]" aria-hidden="true" />
            <span>Developer Credit</span>
          </div>
          
          <p className="text-xs md:text-sm font-semibold text-stone-900 mt-0.5">
            Website Designed & Developed by <span className="text-amber-800 font-bold underline decoration-amber-400 underline-offset-2">Akshat</span>
          </p>
          <p className="text-[11px] text-stone-600">
            Want a modern, high-converting website for your business?
          </p>
        </div>

        {/* Right / Bottom Action buttons */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            href={`tel:${phone}`}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 transition-all shadow-xs active:scale-95"
            title="Call Akshat"
          >
            <FaPhone className="text-amber-400 text-xs" />
            <span>Call 7717244100</span>
          </Link>

          <Link
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-all shadow-xs active:scale-95"
            title="WhatsApp Akshat"
          >
            <FaWhatsapp className="text-white text-sm" />
            <span>WhatsApp</span>
          </Link>
        </div>

      </div>
    </motion.footer>
  );
}
