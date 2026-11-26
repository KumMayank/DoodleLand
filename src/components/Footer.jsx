import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-16 bg-[#34304B] text-white rounded-t-[40px] border-t-4 border-[#34304B] pt-12 pb-8 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <Link to="/" className="inline-flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#8457FF] border-2 border-white flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-[#FFD84D]" />
            </div>
            <span className="font-display font-bold text-2xl">
              Doodle<span className="text-[#FF75B5]">Land</span>
            </span>
          </Link>
          <p className="mt-3 text-sm text-[#D8D3EE] leading-relaxed font-semibold">
            Imagine It. Draw It. Color It. Make It Magical! A safe, creative art playground built for kids aged 3–12.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#453F63] text-xs font-bold text-[#71E6B5]">
            <ShieldCheck className="w-4 h-4" />
            100% Ad-Free &amp; Kid-Safe
          </div>
        </div>

        {/* Creative Activities */}
        <div>
          <h3 className="font-display font-bold text-lg text-[#FFD84D] mb-3">Creative Activities</h3>
          <ul className="space-y-2 text-sm font-semibold text-[#E5E1F5]">
            <li><Link to="/draw" className="hover:text-[#FFD84D] transition-colors">🎨 Free Drawing Studio</Link></li>
            <li><Link to="/coloring" className="hover:text-[#FFD84D] transition-colors">🖍️ Digital Coloring Book</Link></li>
            <li><Link to="/magic-paint" className="hover:text-[#FFD84D] transition-colors">✨ Magic Sparkle Painting</Link></li>
            <li><Link to="/learn" className="hover:text-[#FFD84D] transition-colors">✏️ Learn to Draw Academy</Link></li>
            <li><Link to="/stickers" className="hover:text-[#FFD84D] transition-colors">🌟 Sticker World</Link></li>
            <li><Link to="/challenges" className="hover:text-[#FFD84D] transition-colors">🏆 Drawing Challenges</Link></li>
          </ul>
        </div>

        {/* About & Parent Info */}
        <div>
          <h3 className="font-display font-bold text-lg text-[#60C9FF] mb-3">About &amp; Parents</h3>
          <ul className="space-y-2 text-sm font-semibold text-[#E5E1F5]">
            <li><Link to="/parents#about" className="hover:text-[#60C9FF] transition-colors">About DoodleLand</Link></li>
            <li><Link to="/parents#parent-info" className="hover:text-[#60C9FF] transition-colors">Parent Information</Link></li>
            <li><Link to="/parents#privacy" className="hover:text-[#60C9FF] transition-colors">Child Privacy Promise</Link></li>
            <li><Link to="/my-art" className="hover:text-[#60C9FF] transition-colors">My Art Gallery</Link></li>
          </ul>
        </div>

        {/* Contact & Safety */}
        <div>
          <h3 className="font-display font-bold text-lg text-[#FF75B5] mb-3">Contact &amp; Privacy</h3>
          <p className="text-sm text-[#D8D3EE] font-semibold leading-relaxed">
            Every drawing stays privately on your device inside your browser’s local storage. No accounts, no uploads, and no ads.
          </p>
          <p className="mt-3 text-sm text-[#FFD84D] font-bold">
            Questions? Visit our <Link to="/parents#contact" className="underline hover:text-white">Parent &amp; Contact Guide</Link>.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#C7C1E0] font-semibold">
        <p>© {new Date().getFullYear()} Mayank Kumar – The Magical Art Playground.</p>
        <p className="inline-flex items-center gap-1.5">
          Made with <Heart className="w-3.5 h-3.5 text-[#FF75B5] fill-[#FF75B5]" /> for young artists everywhere
        </p>
      </div>
    </footer>
  );
}
