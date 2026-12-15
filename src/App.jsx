import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Collections } from './components/Collections';
import { FeaturedProducts } from './components/FeaturedProducts';
import { ManufacturingProcess } from './components/ManufacturingProcess';
import { WhyChooseUs } from './components/WhyChooseUs';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { ProductModal } from './components/ProductModal';

export function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [preselectedInquiry, setPreselectedInquiry] = useState(null);

  const handleExploreCategory = (category) => {
    setActiveCategory(category);
    const el = document.querySelector('#products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnquireFromProduct = (product) => {
    setSelectedProduct(null);
    setPreselectedInquiry({
      category: product.category,
      productName: product.name,
      price: product.price,
      timestamp: Date.now(),
    });
    const el = document.querySelector('#contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFilterFromModal = (category) => {
    setSelectedProduct(null);
    handleExploreCategory(category);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F5F1E9] text-[#30271F]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#353B25] focus:text-white focus:text-xs focus:uppercase focus:tracking-widest"
        >
          Skip to main content
        </a>

        <Navbar onOpenSearch={() => setIsSearchOpen(true)} />

        <main id="main-content" className="flex-1">
          <Hero />
          <Collections onExploreCategory={handleExploreCategory} />
          <FeaturedProducts
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            onViewProduct={setSelectedProduct}
            onEnquireProduct={handleEnquireFromProduct}
          />
          <ManufacturingProcess />
          <WhyChooseUs />
          <AboutSection />
          <ContactSection preselectedInquiry={preselectedInquiry} />
        </main>

        <Footer onSelectCategory={handleExploreCategory} />

        <SearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          onSelectCollection={handleExploreCategory}
          onSelectProduct={setSelectedProduct}
        />

        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onEnquire={handleEnquireFromProduct}
          onFilterCategory={handleFilterFromModal}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
