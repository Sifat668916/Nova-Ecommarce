import React, { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { ProductCard, Skeleton } from '../components/ProductCard';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Zap, TrendingUp, Award, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BANNERS, CATEGORIES, FLASH_SALE_END } from '../data/mockData';
import { cn } from '../lib/utils';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentBanner, setCurrentBanner] = useState(0);
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    fetch('https://fakestoreapi.com/products?limit=8')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });

    // Carousel auto-slide
    const interval = setInterval(() => {
      setCurrentBanner(prev => (prev + 1) % BANNERS.length);
    }, 5000);

    // Flash sale countdown
    const timerInterval = setInterval(() => {
      const difference = new Date(FLASH_SALE_END).getTime() - new Date().getTime();
      if (difference > 0) {
        setTimeLeft({
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    }, 1000);

    return () => {
      clearInterval(interval);
      clearInterval(timerInterval);
    };
  }, []);

  const nextBanner = () => setCurrentBanner(prev => (prev + 1) % BANNERS.length);
  const prevBanner = () => setCurrentBanner(prev => (prev - 1 + BANNERS.length) % BANNERS.length);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[440px] md:h-[640px] mt-2 mb-12 px-4 group">
        <div className="max-w-7xl mx-auto h-full rounded-[2.5rem] overflow-hidden shadow-2xl shadow-indigo-500/10 border border-white/20">
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentBanner}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className={cn(
                "relative w-full h-full flex flex-col md:flex-row items-center bg-indigo-900"
              )}
            >
              {/* Abstract Decorations */}
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 via-indigo-900/60 to-transparent z-10"></div>
              <div className="absolute top-[-50px] right-[-50px] w-[500px] h-[500px] bg-purple-500 rounded-full opacity-20 blur-3xl"></div>

              {/* Content */}
              <div className="flex-1 p-10 md:p-24 z-20 text-white flex flex-col justify-center gap-6">
                <motion.span 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-indigo-500/10 text-indigo-700 px-5 py-2 rounded-full text-xs font-black uppercase tracking-[0.2em] w-fit border border-indigo-200/50 backdrop-blur-sm"
                >
                  Premium Shopping Experience
                </motion.span>
                <motion.h1 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-5xl md:text-8xl font-black leading-[0.9] tracking-tighter"
                >
                  {currentBanner === 0 ? <>Shop <br/><span className="text-indigo-400">Smarter.</span></> : BANNERS[currentBanner].title}
                </motion.h1>
                <motion.p 
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.4 }}
                   className="text-lg text-indigo-100/90 max-w-md font-medium leading-relaxed"
                >
                  Discover the best electronics, fashion, and accessories at unbeatable prices. Fast delivery across Bangladesh.
                </motion.p>
                <motion.div
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.5 }}
                   className="flex gap-4 mt-4"
                >
                  <Link 
                    to="/products"
                    className="inline-flex items-center justify-center px-8 py-4 bg-white text-indigo-900 rounded-full font-black text-sm hover:bg-slate-50 transition-all active:scale-95 shadow-xl shadow-black/20"
                  >
                    Shop Now
                  </Link>
                  <button className="hidden sm:inline-flex items-center justify-center px-8 py-4 border border-white/30 text-white rounded-full font-black text-sm backdrop-blur-sm hover:bg-white/10 transition-all">
                    Learn More
                  </button>
                </motion.div>
              </div>

              {/* Image Decor */}
               <div className="absolute right-12 bottom-0 h-4/5 w-1/3 bg-slate-700/40 rounded-t-3xl transform translate-y-8 border-t border-x border-white/20 z-10 hidden lg:flex items-center justify-center backdrop-blur-xl">
                <div className="text-white/10 text-7xl italic font-black -rotate-12 select-none tracking-widest">NOVA-X</div>
              </div>

              {/* Image */}
              <div className="flex-1 w-full h-full relative overflow-hidden hidden md:block">
                <motion.img 
                  initial={{ scale: 1.1, x: 50 }}
                  animate={{ scale: 1, x: 0 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  src={BANNERS[currentBanner].image} 
                  alt="Banner" 
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60"
                />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute bottom-10 right-10 flex gap-2 z-20">
            <button onClick={prevBanner} className="p-3 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-xl text-white transition-all">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button onClick={nextBanner} className="p-3 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-xl text-white transition-all">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
          
          {/* Indicators */}
          <div className="absolute bottom-12 left-10 md:left-20 flex gap-2 z-20">
            {BANNERS.map((_, i) => (
              <div 
                key={i} 
                onClick={() => setCurrentBanner(i)}
                className={cn(
                  "h-1.5 transition-all duration-300 rounded-full cursor-pointer",
                  currentBanner === i ? "w-10 bg-white" : "w-2 bg-white/40"
                )} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Category Icons */}
      <section className="max-w-7xl mx-auto px-4 mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {CATEGORIES.map((cat) => (
            <Link 
              key={cat.id}
              to={`/products?category=${cat.id}`}
              className="group p-8 bg-white rounded-[2rem] border border-slate-200/60 flex flex-col items-center gap-5 hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-2 transition-all duration-500"
            >
              <div className="w-20 h-20 rounded-3xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 transform group-hover:rotate-6">
                 <img src={`https://api.dicebear.com/7.x/shapes/svg?seed=${cat.name}&backgroundColor=transparent`} alt="" className="w-12 h-12" />
              </div>
              <span className="font-black text-slate-800 tracking-tight">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Flash Sale Section */}
      <section className="max-w-7xl mx-auto px-4 mb-20">
        <div className="bg-white rounded-[3rem] border border-slate-200/60 overflow-hidden shadow-sm">
          <div className="p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8 bg-gradient-to-br from-indigo-50/50 to-purple-50/50">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-indigo-600 font-black uppercase tracking-[0.25em] text-[10px]">
                <Zap className="w-4 h-4 fill-current" />
                <span>Synchronized Deals</span>
              </div>
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Nexus Flash Sale</h2>
            </div>
            
            <div className="flex items-center gap-6">
              <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Deals Expire In</span>
              <div className="flex gap-3">
                {[
                  { value: timeLeft.hours, label: 'H' },
                  { value: timeLeft.minutes, label: 'M' },
                  { value: timeLeft.seconds, label: 'S' }
                ].map((t, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center font-black text-2xl shadow-xl shadow-indigo-900/20">
                      {t.value.toString().padStart(2, '0')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="p-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="aspect-square rounded-2xl" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))
            ) : (
              products.slice(4, 8).map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="max-w-7xl mx-auto px-4 mb-20 text-center">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Award, title: 'Authentic Products', desc: '100% genuine items sourced from official distributors' },
            { icon: TrendingUp, title: 'Best Prices', desc: 'We offer the most competitive prices in the market' },
            { icon: Clock, title: 'Fast Delivery', desc: 'Quick shipping and reliable delivery to your doorstep' }
          ].map((feature, i) => (
             <div key={i} className="p-10 bg-indigo-50/30 rounded-[2.5rem] border border-indigo-100/20 flex flex-col items-center gap-4 group">
               <div className="w-16 h-16 rounded-2xl bg-white shadow-xl shadow-indigo-500/5 flex items-center justify-center text-indigo-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white">
                 <feature.icon className="w-6 h-6" />
               </div>
               <div>
                 <h4 className="font-black text-slate-900 tracking-tight text-lg">{feature.title}</h4>
                 <p className="text-sm text-slate-500 mt-2 leading-relaxed">{feature.desc}</p>
               </div>
             </div>
          ))}
        </div>
      </section>

      {/* Recommended Section */}
      <section className="max-w-7xl mx-auto px-4 mb-24">
        <div className="flex items-center justify-between mb-12">
          <div className="flex flex-col gap-2">
             <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Recommended</h2>
            <p className="text-slate-400 font-medium tracking-tight">Curated based on your Nexus identity</p>
          </div>
          <Link to="/products" className="px-8 py-3 rounded-full border border-slate-200 font-black text-xs uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all duration-300">
            View All
          </Link>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-square rounded-2xl" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))
          ) : (
            products.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Home;
