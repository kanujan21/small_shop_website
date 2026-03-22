import React, { useState } from 'react';
import styles from './ProductGrid.module.css';
import ProductCard from '../../molecules/ProductCard/ProductCard';
import productsData from '../../../data/products.json';

const ProductGrid: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...Array.from(new Set(productsData.map(p => p.category)))];

  const filteredProducts = filter === 'All' 
    ? productsData 
    : productsData.filter(p => p.category === filter);

  return (
    <section id="shop" className={styles.productGridSection}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Featured <span className={styles.accentText}>Collection</span></h2>
          <p className={styles.subtitle}>Handpicked items just for you.</p>
        </div>

        <div className={styles.filterBar}>
          {categories.map(category => (
            <button
              key={category}
              className={`${styles.filterButton} ${filter === category ? styles.active : ''}`}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filteredProducts.map(product => (
            <div key={product.id} className="reveal visible">
              <ProductCard
                id={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
                category={product.category}
                whatsappNumber="+1234567890" /* Placeholder */
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
