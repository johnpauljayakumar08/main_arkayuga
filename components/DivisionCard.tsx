
import React from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { BusinessDivision } from '../types';

interface Props {
  division: BusinessDivision;
}

const DivisionCard: React.FC<Props> = ({ division }) => {
  return (
    <div className="group relative bg-[#120a0b] border border-maroon/20 rounded-2xl overflow-hidden transition-all duration-700 hover:border-gold/50 hover:-translate-y-3 shadow-2xl hover:shadow-maroon/20">
      {/* Decorative Corner */}
      <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-gold/20 to-transparent translate-x-6 -translate-y-6 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500"></div>
      
      <div className="h-60 overflow-hidden relative">
        <img 
          src={division.imageUrl} 
          alt={division.title} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120a0b] via-transparent to-maroon/10"></div>
        
        {/* Floating Icon Box */}
        <div className="absolute bottom-6 left-6 p-4 bg-maroon-muted/90 backdrop-blur-xl border border-gold/20 text-gold rounded-xl shadow-2xl transition-transform duration-500 group-hover:-translate-y-2">
          {division.icon}
        </div>
      </div>

      <div className="p-10">
        <div className="flex flex-wrap gap-2 mb-6">
          {division.tags.map(tag => (
            <span key={tag} className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold/80 bg-gold/5 border border-gold/10 px-3 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
        
        <h3 className="text-3xl font-bold mb-4 text-white group-hover:text-gold-pale transition-colors font-serif">
          {division.title}
        </h3>
        
        <p className="text-gray-500 mb-8 text-sm leading-relaxed font-light group-hover:text-gray-300 transition-colors">
          {division.description}
        </p>

        <a 
          href={division.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link inline-flex items-center gap-3 bg-maroon/10 hover:bg-maroon-muted border border-maroon/30 px-6 py-3 rounded-lg text-gold font-bold text-sm transition-all"
        >
          View Business
          <ArrowUpRight size={18} className="transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
        </a>
      </div>

      {/* Animated Bottom Line */}
      <div className="absolute bottom-0 left-0 h-1.5 bg-gradient-to-r from-maroon via-gold to-maroon w-full scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
    </div>
  );
};

export default DivisionCard;
