import { useState, useEffect } from 'react';
import ProductList from '../components/products/ProductList';
import FilterSidebar from '../components/products/FilterSidebar';
import { products } from '../data/products';

const ProductListPage = ({ gender, onProductClick }) => {
  const [initialProducts, setInitialProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedFilters, setSelectedFilters] = useState([]);

  // Filter produk berdasarkan gender dari halaman (women/men/kids)
  useEffect(() => {
    const genderSpecificProducts = products.filter(p => p.gender === gender);
    setInitialProducts(genderSpecificProducts);
    setFilteredProducts(genderSpecificProducts);
  }, [gender]);

  // Terapkan filter kategori dari sidebar
  useEffect(() => {
    if (selectedFilters.length === 0) {
      setFilteredProducts(initialProducts);
    } else {
      const filtered = initialProducts.filter(product =>
        selectedFilters.includes(product.category)
      );
      setFilteredProducts(filtered);
    }
  }, [selectedFilters, initialProducts]);

  // Fungsi untuk menangani perubahan pada checkbox filter
  const handleFilterChange = (filter) => {
    setSelectedFilters(prevFilters => {
      if (prevFilters.includes(filter)) {
        return prevFilters.filter(f => f !== filter);
      } else {
        return [...prevFilters, filter];
      }
    });
  };

  return (
    <div className="container mx-auto mt-8 flex flex-col md:flex-row px-4">
      {/* Memanggil FilterSidebar dan mengirimkan state dan fungsi yang dibutuhkan */}
      <FilterSidebar 
        filters={selectedFilters} 
        onFilterChange={handleFilterChange} 
      />
      <main className="w-full md:w-3/4 md:pl-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-6 capitalize">{gender}'s Collection</h1>
        <ProductList products={filteredProducts} onProductClick={onProductClick} />
      </main>
    </div>
  );
};

export default ProductListPage;