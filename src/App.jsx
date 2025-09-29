import { useState, useEffect } from 'react';
import { Routes, Route, Outlet, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/Homepage';
import ProductListPage from './pages/ProductListPage';
import ProductDetailModal from './components/products/ProductDetailModal';
import SearchResultsPage from './pages/SearchResultsPage';
import WishlistPage from './pages/WishlistPage';
import CartPage from './pages/CartPage';

// --- IMPOR BARU UNTUK ADMIN DAN LOGIN ---
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/admin/AdminPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import ProductManagement from './pages/admin/ProductManagement';

// Komponen Layout untuk Halaman Publik (yang punya Navbar & Footer)
const MainLayout = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  // const [isScrolled, setIsScrolled] = useState(false); // <-- 1. SUDAH TIDAK DIPERLUKAN
  const location = useLocation();

  useEffect(() => {
    // Reset scroll ke atas setiap kali pindah halaman
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // useEffect(() => { // <-- 2. BLOK INI SUDAH TIDAK DIPERLUKAN
  //   const handleScroll = () => {
  //     setIsScrolled(window.scrollY > 10);
  //   };
  //   window.addEventListener('scroll', handleScroll);
  //   return () => window.removeEventListener('scroll', handleScroll);
  // }, []);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProduct(null), 300);
  };

  return (
    <>
      {/* 3. Hapus prop isScrolled dari Navbar */}
      <Navbar /> 
      {/* 4. Hapus className="pt-20" dari <main> */}
      <main>
        <Outlet context={{ handleProductClick }} />
      </main>
      <Footer />
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
};

// --- KOMPONEN UTAMA APP ---
function App() {
  return (
    <Routes>
      {/* Rute untuk Halaman Publik (semua akan menggunakan MainLayout) */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/women" element={<ProductListPage gender="women" />} />
        <Route path="/men" element={<ProductListPage gender="men" />} />
        <Route path="/kids" element={<ProductListPage gender="kids" />} />
        <Route path="/search" element={<SearchResultsPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Route>

      {/* Rute yang berdiri sendiri (tanpa Navbar & Footer publik) */}
      <Route path="/login" element={<LoginPage />} />

      {/* Rute untuk Admin (menggunakan layout AdminPage sendiri) */}
      <Route path="/admin" element={<AdminPage />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="products" element={<ProductManagement />} />
      </Route>
    </Routes>
  );
}

export default App;