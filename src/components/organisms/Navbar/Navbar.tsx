import React, { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

interface NavbarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isDarkMode, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Shop', href: '#products' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''} ${isMenuOpen ? styles.menuActive : ''}`}>
      <div className={`container ${styles.container}`}>
        <div className={styles.logo}>
          LANKA<span className={styles.accentText}>MULTISHOP</span>
        </div>

        <div className={`${styles.navContent} ${isMenuOpen ? styles.showMenu : ''}`}>
          <ul className={styles.navLinks}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} onClick={() => setIsMenuOpen(false)} className={styles.link}>
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <button className={styles.themeToggle} onClick={toggleTheme} aria-label="Toggle Theme">
              {isDarkMode ? '🌙' : '☀️'}
            </button>
            <a href="#shop" className={styles.cartIcon}>
              <span className={styles.cartText}>Cart</span>
              <span className={styles.cartCount}>0</span>
            </a>
          </div>
          <div className={styles.mobileFooter}>
             <div className={styles.mobileLogo}>LANKA<span className={styles.accentText}>MULTISHOP</span></div>
             <p className={styles.mobileTagline}>Premium Essentials from Sri Lanka</p>
          </div>
        </div>

        <button 
          className={`${styles.hamburger} ${isMenuOpen ? styles.active : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
