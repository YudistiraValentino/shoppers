const FilterSidebar = ({ filters, onFilterChange }) => {
  // Daftar kategori yang bisa difilter
  const categories = ['Tops & T-shirts', 'Jeans', 'Sweaters', 'Boots'];

  return (
    <aside className="w-full md:w-1/4 pr-8 mb-8 md:mb-0">
      <h2 className="text-lg font-bold mb-4">Filters</h2>

      {/* Filter Kategori */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Category</h3>
        {categories.map(category => (
          <div key={category} className="flex items-center mb-2">
            <input
              type="checkbox"
              id={`category-${category}`}
              // Cek apakah kategori ini ada di dalam state 'filters'
              checked={filters.includes(category)}
              onChange={() => onFilterChange(category)}
              className="h-4 w-4 rounded border-gray-300 text-black focus:ring-black"
            />
            <label htmlFor={`category-${category}`} className="ml-3 text-sm text-gray-600">
              {category}
            </label>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default FilterSidebar;