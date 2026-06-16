import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';

const ContactPage = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    toast.success('Message sent! We\'ll reply shortly.', { icon: '📨' });
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="container mx-auto px-4 pt-24 pb-16">
      <h1 className="text-4xl font-heading text-center gold-text mb-12">Contact Us</h1>
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-heading gold-text">Royal Atelier</h2>
          <div className="space-y-4 mt-4">
            <p className="flex items-center gap-2"><MapPin size={18} /> Jaipur, Rajasthan, India</p>
            <p className="flex items-center gap-2"><Phone size={18} /> +91 11 4000 8000</p>
            <p className="flex items-center gap-2"><Mail size={18} /> royal@opulence.com</p>
          </div>
          <div className="mt-8">
            <h3 className="font-heading gold-text">Showroom Hours</h3>
            <p>Mon-Sat: 10am - 7pm</p>
            <p>Sunday: By Appointment</p>
          </div>
        </div>
        <div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" placeholder="Name" required className="w-full p-3 bg-cardBg border border-secondary/50 rounded-lg focus:outline-none focus:border-secondary" />
            <input type="email" placeholder="Email" required className="w-full p-3 bg-cardBg border border-secondary/50 rounded-lg" />
            <textarea rows="4" placeholder="Message" required className="w-full p-3 bg-cardBg border border-secondary/50 rounded-lg"></textarea>
            <button type="submit" className="gold-button">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;