import { useSearchParams } from 'react-router-dom';
import { products } from '../data/products';
import ProductList from '../components/products/ProductList';
import { useEffect, useState } from 'react';

const SearchResultsPage = ({ onProductClick }) => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');
  const [foundProducts, setFoundProducts] = useState([]);

  useEffect(() => {
    if (query) {
      const results = products.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase())
      );
      setFoundProducts(results);
    }
  }, [query]);

  return (
    <div className="container mx-auto mt-8 px-4">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">
        Search results for: <span className="italic">"{query}"</span>
      </h1>
      {foundProducts.length > 0 ? (
        <ProductList products={foundProducts} onProductClick={onProductClick} />
      ) : (
        <p>No products found matching your search.</p>
      )}
    </div>
  );
};

export default SearchResultsPage;