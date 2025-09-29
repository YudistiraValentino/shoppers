import { useState, useEffect } from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import ProductList from '../components/products/ProductList';
import { products } from '../data/products';

const HomePage = () => {
  const { handleProductClick } = useOutletContext();
  const [activeCategory, setActiveCategory] = useState('All');
  const [displayedProducts, setDisplayedProducts] = useState([]);
  const categories = ['All', 'Tops & T-shirts', 'Jeans', 'Boots'];

  useEffect(() => {
    let productsToShow;
    if (activeCategory === 'All') {
      productsToShow = products.slice(0, 8);
    } else {
      productsToShow = products.filter(p => p.category === activeCategory);
    }
    setDisplayedProducts(productsToShow);
  }, [activeCategory]);

  return (
    <div>
      {/* Container utama untuk video background */}
      {/* ▼▼▼ UBAH BARIS INI ▼▼▼ */}
      <div className="relative w-full h-screen overflow-hidden">
        <video
          src="/video-dashboard.mp4"
          autoPlay
          loop
          muted
          className="absolute z-0 w-full h-full object-cover"
        >
          Browser Anda tidak mendukung tag video.
        </video>
        
        {/* Overlay Konten di atas video */}
        <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col items-center justify-center z-10 text-center p-4">
          <h1 className="text-white text-4xl md:text-5xl font-bold tracking-wider">NEW COLLECTION</h1>
          <p className="text-white text-lg mt-4 max-w-md">
            Temukan gaya terbaru untuk melengkapi penampilan Anda. Kualitas terbaik, harga terjangkau.
          </p>
          <Link 
            to="/women"
            className="mt-8 px-8 py-3 bg-white text-black font-semibold rounded-full uppercase tracking-widest hover:bg-gray-200 transition-transform duration-300 hover:scale-105"
          >
            Shop Now
          </Link>
        </div>
      </div>

      {/* Bagian konten lainnya tetap sama */}
      <div className="container mx-auto mt-16 px-4">
        <div className="flex justify-center space-x-2 md:space-x-4 mb-12 overflow-x-auto pb-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 text-sm font-semibold border-b-2 transition-colors duration-300 whitespace-nowrap
                ${activeCategory === category ? 'border-black text-black' : 'border-transparent text-gray-500 hover:text-black'}`}
            >
              {category.toUpperCase()}
            </button>
          ))}
        </div>

        <h2 className="text-2xl font-bold text-center mb-8">Featured Products</h2>
        <ProductList products={displayedProducts} onProductClick={handleProductClick} />
      </div>
    </div>
  );
};

export default HomePage;