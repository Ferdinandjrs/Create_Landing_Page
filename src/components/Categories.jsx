import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Categories = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios.get('https://lumoshive-api-furniture.vercel.app/api/category')
      .then(res => setCategories(res.data.category))
      .catch(err => console.error(err));
  }, []);

  return (
    <section className="py-32 px-10 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row gap-10">
        <div className="md:w-1/4">
          <h2 className="text-4xl font-bold mb-4">New In Store Now</h2>
          <p className="text-gray-500 mb-6">Get the latest items immediately with promo prices</p>
          <a href="#" className="font-bold border-b-2 border-black">Check All</a>
        </div>
        <div className="md:w-3/4 flex gap-6 overflow-x-auto pb-4 no-scrollbar">
          {categories.map((category, index) => (
            <div key={index} className="min-w-[240px] relative h-[380px] rounded-3xl overflow-hidden group">
              <img src={category.image} alt={category.title} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <h3 className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white font-bold text-xl">{category.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;