import React from 'react';
import { Search } from 'lucide-react';
import locationIcon from '../assets/location.png';
import dollarIcon from '../assets/dollar-circle.png';
import houseIcon from '../assets/house.png';
import stampIcon from '../assets/Stamp.png';
import aboutPatioImg from '../assets/a6c46b9d179c19ee1fc5a7e011c9106ae077776d.jpg';

export default function AboutUs() {
  return (
    <section className="bg-[#F8F9FA] pt-20 pb-24 px-6 relative overflow-hidden">
      {/* Container */}
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Floating Search Bar */}
        <div className="max-w-6xl mx-auto mb-20 relative z-20 px-4">
          <div className="bg-white rounded-3xl shadow-xl shadow-slate-100/50 border border-slate-100/80 p-6 md:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
            
            {/* Location Field */}
            <div className="flex items-center gap-4 flex-1 w-full justify-start pl-2">
              <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100">
                <img src={locationIcon} alt="Location Icon" className="w-5 h-5 object-contain" />
              </div>
              <div>
                <div className="text-slate-900 font-bold text-base md:text-lg">Location</div>
                <div className="text-slate-400 text-sm font-light mt-0.5">Ahmedabad, India</div>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden lg:block h-12 w-[1px] bg-slate-100"></div>

            {/* Price Field */}
            <div className="flex items-center gap-4 flex-1 w-full justify-start pl-2 lg:pl-6">
              <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100">
                <img src={dollarIcon} alt="Price Icon" className="w-5 h-5 object-contain" />
              </div>
              <div>
                <div className="text-slate-900 font-bold text-base md:text-lg">Price</div>
                <div className="text-slate-400 text-sm font-light mt-0.5">$1000 - $10,000</div>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden lg:block h-12 w-[1px] bg-slate-100"></div>

            {/* Property Type Field */}
            <div className="flex items-center gap-4 flex-1 w-full justify-start pl-2 lg:pl-6">
              <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100">
                <img src={houseIcon} alt="Type of Property Icon" className="w-5 h-5 object-contain" />
              </div>
              <div>
                <div className="text-slate-900 font-bold text-base md:text-lg">Type of Property</div>
                <div className="text-slate-400 text-sm font-light mt-0.5">Apartment</div>
              </div>
            </div>

            {/* Search Button */}
            <button className="w-full lg:w-auto bg-meneto-gold hover:bg-meneto-gold-dark text-white font-outfit uppercase tracking-widest text-xs font-bold px-8 py-4 rounded-2xl flex items-center justify-center gap-2.5 transition-all duration-300 shadow-md shadow-meneto-gold/10 hover:scale-105 select-none">
              <Search className="w-4 h-4 text-white" />
              Search
            </button>
          </div>
        </div>

        {/* Top Header & Intro Block - Centered */}
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative px-4 md:px-12">
          {/* Gold cursive */}
          <div className="cursive-gold text-4xl md:text-5xl lg:text-6xl mb-6 select-none animate-fade-in">About Us</div>
          
          {/* Description */}
          <p className="text-slate-500 font-sans text-sm md:text-base max-w-3xl mx-auto leading-relaxed font-light mb-10">
            It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English.
          </p>
          
          {/* Gold Button */}
          <button className="bg-meneto-gold hover:bg-meneto-gold-dark text-white font-outfit uppercase tracking-widest text-xs font-bold px-8 py-4 rounded-2xl transition-all duration-300 shadow-md shadow-meneto-gold/10 hover:scale-105 select-none">
            Know More
          </button>

          {/* Right side: Circular text dial "EXPLORE THE CITY" */}
          <div className="absolute right-0 bottom-0 w-36 h-36 hidden lg:flex items-center justify-center select-none pointer-events-none translate-y-6 translate-x-12">
            <img src={stampIcon} alt="Explore the City Stamp" className="w-full h-full object-contain animate-spin-slow" />
          </div>
        </div>

        {/* Large Image/Video Card */}
        <div className="relative max-w-5xl mx-auto h-[350px] md:h-[550px] rounded-[2rem] overflow-hidden shadow-2xl group mt-20 border border-slate-100/50">
          <img
            src={aboutPatioImg}
            alt="Luxury Villa Patio"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          {/* Subtle overlay */}
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-colors duration-500"></div>

          {/* Central Glassmorphic "Play" Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white transition-all duration-300 hover:scale-110 shadow-2xl">
              <span className="font-serif-lux text-xl md:text-2xl font-light tracking-widest text-white select-none">Play</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
