import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function ProductsPage() {
  const { selectedCategory, setCategory, searchQuery } = useStore();
  const [sort, setSort] = useState('default');

  let filtered = products.filter(p => {
    const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
    const matchSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  if (sort === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <div className="products-page">
      <div className="products-header">
        <h1 className="page-title">
          {selectedCategory === 'all' ? 'All Products' : selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
        </h1>
        <span className="results-count">{filtered.length} items</span>
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <div className="category-filters">
          {categories.map(c => (
            <button
              key={c}
              className={`cat-filter-btn ${selectedCategory === c ? 'cat-filter-active' : ''}`}
              onClick={() => setCategory(c)}
            >
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>
        <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-products">
          <div className="empty-emoji">🔍</div>
          <h3>No products found</h3>
          <p>Try a different category or search term</p>
        </div>
      ) : (
        <div className="products-grid">
          {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
