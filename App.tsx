
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BusinessGrid from './components/BusinessGrid';
import About from './components/About';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen relative bg-maroon-deep text-white">
      {/* Dynamic Ambient Light Overlays */}
      <div className="fixed top-[-20%] left-[-10%] w-[70%] h-[70%] bg-maroon/10 blur-[180px] rounded-full pointer-events-none -z-10 animate-pulse-slow"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-gold/5 blur-[180px] rounded-full pointer-events-none -z-10 animate-float"></div>
      <div className="fixed top-[40%] left-[50%] -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-maroon/20 to-transparent pointer-events-none"></div>

      <Header />
      
      <main className="relative z-10">
        <Hero />
        
        {/* Luxe Animated Brand Strip */}
        <div className="bg-[#1a0a0c] py-10 overflow-hidden whitespace-nowrap border-y border-maroon/10 shadow-2xl relative">
          <div className="absolute inset-0 bg-maroon/5"></div>
          <div className="animate-marquee inline-block">
            {[1,2,3,4].map(i => (
              <span key={i} className="text-gold/30 font-bold uppercase tracking-[0.8em] text-[11px] mx-20">
                Innovation • Integrity • Excellence • Arkayuga • Leadership • Strategy • Growth • Vision
              </span>
            ))}
          </div>
        </div>

        <BusinessGrid />
        
        <About />

        {/* Closing Invitation with Rich Maroon Background */}
        <section className="py-32 px-6 relative bg-gradient-to-b from-maroon-deep to-black">
          <div className="max-w-5xl mx-auto text-center">
            <div className="mb-12 flex justify-center items-center gap-4">
               <div className="w-24 h-px bg-gradient-to-r from-transparent to-gold/50"></div>
               <div className="w-5 h-5 rounded-full border-2 border-gold rotate-45 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-maroon rounded-full"></div>
               </div>
               <div className="w-24 h-px bg-gradient-to-l from-transparent to-gold/50"></div>
            </div>
            
            <h2 className="text-5xl md:text-8xl font-bold mb-8 text-white font-serif leading-tight">
              Elevate Your <br />
              <span className="text-gold-gradient italic">Corporate Reach.</span>
            </h2>
            
            <p className="text-gray-400 mb-14 text-xl md:text-2xl max-w-3xl mx-auto font-light leading-relaxed">
              Arkayuga is dedicated to redefining business paradigms through the powerful union of <span className="text-gold">Deep Strategy</span> and <span className="text-gold">Agile Innovation</span>.
            </p>
            
            <button className="relative group overflow-hidden bg-maroon text-gold px-14 py-6 rounded-sm font-bold text-2xl transition-all hover:scale-105 hover:shadow-[0_0_50px_rgba(93,27,34,0.4)]">
              <span className="relative z-10">Connect With Our Team</span>
              <div className="absolute inset-0 bg-gold translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
              <span className="absolute inset-0 flex items-center justify-center text-maroon font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">Connect With Our Team</span>
            </button>
          </div>
        </section>
      </main>

      <Footer />

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 45s linear infinite;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-in {
          animation: fadeIn 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        html {
          scroll-behavior: smooth;
        }

        section {
          scroll-margin-top: 80px;
        }
      `}</style>
    </div>
  );
};

export default App;
