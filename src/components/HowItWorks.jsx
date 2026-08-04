import React from 'react';
import { motion } from 'framer-motion';
import { FiPower, FiLink, FiSliders, FiPlay, FiCheckCircle, FiArrowLeft } from 'react-icons/fi';

const HowItWorks = () => {
  const steps = [
    {
      num: '٠١',
      icon: <FiPower className="text-3xl text-brand-blue" />,
      title: 'شغل الجهاز',
      desc: 'اضغط مطولاً على زر التشغيل الأوسط لتضيء الشاشة الرقمية الذكية فوراً.',
    },
    {
      num: '٠٢',
      icon: <FiLink className="text-3xl text-brand-blue" />,
      title: 'وصل الخرطوم',
      desc: 'ثبت خرطوم الهواء في مخرج الجهاز وقم بتوصيله بصمام إطار سيارتك.',
    },
    {
      num: '٠٣',
      icon: <FiSliders className="text-3xl text-brand-blue" />,
      title: 'حدد الضغط',
      desc: 'اختر وضعية التشغيل المناسبة (سيارة، دراجة، كرة) وحدد الضغط المطلوب.',
    },
    {
      num: '٠٤',
      icon: <FiPlay className="text-3xl text-brand-blue" />,
      title: 'اضغط تشغيل',
      desc: 'اضغط ضغطة قصيرة على زر التشغيل للبدء في ضخ الهواء بسرعة فائقة.',
    },
    {
      num: '٠٥',
      icon: <FiCheckCircle className="text-3xl text-brand-blue" />,
      title: 'يتوقف تلقائياً',
      desc: 'سيتوقف المنفاخ تلقائياً بمجرد الوصول للرقم المطلوب دون أي تدخل منك.',
    },
  ];

  return (
    <section id="how-it-works" className="relative py-24 md:py-32">
      {/* Radial glow background */}
      <div className="absolute top-10 right-10 w-[500px] h-[500px] bg-radial-glow opacity-30 pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-[600px] mx-auto mb-20">
          <span className="text-brand-blue text-sm font-bold uppercase tracking-wider mb-2 block">بساطة التشغيل</span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-black text-white mb-4"
          >
            طريقة الاستخدام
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
            ٤ خطوات بسيطة تفصلك عن ضخ الهواء وتعبئة إطاراتك بأمان وذكاء.
          </motion.p>
        </div>

        {/* Timeline Desktop Row / Mobile Carousel */}
        <div className="relative">
          {/* Main timeline connect line for desktop */}
          <div className="absolute top-[88px] right-24 left-24 h-[1px] bg-gradient-to-r from-transparent via-brand-blue/20 to-transparent hidden lg:block" />

          {/* Cards grid wrapper */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Step Card */}
                <div className="w-full glass-panel p-6 rounded-[20px] relative z-10 border border-white/5 hover:border-brand-blue/20 transition-all duration-300 group flex flex-col items-center">
                  
                  {/* Step Number Circle */}
                  <div className="absolute -top-4 right-6 w-10 h-10 rounded-full bg-brand-navy-light border border-white/10 flex items-center justify-center text-xs font-black text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-colors duration-300">
                    {step.num}
                  </div>

                  {/* Icon Circle */}
                  <div className="w-16 h-16 rounded-full bg-brand-black/60 flex items-center justify-center border border-white/5 mb-6 mt-2 group-hover:scale-110 transition-all duration-300">
                    {step.icon}
                  </div>

                  {/* Step Title */}
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-brand-blue transition-colors duration-300">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="text-brand-gray text-xs leading-relaxed max-w-[200px]">
                    {step.desc}
                  </p>
                </div>

                {/* Arrow indicator between cards on desktop */}
                {idx < 4 && (
                  <div className="absolute top-1/2 -left-4 -translate-y-1/2 hidden lg:flex items-center justify-center text-brand-blue/30 z-20">
                    <FiArrowLeft className="text-xl animate-pulse" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
