import React from 'react';
import { Cpu, Scissors, Camera, Globe, GraduationCap, Briefcase, Zap, Star } from 'lucide-react';

const Services = () => {
    const mainServices = [
        {
            title: "Vocational Skills Training",
            desc: "Comprehensive hands-on training designed for immediate economic impact.",
            items: ["Cybersecurity & Networking", "Web Design & Development", "Fashion Design & Textile Art", "Professional Photography"],
            icon: <Briefcase className="text-primary" size={40} />,
            color: "border-primary"
        },
        {
            title: "Educational Workshops",
            desc: "Customized curricula for schools to enhance student creativity.",
            items: ["DIY Innovation Labs", "Public Speaking & Leadership", "Creative Writing", "Modular Trade Prep"],
            icon: <Zap className="text-accent" size={40} />,
            color: "border-accent"
        }
    ];

    return (
        <div className="bg-slate-50 pb-24">
            <section className="bg-primary py-24 text-white text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h1 className="text-5xl md:text-6xl font-black mb-6 uppercase">Our Expertise</h1>
                    <p className="text-xl text-blue-100">From digital technology to traditional craftsmanship, we provide the skills needed to lead in a global economy.</p>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 -mt-16">
                <div className="grid lg:grid-cols-2 gap-8">
                    {mainServices.map((service, i) => (
                        <div key={i} className={`bg-white p-12 rounded-3xl shadow-2xl border-t-8 ${service.color}`}>
                            <div className="mb-6">{service.icon}</div>
                            <h2 className="text-3xl font-black text-slate-900 mb-4 uppercase">{service.title}</h2>
                            <p className="text-slate-600 text-lg mb-8">{service.desc}</p>
                            <ul className="grid sm:grid-cols-2 gap-4">
                                {service.items.map((item, idx) => (
                                    <li key={idx} className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl font-bold text-slate-700">
                                        <Star size={16} className="text-accent" fill="currentColor" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            {/* Accreditation Section */}
            <section className="max-w-7xl mx-auto px-4 py-24">
                <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-20 opacity-10">
                        <GraduationCap size={300} className="text-white" />
                    </div>
                    <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                        <div className="text-white">
                            <h2 className="text-4xl font-black mb-6 uppercase leading-tight">
                                Nationally Recognized <span className="text-accent">Certifications</span>
                            </h2>
                            <p className="text-slate-400 text-lg mb-8">
                                We don't just train; we certify. Our partnership with the National Business and Technical Examinations Board (NABTEB) ensures our students receive modular trade certificates that are recognized across Nigeria.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <span className="bg-white/10 px-6 py-3 rounded-full border border-white/20 font-bold uppercase tracking-widest text-xs">NABTEB Accredited</span>
                                <span className="bg-white/10 px-6 py-3 rounded-full border border-white/20 font-bold uppercase tracking-widest text-xs">Modular Trade Certified</span>
                            </div>
                        </div>
                        <div className="space-y-4">
                            {["Cream & Soap Production", "Hat & Bead Making", "Digital Marketing", "Graphics Design"].map((skill, i) => (
                                <div key={i} className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 flex justify-between items-center group hover:bg-secondary transition-all cursor-default">
                                    <span className="text-white font-black uppercase">{skill}</span>
                                    <span className="text-accent group-hover:text-white font-bold">Available</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;