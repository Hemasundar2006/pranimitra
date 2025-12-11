import React, { useState } from 'react';
import { Phone, MapPin, Mail, Send } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Thank you for contacting us. We will get back to you shortly.");
        setFormData({ name: '', phone: '', message: '' });
    };

    return (
        <div className="bg-stone-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-green-800 mb-4">Contact & Support</h1>
                    <p className="text-xl text-stone-600">We are here to help you 24/7</p>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="bg-green-800 text-white p-8 rounded-2xl shadow-lg relative overflow-hidden">
                             <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 rounded-full bg-green-700 opacity-50"></div>
                            <h2 className="text-2xl font-bold mb-6">Toll-Free Helpline</h2>
                            <div className="flex items-center gap-4 mb-2">
                                <Phone size={32} className="text-yellow-400" />
                                <span className="text-3xl md:text-4xl font-bold text-yellow-400">1800-123-4567</span>
                            </div>
                             <p className="text-green-200 mt-2">Available 24/7 for all queries.</p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-md border border-stone-100">
                             <h2 className="text-2xl font-bold text-gray-800 mb-6">Main Office</h2>
                             <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <MapPin className="text-green-600 mt-1" />
                                    <p className="text-stone-600">
                                        Prani Mitra,<br/>
                                        Plot No. 45, Village Knowledge Hub,<br/>
                                        District Center, State - 500001
                                    </p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <Mail className="text-green-600" />
                                    <p className="text-stone-600">support@pranimitra.org</p>
                                </div>
                             </div>

                             {/* Map Placeholder */}
                             <div className="mt-8 bg-stone-200 h-48 rounded-xl flex items-center justify-center text-stone-500">
                                 <div className="text-center">
                                     <MapPin size={32} className="mx-auto mb-2 opacity-50" />
                                     <p>Google Maps Embed</p>
                                 </div>
                             </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-stone-100">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                                <input 
                                    type="text" 
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                <input 
                                    type="tel" 
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                                    placeholder="Enter your mobile number"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                <textarea 
                                    rows="4"
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                                    placeholder="How can we help you?"
                                    value={formData.message}
                                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                                ></textarea>
                            </div>
                            <button 
                                type="submit" 
                                className="w-full bg-green-700 hover:bg-green-600 text-white font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
                            >
                                <Send size={20} /> Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
