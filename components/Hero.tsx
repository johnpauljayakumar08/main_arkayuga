
import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[10%] left-[15%] w-96 h-96 bg-maroon/20 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-[10%] right-[15%] w-[30rem] h-[30rem] bg-gold/10 rounded-full blur-[150px] animate-float"></div>
        
        {/* Subtle Overlay Grid */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
        
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
          alt="Modern Architecture" 
          className="w-full h-full object-cover opacity-10 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-maroon-muted/80 via-black to-black"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-maroon-dark/40 border border-gold/30 mb-10 animate-in">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse"></span>
          <span className="text-gold-pale text-[10px] font-bold uppercase tracking-[0.4em]">Arkayuga Ventures Group</span>
        </div>
        
        <h1 className="text-6xl md:text-9xl font-bold mb-8 leading-[0.9] tracking-tighter animate-in">
          Defining <br />
          <span className="text-gold-gradient italic">Excellence.</span>
        </h1>
        
        <p className="text-lg md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
          A multi-sector powerhouse delivering excellence in <span className="text-white font-medium underline decoration-maroon underline-offset-4">Events</span>, 
          <span className="text-white font-medium underline decoration-gold underline-offset-4"> Tech</span>, 
          and <span className="text-white font-medium underline decoration-maroon underline-offset-4">Strategy</span>.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-in">
          <a 
            href="#divisions" 
            className="group bg-gold hover:bg-gold-light text-maroon-dark px-10 py-5 rounded-sm font-bold text-lg flex items-center gap-3 transition-all hover:scale-105 shadow-2xl shadow-gold/10"
          >
            Explore Portfolio
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#about" 
            className="px-10 py-5 rounded-sm font-bold text-lg border border-maroon hover:bg-maroon/20 transition-all text-white backdrop-blur-sm"
          >
            Our Philosophy
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-gold/40 flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <ChevronDown size={24} />
      </div>
    </section>
  );
};

export default Hero;
