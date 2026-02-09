import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const limit = 8; 

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `https://lumoshive-api-furniture.vercel.app/api/products?page=${currentPage}&limit=${limit}`
        );
        setProducts(res.data.products);
        setTotalPages(res.data.totalPages);
      } catch (err) {
        console.error("Gagal ambil produk:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [currentPage]);

  return (
    <section className="py-24 px-6 md:px-10 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-[#232631] mb-4">All Product</h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          The products we provide only for you as our service are selected from the 
          best products with number 1 quality in the world.
        </p>
      </div>

      {loading ? (
        <div className="h-96 flex items-center justify-center text-primary font-bold">
          Loading Products...
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {products.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>


          <div className="mt-20 flex items-center justify-center gap-6">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${
                currentPage === 1 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-gray-100'
              }`}
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {[...Array(totalPages)].map((_, i) => (
                <div 
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentPage === i + 1 ? 'bg-black w-4' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${
                currentPage === totalPages ? 'opacity-30 cursor-not-allowed' : 'hover:bg-gray-100'
              }`}
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </>
      )}
    </section>
  );
};

export default ProductList;