import React from 'react';
import heroImg from '../assets/12c98d89d95a455cc1ad649f7c97aad0fea7c440.jpg';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen bg-meneto-blue-dark flex flex-col justify-between pt-24 pb-16 overflow-hidden">
      {/* Background Split Layout */}
      <div className="absolute inset-0 flex flex-col md:flex-row">
        {/* Left Side Dark Panel */}
        <div className="w-full md:w-[25%] bg-meneto-blue-dark border-r border-white/5 flex items-center justify-center p-6 relative">
          {/* Vertical Slider Navigation */}
          <div className="hidden md:flex flex-col items-center space-y-4 absolute left-8 bottom-32">
            <button className="hover:scale-115 transition-transform duration-200 focus:outline-none" aria-label="Previous Slide">
              <svg width="14" height="7" viewBox="0 0 16 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 0L0 8H8V0Z" fill="#5F6C7D" />
                <path d="M8 0L16 8H8V0Z" fill="white" />
              </svg>
            </button>
            <div className="w-[1px] h-12 bg-white/20"></div>
            <span className="text-white font-outfit text-sm tracking-wider select-none font-light">1 / 5</span>
            <div className="w-[1px] h-12 bg-white/20"></div>
            <button className="hover:scale-115 transition-transform duration-200 focus:outline-none" aria-label="Next Slide">
              <svg width="14" height="7" viewBox="0 0 16 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 8L0 0H8V8Z" fill="#5F6C7D" />
                <path d="M8 8L16 0H8V8Z" fill="white" />
              </svg>
            </button>
          </div>
        </div>

        {/* Right Side Image Panel (Curved/Framed like in the reference) */}
        <div className="w-full md:w-[75%] h-[50vh] md:h-full relative overflow-hidden md:rounded-bl-[100px]">
          <img
            src={heroImg}
            alt="Signature Villa"
            className="w-full h-full object-cover brightness-95"
          />
          {/* Subtle gold gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-meneto-blue-dark via-meneto-blue-dark/40 to-transparent"></div>
        </div>
      </div>

      {/* Floating Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex-grow flex items-end pb-12 md:pb-16 mt-8 md:mt-0">
        <div className="w-full md:max-w-3xl md:ml-[15%]">
          {/* Gold Cursive Sub-headline */}
          <div className="cursive-gold text-4xl md:text-5xl lg:text-6xl mb-3 tracking-wide leading-none animate-fade-in select-none">
            Signature Homes
          </div>
          {/* Bold Serif Headline */}
          <h1 className="text-white font-serif-lux text-2xl md:text-4xl lg:text-5xl font-normal leading-[1.25] mb-6 tracking-wide max-w-2xl">
            All homes are for a lifetime.<br />
            This one is once in a lifetime.
          </h1>
        </div>
      </div>
    </section>
  );
}
