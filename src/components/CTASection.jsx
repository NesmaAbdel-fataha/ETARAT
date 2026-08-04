import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTruck, FiCreditCard, FiShield, FiCheckCircle } from 'react-icons/fi';
import ctaProductImg from '../assets/images/cta_product.svg';

const CTASection = () => {
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', city: '' });

  const guarantees = [
    { icon: <FiTruck className="text-xl text-brand-blue" />, text: 'شحن سريع ومجاني' },
    { icon: <FiCreditCard className="text-xl text-brand-blue" />, text: 'الدفع عند الاستلام' },
    { icon: <FiShield className="text-xl text-brand-blue" />, text: 'ضمان لمدة ١٢ شهراً' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.phone && formData.city) {
      setSubmitted(true);
    }
  };

  return (
    <section id="cta" className="relative py-24 md:py-32">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-radial-glow opacity-30 pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 relative z-10">
        
        {/* Full Width Glowing Card */}
        <div className="glass-panel rounded-[30px] p-8 md:p-16 border border-white/10 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-12 items-center neon-glow-blue">
          
          {/* Subtle blue accent borders */}
          <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-brand-blue/5 rounded-full filter blur-2xl" />
          <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-brand-blue/5 rounded-full filter blur-2xl" />

          {/* Right Column in RTL: Content and Action Form (grid cols 7) */}
          <div className="lg:col-span-7 text-right flex flex-col items-start justify-center order-2 lg:order-1">
            
            <span className="text-brand-blue text-sm font-bold uppercase tracking-wider mb-3 block">عرض محدود لفترة وجيزة</span>
            
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight font-sans">
              اطلب المنتج الآن
            </h2>
            
            <p className="text-brand-gray text-base md:text-lg mb-8 max-w-[500px]">
              لا تنتظر حتى تقع في الطوارئ على الطريق... كن مستعداً دائماً واحصل على الأمان والراحة لعائلتك في جميع مشاويرك.
            </p>

            {/* Guarantees List */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full mb-10 border-y border-white/5 py-6">
              {guarantees.map((g, idx) => (
                <div key={idx} className="flex items-center gap-3 justify-start">
                  <div className="w-10 h-10 rounded-xl bg-brand-navy-light flex items-center justify-center border border-white/5">
                    {g.icon}
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-white">{g.text}</span>
                </div>
              ))}
            </div>

            {/* Ordering Interactive Area */}
            <div className="w-full">
              <AnimatePresence mode="wait">
                {!showForm && !submitted && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    onClick={() => setShowForm(true)}
                    className="w-full sm:w-auto px-12 py-4.5 rounded-full font-bold text-white bg-brand-blue hover:bg-brand-blue-hover transition-all duration-300 neon-glow-blue neon-glow-blue-hover text-lg cursor-pointer"
                  >
                    اطلب الآن - ٢٥٩ ريال فقط
                  </motion.button>
                )}

                {showForm && !submitted && (
                  <motion.form
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    onSubmit={handleSubmit}
                    className="w-full max-w-[480px] bg-brand-navy-light/60 p-6 rounded-[20px] border border-white/5 flex flex-col gap-4 text-right"
                  >
                    <h3 className="text-white font-bold text-lg mb-2">أدخل معلومات التوصيل</h3>
                    
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-brand-gray">الاسم الكامل</label>
                      <input 
                        required
                        type="text" 
                        placeholder="مثال: محمد أحمد"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="bg-brand-black/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-blue transition-colors text-right"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-brand-gray">رقم الجوال (الواتساب)</label>
                      <input 
                        required
                        type="tel" 
                        placeholder="مثال: 0501234567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="bg-brand-black/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-blue transition-colors text-right"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-brand-gray">المدينة</label>
                      <input 
                        required
                        type="text" 
                        placeholder="مثال: الرياض"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="bg-brand-black/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-blue transition-colors text-right"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl font-bold text-white bg-brand-blue hover:bg-brand-blue-hover transition-all duration-300 shadow-md shadow-brand-blue/20 mt-2 cursor-pointer"
                    >
                      تأكيد الطلب
                    </button>
                  </motion.form>
                )}

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-[480px] bg-brand-blue/10 border border-brand-blue/30 p-6 rounded-[20px] text-center flex flex-col items-center justify-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-brand-blue/20 flex items-center justify-center text-brand-blue text-2xl">
                      <FiCheckCircle />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-xl mb-1">تم استلام طلبك بنجاح!</h3>
                      <p className="text-brand-gray text-xs">سيتواصل معك فريق خدمة العملاء خلال ٢٤ ساعة لتأكيد الطلب وتحديد موعد الشحن.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Left Column in RTL: Product Bundle Visual (grid cols 5) */}
          <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-[360px] h-auto object-contain animate-float"
            >
              <img src={ctaProductImg} alt="Tire Inflator Package Bundle" className="w-full h-full object-contain" />
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default CTASection;
