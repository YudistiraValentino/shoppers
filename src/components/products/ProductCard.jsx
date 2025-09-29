import { useContext } from 'react';
import { Heart } from 'lucide-react';
import { WishlistContext } from '../../context/WishlistContext';

const ProductCard = ({ product, onProductClick }) => {
  const { toggleWishlist, isProductInWishlist } = useContext(WishlistContext);

  return (
    <div className="group">
      <div className="relative overflow-hidden">
        {/* 1. Bungkus gambar dengan div ini untuk rasio aspek */}
        <div onClick={() => onProductClick(product)} className="aspect-w-1 aspect-h-1 w-full bg-gray-200 cursor-pointer">
          <img
            src={product.imageUrl}
            alt={product.name}
            // 2. Class ini akan membuat gambar mengisi container tanpa distorsi
            className="w-full h-full object-cover object-center group-hover:opacity-75 transition-opacity"
          />
        </div>
        <button 
          onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }} 
          className="absolute top-2 right-2 p-2 bg-white/70 rounded-full hover:bg-white z-10"
        >
          <Heart size={18} fill={isProductInWishlist(product.id) ? 'black' : 'none'}/>
        </button>
      </div>
      <div onClick={() => onProductClick(product)} className="cursor-pointer">
        <h3 className="mt-4 text-sm text-gray-700">{product.name}</h3>
        <p className="mt-1 text-lg font-medium text-gray-900">${product.price}</p>
      </div>
    </div>
  );
};

export default ProductCard;