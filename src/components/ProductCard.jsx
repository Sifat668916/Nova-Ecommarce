import React from 'react';
import { ShoppingCart, Star, Heart, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { formatCurrency, cn } from '../lib/utils';
import { Link } from 'react-router-dom';


export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-slate-50 p-6">
        <img 
          src={product.image} 
          alt={product.title}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Hover Actions */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
          <button className="p-2.5 rounded-full bg-white shadow-md text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-colors">
            <Heart className="w-5 h-5" />
          </button>
          <Link to={`/product/${product.id}`} className="p-2.5 rounded-full bg-white shadow-md text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-colors">
            <Eye className="w-5 h-5" />
          </Link>
        </div>

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
           <span className="px-3 py-1 rounded-full bg-indigo-500/10 backdrop-blur-sm text-[10px] font-bold uppercase tracking-widest text-indigo-700 border border-indigo-100/20">
            {product.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-1 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star 
              key={i} 
              className={cn(
                "w-3.5 h-3.5 fill-current",
                i < Math.floor(product.rating.rate) ? "text-amber-400" : "text-slate-200"
              )} 
            />
          ))}
          <span className="text-[10px] text-slate-400 ml-1">({product.rating.count})</span>
        </div>
        
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-slate-800 line-clamp-2 min-h-[3rem] mb-3 group-hover:text-indigo-600 transition-colors">
            {product.title}
          </h3>
        </Link>
        
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-xl font-bold text-slate-900">{formatCurrency(product.price)}</span>
            <span className="text-xs text-slate-400 line-through">{formatCurrency(product.price * 1.2)}</span>
          </div>
          
          <button 
            onClick={() => addToCart(product)}
            className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center hover:bg-indigo-600 transition-all active:scale-95 group-hover:shadow-lg group-hover:shadow-indigo-500/20"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export const Skeleton = ({ className }) => (
  <div className={cn("animate-pulse bg-slate-200 rounded-lg", className)} />
);
