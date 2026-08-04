import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiShoppingBag } from 'react-icons/fi';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'hero', label: 'الرئيسية' },
    { id: 'features', label: 'المميزات' },
    { id: 'how-it-works', label: 'طريقة الاستخدام' },
    { id: 'about-product', label: 'عن المنتج' },
    { id: 'cta', label: 'اطلب المنتج' },
  ];

  const handleScrollTo = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-350 ${
          isScrolled
            ? 'bg-brand-black/70 backdrop-blur-md border-b border-white/5 py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex items-center justify-between">
          
          {/* Logo Section */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleScrollTo('hero')}>
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-blue to-cyan-400 p-[1.5px] neon-glow-blue">
              <div className="w-full h-full rounded-xl bg-brand-black flex items-center justify-center font-bold text-lg text-brand-blue">
                ⚡
              </div>
            </div>
            <div className="flex flex-col text-right">
              <span className="font-extrabold text-white text-lg tracking-wide leading-none">منفاخ الإطارات</span>
              <span className="font-medium text-brand-gray text-[10px] tracking-widest mt-1">محمول ذكي</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 font-sans">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleScrollTo(link.id)}
                className="text-brand-gray hover:text-white font-medium transition-colors text-sm relative group py-2 cursor-pointer"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-brand-blue transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </nav>

          {/* Left CTA / Order Button */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => handleScrollTo('cta')}
              className="relative px-6 py-2.5 rounded-full overflow-hidden group font-semibold text-white bg-brand-blue hover:bg-brand-blue-hover transition-all duration-300 neon-glow-blue neon-glow-blue-hover flex items-center gap-2 cursor-pointer"
            >
              <FiShoppingBag className="text-lg" />
              <span>اطلب الآن</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xl text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[72px] z-40 md:hidden bg-brand-black/95 backdrop-blur-lg border-t border-white/5"
          >
            <nav className="flex flex-col items-center justify-center h-[70vh] gap-8 p-6">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleScrollTo(link.id)}
                  className="text-white hover:text-brand-blue font-semibold text-xl transition-colors py-2 cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
              
              <button
                onClick={() => handleScrollTo('cta')}
                className="mt-6 px-10 py-3.5 rounded-full font-bold text-white bg-brand-blue w-full max-w-[280px] shadow-lg shadow-brand-blue/30 flex items-center justify-center gap-3 cursor-pointer"
              >
                <FiShoppingBag className="text-xl" />
                <span>اطلب الآن</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
