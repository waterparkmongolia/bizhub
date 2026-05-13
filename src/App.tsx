/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  TrendingUp, 
  Globe, 
  Palette, 
  Rocket, 
  CheckCircle2, 
  Clock, 
  Phone, 
  Zap,
  ArrowRight,
  XCircle,
  AlertTriangle,
  MessageCircle,
  Camera
} from "lucide-react";

const FeatureCard = ({ icon: Icon, title, description, delay = 0 }: { icon: any, title: string, description: string, delay?: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="glass-card p-8 flex flex-col gap-5 hover:border-orange-600/50 transition-all group"
  >
    <div className="w-14 h-14 rounded bg-orange-600/10 flex items-center justify-center text-orange-600 group-hover:bg-orange-600 group-hover:text-black transition-all">
      <Icon size={28} />
    </div>
    <h3 className="text-2xl font-bold text-white tracking-tight">{title}</h3>
    <p className="text-gray-400 leading-relaxed text-sm lg:text-base">{description}</p>
  </motion.div>
);

const OptionCard = ({ number, title, subtitle, isHighlight = false }: { number: string, title: string, subtitle: string, isHighlight?: boolean }) => (
  <div className={`p-6 rounded-none border-l-4 ${isHighlight ? 'border-orange-600 bg-orange-600/5' : 'border-white/10 bg-[#111]'} transition-all hover:bg-white/5`}>
    <div className="text-orange-600 font-black text-xs mb-2 tracking-[0.2em] uppercase">ХУВИЛБАР {number}</div>
    <h3 className="text-xl font-bold mb-1 text-white">{title}</h3>
    <p className="text-gray-500 text-sm font-medium">{subtitle}</p>
  </div>
);

const TypingText = ({ text, className }: { text: string, className?: string }) => {
  const characters = Array.from(text);
  
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.04 * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      x: -5,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      style={{ overflow: "hidden", display: "flex", flexWrap: "wrap" }}
      variants={container}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {characters.map((char, index) => (
        <motion.span variants={child} key={index}>
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.div>
  );
};

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [version, setVersion] = useState(1);
  const [activePopup, setActivePopup] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // Countdown timer logic
  useEffect(() => {
    const targetDate = new Date("2026-09-01T00:00:00").getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Intro version cycling
  useEffect(() => {
    if (showIntro) {
      const runSequence = async () => {
        setVersion(1);
        await new Promise(r => setTimeout(r, 2000));
        setVersion(2);
        await new Promise(r => setTimeout(r, 3000));
        setShowIntro(false);
      };
      runSequence();
    }
  }, [showIntro]);

  // Trigger popup 2 seconds after intro
  useEffect(() => {
    if (!showIntro) {
      const timer = setTimeout(() => setActivePopup('2.0'), 2000);
      return () => clearTimeout(timer);
    }
  }, [showIntro]);

  // Auto-rotate popups every 5 seconds
  useEffect(() => {
    if (activePopup) {
      const interval = setInterval(() => {
        setActivePopup(prev => {
          if (prev === '0.0') return '1.0';
          if (prev === '1.0') return '2.0';
          if (prev === '2.0') return '3.0';
          if (prev === '3.0') return '0.0';
          return '2.0';
        });
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [activePopup]);

  return (
    <div className="min-h-screen font-sans selection:bg-orange-600 selection:text-black">
      <AnimatePresence>
        {activePopup === '0.0' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-md flex items-start md:items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ type: "spring", damping: 25, stiffness: 120 }}
              className="bg-[#050505] border-2 border-white/5 w-[90%] h-[90%] p-5 md:p-8 relative overflow-y-auto my-auto flex flex-col"
            >
              <button 
                onClick={() => setActivePopup(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors z-20"
              >
                <Zap size={24} className="rotate-45" />
              </button>

              <div className="relative z-10">
                <div className="flex justify-center gap-2 mb-4 border-b border-white/5 pb-2">
                  <button className="text-[9px] font-black uppercase tracking-widest text-orange-600 py-1 px-3 border border-orange-600 bg-orange-600/10 cursor-default">
                    Бизнес 0.0
                  </button>
                  <button 
                    onClick={() => setActivePopup('1.0')}
                    className="text-[9px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors py-1 px-3 border border-white/10 hover:border-orange-600/50"
                  >
                    Бизнес 1.0
                  </button>
                  <button 
                    onClick={() => setActivePopup('2.0')}
                    className="text-[9px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors py-1 px-3 border border-white/10 hover:border-orange-600/50"
                  >
                    Бизнес 2.0
                  </button>
                  <button 
                    onClick={() => setActivePopup('3.0')}
                    className="text-[9px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors py-1 px-3 border border-white/10 hover:border-orange-600/50"
                  >
                    Бизнес 3.0
                  </button>
                </div>

                <div className="flex justify-center items-center gap-3 mb-4">
                  <h2 className="text-xl md:text-3xl font-black text-white tracking-tighter uppercase italic">БИЗНЕС <span className="text-orange-600">ШҮҮЛТҮҮР</span></h2>
                </div>

                <div className="grid grid-cols-2 gap-2 md:gap-4 mb-6 text-left">
                  <div className="bg-white/[0.03] border border-white/10 p-2 md:p-4 hover:border-orange-600/20 transition-all">
                    <div className="flex items-center gap-2 mb-1 md:mb-3">
                      <div className="bg-gray-800 text-white w-5 h-5 md:w-6 md:h-6 flex items-center justify-center font-black text-[10px] md:text-xs">1.0</div>
                      <h4 className="font-black text-white uppercase italic text-[10px] md:text-sm">Бизнес 1.0</h4>
                    </div>
                    <ul className="text-[8px] md:text-xs space-y-0.5 md:space-y-1 text-gray-500 font-bold uppercase italic mb-3">
                      <li>- Дэлгүүртэй</li>
                      <li>- Пэйжгүй</li>
                      <li>- Вэбсайтгүй</li>
                      <li>- Хандалтгүй</li>
                      <li className="text-orange-600 font-black">- Өдөрт +10</li>
                    </ul>
                    <button className="w-full py-1 text-[8px] md:text-[10px] font-black uppercase tracking-widest border border-white/10 text-gray-600 cursor-default">
                      Current
                    </button>
                  </div>

                  <div className="bg-white/[0.03] border border-white/10 p-2 md:p-4 hover:border-orange-600/20 transition-all">
                    <div className="flex items-center gap-2 mb-1 md:mb-3">
                      <div className="bg-orange-600 text-black w-5 h-5 md:w-6 md:h-6 flex items-center justify-center font-black text-[10px] md:text-xs italic">2.0</div>
                      <h4 className="font-black text-white uppercase italic text-[10px] md:text-sm">Бизнес 2.0</h4>
                    </div>
                    <ul className="text-[8px] md:text-xs space-y-0.5 md:space-y-1 text-gray-300 font-bold uppercase italic mb-3">
                      <li>- Дэлгүүртэй</li>
                      <li className="text-white">- Пэйжтэй</li>
                      <li className="text-white">- Вэбсайттай</li>
                      <li className="opacity-50">- Хандалтгүй</li>
                      <li className="text-orange-600 font-black">- Өдөрт +100К</li>
                    </ul>
                    <button 
                      onClick={() => setActivePopup('2.0')}
                      className="w-full py-1 text-[8px] md:text-[10px] font-black uppercase tracking-widest bg-orange-600 text-black hover:bg-white transition-colors"
                    >
                      Шинэчлэх
                    </button>
                  </div>

                  <div className="bg-white/[0.03] border border-white/10 p-2 md:p-4 hover:border-orange-600/20 transition-all">
                    <div className="flex items-center gap-2 mb-1 md:mb-3">
                      <div className="bg-orange-600 text-black w-5 h-5 md:w-6 md:h-6 flex items-center justify-center font-black text-[10px] md:text-xs italic">3.0</div>
                      <h4 className="font-black text-white uppercase italic text-[10px] md:text-sm">Бизнес 3.0</h4>
                    </div>
                    <ul className="text-[8px] md:text-xs space-y-0.5 md:space-y-1 text-gray-300 font-bold uppercase italic mb-3">
                      <li className="text-white">- Дэлгүүртэй</li>
                      <li className="text-white">- Пэйжтэй</li>
                      <li className="text-white">- Вэбсайттай</li>
                      <li className="text-orange-600 font-black">- Хандалттай</li>
                      <li className="text-orange-600 font-black">- Өдөрт +1М</li>
                    </ul>
                    <button className="w-full py-1 text-[8px] md:text-[10px] font-black uppercase tracking-widest border border-white/10 text-gray-700 cursor-default">
                      Удахгүй
                    </button>
                  </div>

                  <div className="bg-orange-600/5 border-2 border-orange-600/50 p-2 md:p-4 hover:border-orange-600 transition-all shadow-lg shadow-orange-600/10">
                    <div className="flex items-center gap-2 mb-1 md:mb-3">
                      <div className="bg-orange-600 text-black w-5 h-5 md:w-6 md:h-6 flex items-center justify-center font-black text-[10px] md:text-xs italic animate-pulse">4.0</div>
                      <h4 className="font-black text-orange-600 uppercase italic text-[10px] md:text-sm">Бизнес 4.0</h4>
                    </div>
                    <ul className="text-[8px] md:text-xs space-y-0.5 md:space-y-1 text-white font-black uppercase italic mb-3">
                      <li>- Дэлгүүртэй</li>
                      <li>- Пэйжтэй</li>
                      <li>- Вэбсайттай</li>
                      <li>- Хандалттай</li>
                      <li className="text-orange-600 font-black text-xs md:text-lg">- Өдөрт +3М</li>
                    </ul>
                    <button className="w-full py-1 text-[8px] md:text-[10px] font-black uppercase tracking-widest border border-orange-600/30 text-orange-600/50 cursor-default">
                      Удахгүй
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <button 
                    onClick={() => setActivePopup('2.0')}
                    className="w-full bg-orange-600 text-white hover:bg-white hover:text-black transition-all py-2 md:py-3 px-8 font-black text-center uppercase tracking-widest text-[10px] md:text-sm shadow-xl"
                  >
                    СУРГАЛТ СОНИРХОХ
                  </button>
                  <button 
                    onClick={() => setActivePopup(null)}
                    className="text-gray-600 hover:text-white transition-colors text-[9px] font-black uppercase tracking-[0.4em] py-2"
                  >
                    ХААХ
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {activePopup === '1.0' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-md flex items-start md:items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ type: "spring", damping: 25, stiffness: 120 }}
              className="bg-[#050505] border-2 border-white/5 w-[90%] h-[90%] p-5 md:p-8 relative overflow-y-auto text-center my-auto flex flex-col"
            >
              <button 
                onClick={() => setActivePopup(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors z-20"
              >
                <Zap size={24} className="rotate-45" />
              </button>

              <div className="relative z-10">
                {/* Popup Navigation Tabs */}
                <div className="flex justify-center gap-2 mb-4 border-b border-white/5 pb-2">
                  <button 
                    onClick={() => setActivePopup('0.0')}
                    className="text-[9px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors py-1 px-3 border border-white/10 hover:border-orange-600/50"
                  >
                    Бизнес 0.0
                  </button>
                  <button className="text-[9px] font-black uppercase tracking-widest text-orange-600 py-1 px-3 border border-orange-600 bg-orange-600/10 cursor-default">
                    Бизнес 1.0
                  </button>
                  <button 
                    onClick={() => setActivePopup('2.0')}
                    className="text-[9px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors py-1 px-3 border border-white/10 hover:border-orange-600/50"
                  >
                    Бизнес 2.0
                  </button>
                  <button 
                    onClick={() => setActivePopup('3.0')}
                    className="text-[9px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors py-1 px-3 border border-white/10 hover:border-orange-600/50"
                  >
                    Бизнес 3.0
                  </button>
                </div>

                <div className="flex justify-center items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-gray-800 rounded-sm flex items-center justify-center font-black text-white text-lg">1</div>
                  <h2 className="text-2xl md:text-4xl font-black text-white tracking-tighter uppercase italic">БИЗНЕС 1.0</h2>
                </div>

                <div className="mb-6 text-center">
                  <div className="flex items-center justify-center gap-2 mb-3 text-orange-600/50">
                    <AlertTriangle size={14} className="animate-pulse" />
                    <p className="text-[10px] font-black uppercase tracking-[0.4em]">Систем хоцрогдсон</p>
                  </div>
                  
                  <p className="text-gray-400 font-bold text-xs md:text-base mb-4 leading-tight italic">Хэрэглэгч та арай орчин үед</p>
                  
                  <div className="grid gap-2 max-w-sm mx-auto mb-6">
                    {[
                      { icon: MessageCircle, text: "Facebook Page-гүй" },
                      { icon: Camera, text: "Instagram хаяггүй" },
                      { icon: Globe, text: "Вэбсайтгүй" }
                    ].map((item, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * (i + 1) }}
                        className="flex items-center justify-between p-3 bg-white/[0.02] border border-white/5 group hover:border-orange-600/20 transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <item.icon size={16} className="text-gray-700 group-hover:text-orange-600 transition-colors" />
                          <span className="text-gray-400 font-bold text-xs md:text-sm tracking-tighter uppercase italic">{item.text}</span>
                        </div>
                        <XCircle size={16} className="text-red-900 group-hover:text-red-600" />
                      </motion.div>
                    ))}
                  </div>

                  <p className="text-orange-500 font-black text-lg md:text-xl mb-4 tracking-tighter uppercase italic">Явж байгаа юм биш биз?</p>
                  
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="bg-white/5 p-4 border-l-4 border-orange-600 text-left"
                  >
                    <p className="text-white font-bold leading-tight uppercase tracking-tight italic text-xs md:text-sm">
                      Тэгвэл та манай <span className="text-orange-600 font-black decoration-orange-600/30 underline underline-offset-4">Бизнес 2.0</span> сонирхоод үзээрэй
                    </p>
                  </motion.div>
                </div>

                <div className="flex flex-col gap-2">
                  <button 
                    onClick={() => setActivePopup('2.0')}
                    className="w-full bg-orange-600 text-white hover:bg-white hover:text-black transition-all py-3 px-8 font-black text-center uppercase tracking-widest text-xs md:text-sm shadow-xl"
                  >
                    Бизнес 2.0 ҮЗЭХ
                  </button>
                  <button 
                    onClick={() => setActivePopup(null)}
                    className="text-gray-600 hover:text-white transition-colors text-[9px] font-black uppercase tracking-[0.4em] py-2"
                  >
                    ХААХ
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {activePopup === '3.0' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-md flex items-start md:items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ type: "spring", damping: 25, stiffness: 120 }}
              className="bg-[#050505] border-2 border-white/5 w-[90%] h-[90%] p-5 md:p-8 relative overflow-y-auto my-auto flex flex-col"
            >
              {/* Animated Background Element */}
              <motion.div 
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.2, 1],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-24 -left-24 w-64 h-64 bg-orange-600/5 rounded-full blur-[100px] pointer-events-none" 
              />
              
              <button 
                onClick={() => setActivePopup(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors z-20"
              >
                <Zap size={24} className="rotate-45" />
              </button>

              <div className="relative z-10">
                <div className="flex gap-2 mb-4 border-b border-white/5 pb-2">
                  <button 
                    onClick={() => setActivePopup('0.0')}
                    className="text-[9px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors py-1 px-3 border border-white/10 hover:border-orange-600/50"
                  >
                    Бизнес 0.0
                  </button>
                  <button 
                    onClick={() => setActivePopup('1.0')}
                    className="text-[9px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors py-1 px-3 border border-white/10 hover:border-orange-600/50"
                  >
                    Бизнес 1.0
                  </button>
                  <button 
                    onClick={() => setActivePopup('2.0')}
                    className="text-[9px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors py-1 px-3 border border-white/10 hover:border-orange-600/50"
                  >
                    Бизнес 2.0
                  </button>
                  <button className="text-[9px] font-black uppercase tracking-widest text-orange-600 py-1 px-3 border border-orange-600 bg-orange-600/10 cursor-default">
                    Бизнес 3.0
                  </button>
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-orange-600 rounded-sm flex items-center justify-center font-black text-black text-lg">3</div>
                  <h2 className="text-2xl md:text-4xl font-black text-white tracking-tighter uppercase italic">БИЗНЕС 3.0</h2>
                </div>

                <div className="mb-6">
                  <h3 className="text-xs md:text-base font-black text-orange-500 uppercase tracking-widest mb-4 border-b border-orange-600/20 pb-2">
                    Хамрагдахын тулд дараах шаардагыг хангах ёстой
                  </h3>
                  
                  <ul className="space-y-2">
                    {[
                      "Манай сургалтыг авсан байх",
                      "Facebook Page-тэй байх",
                      "Instagram хаягтай байх",
                      "Вэбсайттай байх",
                      "Дэлгүүр лого болон branding-тэй байх"
                    ].map((item, i) => (
                      <motion.li 
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * i }}
                        className="flex items-start gap-3 group"
                      >
                        <div className="mt-1 bg-orange-600/20 p-1 group-hover:bg-orange-600 transition-colors">
                          <CheckCircle2 size={16} className="text-orange-600 group-hover:text-black transition-colors" />
                        </div>
                        <span className="text-gray-300 font-bold text-sm md:text-base leading-tight uppercase tracking-tight italic">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-4">
                  <a 
                    href="tel:99883393" 
                    className="bg-white text-black hover:bg-orange-600 transition-all py-4 px-8 font-black text-center uppercase tracking-widest text-sm md:text-base shadow-xl"
                  >
                    ШАЛГУУЛАХ
                  </a>
                  <div className="flex flex-col md:flex-row justify-center gap-4 mt-2">
                    <button 
                      onClick={() => setActivePopup('2.0')}
                      className="text-orange-500 hover:text-white font-black text-[10px] uppercase tracking-[0.2em] py-2 transition-colors flex items-center justify-center gap-2"
                    >
                      <ArrowRight size={12} className="rotate-180" /> Бизнес 2.0 супер сургалт үзэх
                    </button>
                    <button 
                      onClick={() => setActivePopup(null)}
                      className="text-gray-600 hover:text-white transition-colors text-[10px] font-black uppercase tracking-[0.4em] py-2"
                    >
                      ХААХ
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {activePopup === '2.0' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-sm flex items-start md:items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ type: "spring", damping: 20, stiffness: 100 }}
              className="bg-[#050505] border border-orange-600/30 w-[90%] h-[90%] p-5 md:p-8 relative overflow-y-auto my-auto flex flex-col"
            >
              {/* Background Accent */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />
              
              <button 
                onClick={() => setActivePopup(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
                id="close-popup"
              >
                <Zap size={24} className="rotate-45" />
              </button>

              <div className="text-center">
                <div className="flex justify-center gap-2 mb-4 border-b border-white/5 pb-2">
                  <button 
                    onClick={() => setActivePopup('0.0')}
                    className="text-[9px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors py-1 px-3 border border-white/10 hover:border-orange-600/50"
                  >
                    Бизнес 0.0
                  </button>
                  <button 
                    onClick={() => setActivePopup('1.0')}
                    className="text-[9px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors py-1 px-3 border border-white/10 hover:border-orange-600/50"
                  >
                    Бизнес 1.0
                  </button>
                  <button className="text-[9px] font-black uppercase tracking-widest text-orange-600 py-1 px-3 border border-orange-600 bg-orange-600/10 cursor-default">
                    Бизнес 2.0
                  </button>
                  <button 
                    onClick={() => setActivePopup('3.0')}
                    className="text-[9px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors py-1 px-3 border border-white/10 hover:border-orange-600/50"
                  >
                    Бизнес 3.0
                  </button>
                </div>

                <div className="inline-block bg-orange-600 text-black px-4 py-1 text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] mb-4">
                  ХЯЗГААРЛАГДМАЛ ХУГАЦААТАЙ
                </div>
                
                <h2 className="text-xl sm:text-2xl md:text-4xl font-black text-white tracking-tighter uppercase leading-tight mb-4">
                  Бизнес 2.0
                  <span className="text-gray-400 text-[10px] md:text-sm block mt-1 font-bold lowercase tracking-normal normal-case italic">таны бизнесийг дараагын түвшинд гаргах</span>
                  <span className="text-orange-600 italic block mt-1">Супер Сургалт</span>
                </h2>

                <div className="bg-white/5 border border-white/10 p-3 md:p-4 mb-4">
                  <p className="text-lg md:text-2xl font-bold text-gray-300 tracking-tight">
                    <span className="text-orange-600 font-black text-3xl md:text-5xl mr-2">90%</span> 
                    СУПЕР ХЯМДРАЛ <span className="text-white italic text-base md:text-2xl">9 САРЫН 1-н хүртэл</span>
                  </p>
                </div>

                <div className="flex justify-center gap-3 sm:gap-4 md:gap-8 mb-8 md:mb-10">
                  <div className="flex flex-col items-center">
                    <span className="text-2xl sm:text-3xl md:text-5xl font-black text-orange-600 italic">{timeLeft.days}</span>
                    <span className="text-[8px] md:text-[10px] text-gray-500 font-black uppercase tracking-widest">Өдөр</span>
                  </div>
                  <div className="text-xl md:text-4xl font-black text-white/20">:</div>
                  <div className="flex flex-col items-center">
                    <span className="text-2xl sm:text-3xl md:text-5xl font-black text-white italic">{timeLeft.hours}</span>
                    <span className="text-[8px] md:text-[10px] text-gray-500 font-black uppercase tracking-widest">Цаг</span>
                  </div>
                  <div className="text-xl md:text-4xl font-black text-white/20">:</div>
                  <div className="flex flex-col items-center">
                    <span className="text-2xl sm:text-3xl md:text-5xl font-black text-white italic">{timeLeft.minutes}</span>
                    <span className="text-[8px] md:text-[10px] text-gray-500 font-black uppercase tracking-widest">Минут</span>
                  </div>
                  <div className="text-xl md:text-4xl font-black text-white/20">:</div>
                  <div className="flex flex-col items-center">
                    <span className="text-2xl sm:text-3xl md:text-5xl font-black text-white italic">{timeLeft.seconds.toString().padStart(2, '0')}</span>
                    <span className="text-[8px] md:text-[10px] text-gray-500 font-black uppercase tracking-widest">Секунд</span>
                  </div>
                </div>

                <div className="flex flex-col gap-3 md:gap-4">
                  <a 
                    href="tel:99883393" 
                    className="bg-orange-600 hover:bg-white hover:text-black text-white py-4 md:py-5 px-6 md:px-10 rounded-sm font-black text-lg md:text-xl transition-all shadow-lg shadow-orange-600/20 uppercase tracking-tighter flex items-center justify-center gap-3"
                  >
                    ОДОО БҮРТГҮҮЛЭХ
                    <ArrowRight size={18} className="md:w-5 md:h-5" />
                  </a>
                  <div className="flex flex-col md:flex-row justify-center gap-4 mt-2">
                    <button 
                      onClick={() => setActivePopup('3.0')}
                      className="text-orange-500 hover:text-white font-black text-[10px] uppercase tracking-[0.2em] py-2 transition-colors flex items-center justify-center gap-2"
                    >
                      Бизнес 3.0 шаардлага үзэх <ArrowRight size={12} />
                    </button>
                    <button 
                      onClick={() => setActivePopup(null)}
                      className="text-gray-500 hover:text-white font-bold text-[10px] uppercase tracking-[0.2em] py-2 transition-colors"
                    >
                      ДАРАА ҮЗЬЕ
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showIntro && (
          <motion.div
            key="intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#050505] flex items-center justify-center overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {version === 1 ? (
                <motion.div
                  key="v1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center"
                >
                  <TypingText 
                    text="БИЗНЕС 1.0" 
                    className="text-4xl sm:text-6xl md:text-[10rem] font-black text-white tracking-tighter uppercase italic leading-none"
                  />
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-8 flex flex-col items-center"
                  >
                    <div className="w-1.5 h-6 bg-orange-600 animate-pulse mb-4" />
                    <span className="text-[10px] text-gray-500 font-black uppercase tracking-[0.4em] italic">Current status...</span>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key="v2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center"
                >
                  <TypingText 
                    text="БИЗНЕС 2.0" 
                    className="text-4xl sm:text-6xl md:text-[10rem] font-black text-orange-600 tracking-tighter uppercase italic leading-none"
                  />
                  <motion.div 
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="mt-12 h-1 w-64 bg-orange-600 origin-left"
                  />
                  <span className="mt-4 text-[10px] text-white/50 font-black uppercase tracking-[0.3em]">Evolution Ready</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/95 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 md:py-6 flex justify-between items-center">
          <div className="flex items-center gap-2 md:gap-4">
            <div className="w-10 h-10 md:w-14 md:h-14 bg-orange-600 rounded flex items-center justify-center font-black text-black text-xl md:text-3xl shadow-lg shadow-orange-600/20">B</div>
            <div className="text-xl sm:text-2xl md:text-4xl font-black tracking-tighter text-white">
              BUILDER <span className="text-orange-600 italic">1.0</span>
            </div>
          </div>
          <div className="flex items-center gap-3 md:gap-6">
            <div className="hidden lg:flex bg-orange-600/10 border border-orange-600/30 px-4 py-1.5 rounded-full items-center gap-2">
              <div className="w-2 h-2 bg-orange-600 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest">Зөвхөн эхний 259 дэлгүүрт</span>
            </div>
            <a href="tel:99883393" className="flex items-center gap-2 md:gap-3 bg-white text-black px-4 md:px-8 py-2 md:py-4 rounded-sm font-black hover:bg-orange-600 transition-colors uppercase text-xs sm:text-lg md:text-3xl tracking-tighter shadow-lg shadow-white/5">
              <Phone size={14} className="md:w-6 md:h-6" />
              <span>9988-3393</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-32 pb-16 md:py-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[20rem] md:w-[40rem] h-[20rem] md:h-[40rem] bg-orange-600/5 rounded-full blur-[80px] md:blur-[120px] -z-10" />
        <div className="absolute bottom-0 left-0 w-[15rem] md:w-[30rem] h-[15rem] md:h-[30rem] bg-orange-600/10 rounded-full blur-[70px] md:blur-[100px] -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full flex flex-col items-center"
            >
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="relative w-full max-w-4xl h-48 md:h-72 mb-12 md:mb-16 rounded-2xl overflow-hidden border border-white/10 group"
              >
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2000" 
                  alt="Business Growth" 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 text-left">
                  <div className="text-orange-600 font-black text-xs md:text-sm uppercase tracking-[0.4em] mb-2">Бизнес хөгжил</div>
                  <div className="text-white font-black text-xl md:text-3xl tracking-tighter uppercase italic">Дараагийн шатны стратеги</div>
                </div>
              </motion.div>

              <div className="flex justify-center gap-2 sm:gap-4 md:gap-8 mb-12 md:mb-16">
                <div className="flex flex-col items-center">
                  <span className="text-4xl sm:text-5xl md:text-8xl font-black text-orange-600 tracking-tighter italic leading-none">{timeLeft.days}</span>
                  <span className="text-[10px] md:text-xs text-gray-500 font-black uppercase tracking-widest mt-2">Өдөр</span>
                </div>
                <div className="text-3xl sm:text-4xl md:text-7xl font-black text-white/10 pt-1 leading-none">:</div>
                <div className="flex flex-col items-center">
                  <span className="text-4xl sm:text-5xl md:text-8xl font-black text-white tracking-tighter italic leading-none">{timeLeft.hours}</span>
                  <span className="text-[10px] md:text-xs text-gray-500 font-black uppercase tracking-widest mt-2">Цаг</span>
                </div>
                <div className="text-3xl sm:text-4xl md:text-7xl font-black text-white/10 pt-1 leading-none">:</div>
                <div className="flex flex-col items-center">
                  <span className="text-4xl sm:text-5xl md:text-8xl font-black text-white tracking-tighter italic leading-none">{timeLeft.minutes}</span>
                  <span className="text-[10px] md:text-xs text-gray-500 font-black uppercase tracking-widest mt-2">Минут</span>
                </div>
                <div className="text-3xl sm:text-4xl md:text-7xl font-black text-white/10 pt-1 leading-none">:</div>
                <div className="flex flex-col items-center text-orange-600/40">
                  <span className="text-4xl sm:text-5xl md:text-8xl font-black tracking-tighter italic leading-none lowercase">{timeLeft.seconds.toString().padStart(2, '0')}</span>
                  <span className="text-[10px] md:text-xs text-gray-500 font-black uppercase tracking-widest mt-2">Секунд</span>
                </div>
              </div>

              <h1 className="text-5xl sm:text-7xl md:text-[10rem] font-black mb-8 md:mb-12 leading-[0.85] tracking-tighter text-white uppercase italic">
                БИЗНЕСЭЭ<br />
                <span className="text-orange-600">ДАРААГИЙН</span><br />
                ТҮВШИНД.
              </h1>
              
              <p className="text-lg md:text-2xl text-gray-400 mb-12 md:mb-16 max-w-3xl leading-relaxed font-medium">
                Бид 3–8 цагийн дотор таны хажууд суугаад, бизнесээ өргөжүүлэх бодит технологиудыг зааж өгөх эхний <span className="text-white border-b-2 border-orange-600 pb-0.5">259</span> дэлгүүрийг хайж байна.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-8 md:gap-12 w-full">
                <a 
                  href="tel:99883393" 
                  className="w-full sm:w-auto bg-orange-600 hover:bg-white hover:text-black text-white px-12 md:px-16 py-5 md:py-6 rounded-sm font-black text-xl md:text-2xl flex items-center justify-center gap-4 transition-all active:scale-95 uppercase tracking-tight shadow-2xl shadow-orange-600/40"
                >
                  БҮРТГҮҮЛЭХ
                  <ArrowRight size={24} className="md:w-8 md:h-8" />
                </a>
                <div className="flex items-center gap-6 md:gap-8 bg-white/5 p-4 md:p-6 border border-white/10 rounded-lg">
                  <div className="bg-white text-black px-6 md:px-8 py-2 md:py-3 rounded-sm font-black text-4xl md:text-6xl">-90%</div>
                  <div className="flex flex-col text-left">
                    <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-orange-500 font-black">Тусгай санал</span>
                    <span className="text-2xl md:text-3xl font-light text-white tracking-widest">ХЯМДРАЛ</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-32 bg-[#0a0a0a] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 md:gap-12 mb-12 md:mb-20">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-7xl font-black mb-6 md:mb-8 tracking-tighter uppercase leading-[0.9]">БИД ЮУ<br /><span className="text-orange-600 italic underline decoration-white/20 underline-offset-4 md:underline-offset-8">ОЛГОХ ВЭ?</span></h2>
              <div className="flex items-center gap-4 text-gray-400 font-bold uppercase tracking-widest text-xs md:text-sm">
                <Clock size={16} className="text-orange-600 md:w-5 md:h-5 " />
                <span>3–8 цагийн эрчимтэй сургалт</span>
              </div>
            </div>
            <div className="p-6 md:p-8 border border-white/10 bg-white/5 max-w-sm">
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed font-medium italic">
                "Бид зүгээр л вэбсайт зардаггүй. Бид таны бизнесийг 2027 оны стандартад бэлтгэдэг."
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 px-0">
            <FeatureCard 
              icon={TrendingUp} 
              title="Орлого өсгөх" 
              description="Орлогоо 2 дахин өсгөх хамгийн сүүлийн үеийн аргачлал болон стратегиудыг зааж өгнө."
              delay={0.1}
            />
            <FeatureCard 
              icon={Globe} 
              title="Үнэгүй Вэбсайт" 
              description="Таны хүссэн, орчин үеийн, хэрэглэгчдэд ээлтэй вэбсайтыг бид үнэгүй хийж өгнө."
              delay={0.2}
            />
            <FeatureCard 
              icon={Palette} 
              title="Лого ба Өнгө" 
              description="Мэргэжлийн түвшинд лого зохиож, брэндийн үндсэн өнгө төрхийг тодорхойлно."
              delay={0.3}
            />
            <FeatureCard 
              icon={Rocket} 
              title="Бизнес 3.0" 
              description="2027 онд хэрэгжих Бизнес 3.0 хөтөлбөрт шууд оролцох эрхтэй болох болно."
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 md:py-32 bg-black overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-orange-600/5 blur-[120px] -z-10" />
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16 md:mb-24 relative">
            <div className="text-5xl md:text-[12rem] font-black text-white tracking-tighter uppercase leading-none opacity-[0.03] absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 select-none whitespace-nowrap z-0">EVOLUTION</div>
            <h2 className="text-4xl md:text-7xl font-black text-white tracking-tighter uppercase relative z-10">
              БИЗНЕС <span className="text-orange-600 italic">ЭВОЛЮЦИ.</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-px bg-white/10 border border-white/10">
            {/* Business 1.0 */}
            <div className="bg-black p-8 md:p-16 relative group overflow-hidden">
              <div className="absolute -right-8 -top-8 text-white/5 font-black text-9xl italic group-hover:text-white/10 transition-colors">1.0</div>
              <div className="relative z-10">
                <div className="inline-block bg-white text-black px-4 py-1 text-[10px] font-black uppercase tracking-[0.2em] mb-8">Уламжлалт</div>
                <h3 className="text-3xl md:text-5xl font-black text-white mb-10 tracking-tighter italic uppercase">Бизнес 1.0</h3>
                <ul className="space-y-8">
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] text-gray-600 font-black uppercase tracking-widest">Загвар</span>
                    <li className="flex items-center gap-4">
                      <div className="w-1.5 h-1.5 bg-gray-600 shrink-0" />
                      <p className="text-gray-400 font-black uppercase tracking-tight text-lg">Зөвхөн дэлгүүрээр бараа зарна</p>
                    </li>
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] text-gray-600 font-black uppercase tracking-widest">Хүчин чадал</span>
                    <li className="flex flex-col gap-1">
                      <div className="flex items-center gap-4">
                        <div className="w-1.5 h-1.5 bg-gray-600 shrink-0" />
                        <p className="text-2xl md:text-4xl font-black text-white italic tracking-tighter uppercase">10 - 30 ХҮН</p>
                      </div>
                      <p className="text-[10px] text-gray-600 font-black uppercase tracking-[0.2em] ml-6">/ ӨДӨРТ /</p>
                      <p className="text-[10px] text-orange-600/60 font-black uppercase tracking-[0.2em] ml-6 mt-2 italic">(Алтан байршил бол 10-100 хүртэл)</p>
                    </li>
                  </div>
                </ul>
              </div>
            </div>

            {/* Business 2.0 */}
            <div className="bg-[#0c0c0c] p-8 md:p-16 relative group overflow-hidden">
              <div className="absolute -right-8 -top-8 text-orange-600/10 font-black text-9xl italic group-hover:text-orange-600/20 transition-colors">2.0</div>
              <div className="relative z-10">
                <div className="inline-block bg-orange-600 text-black px-4 py-1 text-[10px] font-black uppercase tracking-[0.2em] mb-8">Орчин үе</div>
                <h3 className="text-3xl md:text-5xl font-black text-orange-600 mb-10 tracking-tighter italic uppercase">Бизнес 2.0</h3>
                <ul className="space-y-8">
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Загвар</span>
                    <li className="flex items-center gap-4">
                      <div className="w-1.5 h-1.5 bg-orange-600 shrink-0" />
                      <p className="text-gray-200 font-black uppercase tracking-tight text-lg">Дэлгүүр + Пэйж + Вэбсайт</p>
                    </li>
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Хүчин чадал</span>
                    <li className="flex flex-col gap-1">
                      <div className="flex items-center gap-4">
                        <div className="w-1.5 h-1.5 bg-orange-600 shrink-0" />
                        <p className="text-2xl md:text-4xl font-black text-orange-600 italic tracking-tighter uppercase">ХЯЗГААРГҮЙ</p>
                      </div>
                      <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] ml-6">/ БОЛОМЖ /</p>
                    </li>
                  </div>
                  
                  <motion.li 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="bg-orange-600/10 border-l-4 border-orange-600 p-6 mt-12 bg-white/5"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Zap size={14} className="text-orange-600" />
                      <p className="text-orange-500 text-[10px] font-black uppercase tracking-widest">Дараагийн түвшин</p>
                    </div>
                    <p className="text-white text-sm md:text-lg font-black italic leading-tight uppercase tracking-tight">
                      Манай <span className="text-orange-600 underline underline-offset-4 decoration-orange-600/30">Бизнес 3.0</span> ашиглах юм бол маш их хүн орж ирэх боломжтой
                    </p>
                  </motion.li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business 3.0 Stats Section */}
      <section className="py-20 md:py-32 bg-orange-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[50%] h-full bg-black/5 -skew-x-12 translate-x-32" />
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="flex flex-col gap-12 md:gap-20">
            <div>
              <div className="inline-block bg-black text-white px-4 py-1.5 text-xs font-black uppercase tracking-[0.3em] mb-4">Pilot Program</div>
              <h2 className="text-4xl md:text-8xl font-black text-black tracking-tighter uppercase leading-[0.8]">БИЗНЕС 3.0 –<br /><span className="text-white italic">ТУРШИЛТЫН ХӨТӨЛБӨР.</span></h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 md:gap-16">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-black/10 border-l-8 border-black p-8 md:p-12 hover:bg-black/20 transition-all"
              >
                <div className="text-6xl md:text-8xl font-black text-black tracking-tighter mb-4 italic">3.6M+</div>
                <div className="w-12 h-1 bg-white mb-6" />
                <p className="text-black text-xl md:text-2xl font-black leading-tight uppercase tracking-tight">
                  Бид нэг удаагын том хэмжээний бүүстээр <span className="text-white underline decoration-white/20 underline-offset-4">3,683,312 хүмүүс</span> зочилсон
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-black text-white p-8 md:p-12 shadow-2xl skew-y-1 hover:-translate-y-2 transition-transform"
              >
                <div className="text-6xl md:text-8xl font-black text-orange-600 tracking-tighter mb-4 italic">38.9M+</div>
                <div className="w-12 h-1 bg-orange-600 mb-6" />
                <p className="text-gray-400 text-lg md:text-xl font-bold leading-relaxed uppercase tracking-tight">
                  Манай <span className="text-white">+100 гаруй хамтрагчид</span> энэ бүүстээр нийт давхардсан тоогоор <span className="text-orange-600">38,912,373 хүмүүс</span> зочилсон байна
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Options */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="bg-[#111] border border-white/10 p-6 md:p-16 relative">
            <div className="grid lg:grid-cols-[1fr_1.5fr] gap-10 md:gap-16 items-start">
              <div>
                <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-4 md:mb-6 leading-none italic">СОНГОЛТ<br />БОЛОМЖУУД</h2>
                <p className="text-gray-500 font-medium mb-6 md:mb-8 text-sm md:text-base">Өөрийн бизнесийн онцлогт тохируулан хамтран ажиллах 3 хэлбэрийг санал болгож байна.</p>
                <div className="w-16 md:w-20 h-2 bg-orange-600" />
              </div>
              
              <div className="grid gap-4 md:gap-6">
                <OptionCard 
                  number="1" 
                  title="Сар бүр 250,000₮ ашиг" 
                  subtitle="Тогтмол өгөөжтэй, эрсдэлгүй хамтын ажиллагаа."
                />
                <OptionCard 
                  number="2" 
                  isHighlight
                  title="Ашгаа 25% : 75% хуваах" 
                  subtitle="Гүйцэтгэлд суурилсан, өндөр ашигтай түншлэл."
                />
                <OptionCard 
                  number="3" 
                  title="Таны саналыг сонсъё" 
                  subtitle="Таны бизнест тохирох тусгай нөхцөлийг хэлэлцэнэ."
                />
              </div>
            </div>

            <div className="mt-12 md:mt-20 p-6 md:p-10 bg-orange-600 text-black flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
              <div className="text-center md:text-left">
                <div className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] mb-1 md:mb-2 opacity-60">Хязгаарлагдмал</div>
                <div className="text-2xl md:text-3xl font-black uppercase tracking-tighter">Одоо бүртгүүлэх</div>
              </div>
              <a href="tel:99883393" className="w-full md:w-auto bg-black text-white px-8 md:px-10 py-3 md:py-4 font-black uppercase tracking-widest text-lg md:text-xl hover:bg-white hover:text-black transition-all text-center">
                9988-3393
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer className="py-16 md:py-32 border-t border-white/10 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-20 mb-16 md:mb-24">
            <div className="max-w-2xl">
              <div className="w-12 h-1 bg-orange-600 mb-6 md:mb-10" />
              <h2 className="text-4xl md:text-8xl font-black mb-8 md:mb-12 tracking-tighter uppercase leading-[0.8] text-white">
                Хамтдаа<br />
                <span className="text-orange-600 italic">өгсөцгөөе.</span>
              </h2>
              <div className="flex flex-wrap gap-4 md:gap-8">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-gray-600 uppercase font-black tracking-widest">Утас</span>
                  <a href="tel:99883393" className="text-2xl md:text-4xl font-black text-white hover:text-orange-600 transition-colors tracking-tighter">9988-3393</a>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-gray-600 uppercase font-black tracking-widest">Сошиал</span>
                  <a href="https://facebook.com/Daddydeveloper.dev" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xl md:text-3xl font-black text-white hover:text-orange-600 transition-colors tracking-tighter">
                    <MessageCircle size={20} className="text-orange-600" />
                    <span>FACEBOOK</span>
                  </a>
                </div>
              </div>
            </div>
            
            <div className="w-full lg:w-auto flex flex-col gap-8 lg:text-right lg:items-end pt-8 lg:pt-0 border-t lg:border-t-0 border-white/5">
              <div className="flex flex-col gap-2">
                <div className="text-[10px] text-gray-600 uppercase font-black tracking-widest">Байршил</div>
                <div className="flex items-center lg:justify-end gap-2 text-xl md:text-2xl font-bold italic tracking-tighter text-white">
                  <Globe size={18} className="text-orange-600" />
                  УЛААНБААТАР, МOНГOЛ
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="text-[10px] text-gray-600 uppercase font-black tracking-widest">Платформ</div>
                <div className="text-xl md:text-2xl font-bold text-white tracking-tighter">DADDYDEVELOPER.DEV</div>
              </div>
              <div className="text-xs text-gray-600 uppercase font-black tracking-widest max-w-[200px] leading-relaxed">
                2024 - 2027<br />
                Business Strategy
              </div>
            </div>
          </div>

          <div className="pt-8 md:pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 opacity-40 hover:opacity-100 transition-opacity">
            <div className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.2em] md:tracking-[0.4em] text-center">
              © 2026 Daddydeveloper.dev – All Rights Reserved.
            </div>
            <div className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.1em] flex gap-6 md:gap-10">
              <span className="cursor-pointer hover:text-orange-600 transition-colors">Privacy Policy</span>
              <span className="cursor-pointer hover:text-orange-600 transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
