 import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Hero = () => {
  const [headerData, setHeaderData] = useState(null);
  const [statsData, setStatsData] = useState(null);

  useEffect(() => {
    axios.get('https://lumoshive-api-furniture.vercel.app/api/header')
      .then(res => setHeaderData(res.data))
      .catch(err => console.error(err));

    axios.get('https://lumoshive-api-furniture.vercel.app/api/data')
      .then(res => setStatsData(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!headerData || !statsData) return <div className="h-screen bg-gray-900" />;

  return (
    <header className="relative min-h-screen flex flex-col justify-center items-center">
      <img 
        src={headerData.banner} 
        alt="Hero Furniture" 
        className="absolute inset-0 w-full h-full object-cover brightness-50"
      />
      
      <div className="relative z-10 text-center text-white px-4 max-w-4xl">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">{headerData.title}</h1>
        <p className="text-lg opacity-80 mb-8">{headerData.description}</p>
        <button className="bg-white/20 backdrop-blur-md border border-white/30 px-10 py-4 rounded-lg font-bold hover:bg-white hover:text-black transition-all">
          Shop Now
        </button>
      </div>

      <div className="absolute -bottom-16 w-11/12 max-w-5xl bg-primary grid grid-cols-2 md:grid-cols-4 gap-4 p-8 rounded-2xl shadow-2xl text-white">
        <div className="text-center border-r border-white/20">
          <div className="text-3xl font-bold">{statsData.experience}</div>
          <div className="text-xs opacity-70">Year Experience</div>
        </div>
        <div className="text-center border-r border-white/20">
          <div className="text-3xl font-bold">{statsData.country}</div>
          <div className="text-xs opacity-70">Opened in Country</div>
        </div>
        <div className="text-center border-r border-white/20">
          <div className="text-3xl font-bold">{statsData.sold}</div>
          <div className="text-xs opacity-70">Furniture Sold</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold">{statsData.variant}</div>
          <div className="text-xs opacity-70">Variant Furniture</div>
        </div>
      </div>
    </header>
  );
};

export default Hero;