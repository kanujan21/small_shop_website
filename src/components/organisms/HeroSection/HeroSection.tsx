import React from 'react';
import styles from './HeroSection.module.css';
import Button from '../../atoms/Button/Button';

const HeroSection: React.FC = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={`container ${styles.container}`}>
        <div className={`${styles.content} reveal visible`}>
          <h1 className={styles.title}>
            Premium <span className={styles.accentText}>Lanka</span> <br />
            Essentials for Modern Life
          </h1>
          <p className={styles.subtitle}>
            Explore our curated collection of artisanal Sri Lankan products and everyday premium essentials.
          </p>
          <div className={styles.actions}>
            <Button size="lg" href="#products">Shop Now</Button>
            <Button size="lg" variant="outline" href="#contact">Contact Us</Button>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default HeroSection;
