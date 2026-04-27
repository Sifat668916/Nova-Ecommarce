import React, { useState, useEffect } from 'react';
import { ShoppingCart, User, Search, Menu, X, Heart, Moon, Sun, ChevronUp } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import AIAssistant from './AIAssistant';

export const Navbar = () => {
  const { cartCount } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled 
          ? "bg-white/80 backdrop-blur-md py-2 border-slate-200" 
          : "bg-transparent py-4 border-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="text-2xl font-black tracking-tighter bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent italic">
            NOVA.
          </div>
        </Link>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 max-w-xl relative group">
          <input 
            type="text" 
            placeholder="Search for tech, fashion, and more..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-100 border-none rounded-full py-2 px-5 pl-12 focus:ring-2 focus:ring-indigo-500 transition-all outline-none text-sm"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-hover:text-indigo-600 transition-colors" />
        </form>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-600 transition-colors"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          <Link to="/auth" className="hidden md:flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold">U</div>
            <span className="text-sm font-medium group-hover:text-indigo-600 transition-colors text-slate-700">Account</span>
          </Link>
          
          <Link to="/cart" className="relative p-2 rounded-full hover:bg-slate-100 text-slate-600 transition-colors">
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white"
              >
                {cartCount}
              </motion.span>
            )}
          </Link>
          
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              <Link to="/products" className="text-lg font-medium text-slate-700" onClick={() => setIsMobileMenuOpen(false)}>Shop All</Link>
              <Link to="/categories" className="text-lg font-medium text-slate-700" onClick={() => setIsMobileMenuOpen(false)}>Categories</Link>
              <Link to="/auth" className="text-lg font-medium text-slate-700" onClick={() => setIsMobileMenuOpen(false)}>Login</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
           <Link to="/" className="flex items-center gap-2 mb-6">
            <div className="text-2xl font-black tracking-tighter bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent italic">
              NOVA.
            </div>
          </Link>
          <p className="text-sm leading-relaxed mb-6">
            Connecting you to the best in electronics and fashion. Fast delivery, easy returns, and secure payments across all of Bangladesh.
          </p>
          <div className="flex gap-4">
            {/* Social Icons Placeholder */}
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors cursor-pointer" />
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-6">Explore</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/products" className="hover:text-indigo-400 transition-colors">Digital Gear</Link></li>
            <li><Link to="/categories" className="hover:text-indigo-400 transition-colors">Style Guide</Link></li>
            <li><Link to="/about" className="hover:text-indigo-400 transition-colors">Nexus Labs</Link></li>
            <li><Link to="/contact" className="hover:text-indigo-400 transition-colors">Support</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-6">Nova Prime</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/help" className="hover:text-indigo-400 transition-colors">Free Delivery</Link></li>
            <li><Link to="/shipping" className="hover:text-indigo-400 transition-colors">Priority Access</Link></li>
            <li><Link to="/returns" className="hover:text-indigo-400 transition-colors">Prime Video</Link></li>
            <li><Link to="/terms" className="hover:text-indigo-400 transition-colors">Membership</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-6">Newsletter</h4>
          <p className="text-sm mb-4">Subscribe to get special offers and updates.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-slate-800 border-none rounded-lg px-4 py-2 flex-1 text-sm focus:ring-1 focus:ring-indigo-500 outline-none"
            />
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all">
              Join
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium">
        <p>© 2026 NovaStore marketplace. Made for the people of Bangladesh.</p>
        <div className="flex gap-6">
          <span className="hover:text-indigo-400 cursor-pointer transition-colors">Privacy Policy</span>
          <span className="hover:text-indigo-400 cursor-pointer transition-colors">Terms of Service</span>
        </div>
      </div>
    </footer>
  );
};

export const Layout = ({ children }) => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setShowScroll(window.scrollY > 400);
    };
    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navbar />
      <main className="pt-20">
        {children}
      </main>
      <Footer />
      <AIAssistant />
      
      <AnimatePresence>
        {showScroll && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-28 right-8 w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center text-indigo-600 z-40 hover:bg-slate-50 transition-colors border border-slate-100"
          >
            <ChevronUp className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};
