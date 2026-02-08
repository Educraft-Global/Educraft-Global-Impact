import React from 'react';
import { galleryImages } from '../data/GalleryData';

const Gallery = () => {
    return (
        <div className="bg-white min-h-screen pb-24">
            {/* Header */}
            <section className="bg-slate-900 py-20 text-white mb-16">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-6xl font-black mb-4">Our Visual Journey</h1>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        A showcase of our programmes, competitions, award ceremonies, and community impact.
                    </p>
                </div>
            </section>

            {/* Grid Layout */}
            <section className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {galleryImages.map((image, index) => {
                        // Logic for your suggestion: 2nd row (index 3) spans 2 columns
                        const isLarge = index === 3;
                        
                        return (
                            <div 
                                key={image.id}
                                className={`group relative overflow-hidden rounded-3xl bg-slate-100 ${
                                    isLarge ? 'md:col-span-2 aspect-[16/9]' : 'aspect-square'
                                }`}
                            >
                                <img 
                                    src={image.src} 
                                    alt={image.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                {/* Overlay on Hover */}
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                                    <span className="text-accent font-bold text-xs uppercase tracking-widest mb-2">
                                        {image.category}
                                    </span>
                                    {/* <h3 className="text-white text-xl font-bold">
                                        {image.title}
                                    </h3> */}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>
        </div>
    );
};

export default Gallery;