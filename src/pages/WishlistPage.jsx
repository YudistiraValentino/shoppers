import { useContext } from 'react';
import { WishlistContext } from '../context/WishlistContext';
import ProductList from '../components/products/ProductList';

// 1. Terima onProductClick sebagai props, bukan dari context
const WishlistPage = ({ onProductClick }) => {
  const { wishlistItems } = useContext(WishlistContext);

  // 2. Hapus baris "const { onProductClick } = useContext(AppContext);"

  return (
    <div className="container mx-auto mt-8 px-4">
      <h1 className="text-3xl font-bold mb-6">My Wishlist</h1>
      {wishlistItems.length > 0 ? (
        // 3. Gunakan onProductClick yang diterima dari props
        <ProductList products={wishlistItems} onProductClick={onProductClick} />
      ) : (
        <p>Your wishlist is empty.</p>
      )}
    </div>
  );
};

export default WishlistPage;