import React from 'react';
import { Phone } from 'lucide-react';

import agentCooper from '../assets/d813b7f5943de871f159976e01584316960f127e.png';
import agentAlexander from '../assets/641af5b774441983aebe2f1293d1cfc74e01f3f6.png';
import agentWilliamson from '../assets/bf485d064e69db0e77c4d33bda74868622f8af36.png';
import agentWatson from '../assets/a9c4be23aa64635a3034d7e3e54fe51dbb63af93.png';

const agents = [
  {
    name: 'Jane Cooper',
    phone: '(319) 555-0115',
    image: agentCooper,
  },
  {
    name: 'Leslie Alexander',
    phone: '(671) 555-0110',
    image: agentAlexander,
  },
  {
    name: 'Darlene Robertson',
    phone: '(303) 555-0105',
    image: agentWilliamson,
  },
  {
    name: 'Arlene McCoy',
    phone: '(270) 555-0117',
    image: agentWatson,
  },
];

export default function Agents() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <div className="cursive-gold text-4xl md:text-5xl mb-1">Explore</div>
          <h2 className="font-serif-lux text-3xl md:text-4xl text-meneto-blue font-normal tracking-wide">
            Our Agents
          </h2>
        </div>

        {/* Agents Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {agents.map((agent, index) => (
            <div
              key={index}
              className="relative h-[320px] rounded-[32px] overflow-hidden group shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              {/* Agent Portrait Image */}
              <img
                src={agent.image}
                alt={agent.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              
              {/* Soft Gradient Overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-meneto-blue-dark via-meneto-blue-dark/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Bottom Dark Navy Text Container */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#0E1B2C] py-4 rounded-[24px] border border-white/5 text-center group-hover:bg-[#1B2E46] transition-all duration-300 transform group-hover:-translate-y-1">
                <h3 className="text-white font-sans-lux text-lg font-bold tracking-wide mb-1">
                  {agent.name}
                </h3>
                <div className="flex items-center justify-center space-x-1.5 text-slate-300 text-xs font-outfit">
                  <Phone className="w-3.5 h-3.5 text-white" />
                  <span>{agent.phone}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
