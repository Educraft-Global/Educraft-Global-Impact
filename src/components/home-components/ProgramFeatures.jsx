import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const ProgramFeatures = () => {
    const features = [
        { title: 'Educational Programmes & Workshops', desc: 'Hands-on learning that promotes creativity and practical skills.' },
        { title: 'Interschool Competitions & Events', desc: 'Structured academic and creative competitions fostering teamwork.' },
        { title: 'Cultural & Creative Development', desc: 'Preserving indigenous arts, language, and traditions.' },
        { title: 'Youth Leadership & Skills Training', desc: 'Developing communication and life skills for future opportunities.' },
        { title: 'Community & Global Impact Projects', desc: 'Outreach projects with measurable social impact.' }
    ];

    return (
        <section className="py-24 bg-slate-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black mb-4">What We Do</h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Transformative learning experiences beyond the classroom.
                    </p>
                </div>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-secondary/50 transition-colors">
                            <CheckCircle2 className="text-secondary mb-4" size={32} />
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProgramFeatures;