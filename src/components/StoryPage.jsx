import React from 'react';
import { ArrowLeft } from 'lucide-react';

export function StoryPage({ onBack }) {
  return (
    <div className="min-h-[100dvh] w-full bg-[#541621] text-[#F5E8DC] flex flex-col">
      <header className="sticky top-0 z-20 px-5 py-4 bg-[#541621]/90 backdrop-blur-md border-b border-[#DFCFC2]/15">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#DFCFC2] hover:text-[#F5E8DC] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Invitation
        </button>
      </header>

      <main className="flex-1" />
    </div>
  );
}
