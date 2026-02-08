import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';
import Logo from "../assets/images/logo.png";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Initiatives', path: '/initiatives' },
        { name: 'Gallery', path: '/gallery' },
    ];

    const activeLink = "text-primary font-bold border-b-2 border-primary pb-1";
    const normalLink = "text-slate-600 hover:text-secondary transition-colors duration-300 font-medium";

    return (
        <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    
                    {/* Logo */}
                    <NavLink to="/" className="flex items-center gap-2">
                        <img src={ Logo } alt="educraft logo" className="h-30 w-auto object-contain"/>
                        {/* <div className="flex flex-col">
                            <span className="text-xl font-black tracking-tight text-primary leading-none uppercase">
                                Educraft
                            </span>
                            <span className="text-[10px] font-bold text-accent tracking-widest uppercase">
                                Global Impact
                            </span>
                        </div> */}
                    </NavLink>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <NavLink 
                                key={link.name} 
                                to={link.path} 
                                className={({ isActive }) => (isActive ? activeLink : normalLink)}
                            >
                                {link.name}
                            </NavLink>
                        ))}
                        <NavLink
                            to="/contact"
                            className="bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-secondary transition-all shadow-md active:scale-95"
                        >
                            Contact Us
                        </NavLink>
                    </div>

                    {/* Mobile Toggle */}
                    <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-primary">
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-slate-100 p-4 space-y-2">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) => 
                                `block px-4 py-3 rounded-md font-semibold ${isActive ? "bg-slate-50 text-primary" : "text-slate-600"}`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}
                    <NavLink
                        to="/contact"
                        onClick={() => setIsOpen(false)}
                        className="block text-center bg-primary text-white py-3 rounded-md font-bold"
                    >
                        Contact Us
                    </NavLink>
                </div>
            )}
        </nav>
    );
};

export default Navbar;