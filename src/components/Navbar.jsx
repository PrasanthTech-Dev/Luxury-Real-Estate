import React, { useState, useEffect, useRef } from 'react';
import { User, ChevronDown, LogOut } from 'lucide-react';
import logoImg from '../assets/Group 1077.png';

export default function Navbar({ setView, user, setUser }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    }
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Click outside to close profile dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const initials = user && user.name ? user.name.charAt(0).toUpperCase() : 'P';

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 px-6 transition-all duration-300 flex items-center justify-between border-b font-outfit ${
      isScrolled 
        ? 'py-3 bg-meneto-blue-dark/95 backdrop-blur-md border-white/10 shadow-lg text-white' 
        : 'py-5 bg-transparent border-white/5 text-white'
    }`}>
      {/* Left side: Menu toggle */}
      <div className="flex items-center space-x-6">
        <button className="flex items-center space-x-3 text-white hover:text-meneto-gold transition-colors focus:outline-none group">
          {/* Custom 4-dot menu icon from design */}
          <svg className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="5.5" cy="5.5" r="3.5" fill="currentColor" />
            <rect x="11.5" y="2" width="7" height="7" rx="2.5" fill="currentColor" fillOpacity="0.4" />
            <rect x="2" y="11" width="7" height="7" rx="2.5" fill="currentColor" fillOpacity="0.4" />
            <circle cx="15" cy="14.5" r="3.5" fill="currentColor" />
          </svg>
          <span className="text-sm font-sans tracking-wide font-normal hidden sm:inline select-none">Menu</span>
        </button>
      </div>

      {/* Center: Logo */}
      <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center">
        <img
          src={logoImg}
          alt="MENETO Logo"
          className="h-6 md:h-7 w-auto hover:opacity-90 transition-opacity cursor-pointer object-contain"
        />
      </div>

      {/* Right side: Sign In OR Profile Dropdown */}
      <div className="flex items-center space-x-4 text-xs uppercase tracking-[0.15em] font-medium relative">
        {user ? (
          <div className="flex items-center space-x-3.5">
            {/* Profile Dropdown Container */}
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center space-x-2.5 px-3 py-1.5 border border-white/20 rounded-full bg-white/5 hover:bg-white/10 transition-all duration-300 focus:outline-none"
              >
                {/* Profile Circle Avatar with letter 'P' / Initial */}
                <div className="w-6 h-6 rounded-full bg-[#DCE9FA] text-[#1E3A8A] flex items-center justify-center font-bold text-[10px] tracking-normal border border-blue-200">
                  {initials}
                </div>
                {/* Username */}
                <span className="font-sans font-semibold tracking-wide text-xs text-white normal-case">
                  {user.name}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-white/60 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu Overlay */}
              {isOpen && (
                <div className="absolute right-0 mt-2.5 w-56 bg-white border border-slate-100 rounded-2xl shadow-2xl py-2 z-50 text-slate-800 font-sans tracking-normal normal-case animate-in fade-in slide-in-from-top-2 duration-150">
                  {/* User info header */}
                  <div className="px-4 py-3 border-b border-slate-100">
                    <p className="font-bold text-slate-900 text-sm leading-tight">
                      {user.name}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5 font-medium truncate">
                      {user.email}
                    </p>
                  </div>

                  {/* Logout Button */}
                  <div className="pt-1">
                    <button 
                      onClick={() => {
                        setIsOpen(false);
                        setUser(null);
                        setView('login');
                      }} 
                      className="w-full flex items-center space-x-2.5 px-4 py-2.5 text-xs font-semibold text-red-500 hover:bg-red-50 transition-colors uppercase tracking-wider text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <button 
            onClick={() => setView('login')}
            className="flex items-center space-x-1.5 px-4 py-2 border border-white/20 rounded-full hover:border-meneto-gold hover:text-meneto-gold transition-all duration-300"
          >
            <User className="w-3.5 h-3.5" />
            <span>Sign In</span>
          </button>
        )}
      </div>
    </nav>
  );
}
