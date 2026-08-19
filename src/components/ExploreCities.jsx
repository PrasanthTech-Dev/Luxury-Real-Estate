import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import nyImg from '../assets/1b275a01eeb318713cc948139f4525a4ddab69bb.jpg';
import londonImg from '../assets/081c414eef911372cd1188ea6a8bf7d728b0c7ef.jpg';
import hkImg from '../assets/598794fdcf5c31637c364da3855d7f0a448a2b04.jpg';
import delhiImg from '../assets/977c31f0fdd11878b62837e29b6785fdc00c23a3.jpg';
import auklandImg from '../assets/722d0280a2a254c20eaac0ce0b1a383e99f597d9.jpg';
import malebornImg from '../assets/9e5d5b82b3f1bfcb759b59da3133cafb6dbcad86.jpg';

const cities = [
  {
    name: 'New York',
    country: 'United State',
    image: nyImg,
  },
  {
    name: 'London',
    country: 'United Kingdom',
    image: londonImg,
  },
  {
    name: 'Hong Kong',
    country: 'China',
    image: hkImg,
  },
  {
    name: 'Delhi',
    country: 'India',
    image: delhiImg,
  },
  {
    name: 'Aukland',
    country: 'New Zeland',
    image: auklandImg,
  },
  {
    name: 'Maleborn',
    country: 'Australia',
    image: malebornImg,
  },
];

export default function ExploreCities() {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="cursive-gold text-4xl md:text-5xl mb-1">Explore</div>
            <h2 className="font-serif-lux text-3xl md:text-4xl text-meneto-blue font-normal tracking-wide">
              Cities
            </h2>
          </div>
          {/* Navigation Controls */}
          <div className="flex space-x-3">
            <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:border-meneto-gold hover:text-meneto-gold transition-colors duration-300">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 rounded-full bg-meneto-gold flex items-center justify-center text-white hover:bg-meneto-gold-dark transition-colors duration-300 shadow-md shadow-meneto-gold/20">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* City Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cities.map((city, index) => (
            <div
              key={index}
              className="relative h-80 rounded-3xl overflow-hidden group shadow-lg cursor-pointer hover:shadow-xl transition-all duration-500"
            >
              {/* City Image */}
              <img
                src={city.image}
                alt={city.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              {/* Bottom Dark Navy Bar Overlay */}
              <div className="absolute bottom-0 left-0 w-full bg-meneto-blue px-6 py-5 flex flex-col items-start gap-1 border-t border-white/10 group-hover:bg-meneto-blue-light transition-colors duration-300">
                <h3 className="text-white font-outfit text-base md:text-lg font-semibold tracking-wide">
                  {city.name}
                </h3>
                <span className="text-slate-400 text-xs font-outfit font-light tracking-wide">
                  {city.country}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
