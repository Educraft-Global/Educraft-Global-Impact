import { NavLink } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-hero bg-cover bg-fixed bg-center bg-no-repeat">
    
            {/* Dark Inset Overlay */}
            {/* A deep indigo-to-black gradient to ensure brand consistency and readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-primary/80 to-slate-900/70 z-0" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-3xl">
                    {/* Floating Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-accent border border-accent/30 font-bold text-sm mb-6 backdrop-blur-md">
                        <Sparkles size={16} />
                        <span>Empowering the Next Generation</span>
                    </div>
                    
                    {/* Main Headline */}
                    <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
                        Educating <span className="text-secondary">Minds.</span><br />
                        Empowering <span className="text-accent">Creativity.</span>
                    </h1>
                    
                    {/* Tagline with border */}
                    <p className="text-xl text-slate-200 font-medium mb-10 leading-relaxed border-l-4 border-secondary pl-6 max-w-2xl">
                        Educating Minds • Empowering Creativity • Impacting Futures.
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <NavLink
                            to="/services"
                            className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-xl shadow-primary/40 active:scale-95"
                        >
                            Explore Programmes
                            <ArrowRight size={20} />
                        </NavLink>
                        <NavLink
                            to="/about"
                            className="bg-white/10 backdrop-blur-md text-white border-2 border-white/20 px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center hover:bg-white/20 transition-all active:scale-95"
                        >
                            Our Mission
                        </NavLink>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;