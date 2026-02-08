import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: 'Partnership Inquiry',
        message: ''
    });

    const handleWhatsAppRedirect = (e) => {
        e.preventDefault();
        const phoneNumber = "2348068341006"; // Format: CountryCodePhoneNumber (no +)
        const text = `*New Inquiry from Website*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Subject:* ${formData.subject}%0A*Message:* ${formData.message}`;
        window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
    };

    return (
        <div className="bg-slate-50 min-h-screen pb-24">
            <section className="bg-primary py-20 text-white">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-black mb-4 uppercase">Get In Touch</h1>
                    <p className="text-blue-100">We would love to hear from you. Partner with us today.</p>
                </div>
            </section>
            
            <section className="max-w-7xl mx-auto px-4 mt-24">
                <div className="grid lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white p-8 rounded-3xl shadow-lg border-l-8 border-accent">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="bg-accent/10 p-3 rounded-xl text-accent">
                                    <MapPin size={24} />
                                </div>
                                <h3 className="font-black text-slate-800">Ogun State</h3>
                            </div>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                111101 Abiola Way, MRS Filling Station, Latoro Roundabout, Abẹ́òkúta.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-3xl shadow-lg border-l-8 border-secondary">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="bg-secondary/10 p-3 rounded-xl text-secondary">
                                    <MapPin size={24} />
                                </div>
                                <h3 className="font-black text-slate-800">Lagos State</h3>
                            </div>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                251/253 Ikorodu Rd, Ilupeju, LCDA Anthony bus Lagos 101233.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-3xl shadow-lg border-l-8 border-primary">
                            <div className="flex items-center gap-4 mb-4 text-primary">
                                <MessageSquare size={24} />
                                <h3 className="font-black text-slate-800">Direct Contact</h3>
                            </div>
                            <div className="space-y-2 text-slate-600 text-sm">
                                <p className="flex items-center gap-2"><Phone size={14} /> +234 8068341006</p>
                                <p className="flex items-center gap-2"><Mail size={14} /> info@educraftglobalimpact.com</p>
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="lg:col-span-2 bg-white p-12 rounded-[2.5rem] shadow-2xl border border-slate-100">
                        <form className="space-y-6" onSubmit={handleWhatsAppRedirect}>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Full Name</label>
                                    <input
                                        required
                                        type="text"
                                        className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl focus:border-primary focus:outline-none transition-all"
                                        placeholder="John Doe"
                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Email Address</label>
                                    <input 
                                        required
                                        type="email" 
                                        className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl focus:border-primary focus:outline-none transition-all" 
                                        placeholder="john@example.com"
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Inquiry Type</label>
                                <select 
                                    className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl focus:border-primary focus:outline-none"
                                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                                >
                                    <option>Partnership Inquiry</option>
                                    <option>Programme Enrollment</option>
                                    <option>Sponsorship</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Your Message</label>
                                <textarea 
                                    required
                                    rows="5" 
                                    className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl focus:border-primary focus:outline-none transition-all" 
                                    placeholder="Tell us how we can collaborate..."
                                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                                ></textarea>
                            </div>
                            <button className="w-full bg-secondary text-white font-black py-5 rounded-2xl uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-emerald-700 transition-all shadow-xl shadow-secondary/20 active:scale-[0.98]">
                                <MessageSquare size={20} />
                                Send via WhatsApp
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;