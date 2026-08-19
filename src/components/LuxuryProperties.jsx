import React from 'react';
import { ChevronLeft, ChevronRight, Share2, Heart, Bed, Bath, Maximize, Plus } from 'lucide-react';

// Import Property images
import prop1 from '../assets/43656af60f5c442c1ae629787d3cb04623dd48de.jpg';
import prop2 from '../assets/11843511f45164c6dd1f07f85b3969ecd9144e2e.jpg';
import prop3 from '../assets/a8cd34d72179111120da200a0ed3733a63b93630.jpg';
import prop4 from '../assets/b6905f9020653e12c7d98b9ac2717fabcc00317b.jpg';
import prop5 from '../assets/f1343e37a053d110012dbf975fa382082209a1d6.jpg';
import prop6 from '../assets/cbf2eb540ca7f827734b0f1de4a6986aaadf7b7f.jpg';

// Import Agent images
import agentCooper from '../assets/d813b7f5943de871f159976e01584316960f127e.png';
import agentAlexander from '../assets/641af5b774441983aebe2f1293d1cfc74e01f3f6.png';
import agentWilliamson from '../assets/bf485d064e69db0e77c4d33bda74868622f8af36.png';
import agentWatson from '../assets/a9c4be23aa64635a3034d7e3e54fe51dbb63af93.png';

const properties = [
  {
    title: 'Townhouse for Rent',
    price: '$100 / sp.ft.',
    beds: 3,
    baths: 4,
    size: '30,000 ft.',
    description: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    image: prop1,
    agentName: 'Leslie Alexander',
    agentImage: agentAlexander,
  },
  {
    title: 'Luxury Penthouse',
    price: '$200 / sp.ft.',
    beds: 3,
    baths: 4,
    size: '30,000 ft.',
    description: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    image: prop2,
    agentName: 'Ronald Richards',
    agentImage: agentCooper,
  },
  {
    title: 'Lavish Duplex Villa',
    price: '$350 / sp.ft.',
    beds: 3,
    baths: 4,
    size: '30,000 ft.',
    description: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    image: prop3,
    agentName: 'Courtney Henry',
    agentImage: agentWilliamson,
  },
  {
    title: 'Lavish Duplex Villa',
    price: '$350 / sp.ft.',
    beds: 3,
    baths: 4,
    size: '30,000 ft.',
    description: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    image: prop4,
    agentName: 'Jenny Wilson',
    agentImage: agentWatson,
  },
  {
    title: 'Villa with Amazing View',
    price: '$400 / sp.ft.',
    beds: 3,
    baths: 4,
    size: '30,000 ft.',
    description: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    image: prop5,
    agentName: 'Esther Howard',
    agentImage: agentCooper,
  },
  {
    title: 'Townhouse for Rent',
    price: '$100 / sp.ft.',
    beds: 3,
    baths: 4,
    size: '30,000 ft.',
    description: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    image: prop6,
    agentName: 'Albert Flores',
    agentImage: agentAlexander,
  },
];

export default function LuxuryProperties() {
  return (
    <section className="bg-slate-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="cursive-gold text-4xl md:text-5xl mb-1">Explore</div>
            <h2 className="font-serif-lux text-3xl md:text-4xl text-meneto-blue font-normal tracking-wide">
              Latest Property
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

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((prop, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full group"
            >
              {/* Image without Price Tag */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={prop.image}
                  alt={prop.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>

              {/* Card Body */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  {/* Title */}
                  <h3 className="font-sans-lux text-lg font-bold text-meneto-blue mb-1">
                    {prop.title}
                  </h3>
                  {/* Price */}
                  <div className="text-slate-400 text-xs font-sans-lux tracking-wide mb-3">
                    {prop.price}
                  </div>
                  {/* Description */}
                  <p className="text-slate-500 text-xs md:text-sm font-light leading-relaxed mb-4 line-clamp-2">
                    {prop.description}
                  </p>
                </div>

                {/* Specs / Features - No top border, plain numbers, text-slate-500 */}
                <div className="flex items-center space-x-6 mb-4 text-slate-500 text-xs font-outfit">
                  <div className="flex items-center space-x-1.5">
                    <Bed className="w-4 h-4 text-slate-500" />
                    <span>{prop.beds}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Bath className="w-4 h-4 text-slate-500" />
                    <span>{prop.baths}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Maximize className="w-4 h-4 text-slate-500" />
                    <span>{prop.size}</span>
                  </div>
                </div>

                {/* Card Footer: Agent & Actions */}
                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  {/* Agent info */}
                  <div className="flex items-center space-x-3">
                    <img
                      src={prop.agentImage}
                      alt={prop.agentName}
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-meneto-gold/20"
                    />
                    <span className="text-meneto-blue text-xs font-semibold font-outfit">
                      {prop.agentName}
                    </span>
                  </div>
                  {/* Actions Group */}
                  <div className="flex items-center border border-slate-200/80 rounded-lg divide-x divide-slate-200/80 overflow-hidden">
                    <button className="p-2 hover:bg-slate-50 text-slate-400 hover:text-meneto-gold transition-colors">
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-slate-50 text-slate-400 hover:text-red-500 transition-colors">
                      <Heart className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-slate-50 text-slate-400 hover:text-meneto-blue transition-colors">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
