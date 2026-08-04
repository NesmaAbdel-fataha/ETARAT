import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';
import accessoriesImg from '../assets/images/accessories.svg';

const AboutProduct = () => {
  const checkmarks = [
    {
      title: 'أداء عالي وسرعة فائقة',
      desc: 'سرعة ضخ هائلة تصل إلى ٣٥ لتر في الدقيقة، مما يتيح تعبئة إطار السيارة بالكامل في دقائق معدودة.',
    },
    {
      title: 'خفيف الوزن وسهل الحمل',
      desc: 'تصميم أسطواني أنيق يزن فقط ٥٠٠ جرام، مما يجعله سهل التخزين في درج السيارة أو حقيبة الظهر دون عناء.',
    },
    {
      title: 'آمن وذكي بالكامل',
      desc: 'مزود بحماية ذكية ضد الحرارة الزائدة والشحن الزائد، مع صمام أمان لإحكام إغلاق تدفق الهواء.',
    },
  ];

  const accessoryDetails = [
    { name: 'خرطوم مرن مضفر', details: 'مقاوم للضغط العالي والحرارة' },
    { name: 'إبرة الكرة المعدنية', details: 'لكرات القدم والسلة والرياضات المختلفة' },
    { name: 'فوهة البالونات والألعاب', details: 'للألعاب القابلة للنفخ وحلقات السباحة' },
    { name: 'محول دراجة هوائية', details: 'مناسب لجميع صمامات الدراجات الهوائية' },
  ];

  return (
    <section id="about-product" className="relative py-24 md:py-32">
      {/* Background Radial Glow */}
      <div className="absolute top-1/3 left-10 w-[600px] h-[600px] bg-radial-glow opacity-30 pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Product Accessories SVG & Grid Details below */}
          <div className="order-2 lg:order-1 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative rounded-[20px] overflow-hidden glass-panel p-8 border border-white/5 animate-float-slow"
            >
              {/* Image */}
              <img 
                src={accessoriesImg} 
                alt="Portable Tire Inflator Accessories" 
                className="w-full h-auto object-contain max-h-[350px] drop-shadow-[0_15px_40px_rgba(30,144,255,0.15)]"
              />
            </motion.div>

            {/* Accessories Info Grid */}
            <div className="grid grid-cols-2 gap-4">
              {accessoryDetails.map((acc, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-brand-navy/40 border border-white/5 p-4 rounded-[16px] text-right"
                >
                  <span className="text-white text-xs font-bold block mb-1">{acc.name}</span>
                  <span className="text-brand-gray text-[10px]">{acc.details}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Heading and Specifications */}
          <div className="order-1 lg:order-2 text-right">
            <span className="text-brand-blue text-sm font-bold uppercase tracking-wider mb-2 block">لماذا تختارنا</span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-5xl font-black text-white mb-6 font-sans"
            >
              عن المنتج والملحقات
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-brand-gray text-base md:text-lg mb-10 leading-relaxed"
            >
              يقدم منفاخ الإطارات الذكي حلاً شاملاً لأهم متطلبات القيادة والسلامة. مزود بحزمة ملحقات متكاملة تلبي احتياجاتك في جميع المغامرات والرحلات الطويلة، مع هيكل معدني فاخر ومقاوم للصدمات.
            </motion.p>

            {/* Checklist items */}
            <div className="flex flex-col gap-6">
              {checkmarks.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  className="flex gap-4 items-start"
                >
                  {/* Icon Check */}
                  <div className="w-6 h-6 rounded-full bg-brand-blue/10 flex items-center justify-center border border-brand-blue/30 text-brand-blue mt-1 flex-shrink-0">
                    <FiCheckCircle className="text-sm" />
                  </div>
                  
                  {/* Details */}
                  <div className="flex flex-col">
                    <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-brand-gray text-sm leading-relaxed max-w-[480px]">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutProduct;
