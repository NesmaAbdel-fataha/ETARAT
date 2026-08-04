import React, { useState } from 'react';
import { FiFacebook, FiInstagram, FiTwitter, FiYoutube, FiPhone, FiMail, FiClock, FiMapPin, FiSend } from 'react-icons/fi';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const scrollToSection = (id) => {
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
    <footer className="bg-[#020509] border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-radial-glow opacity-20 pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 relative z-10">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 pb-16 text-right" style={{ direction: 'rtl' }}>
          
          {/* Column 1: About */}
          <div className="flex flex-col items-start text-right">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-brand-blue flex items-center justify-center font-bold text-white text-sm">
                ⚡
              </div>
              <span className="font-extrabold text-white text-base">منفاخ الإطارات الذكي</span>
            </div>
            <p className="text-brand-gray text-xs leading-relaxed mb-6 max-w-[240px]">
              الرفيق الأمثل لسلامتك وسلامة عائلتك على الطريق. جهاز ضخ هواء محمول ذكي ذو أداء فائق وتصميم فاخر يدوم طويلاً.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-9 h-9 rounded-lg bg-brand-navy-light/80 hover:bg-brand-blue/15 hover:text-brand-blue border border-white/5 flex items-center justify-center text-brand-gray transition-all duration-300">
                <FiFacebook size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-brand-navy-light/80 hover:bg-brand-blue/15 hover:text-brand-blue border border-white/5 flex items-center justify-center text-brand-gray transition-all duration-300">
                <FiInstagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-brand-navy-light/80 hover:bg-brand-blue/15 hover:text-brand-blue border border-white/5 flex items-center justify-center text-brand-gray transition-all duration-300">
                <FiTwitter size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-brand-navy-light/80 hover:bg-brand-blue/15 hover:text-brand-blue border border-white/5 flex items-center justify-center text-brand-gray transition-all duration-300">
                <FiYoutube size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm mb-6 border-r-2 border-brand-blue pr-3">روابط سريعة</h4>
            <ul className="flex flex-col gap-3.5 text-xs text-brand-gray">
              <li>
                <button onClick={() => scrollToSection('hero')} className="hover:text-white transition-colors cursor-pointer">الرئيسية</button>
              </li>
              <li>
                <button onClick={() => scrollToSection('features')} className="hover:text-white transition-colors cursor-pointer">المميزات</button>
              </li>
              <li>
                <button onClick={() => scrollToSection('how-it-works')} className="hover:text-white transition-colors cursor-pointer">طريقة الاستخدام</button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about-product')} className="hover:text-white transition-colors cursor-pointer">عن المنتج</button>
              </li>
              <li>
                <button onClick={() => scrollToSection('cta')} className="hover:text-white transition-colors cursor-pointer">اطلب الآن</button>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Service */}
          <div>
            <h4 className="text-white font-bold text-sm mb-6 border-r-2 border-brand-blue pr-3">خدمة العملاء</h4>
            <ul className="flex flex-col gap-3.5 text-xs text-brand-gray">
              <li><a href="#" className="hover:text-white transition-colors">الأسئلة الشائعة</a></li>
              <li><a href="#" className="hover:text-white transition-colors">سياسة الاسترجاع والضمان</a></li>
              <li><a href="#" className="hover:text-white transition-colors">تتبع حالة طلبك</a></li>
              <li><a href="#" className="hover:text-white transition-colors">شروط الاستخدام والخصوصية</a></li>
              <li><button onClick={() => scrollToSection('cta')} className="hover:text-white transition-colors cursor-pointer">الدعم الفني</button></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-white font-bold text-sm mb-6 border-r-2 border-brand-blue pr-3">معلومات التواصل</h4>
            <ul className="flex flex-col gap-4 text-xs text-brand-gray">
              <li className="flex items-center gap-3 justify-start">
                <FiPhone className="text-brand-blue text-sm flex-shrink-0" />
                <span style={{ direction: 'ltr' }}>+966 50 123 4567</span>
              </li>
              <li className="flex items-center gap-3 justify-start">
                <FiMail className="text-brand-blue text-sm flex-shrink-0" />
                <span>support@etarat-smart.com</span>
              </li>
              <li className="flex items-center gap-3 justify-start">
                <FiClock className="text-brand-blue text-sm flex-shrink-0" />
                <span>٨:٠٠ ص - ١٠:٠٠ م (يومياً)</span>
              </li>
              <li className="flex items-center gap-3 justify-start">
                <FiMapPin className="text-brand-blue text-sm flex-shrink-0" />
                <span>الرياض، المملكة العربية السعودية</span>
              </li>
            </ul>
          </div>

          {/* Column 5: Newsletter */}
          <div>
            <h4 className="text-white font-bold text-sm mb-6 border-r-2 border-brand-blue pr-3">النشرة البريدية</h4>
            <p className="text-brand-gray text-xs leading-relaxed mb-4">
              اشترك معنا للحصول على خصومات حصرية وآخر أخبار منتجاتنا.
            </p>
            {subscribed ? (
              <div className="text-emerald-500 font-bold text-xs bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-lg text-center">
                تم الاشتراك بنجاح!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <div className="relative">
                  <input
                    required
                    type="email"
                    placeholder="بريدك الإلكتروني"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-brand-navy-light/60 border border-white/10 rounded-xl px-4 py-3 text-white text-xs w-full pl-10 text-right focus:outline-none focus:border-brand-blue transition-colors"
                  />
                  <button type="submit" className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-blue hover:text-white transition-colors cursor-pointer">
                    <FiSend size={14} />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Bar: Payments & Copyright */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Copyright */}
          <div className="text-xs text-brand-gray text-center md:text-right order-2 md:order-1">
            <span>© ٢٠٢٦ جميع الحقوق محفوظة لـ </span>
            <span className="text-white font-bold">منفاخ الإطارات الذكي</span>
          </div>

          {/* Payment Icons */}
          <div className="flex items-center gap-3 order-1 md:order-2">
            {/* Visa */}
            <div className="px-3 py-1 rounded bg-white/5 border border-white/10 text-white font-bold text-[10px] tracking-widest uppercase">
              VISA
            </div>
            {/* Mastercard */}
            <div className="px-3 py-1 rounded bg-white/5 border border-white/10 text-white font-bold text-[10px] tracking-wider uppercase">
              MC
            </div>
            {/* Apple Pay */}
            <div className="px-3 py-1 rounded bg-white/5 border border-white/10 text-white font-bold text-[10px] tracking-wide">
               Pay
            </div>
            {/* Mada */}
            <div className="px-3 py-1 rounded bg-brand-blue/10 border border-brand-blue/30 text-brand-blue font-black text-[10px]">
              MADA
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
