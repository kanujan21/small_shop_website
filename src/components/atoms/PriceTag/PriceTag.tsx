import React from 'react';
import styles from './PriceTag.module.css';

interface PriceTagProps {
  price: number;
  currency?: string;
  className?: string;
}

const PriceTag: React.FC<PriceTagProps> = ({ price, currency = 'Rs.', className = '' }) => {
  return (
    <div className={`${styles.priceTag} ${className}`}>
      <span className={styles.currency}>{currency}</span>
      <span className={styles.amount}>{price.toLocaleString('en-LK')}</span>
    </div>
  );
};

export default PriceTag;
