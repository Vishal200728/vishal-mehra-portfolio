import React from 'react';
import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS } from './Navigation';

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-[#C7E6F5] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-[#1579E6] to-[#00B3A6] text-[11px] font-bold text-white">
                VM
              </span>
              <span className="text-sm font-bold text-[#0A1F44]">Vishal.dev</span>
            </div>
            <p className="mt-1.5 text-xs text-[#334E68]">
              © 2026 Vishal Mehra — Built with React & Tailwind CSS.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="text-xs font-medium text-[#0D3E7C] hover:text-[#1579E6]"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onNavigate('top')}
              className="inline-flex items-center gap-1 rounded-lg border border-[#C7E6F5] bg-[#F4FAFF] px-3 py-1.5 text-xs font-semibold text-[#0D3E7C] hover:border-[#00B3A6] hover:bg-[#E6F9F7]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Back to Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}