import { NavLink } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';
import Logo from "../assets/images/logo.png";

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
                
                {/* Mission Segment */}
                <div className="space-y-4">
                    <NavLink to="/" className="flex items-center gap-2">
                        <img src={ Logo } alt="educraft logo" className="h-30 w-auto object-contain"/>
                    </NavLink>
                    <p className="text-sm leading-relaxed">
                        <span>Educating Minds • Empowering Creativity • Impacting Futures</span>. 
                        <span>Shaping confident, creative, and culturally grounded future leaders</span>.
                    </p>
                    <div className="flex gap-4 pt-2">
                        <a href="#" className="hover:text-accent transition-colors"><Instagram size={20} /></a>
                        <a href="#" className="hover:text-accent transition-colors"><Facebook size={20} /></a>
                        <a href="#" className="hover:text-accent transition-colors"><Linkedin size={20} /></a>
                    </div>
                </div>

                {/* Sitemap */}
                <div className="space-y-4">
                    <h4 className="text-white font-bold uppercase tracking-wider text-sm">Navigation</h4>
                    <ul className="space-y-2 text-sm">
                        <li><NavLink to="/about" className="hover:text-secondary">Who We Are</NavLink></li>
                        <li><NavLink to="/services" className="hover:text-secondary">Our Services</NavLink></li>
                        <li><NavLink to="/initiatives" className="hover:text-secondary">Impact Projects</NavLink></li>
                        <li><NavLink to="/gallery" className="hover:text-secondary">Visual Gallery</NavLink></li>
                    </ul>
                </div>

                {/* Contact Segment */}
                <div className="space-y-4 text-sm">
                    <h4 className="text-white font-bold uppercase tracking-wider text-sm">Global Operations</h4>
                    <div className="flex items-start gap-3">
                        <MapPin size={18} className="text-accent shrink-0" />
                        <p>111101 Abiola Way, MRS Filling Station, Latoro Roundabout, Abeokuta, Ogun State</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Phone size={18} className="text-accent shrink-0" />
                        <p>+234 8068341006</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Mail size={18} className="text-accent shrink-0" />
                       <p>info@educraftglobalimpact.com</p>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-slate-800 text-center text-xs">
                <p>© 2026 Educraft Global Impact. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;