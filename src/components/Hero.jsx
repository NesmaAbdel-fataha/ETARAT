import React from 'react';
import { motion } from 'framer-motion';
import { FiChevronLeft } from 'react-icons/fi';
import inflatorImg from '../assets/images/inflator.svg';
import wheelImg from '../assets/images/wheel.svg';

const Hero = () => {
  const quickFeatures = [
    { icon: '⚡', text: 'سريع وقوي' },
    { icon: '🎯', text: 'دقة عالية' },
    { icon: '🛡️', text: 'آمن للاستخدام' },
    { icon: '🎒', text: 'محمول وخفيف' },
  ];

  // Floating particles coordinates for tech look
  const particles = [
    { x: -50, y: -80, size: 4, delay: 0 },
    { x: 120, y: -120, size: 6, delay: 1.5 },
    { x: -150, y: 150, size: 5, delay: 0.8 },
    { x: 180, y: 100, size: 3, delay: 2.2 },
    { x: 0, y: 220, size: 5, delay: 1.2 },
  ];

  const handleScrollToCTA = () => {
    const element = document.getElementById('cta');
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
    <section id="hero" className="relative min-h-screen pt-28 md:pt-36 flex items-center overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-radial-glow opacity-60 pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[600px] h-[600px] bg-radial-glow-strong opacity-40 pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10">
        
        {/* Right side: Product & Wheel Visuals (Rendered first on mobile due to RTL/LTR standard order, but we can structure normally) */}
        <div className="relative order-1 lg:order-2 flex justify-center items-center h-[350px] sm:h-[450px] lg:h-[550px]">
          
          {/* Background Rotating Wheel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -30 }}
            animate={{ opacity: 0.35, scale: 1, rotate: 360 }}
            transition={{ 
              opacity: { duration: 1.2 },
              scale: { duration: 1.2 },
              rotate: { duration: 40, repeat: Infinity, ease: "linear" }
            }}
            className="absolute w-[280px] sm:w-[400px] lg:w-[480px] h-[280px] sm:h-[400px] lg:h-[480px] z-0 select-none pointer-events-none"
          >
            <img src={wheelImg} alt="Car Wheel Background" className="w-full h-full object-contain" />
          </motion.div>

          {/* Floating Tire Inflator Product */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="relative w-[220px] sm:w-[280px] lg:w-[340px] h-[280px] sm:h-[380px] lg:h-[440px] z-10 animate-float"
          >
            <img src={inflatorImg} alt="Smart Tire Inflator" className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(30,144,255,0.3)]" />
          </motion.div>

          {/* Floating Blue Tech Particles */}
          {particles.map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0.2, 0.8, 0.2], y: [p.y, p.y - 30, p.y], x: [p.x, p.x + 10, p.x] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                delay: p.delay,
                ease: "easeInOut"
              }}
              style={{
                position: 'absolute',
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: '#1E90FF',
                borderRadius: '50%',
                boxShadow: '0 0 10px #1E90FF',
                zIndex: 5,
              }}
            />
          ))}

          {/* Tech Spec Overlay Badge */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="absolute bottom-6 right-2 sm:right-10 glass-panel px-4 py-3 rounded-[20px] flex items-center gap-3 z-20 border border-white/10"
          >
            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
            <div className="flex flex-col text-right">
              <span className="text-[10px] text-brand-gray font-semibold leading-none">مستشعر الضغط</span>
              <span className="text-sm text-white font-bold mt-1">إيقاف ذكي تلقائي</span>
            </div>
          </motion.div>
        </div>

        {/* Left side: Context details */}
        <div className="order-2 lg:order-1 text-right flex flex-col items-start justify-center">
          
          {/* Small badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-blue/10 border border-brand-blue/20 text-brand-blue text-sm font-semibold mb-6"
          >
            <span>قوة في يدك</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
          </motion.div>

          {/* Large Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.2] mb-6 font-sans"
          >
            انفخ إطارك
            <br />
            <span className="text-gradient-blue inline-block">في أي وقت</span>
            <br />
            وأي مكان
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-brand-gray text-base sm:text-lg leading-relaxed mb-8 max-w-[480px]"
          >
            منفاخ إطارات محمول متطور ومزود بشاشة رقمية ذكية. حدد الضغط المطلوب وسيقوم الجهاز بالنفخ ثم يتوقف تلقائياً لمنع الزيادة وتوفير الأمان المطلق.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-12"
          >
            <button
              onClick={handleScrollToCTA}
              className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-white bg-brand-blue hover:bg-brand-blue-hover transition-all duration-300 neon-glow-blue neon-glow-blue-hover flex items-center justify-center gap-3 cursor-pointer"
            >
              <span>اطلب الآن</span>
              <FiChevronLeft className="text-xl rotate-180" />
            </button>
          </motion.div>

          {/* Quick specs grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full border-t border-white/5 pt-8"
          >
            {quickFeatures.map((feat, idx) => (
              <div key={idx} className="flex flex-col items-start text-right">
                <span className="text-2xl mb-2">{feat.icon}</span>
                <span className="text-xs sm:text-sm font-semibold text-white">{feat.text}</span>
              </div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
