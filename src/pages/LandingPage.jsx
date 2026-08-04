import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import AboutProduct from '../components/AboutProduct';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-brand-black text-white relative">
      
      {/* Sticky Header Navbar */}
      <Header />
      
      {/* Page Content with generous spacing */}
      <main className="max-w-[1280px] mx-auto px-6 md:px-10 overflow-hidden">
        
        {/* Hero Section */}
        <Hero />
        
        {/* Features Section */}
        <div className="my-28 md:my-36">
          <Features />
        </div>
        
        {/* How It Works Section */}
        <div className="my-28 md:my-36">
          <HowItWorks />
        </div>
        
        {/* About Product Section */}
        <div className="my-28 md:my-36">
          <AboutProduct />
        </div>
        
        {/* Order CTA Section */}
        <div className="my-28 md:my-36">
          <CTASection />
        </div>
        
      </main>

      {/* Footer Section */}
      <Footer />
      
    </div>
  );
};

export default LandingPage;
