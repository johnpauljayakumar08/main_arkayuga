
import React from 'react';
import DivisionCard from './DivisionCard';
import { BUSINESS_DIVISIONS } from '../constants';

const BusinessGrid: React.FC = () => {
  return (
    <section id="divisions" className="py-24 bg-maroon-deep relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-20">
          <h4 className="text-gold font-bold uppercase tracking-[0.4em] mb-4 text-xs">Arkayuga Ecosystem</h4>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h2 className="text-4xl md:text-7xl font-bold text-white max-w-3xl leading-tight">
              A Diverse Portfolio of <br/><span className="text-gold-gradient italic">Industry Leaders</span>
            </h2>
            <div className="max-w-md border-l border-gold/30 pl-8 py-2">
              <p className="text-gray-400 text-lg font-light leading-relaxed">
                Strategic diversification across five core sectors, each operating with a shared commitment to the Arkayuga standard of excellence.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {BUSINESS_DIVISIONS.map((division) => (
            <DivisionCard key={division.id} division={division} />
          ))}
        </div>
      </div>

      {/* Atmospheric Background Graphics */}
      <div className="absolute top-0 right-0 w-full h-full pointer-events-none -z-0">
        <div className="absolute top-[10%] right-[-10%] w-[50rem] h-[50rem] border border-maroon/10 rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-[20%] left-[-5%] w-[40rem] h-[40rem] border border-gold/5 rounded-full animate-float"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-maroon-muted/20 to-transparent"></div>
      </div>
    </section>
  );
};

export default BusinessGrid;
