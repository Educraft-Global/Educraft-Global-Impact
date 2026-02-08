import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Search, ArrowLeft } from 'lucide-react';

const NotFound = () => {
    return (
        <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 px-4">
            <div className="max-w-2xl w-full text-center">
                {/* Visual Element */}
                <div className="relative mb-8">
                    <h1 className="text-[12rem] font-black text-slate-200 leading-none">404</h1>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 rotate-3">
                            <Search size={64} className="text-primary animate-pulse" />
                        </div>
                    </div>
                </div>

                {/* Text Content */}
                <h2 className="text-4xl font-black text-slate-900 mb-4 uppercase tracking-tight">
                    Page Not Found
                </h2>
                <p className="text-slate-600 text-lg mb-10 leading-relaxed">
                    It looks like the impact you're looking for has moved or the link is broken. 
                    Let's get you back on track to empowering creativity.
                </p>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <NavLink
                        to="/"
                        className="bg-primary text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest flex items-center gap-2 hover:bg-slate-900 transition-all shadow-xl shadow-primary/20"
                    >
                        <Home size={20} />
                        Back to Home
                    </NavLink>
                    <button 
                        onClick={() => window.history.back()}
                        className="text-slate-500 font-bold flex items-center gap-2 hover:text-secondary transition-colors"
                    >
                        <ArrowLeft size={20} />
                        Go Back
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NotFound;