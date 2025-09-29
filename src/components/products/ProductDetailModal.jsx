import { useState, useEffect, useContext } from 'react';
import { X, Heart } from 'lucide-react';
import { CartContext } from '../../context/CartContext';
import { WishlistContext } from '../../context/WishlistContext';

const ProductDetailModal = ({ product, isOpen, onClose }) => {
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useContext(CartContext);
  const { toggleWishlist, isProductInWishlist } = useContext(WishlistContext);

  useEffect(() => {
    if (product) {
      setSelectedSize(null);
      setSelectedColor(product.colors?.[0] || null);
      setQuantity(1);
    }
  }, [product]);

  const handleAddToCart = () => {
    if (selectedSize && selectedColor) {
      addToCart({ ...product, selectedSize, selectedColor, quantity });
      onClose();
    } else {
      alert("Silakan pilih warna dan ukuran.");
    }
  };

  return (
    // Div utama ini mengontrol animasi dan visibilitas modal
    <div
      className={`fixed top-0 right-0 w-full md:w-1/2 lg:w-1/3 h-full bg-white shadow-xl z-50 
        transition-all duration-500 ease-in-out
        ${isOpen && product ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 pointer-events-none'}`}
    >
      {/* Konten di dalamnya hanya akan dirender jika ada 'product' */}
      {product && (
        <div className="p-6 h-full flex flex-col">
          <button onClick={onClose} className="self-end text-gray-500 hover:text-black">
            <X size={24} />
          </button>

          <div className="flex-1 overflow-y-auto mt-4">
            <img src={product.imageUrl} alt={product.name} className="w-full object-cover mb-6" />
            <h2 className="text-2xl font-semibold mb-2">{product.name}</h2>
            <p className="text-xl font-medium text-gray-900 mb-4">${product.price}</p>
            
            <div className="mb-6">
              <h3 className="font-medium text-lg mb-2">Warna: {selectedColor}</h3>
              <div className="flex flex-wrap gap-2">
                {product.colors?.map(color => (
                  <button key={color} onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full border-2 ${selectedColor === color ? 'border-black' : 'border-transparent'}`}
                    style={{ backgroundColor: color.toLowerCase() }}
                  ></button>
                ))}
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="font-medium text-lg mb-2">Ukuran</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes?.map(size => (
                  <button 
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`border px-4 py-2 transition-colors duration-200
                      ${selectedSize === size ? 'bg-black text-white border-black' : 'border-gray-400 hover:bg-gray-100'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-medium text-lg mb-2">Jumlah</h3>
              <input type="number" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} min="1" className="border w-20 p-2"/>
            </div>
          </div>

          <div className="flex-shrink-0 pt-4 border-t border-gray-200 flex gap-4">
            <button onClick={handleAddToCart} className="flex-1 bg-black text-white py-3 font-semibold hover:bg-gray-800">
              TAMBAH KE KERANJANG
            </button>
            <button onClick={() => toggleWishlist(product)} className="p-3 border border-gray-400 hover:bg-gray-100">
              <Heart fill={isProductInWishlist(product.id) ? 'black' : 'none'}/>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailModal;