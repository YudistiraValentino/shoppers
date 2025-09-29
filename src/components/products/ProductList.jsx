import ProductCard from './ProductCard';

// 1. Pastikan komponen ini menerima `onProductClick` sebagai prop
const ProductList = ({ products, onProductClick }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
      {products.map((product) => (
        // 2. Pastikan `onProductClick` diteruskan ke setiap ProductCard
        <ProductCard
          key={product.id}
          product={product}
          onProductClick={onProductClick} 
        />
      ))}
    </div>
  );
};

export default ProductList;