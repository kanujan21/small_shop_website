import React, { useState } from 'react';
import styles from './Image.module.css';

interface ImageProps {
  src: string;
  alt: string;
  className?: string;
}

const Image: React.FC<ImageProps> = ({ src, alt, className = '' }) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className={`${styles.imageContainer} ${className}`}>
      {(!loaded && !error) && <div className={styles.skeleton} />}
      {error && <div className={styles.errorPlaceholder}>📷 Image not found</div>}
      {!error && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`${styles.image} ${loaded ? styles.loaded : ''}`}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
        />
      )}
    </div>
  );
};

export default Image;
