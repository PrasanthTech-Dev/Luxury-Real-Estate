import React from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

import avatarLeslie from '../assets/d813b7f5943de871f159976e01584316960f127e.png';
import avatarJacob from '../assets/bf485d064e69db0e77c4d33bda74868622f8af36.png';
import avatarJenny from '../assets/a9c4be23aa64635a3034d7e3e54fe51dbb63af93.png';

const testimonials = [
  {
    stars: 5,
    quote: 'You made it so simple. My new site is so much faster and easier to work with than my old site. I just choose the page, make the change.',
    name: 'Leslie Alexander',
    role: 'Founder',
    avatar: avatarLeslie,
  },
  {
    stars: 5,
    quote: 'Simply the best. Better than all the rest. I’d recommend this product to beginners and advanced users.',
    name: 'Jacob Jones',
    role: 'Co-Founder',
    avatar: avatarJacob,
  },
  {
    stars: 5,
    quote: 'I cannot believe that I have got a brand new landing page after getting Omega. It was super easy to edit and faster and easier to work.',
    name: 'Jenny Wilson',
    role: 'Chief Marketing Officer',
    avatar: avatarJenny,
  },
];

export default function Testimonials() {
  return (
    <section className="bg-slate-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-16">
          <div>
            <div className="cursive-gold text-4xl md:text-5xl mb-1">Explore</div>
            <h2 className="font-serif-lux text-3xl md:text-4xl text-meneto-blue font-normal tracking-wide">
              Our Testimonials
            </h2>
          </div>
          {/* Navigation Controls */}
          <div className="flex space-x-3">
            <button className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-400 hover:border-meneto-gold hover:text-meneto-gold transition-colors duration-300">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 rounded-full bg-meneto-gold flex items-center justify-center text-white hover:bg-meneto-gold-dark transition-colors duration-300 shadow-md shadow-meneto-gold/20">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-lg border border-slate-100 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Stars */}
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(test.stars)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                ))}
              </div>

              {/* Quote text */}
              <p className="text-slate-500 text-sm font-light leading-relaxed mb-8 flex-grow">
                "{test.quote}"
              </p>

              {/* Reviewer Details - No top border, clean avatar, Outfit bold name */}
              <div className="flex items-center space-x-4 pt-6">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-meneto-blue text-sm font-bold font-sans-lux">
                    {test.name}
                  </h4>
                  <p className="text-slate-400 text-xs font-light">
                    {test.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
