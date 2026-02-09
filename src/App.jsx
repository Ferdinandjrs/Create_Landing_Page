import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Features from './components/Features'; 
import Categories from './components/Categories';
import ProductList from './components/ProductList';
import Testimonials from './components/Testimonials'; 
import Footer from './components/Footer'; 

function App() {
  return (
    <div className="w-full min-h-screen font-sans selection:bg-primary selection:text-white">
      <Navbar />
      <HeroSection />
      <main>       
        <Features />     
        <Categories />
        <ProductList />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;