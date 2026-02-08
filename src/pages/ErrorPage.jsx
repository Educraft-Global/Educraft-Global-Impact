import React from 'react';
import { useRouteError, NavLink } from 'react-router-dom';
import { AlertTriangle, RefreshCw, Home, ShieldAlert } from 'lucide-react';

const ErrorPage = () => {
    const error = useRouteError();
    console.error(error); // Log for developer debugging

    return (
        <div className="min-h-screen flex items-center justify-center bg-white px-4">
            <div className="max-w-lg w-full bg-slate-50 p-12 rounded-[3rem] border-2 border-slate-100 shadow-2xl text-center">
                <div className="w-20 h-20 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-8">
                    <ShieldAlert size={48} className="text-accent" />
                </div>

                <h1 className="text-3xl font-black text-slate-900 mb-2 uppercase">
                    Something went wrong
                </h1>
                
                {/* Displaying Error Message for Context */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 mb-8 mt-6">
                    <p className="text-xs font-mono text-red-500 uppercase tracking-widest mb-1">Error Details</p>
                    <p className="text-slate-600 font-medium italic">
                        {error.statusText || error.message || "An unexpected system error occurred."}
                    </p>
                </div>

                <p className="text-slate-500 mb-10">
                    We apologize for the inconvenience. Our technical team has been notified. 
                    Please try refreshing the page or return to the main dashboard.
                </p>

                <div className="space-y-4">
                    <button 
                        onClick={() => window.location.reload()}
                        className="w-full bg-secondary text-white py-4 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-emerald-700 transition-all"
                    >
                        <RefreshCw size={20} />
                        Refresh Page
                    </button>
                    <NavLink
                        to="/"
                        className="w-full bg-primary text-white py-4 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-slate-900 transition-all"
                    >
                        <Home size={20} />
                        Return Home
                    </NavLink>
                </div>
            </div>
        </div>
    );
};

export default ErrorPage;