import React from 'react';
import { Target, Eye, ShieldCheck, Award, Users, Globe, Lightbulb } from 'lucide-react';
import Image from "../assets/images/leader2.jpg";

const About = () => {
    const values = [
        { title: "Creativity & Innovation", desc: "Nurturing out-of-the-box thinking in every learner.", icon: <Lightbulb className="text-accent" /> },
        { title: "Excellence & Integrity", desc: "Upholding high standards in education and character.", icon: <ShieldCheck className="text-secondary" /> },
        { title: "Cultural Identity", desc: "Preserving heritage through the Omoluabi school club.", icon: <Globe className="text-primary" /> },
        { title: "Sustainable Impact", desc: "Creating long-term growth for communities.", icon: <Target className="text-accent" /> },
    ];

    return (
        <div className="pb-24">
            {/* Hero Header */}
            <section className="bg-slate-900 py-24 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -mr-48 -mt-48" />
                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <h1 className="text-5xl md:text-7xl font-black mb-6 uppercase tracking-tighter">
                        Shaping <span className="text-secondary">Leaders</span>
                    </h1>
                    <p className="text-slate-400 max-w-3xl text-xl leading-relaxed">
                        Educraft Global Impact is a purpose-driven organization committed to nurturing creativity, cultural heritage, and innovation among the youth.
                    </p>
                </div>
            </section>

            {/* Vision & Mission Cards */}
            <section className="max-w-7xl mx-auto px-4 -mt-16 grid md:grid-cols-2 gap-8 relative z-20">
                <div className="bg-white p-12 rounded-3xl shadow-2xl border-b-8 border-primary">
                    <Eye className="text-primary mb-6" size={48} />
                    <h2 className="text-3xl font-black text-slate-900 mb-4 uppercase">Our Vision</h2>
                    <p className="text-slate-600 text-lg leading-relaxed">
                        To become a leading global platform for educational innovation, cultural preservation, and youth empowerment, ensuring every child has the tools to thrive in a modern world without losing their roots.
                    </p>
                </div>
                <div className="bg-white p-12 rounded-3xl shadow-2xl border-b-8 border-secondary">
                    <Target className="text-secondary mb-6" size={48} />
                    <h2 className="text-3xl font-black text-slate-900 mb-4 uppercase">Our Mission</h2>
                    <p className="text-slate-600 text-lg leading-relaxed">
                        To inspire and equip learners with creative, cultural, and leadership skills through impactful educational programmes, high-stakes competitions, and community-driven initiatives.
                    </p>
                </div>
            </section>

            {/* The "Why We Exist" Section */}
            <section className="max-w-7xl mx-auto px-4 py-24">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <h2 className="text-4xl font-black text-slate-900 mb-8 uppercase leading-tight">
                            Bridging the Gap Between <span className="text-primary">Tradition</span> & <span className="text-secondary">Technology</span>
                        </h2>
                        <div className="space-y-8">
                            <p className="text-slate-600 text-lg">
                                We work with schools, government institutions, and private organizations to deliver transformative learning experiences beyond the classroom. Our approach combines modern vocational skills with the "Omoluabi" ethos—integrity, hard work, and respect.
                            </p>
                            <div className="grid sm:grid-cols-2 gap-6">
                                {values.map((val, i) => (
                                    <div key={i} className="p-6 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-xl transition-all border border-slate-100">
                                        <div className="mb-4">{val.icon}</div>
                                        <h4 className="font-black text-slate-800 mb-2">{val.title}</h4>
                                        <p className="text-sm text-slate-500">{val.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="bg-accent rounded-3xl p-1 lg:rotate-3 shadow-2xl">
                            <div className="bg-slate-200 rounded-[calc(1.5rem-4px)] aspect-[4/5] flex items-center justify-center overflow-hidden">
                                <img src={ Image } alt="President's Portrait" className="text-slate-400 font-bold tracking-widest uppercase"/>
                            </div>
                        </div>
                        <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-2xl max-w-xs border border-slate-100">
                            <h4 className="font-black text-primary text-xl">Olori Princess Mojisola Ifesola Ajibade</h4>
                            <p className="text-sm font-bold text-accent uppercase tracking-widest mt-1">President / Founder</p>
                            <p className="text-xs text-slate-500 mt-4 leading-relaxed italic">
                                "Our goal is to impact futures by educating minds and empowering the inherent creativity in every child."
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;