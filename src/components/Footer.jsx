import React from 'react';
import { Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#F7F7F7] border-t border-[#DDDDDD] mt-16 text-sm text-[#222222]">
      {/* 4 Multi-Column Desktop Footer */}
      <div className="max-w-[1280px] mx-auto px-6 py-12 grid grid-cols-4 gap-8">
        <div>
          <h4 className="font-bold text-xs uppercase tracking-wider mb-4">Support</h4>
          <ul className="space-y-3 text-sm text-[#222222]">
            <li><a href="#" className="hover:underline">Help Centre</a></li>
            <li><a href="#" className="hover:underline">AirCover</a></li>
            <li><a href="#" className="hover:underline">Anti-discrimination</a></li>
            <li><a href="#" className="hover:underline">Disability support</a></li>
            <li><a href="#" className="hover:underline">Cancellation options</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-xs uppercase tracking-wider mb-4">Hosting</h4>
          <ul className="space-y-3 text-sm text-[#222222]">
            <li><a href="#" className="hover:underline">Airbnb your home</a></li>
            <li><a href="#" className="hover:underline">AirCover for Hosts</a></li>
            <li><a href="#" className="hover:underline">Hosting resources</a></li>
            <li><a href="#" className="hover:underline">Community forum</a></li>
            <li><a href="#" className="hover:underline">Hosting responsibly</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-xs uppercase tracking-wider mb-4">Airbnb</h4>
          <ul className="space-y-3 text-sm text-[#222222]">
            <li><a href="#" className="hover:underline">Newsroom</a></li>
            <li><a href="#" className="hover:underline">New features</a></li>
            <li><a href="#" className="hover:underline">Careers</a></li>
            <li><a href="#" className="hover:underline">Investors</a></li>
            <li><a href="#" className="hover:underline">Gift cards</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-xs uppercase tracking-wider mb-4">Legal</h4>
          <ul className="space-y-3 text-sm text-[#222222]">
            <li><a href="#" className="hover:underline">Privacy Policy</a></li>
            <li><a href="#" className="hover:underline">Terms of Service</a></li>
            <li><a href="#" className="hover:underline">Company details</a></li>
            <li><a href="#" className="hover:underline">Sitemap</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar with Copyright & Currency */}
      <div className="border-t border-[#DDDDDD] py-6">
        <div className="max-w-[1280px] mx-auto px-6 flex items-center justify-between flex-wrap gap-4 text-xs text-[#717171]">
          <div className="flex items-center gap-3">
            <span>� 2026 Airbnb, Inc. � Playpower Labs Take-Home Assignment</span>
            <span>�</span>
            <a href="#" className="hover:underline">Privacy</a>
            <span>�</span>
            <a href="#" className="hover:underline">Terms</a>
            <span>�</span>
            <a href="#" className="hover:underline">Sitemap</a>
          </div>

          <div className="flex items-center gap-6 font-semibold text-[#222222]">
            <button type="button" className="flex items-center gap-2 hover:underline">
              <Globe className="w-4 h-4" />
              <span>English (IN)</span>
            </button>
            <button type="button" className="flex items-center gap-1 hover:underline">
              <span>? INR</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
