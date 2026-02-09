import React from 'react';

const Features = () => {
  return (
    <section className="py-24 px-6 md:px-10 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1">
          <img 
            src="https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&q=80" 
            alt="Aesthetic Interior" 
            className="rounded-3xl shadow-lg w-full h-[400px] object-cover"
          />
        </div>
        <div className="flex-1">
          <h2 className="text-4xl font-bold text-[#232631] mb-6">We Create Your Home More Aesthetic</h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Furnitre power is a software as services for multipurpose business management system.
          </p>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="bg-primary/10 p-2 rounded-full h-fit mt-1">
                <div className="bg-primary w-3 h-3 rounded-full"></div>
              </div>
              <div>
                <h4 className="font-bold text-lg">Valuation Services</h4>
                <p className="text-gray-500 text-sm">Sometimes features require a short description. This can be detailed description.</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="bg-primary/10 p-2 rounded-full h-fit mt-1">
                <div className="bg-primary w-3 h-3 rounded-full"></div>
              </div>
              <div>
                <h4 className="font-bold text-lg">Development of Furniture Models</h4>
                <p className="text-gray-500 text-sm">Sometimes features require a short description. This can be detailed description.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;