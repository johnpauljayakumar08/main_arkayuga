
import React from 'react';
import { Shield, TrendingUp, Award } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: <Shield className="w-10 h-10 text-maroon-light" />,
      title: "Trust & Integrity",
      desc: "Our foundation is built on uncompromising ethical standards and transparency in every venture."
    },
    {
      icon: <Award className="w-10 h-10 text-gold" />,
      title: "Authority & Expertise",
      desc: "We bring decades of collective wisdom to the table, ensuring leadership in every sector we touch."
    },
    {
      icon: <TrendingUp className="w-10 h-10 text-maroon-light" />,
      title: "Innovation & Growth",
      desc: "Standing still is moving backward. We constantly evolve to stay at the cutting edge of global trends."
    }
  ];

  return (
    <section id="about" className="py-24 bg-maroon-muted relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')] opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="flex items-center gap-4 mb-6">
               <div className="w-8 h-px bg-gold"></div>
               <h4 className="text-gold font-bold uppercase tracking-[0.3em] text-xs">The Arkayuga Legacy</h4>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-10 leading-tight">
              A Global Hub for <br /> <span className="text-gold-gradient italic">Market Dominance</span>
            </h2>
            <p className="text-gray-400 text-xl mb-12 leading-relaxed font-light">
              Founded on the principles of reliability and visionary thinking, Arkayuga has grown from a specialized firm into a multi-industry powerhouse. We don't just provide services; we create value systems that empower businesses.
            </p>
            
            <div className="grid sm:grid-cols-3 gap-8 p-10 rounded-2xl bg-gradient-to-br from-maroon-deep to-black border border-maroon/20 shadow-inner">
              <div className="text-center">
                <div className="text-4xl font-bold text-gold mb-2">15+</div>
                <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Years Experience</div>
              </div>
              <div className="text-center border-x border-maroon/20 px-4">
                <div className="text-4xl font-bold text-gold mb-2">500+</div>
                <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Global Clients</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gold mb-2">5</div>
                <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Core Verticals</div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {values.map((val, i) => (
              <div key={i} className="group flex items-start gap-8 p-8 rounded-2xl bg-black/40 border-l-4 border-maroon hover:border-gold transition-all duration-500 hover:bg-black/60 shadow-lg">
                <div className="flex-shrink-0 bg-maroon-muted p-4 rounded-xl border border-gold/10 group-hover:border-gold/30 transition-colors">
                  {val.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-white font-serif">{val.title}</h3>
                  <p className="text-gray-500 text-base leading-relaxed font-light">{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
