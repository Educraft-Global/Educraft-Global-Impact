import React from 'react';
import { BookOpen, Palette, Globe, Award, Heart } from 'lucide-react';

const FocusGrid = () => {
    const focusAreas = [
        { title: 'Education', icon: <BookOpen />, color: 'bg-blue-500' },
        { title: 'Creativity', icon: <Palette />, color: 'bg-pink-500' },
        { title: 'Culture', icon: <Globe />, color: 'bg-secondary' },
        { title: 'Leadership', icon: <Award />, color: 'bg-primary' },
        { title: 'Community Impact', icon: <Heart />, color: 'bg-accent' }
    ];

    return (
        <section className="py-12 bg-white border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                    {focusAreas.map((area, index) => (
                        <div key={index} className="flex flex-col items-center text-center group">
                            <div className={`${area.color} text-white p-4 rounded-2xl mb-4 transition-transform group-hover:scale-110 shadow-lg`}>
                                {React.cloneElement(area.icon, { size: 32 })}
                            </div>
                            <span className="font-bold text-slate-800 text-sm md:text-base uppercase tracking-wider">
                                {area.title}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FocusGrid;