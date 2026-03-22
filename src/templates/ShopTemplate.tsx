import React from 'react';
import Navbar from '../components/organisms/Navbar/Navbar';
import Footer from '../components/organisms/Footer/Footer';
import Button from '../components/atoms/Button/Button';
import styles from './ShopTemplate.module.css';

interface ShopTemplateProps {
  children: React.ReactNode;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const ShopTemplate: React.FC<ShopTemplateProps> = ({ children, isDarkMode, toggleTheme }) => {
  const whatsappUrl = "https://wa.me/+1234567890?text=Hello,%20I%20have%20a%20question%20about%20your%20products.";

  return (
    <div className={styles.layout}>
      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      <main className={styles.main}>
        {children}
      </main>
      <Footer />
      
      {/* Floating WhatsApp Button */}
      <div className={styles.floatingAction}>
        <Button 
          variant="whatsapp" 
          size="lg" 
          href={whatsappUrl}
          className={styles.fab}
        >
          <span>Quick Chat</span>
          <span className={styles.whatsappIcon}>💬</span>
        </Button>
      </div>

      <button 
        className={styles.backToTop} 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to Top"
      >
        ↑
      </button>
    </div>
  );
};

export default ShopTemplate;
