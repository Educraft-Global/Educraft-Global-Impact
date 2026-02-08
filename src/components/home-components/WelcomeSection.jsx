import React from 'react';
import Image from "../../assets/images/educraft2.jpg";

const WelcomeSection = () => {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-6">
                        <h2 className="text-primary font-black text-4xl leading-tight">
                            Welcome to Educraft Global Impact
                        </h2>
                        <p className="text-lg text-slate-600 leading-relaxed">
                            Educraft Global Impact is a purpose-driven education and development organization committed to nurturing creativity, cultural heritage, leadership, and innovation among children and young people.
                        </p>
                        <p className="text-lg text-slate-600 leading-relaxed font-semibold text-secondary">
                            We design and deliver impactful educational programmes, interschool competitions, cultural initiatives, and leadership development projects that empower learners, institutions, and communities locally and globally.
                        </p>
                    </div>
                    <div className="relative">
                        <div className="aspect-square bg-slate-100 rounded-3xl overflow-hidden shadow-2xl rotate-3">
                            {/* Placeholder for organizational photo or illustration */}
                            <div className="w-full h-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                                <img src={ Image } alt="Responsive" />
                            </div>
                        </div>
                        <div className="absolute -bottom-6 -left-6 bg-accent p-8 rounded-2xl shadow-xl text-white hidden md:block">
                            <p className="text-4xl font-black italic">100%</p>
                            <p className="font-bold text-sm uppercase">Committed to Growth</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WelcomeSection;