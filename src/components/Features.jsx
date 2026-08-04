import React from 'react';
import { motion } from 'framer-motion';
import { FiBattery, FiZap, FiGrid, FiSliders, FiShield } from 'react-icons/fi';

const Features = () => {
  const featuresList = [
    {
      icon: <FiBattery className="text-3xl text-brand-blue" />,
      title: 'بطارية قوية وسعة ضخمة',
      desc: 'بطارية ليثيوم مدمجة بسعة كبيرة تدوم طويلاً، تمكنك من نفخ عدة إطارات بشحنة واحدة، وتعمل كمنفذ طاقة لشحن هاتفك في الطوارئ.',
    },
    {
      icon: <FiZap className="text-3xl text-brand-blue" />,
      title: 'إضاءة LED للطوارئ',
      desc: 'مزود بكشاف إضاءة LED مدمج فائق السطوع بـ 3 وضعيات (إضاءة مستمرة، فلاش تنبيه، وإشارة SOS) للعمل بكفاءة وأمان في الظلام.',
    },
    {
      icon: <FiGrid className="text-3xl text-brand-blue" />,
      title: 'متعدد الاستخدامات ذكي',
      desc: 'يأتي مع 4 فوهات مختلفة ليناسب إطارات السيارات، الدراجات النارية، الدراجات الهوائية، الكرات الرياضية، وحلقات السباحة بضغطة زر.',
    },
    {
      icon: <FiSliders className="text-3xl text-brand-blue" />,
      title: 'شاشة رقمية ذكية عالية الدقة',
      desc: 'شاشة LCD واضحة تعرض قياس ضغط الإطار الحالي في الوقت الفعلي والضغط المستهدف بوحدات قياس مختلفة (PSI, BAR, KPA, KG/CM²).',
    },
    {
      icon: <FiShield className="text-3xl text-brand-blue" />,
      title: 'نظام الإيقاف التلقائي الذكي',
      desc: 'تكنولوجيا حماية ذكية تتوقف تلقائياً عن الضخ فور الوصول للضغط المطلوب بدقة متناهية، مما يمنع زيادة النفخ ويحمي إطاراتك.',
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6, 
        ease: [0.16, 1, 0.3, 1] 
      }
    },
  };

  return (
    <section id="features" className="relative mt-[120px] mb-[120px] py-[80px]">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-radial-glow opacity-30 pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-[600px] mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-black text-white mb-4"
          >
            المميزات الاحترافية
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[3px] bg-gradient-to-r from-brand-blue to-cyan-400 mx-auto rounded-full mb-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-brand-gray text-base md:text-lg"
          >
            صُمم بأحدث التقنيات الذكية ليضمن لك تجربة سريعة، مريحة، وآمنة تماماً في مختلف الظروف.
          </motion.p>
        </div>

        {/* Features Grid Layout */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className={`grid gap-8 justify-center ${
            featuresList.length === 5 
              ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5' 
              : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'
          }`}
          style={
            featuresList.length !== 5 
              ? { gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' } 
              : {}
          }
        >
          {featuresList.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="glass-panel border border-brand-blue/15 p-8 rounded-[20px] flex flex-col items-center text-center h-full transition-all duration-300 hover:-translate-y-2 hover:border-brand-blue/45 hover:shadow-[0_0_35px_rgba(30,144,255,0.35)] cursor-pointer group"
              style={{ direction: 'rtl' }}
            >
              {/* Icon Circle Container */}
              <div className="w-14 h-14 rounded-2xl bg-brand-navy-light/80 flex items-center justify-center border border-white/5 mb-6 group-hover:border-brand-blue/30 group-hover:bg-brand-blue/5 transition-all duration-300">
                {feature.icon}
              </div>

              {/* Card Title */}
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-brand-blue transition-colors duration-300">
                {feature.title}
              </h3>

              {/* Card Description */}
              <p className="text-brand-gray text-sm leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Features;
