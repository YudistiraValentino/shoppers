import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, Search, Heart } from 'lucide-react';
import { CartContext } from '../../context/CartContext';

const Navbar = () => {
  const { cartItems } = useContext(CartContext);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${searchQuery.trim()}`);
      setSearchQuery('');
    }
  };

  const navClass = `fixed top-0 w-full z-20 p-4 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent text-white`;
  const inputClass = `bg-transparent border-b focus:outline-none border-white placeholder-white`;

  return (
    <nav className={navClass}>
      {/* Bagian Kiri */}
      <div className="flex items-center space-x-8">
        <Link to="/" className="text-2xl font-bold">SHOPPERS</Link>
        <div className="hidden md:flex space-x-6">
          <Link to="/women" className="hover:opacity-75">WOMEN</Link>
          <Link to="/men" className="hover:opacity-75">MEN</Link>
          <Link to="/kids" className="hover:opacity-75">KIDS</Link>
        </div>
      </div>
      
      {/* Bagian Kanan */}
      <div className="flex items-center space-x-4 md:space-x-6">
        <form onSubmit={handleSearchSubmit} className="relative hidden md:block">
          <input
            type="search"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={inputClass}
          />
          <button type="submit" className="absolute right-0 top-0">
            <Search size={20} />
          </button>
        </form>
        
        {/* --- ANIMASI DITAMBAHKAN DI BAWAH INI --- */}
        
        {/* 1. Wishlist: Efek 'hati berdetak' */}
        <Link to="/wishlist" className="transition-transform duration-300 ease-in-out hover:scale-125">
            <Heart size={20}/>
        </Link>
        
        {/* 2. Admin Login: Efek 'sedikit berputar' */}
        <Link to="/login" className="transition-transform duration-300 ease-in-out hover:rotate-12">
            <User size={20} />
        </Link>
        
        {/* 3. Cart: Efek 'sedikit terangkat & membesar' */}
        <Link to="/cart" className="relative transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
          <ShoppingBag size={20} />
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {cartItems.length}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;