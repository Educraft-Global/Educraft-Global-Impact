import React from 'react';
import { NavLink } from 'react-router-dom';

const CallToAction = () => {
    return (
        <section className="py-24 bg-secondary overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <h2 className="text-4xl md:text-6xl font-black text-white mb-10">
                    Ready to Make an Impact?
                </h2>
                <div className="flex flex-wrap justify-center gap-4">
                    <NavLink
                        to="/contact"
                        className="bg-primary text-white px-10 py-5 rounded-full font-black uppercase tracking-wider hover:bg-slate-900 transition-colors shadow-2xl"
                    >
                        Partner With Us
                    </NavLink>
                    <NavLink
                        to="/services"
                        className="bg-white text-secondary px-10 py-5 rounded-full font-black uppercase tracking-wider hover:bg-slate-100 transition-colors shadow-2xl"
                    >
                        Join Our Programmes
                    </NavLink>
                    <NavLink
                        to="/contact"
                        className="bg-accent text-white px-10 py-5 rounded-full font-black uppercase tracking-wider hover:bg-amber-600 transition-colors shadow-2xl"
                    >
                        Sponsor an Initiative
                    </NavLink>
                </div>
            </div>
        </section>
    );
};

export default CallToAction;