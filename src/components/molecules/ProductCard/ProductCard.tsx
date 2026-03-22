import React from 'react';
import styles from './ProductCard.module.css';
import Image from '../../atoms/Image/Image';
import PriceTag from '../../atoms/PriceTag/PriceTag';
import Button from '../../atoms/Button/Button';

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
  category?: string;
  whatsappNumber: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ name, price, image, category, whatsappNumber }) => {
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Hello,%20I'm%20interested%20in%20ordering%20${encodeURIComponent(name)}.`;

  return (
    <div className={`${styles.card} glass`}>
      <div className={styles.imageWrapper}>
        <Image src={image} alt={name} className={styles.productImage} />
        {category && <span className={styles.badge}>{category}</span>}
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{name}</h3>
        <div className={styles.footer}>
          <PriceTag price={price} />
          <Button variant="whatsapp" size="sm" href={whatsappUrl}>
            Order Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
