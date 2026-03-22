import { useState, useEffect } from 'react';
import './styles/base.css';
import ShopTemplate from './templates/ShopTemplate';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ContactPage from './pages/ContactPage';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  const [currentPage, setCurrentPage] = useState('home');

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handlePopState = () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      // Basic logic to decide if it's a page or a section
      if (['products', 'contact'].includes(hash)) {
        setCurrentPage(hash);
      } else {
        setCurrentPage('home');
      }
    };
    
    window.addEventListener('hashchange', handlePopState);
    handlePopState();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    return () => window.removeEventListener('hashchange', handlePopState);
  }, []);

  useEffect(() => {
    // Scroll Reveal Animation (Intersection Observer)
    const observerOptions = {
      root: null,
      threshold: 0.1,
      rootMargin: '0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    const observerItems = document.querySelectorAll('.reveal');
    observerItems.forEach((item) => observer.observe(item));

    return () => {
      observerItems.forEach((item) => observer.unobserve(item));
    };
  }, [currentPage]); // Re-run when page changes

  const renderPage = () => {
    switch (currentPage) {
      case 'products':
        return <ProductsPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <ShopTemplate isDarkMode={isDarkMode} toggleTheme={toggleTheme}>
      {renderPage()}
    </ShopTemplate>
  );
}

export default App;
