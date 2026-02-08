import React from 'react';
import { Sparkles, Palette, Crown, Award, ChevronRight } from 'lucide-react';

const Initiatives = () => {
    const projects = [
        {
            title: "Yoruba Cultural Interschool Competition",
            tag: "Culture & Heritage",
            desc: "A prestigious platform for schools to compete in Yoruba language, traditional arts, and cultural knowledge, fostering a deep sense of identity in the younger generation.",
            icon: <Crown className="text-accent" size={32} />,
            color: "bg-accent/10"
        },
        {
            title: "DIY Creativity Programmes",
            tag: "Innovation",
            desc: "Hands-on projects where students learn to build, create, and innovate. From recycling projects to basic engineering, we make creativity practical.",
            icon: <Palette className="text-secondary" size={32} />,
            color: "bg-secondary/10"
        },
        {
            title: "Global Impact Leadership Award",
            tag: "Recognition",
            desc: "Recognizing outstanding individuals and students who have demonstrated exceptional leadership and commitment to community growth.",
            icon: <Award className="text-primary" size={32} />,
            color: "bg-primary/10"
        }
    ];

    return (
        <div className="pb-24">
            <section className="bg-slate-900 py-24 text-white relative">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="max-w-3xl">
                        <span className="text-accent font-black uppercase tracking-widest flex items-center gap-2 mb-4">
                            <Sparkles size={18} /> Our Impact
                        </span>
                        <h1 className="text-5xl md:text-7xl font-black mb-8 uppercase leading-none">
                            Transforming <br /><span className="text-secondary text-4xl md:text-6xl italic font-serif capitalize">Communities through Action</span>
                        </h1>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 mt-16">
                <div className="grid gap-8">
                    {projects.map((project, i) => (
                        <div key={i} className="bg-white rounded-[2rem] shadow-xl overflow-hidden flex flex-col md:flex-row hover:shadow-2xl transition-all border border-slate-100 group">
                            <div className={`md:w-1/3 p-12 flex items-center justify-center ${project.color}`}>
                                <div className="p-8 bg-white rounded-full shadow-lg group-hover:scale-110 transition-transform">
                                    {project.icon}
                                </div>
                            </div>
                            <div className="md:w-2/3 p-12">
                                <span className="bg-slate-100 text-slate-500 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                                    {project.tag}
                                </span>
                                <h2 className="text-3xl font-black text-slate-900 mt-4 mb-6 uppercase tracking-tight">
                                    {project.title}
                                </h2>
                                <p className="text-slate-600 text-lg leading-relaxed mb-8">
                                    {project.desc}
                                </p>
                                {/* <button className="flex items-center gap-2 text-primary font-black uppercase tracking-widest group-hover:gap-4 transition-all">
                                    Learn More <ChevronRight size={20} />
                                </button> */}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Initiatives;