import React, { useState, useEffect, useRef } from 'react';
import { Search, Globe, Menu, User } from 'lucide-react';

export default function Navbar({ onSearchClick }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const menuRef = useRef(null);

  // Click outside to close user dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[#DDDDDD] transition-shadow duration-200">
      <div className="max-w-[1280px] mx-auto px-6 h-20 flex items-center justify-between">
        {/* Left: Airbnb Logo in Brand Red */}
        <a 
          href="/" 
          className="flex items-center gap-1 text-[#FF385C] focus:outline-none focus:ring-2 focus:ring-[#FF385C] rounded-lg p-1 transition-transform active:scale-95"
          aria-label="Airbnb Home"
        >
          <svg 
            className="w-[102px] h-8 fill-[#FF385C]" 
            viewBox="0 0 102 32" 
            aria-hidden="true"
          >
            <path d="M29.24 22.68c-.13-1.07-.6-2.07-1.4-2.8-.75-.7-1.74-1.09-2.79-1.09-.99 0-1.92.36-2.65.99-.75.66-1.22 1.57-1.35 2.57l-.04.33h8.27zm10.74-8.79c-.77-.73-1.78-1.14-2.87-1.14-1.08 0-2.1.41-2.87 1.14-.76.73-1.18 1.7-1.18 2.73v9.06h-3.41V7.03h3.41v6.94c.94-.96 2.24-1.52 3.65-1.52 1.48 0 2.84.61 3.82 1.68.96 1.05 1.49 2.45 1.49 3.95v7.6h-3.41v-7.27c0-1.03-.42-2-1.18-2.73zm13.91 11.79h-3.41V12.79h3.41v12.89zm-1.71-15.02c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm15.42 15.02h-3.41V19.7c0-1.03-.42-2-1.18-2.73-.77-.73-1.78-1.14-2.87-1.14-1.08 0-2.1.41-2.87 1.14-.76.73-1.18 1.7-1.18 2.73v5.98h-3.41V7.03h3.41v6.94c.94-.96 2.24-1.52 3.65-1.52 1.48 0 2.84.61 3.82 1.68.96 1.05 1.49 2.45 1.49 3.95v7.6zm13.79-11.79c-.77-.73-1.78-1.14-2.87-1.14-1.08 0-2.1.41-2.87 1.14-.76.73-1.18 1.7-1.18 2.73v9.06h-3.41V12.79h3.41v1.18c.94-.96 2.24-1.52 3.65-1.52 1.48 0 2.84.61 3.82 1.68.96 1.05 1.49 2.45 1.49 3.95v7.6h-3.41v-7.27c0-1.03-.42-2-1.18-2.73zM16 1c2.01 0 3.46.96 4.75 3.27l.53 1.03c1.95 3.83 6.11 12.54 7.1 14.84l.15.35c.67 1.59.91 2.48.96 3.1.13 1.64-.42 3.21-1.52 4.37-1.16 1.22-2.74 1.9-4.36 1.9-1.93 0-3.55-.82-4.79-2.4l-.82-1.12-.82 1.12c-1.24 1.58-2.86 2.4-4.79 2.4-1.63 0-3.2-.68-4.36-1.9-1.1-1.16-1.65-2.73-1.52-4.37.05-.62.29-1.51.96-3.1l.15-.35c.99-2.3 5.15-11.01 7.1-14.84l.53-1.03C12.54 1.96 13.99 1 16 1zm0 2c-1.41 0-2.47.67-3.65 2.77l-.5 1c-1.93 3.79-6.07 12.45-7.04 14.72l-.15.36c-.58 1.39-.78 2.12-.82 2.62-.1 1.2.3 2.35 1.11 3.2.85.9 2.01 1.4 3.21 1.4 1.49 0 2.78-.69 3.75-2.01l1.37-1.88 1.37 1.88c.98 1.32 2.27 2.01 3.75 2.01 1.2 0 2.36-.5 3.21-1.4.81-.85 1.21-2 1.11-3.2-.04-.5-.24-1.23-.82-2.62l-.15-.36c-.97-2.27-5.11-10.93-7.04-14.72l-.5-1C18.47 3.67 17.41 3 16 3zm0 13c2.21 0 4 1.79 4 4 0 1.96-1.41 3.58-3.28 3.93l-.22.03-.25.01c-.08 0-.17 0-.25-.01-1.87-.35-3.28-1.97-3.28-3.93 0-2.21 1.79-4 4-4zm0 2c-1.11 0-2 .9-2 2 0 .98.7 1.79 1.64 1.97l.11.01.13.01.12-.01c.93-.18 1.64-.99 1.64-1.97 0-1.1-.89-2-2-2z" />
          </svg>
        </a>

        {/* Center: Search Pill ("Anywhere | Anytime | Add guests") */}
        <nav 
          aria-label="Quick search navigation"
          className="flex items-center border border-[#DDDDDD] rounded-full py-2 px-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer text-sm font-medium bg-white"
          onClick={onSearchClick}
        >
          <button 
            type="button" 
            className="px-3 hover:text-black focus:outline-none text-[#222222] font-semibold transition-colors cursor-pointer"
            aria-label="Search destination"
          >
            Anywhere
          </button>
          <span className="h-4 w-[1px] bg-[#DDDDDD]" aria-hidden="true" />
          <button 
            type="button" 
            className="px-3 hover:text-black focus:outline-none text-[#222222] font-semibold transition-colors cursor-pointer"
            aria-label="Search stay dates"
          >
            Anytime
          </button>
          <span className="h-4 w-[1px] bg-[#DDDDDD]" aria-hidden="true" />
          <button 
            type="button" 
            className="px-3 text-[#717171] hover:text-black focus:outline-none transition-colors cursor-pointer"
            aria-label="Add guests"
          >
            Add guests
          </button>
          <button 
            type="button"
            aria-label="Submit search"
            className="w-8 h-8 rounded-full bg-[#FF385C] text-white flex items-center justify-center ml-2 hover:bg-[#E00B41] transition-all hover:scale-105 active:scale-95 focus:ring-2 focus:ring-[#FF385C] focus:ring-offset-2 cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 stroke-[2.75]" />
          </button>
        </nav>

        {/* Right: "Become a host", Globe, User Menu Pill */}
        <div className="flex items-center gap-1 relative" ref={menuRef}>
          <button 
            type="button"
            className="text-sm font-semibold px-3.5 py-2.5 rounded-full hover:bg-[#F7F7F7] text-[#222222] transition-colors focus:ring-2 focus:ring-[#FF385C] cursor-pointer"
          >
            Become a host
          </button>
          
          <button 
            type="button"
            aria-label="Choose a language and currency"
            className="p-2.5 rounded-full hover:bg-[#F7F7F7] text-[#222222] transition-colors focus:ring-2 focus:ring-[#FF385C] cursor-pointer"
          >
            <Globe className="w-4 h-4" />
          </button>

          <button 
            type="button"
            onClick={() => setShowDropdown(!showDropdown)}
            aria-expanded={showDropdown}
            aria-haspopup="true"
            aria-label="User navigation menu"
            className="flex items-center gap-3 border border-[#DDDDDD] rounded-full py-1.5 px-3 hover:shadow-md transition-all ml-1 focus:ring-2 focus:ring-[#FF385C] focus:ring-offset-1 cursor-pointer bg-white"
          >
            <Menu className="w-4 h-4 text-[#222222]" />
            <div className="w-7 h-7 rounded-full bg-[#717171] text-white flex items-center justify-center overflow-hidden">
              <User className="w-4 h-4" />
            </div>
          </button>

          {/* Interactive Dropdown Menu */}
          {showDropdown && (
            <div className="absolute right-0 top-14 z-40 w-60 bg-white border border-[#DDDDDD] rounded-xl shadow-xl py-2 text-left font-normal animate-in fade-in slide-in-from-top-2 duration-150 text-[#222222]">
              <button 
                type="button" 
                onClick={() => setShowDropdown(false)}
                className="w-full text-left px-4 py-3 text-sm font-semibold hover:bg-[#F7F7F7] cursor-pointer text-[#222222] focus:outline-none focus:bg-[#F7F7F7]"
              >
                Sign up
              </button>
              <button 
                type="button" 
                onClick={() => setShowDropdown(false)}
                className="w-full text-left px-4 py-3 text-sm hover:bg-[#F7F7F7] cursor-pointer text-[#222222] focus:outline-none focus:bg-[#F7F7F7]"
              >
                Log in
              </button>
              <div className="h-[1px] bg-[#DDDDDD] my-1" aria-hidden="true" />
              <button 
                type="button" 
                onClick={() => setShowDropdown(false)}
                className="w-full text-left px-4 py-3 text-sm hover:bg-[#F7F7F7] cursor-pointer text-[#222222] focus:outline-none focus:bg-[#F7F7F7]"
              >
                Airbnb your home
              </button>
              <button 
                type="button" 
                onClick={() => setShowDropdown(false)}
                className="w-full text-left px-4 py-3 text-sm hover:bg-[#F7F7F7] cursor-pointer text-[#222222] focus:outline-none focus:bg-[#F7F7F7]"
              >
                Help Centre
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
