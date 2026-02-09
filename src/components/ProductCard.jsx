import React from 'react';

const ProductCard = ({ product }) => {
  const formatPrice = (price) => `$${price}`;

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
      {/* Gambar */}
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Gambar tambah */}
        <button className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-lg hover:bg-primary hover:text-white transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
        </button>
      </div>

      {/* Detail Produk */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-dark-text truncate mb-2">{product.title}</h3>
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold text-primary">
            {formatPrice(product.price_after_discount || product.price)}
          </span>
          {product.price_after_discount && (
            <span className="text-sm text-gray-400 line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;