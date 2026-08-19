import React from 'react';

export default function ContactAndFooter() {
  return (
    <footer className="w-full flex flex-col">
      {/* Contact CTA Bar (Gold background) */}
      <div className="bg-meneto-gold py-12 px-8 md:px-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="text-white font-serif-lux text-3xl md:text-4xl font-normal tracking-wide text-center md:text-left">
            Do you have Questions ?
          </h2>
          <button className="bg-white hover:bg-meneto-blue-dark text-slate-700 hover:text-white font-outfit text-sm font-medium px-8 py-4 rounded-2xl transition-all duration-300 shadow-md hover:scale-105 active:scale-95">
            Connect Us Today
          </button>
        </div>
      </div>

      {/* Main Footer (Dark Navy background) */}
      <div className="bg-meneto-blue-dark text-slate-400 py-16 px-8 md:px-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
          
          {/* Links Column 1: About */}
          <div>
            <h4 className="text-white font-outfit uppercase tracking-widest text-xs font-bold mb-6">
              About
            </h4>
            <ul className="space-y-4 text-xs font-light text-slate-400">
              <li><a href="#" className="hover:text-meneto-gold transition-colors">About</a></li>
              <li><a href="#" className="hover:text-meneto-gold transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-meneto-gold transition-colors">Works</a></li>
              <li><a href="#" className="hover:text-meneto-gold transition-colors">Career</a></li>
            </ul>
          </div>

          {/* Links Column 2: Company */}
          <div>
            <h4 className="text-white font-outfit uppercase tracking-widest text-xs font-bold mb-6">
              Company
            </h4>
            <ul className="space-y-4 text-xs font-light text-slate-400">
              <li><a href="#" className="hover:text-meneto-gold transition-colors">Customer Support</a></li>
              <li><a href="#" className="hover:text-meneto-gold transition-colors">Delivery Details</a></li>
              <li><a href="#" className="hover:text-meneto-gold transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-meneto-gold transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Links Column 3: Types */}
          <div>
            <h4 className="text-white font-outfit uppercase tracking-widest text-xs font-bold mb-6">
              Types
            </h4>
            <ul className="space-y-4 text-xs font-light text-slate-400">
              <li><a href="#" className="hover:text-meneto-gold transition-colors">Apartment</a></li>
              <li><a href="#" className="hover:text-meneto-gold transition-colors">Villa & Condo</a></li>
              <li><a href="#" className="hover:text-meneto-gold transition-colors">Family House</a></li>
              <li><a href="#" className="hover:text-meneto-gold transition-colors">House & Villa</a></li>
            </ul>
          </div>

          {/* Links Column 4: Links */}
          <div>
            <h4 className="text-white font-outfit uppercase tracking-widest text-xs font-bold mb-6">
              Links
            </h4>
            <ul className="space-y-4 text-xs font-light text-slate-400">
              <li><a href="#" className="hover:text-meneto-gold transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-meneto-gold transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-meneto-gold transition-colors">Submission</a></li>
              <li><a href="#" className="hover:text-meneto-gold transition-colors">Pricing</a></li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom (Copyright) */}
        <div className="max-w-7xl mx-auto border-t border-white/5 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 font-light gap-4">
          <p>© Copyright 2022, All Rights Reserved</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-meneto-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-meneto-gold transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
