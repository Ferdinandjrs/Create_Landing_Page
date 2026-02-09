import React, { useState } from 'react';
import axios from 'axios';
import { Instagram, Facebook, Twitter, Github } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();

    if (!email.includes('@') || !email.includes('.')) {
    setMessage("Tolong masukkan format email yang benar!");
    return;
    }

    try {
      const res = await axios.post('https://lumoshive-api-furniture.vercel.app/api/subscribe', { 
        email: email 
      });
      setMessage(res.data.message);
      setEmail('');
    } catch (err) {
      setMessage("Gagal berlangganan. Cek format email Anda.");
    }
  };

  return (
    <footer className="w-full">
      <div className="bg-[#416460] py-16 px-6 md:px-10 flex flex-col items-center text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-2">Get more discount</h2>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Off your order</h2>
        <p className="mb-8 opacity-90">Join our mailing list</p>
        
        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-0 w-full max-w-lg overflow-hidden rounded-lg">
          <input 
            type="email" 
            placeholder="Your email address" 
            className="flex-1 px-6 py-4 text-black outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button className="bg-[#232631] px-8 py-4 font-bold hover:bg-black transition-all">
            Shop Now
          </button>
        </form>
        {message && <p className="mt-4 text-sm text-green-300">{message}</p>}
      </div>

      <div className="bg-[#232631] text-white pt-16 pb-8 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center border-b border-gray-700 pb-10 mb-12">
            <h2 className="text-2xl font-bold">FurniShop</h2>
            <div className="flex gap-4">
              <div className="bg-white/10 p-2 rounded-full cursor-pointer hover:bg-primary"><Instagram size={18} /></div>
              <div className="bg-white/10 p-2 rounded-full cursor-pointer hover:bg-primary"><Facebook size={18} /></div>
              <div className="bg-white/10 p-2 rounded-full cursor-pointer hover:bg-primary"><Twitter size={18} /></div>
              <div className="bg-white/10 p-2 rounded-full cursor-pointer hover:bg-primary"><Github size={18} /></div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-10 text-sm opacity-80 mb-16">
            <div>
              <h4 className="font-bold text-white mb-6">Our Products</h4>
              <ul className="space-y-4"><li>The Support Suite</li><li>The Sales Suite</li><li>Support</li><li>Guide</li></ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6">Top Features</h4>
              <ul className="space-y-4"><li>Ticketing System</li><li>Knowledge Base</li><li>Community Forums</li><li>Help Desk Software</li></ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6">Resources</h4>
              <ul className="space-y-4"><li>Product Support</li><li>Request Demo</li><li>Library</li><li>Peoplepower Blog</li></ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6">Company</h4>
              <ul className="space-y-4"><li>About Us</li><li>Press</li><li>Investors</li><li>Events</li></ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6">Favourite Things</h4>
              <ul className="space-y-4"><li>For Enterprise</li><li>For Startups</li><li>For Benchmark</li><li>For Small Business</li></ul>
            </div>
          </div>

          <p className="text-center text-xs opacity-50 border-t border-gray-700 pt-8">
            © NameBrand 2022 - All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;