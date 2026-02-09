import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  const [testimoni, setTesti] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('https://lumoshive-api-furniture.vercel.app/api/testimonials?page=1&limit=1')
      .then(res => {
        if (res.data.testimonials && res.data.testimonials.length > 0) {
          setTesti(res.data.testimonials[0]);
        }
      })
      .catch(err => console.error("Error fetching testimonials:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="py-20 text-center">Loading testimonial...</div>;
  if (!testimoni) return null;

  return (
    <section className="py-24 px-6 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-[#232631] mb-16 max-w-md">
          What People Are Saying About Us
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 order-2 md:order-1">
            <div className="flex items-center gap-4 mb-8">
              <img 
                src={testimoni.image} 
                alt={testimoni.name} 
                className="w-16 h-16 rounded-full object-cover border-2 border-primary"
              />
              <div>
                <h4 className="font-bold text-xl text-[#232631]">{testimoni.name}</h4>
                <p className="text-gray-500 text-sm">{testimoni.title}</p>
              </div>
            </div>

            <div className="relative">
              <p className="text-gray-600 text-xl leading-relaxed italic">
                "{testimoni.message}"
              </p>
            </div>
            
            
            <div className="flex gap-4 mt-10">
              <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all">
                ←
              </button>
              <button className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-dark transition-all shadow-lg">
                →
              </button>
            </div>
          </div>

          
          <div className="flex-1 order-1 md:order-2 w-full">
            <div className="rounded-[40px] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80" 
                alt="Living Room" 
                className="w-full h-[450px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;