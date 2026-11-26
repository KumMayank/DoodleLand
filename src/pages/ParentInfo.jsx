import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, Sparkles, Printer, Palette, Mail } from 'lucide-react';

export default function ParentInfo() {
  return (
    <div className="min-h-screen bg-playful-dots px-4 sm:px-8 py-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <div
          id="about"
          className="bg-white border-4 border-[#34304B] rounded-[36px] p-6 sm:p-10 shadow-[0_10px_0_rgba(52,48,75,0.12)]"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#60C9FF] border-2 border-[#34304B] font-display font-bold text-xs uppercase text-[#34304B] mb-3">
            <ShieldCheck className="w-4 h-4" />
            For Parents &amp; Educators
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#34304B]">
            About DoodleLand &amp; Child Privacy
          </h1>
          <p className="mt-3 text-base sm:text-lg font-bold text-[#4E4869] leading-relaxed">
            DoodleLand is a creative digital art studio designed specifically for children aged 3–12. Every brush, coloring page, step-by-step lesson, and sticker playground runs directly inside your web browser with zero accounts, zero advertisements, and zero external tracking.
          </p>
        </div>

        <div id="parent-info" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#FFF0F7] border-4 border-[#34304B] rounded-[30px] p-6 shadow-[0_8px_0_rgba(52,48,75,0.1)]">
            <div className="w-12 h-12 rounded-2xl bg-[#FF75B5] border-3 border-[#34304B] flex items-center justify-center mb-3">
              <Lock className="w-6 h-6 text-[#34304B]" />
            </div>
            <h2 id="privacy" className="font-display font-bold text-2xl text-[#34304B]">
              100% Local Privacy
            </h2>
            <ul className="mt-3 space-y-2 text-sm font-bold text-[#4E4869]">
              <li>• No child accounts, sign-ups, or passwords required.</li>
              <li>• Never collects names, birth dates, locations, or photos.</li>
              <li>• Drawings are saved strictly on this device using browser IndexedDB.</li>
              <li>• No public galleries, chat rooms, comments, or uploads.</li>
            </ul>
          </div>

          <div className="bg-[#EAFFF6] border-4 border-[#34304B] rounded-[30px] p-6 shadow-[0_8px_0_rgba(52,48,75,0.1)]">
            <div className="w-12 h-12 rounded-2xl bg-[#71E6B5] border-3 border-[#34304B] flex items-center justify-center mb-3">
              <Palette className="w-6 h-6 text-[#34304B]" />
            </div>
            <h2 className="font-display font-bold text-2xl text-[#34304B]">
              Thoughtful Kid-First UX
            </h2>
            <ul className="mt-3 space-y-2 text-sm font-bold text-[#4E4869]">
              <li>• Large touch targets for fingers, mouse, and tablet styluses.</li>
              <li>• Sound effects are muted by default and easily toggled in the header.</li>
              <li>• Reduced motion toggle respects sensitive learners.</li>
              <li>• One-click PNG export &amp; clean fridge-ready printing!</li>
            </ul>
          </div>
        </div>

        <div
          id="contact"
          className="bg-white border-4 border-[#34304B] rounded-[32px] p-6 sm:p-8 shadow-[0_8px_0_rgba(52,48,75,0.12)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div>
            <h2 className="font-display font-bold text-2xl text-[#34304B] flex items-center gap-2">
              <Mail className="w-6 h-6 text-[#8457FF]" />
              Parent Support &amp; Offline Printing
            </h2>
            <p className="mt-1 text-sm font-bold text-[#5A5478]">
              Want to print your child’s drawings or help them export a PNG? Visit My Art Gallery anytime to download or print!
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link
              to="/my-art"
              className="px-5 py-3 rounded-2xl bg-[#FFD84D] border-3 border-[#34304B] font-display font-bold text-sm text-[#34304B] flex items-center gap-2 btn-cartoon"
            >
              <Printer className="w-4 h-4" />
              Open My Art
            </Link>
            <Link
              to="/draw"
              className="px-5 py-3 rounded-2xl bg-[#8457FF] text-white border-3 border-[#34304B] font-display font-bold text-sm flex items-center gap-2 btn-cartoon"
            >
              <Sparkles className="w-4 h-4 text-[#FFD84D]" />
              Drawing Studio
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
