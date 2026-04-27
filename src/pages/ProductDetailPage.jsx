import React, { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Star, ShieldCheck, Truck, RefreshCcw, ShoppingBag, Heart, Minus, Plus, Share2, Facebook, Twitter } from 'lucide-react';
import { ProductCard, Skeleton } from '../components/ProductCard';
import { formatCurrency, cn } from '../lib/utils';
import { motion } from 'framer-motion';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const { addToCart } = useCart();

  useEffect(() => {
    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        fetch(`https://fakestoreapi.com/products/category/${data.category}`)
          .then(res => res.json())
          .then(relatedData => {
            setRelated(relatedData.filter((p) => p.id !== parseInt(id)).slice(0, 4));
            setLoading(false);
          });
      });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (loading) return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-2 gap-12">
        <Skeleton className="aspect-square rounded-3xl" />
        <div className="space-y-6">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-6 w-1/4" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    </Layout>
  );

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-slate-400 mb-8 font-medium">
          <Link to="/" className="hover:text-slate-600 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-slate-600 transition-colors">Products</Link>
          <span>/</span>
          <span className="text-slate-900 truncate max-w-[200px]">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Image Gallery */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-square bg-white rounded-[3rem] border border-slate-100 p-12 flex items-center justify-center relative group"
            >
              <img 
                src={product.image} 
                alt={product.title} 
                className="max-h-full object-contain transition-transform duration-500 group-hover:scale-110"
              />
              <button className="absolute top-8 right-8 p-3 rounded-2xl bg-white shadow-xl text-slate-400 hover:text-red-500 transition-all active:scale-90">
                <Heart className="w-6 h-6" />
              </button>
            </motion.div>
            
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="aspect-square bg-white border border-slate-100 rounded-2xl p-4 cursor-pointer hover:border-blue-600 transition-colors grayscale hover:grayscale-0">
                  <img src={product.image} className="w-full h-full object-contain" alt="" />
                </div>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 bg-indigo-500/10 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-indigo-100/20">
                Nexus Certified
              </span>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={cn("w-4 h-4 fill-current", i < Math.floor(product.rating.rate) ? "text-amber-400" : "text-slate-200")} />
                ))}
                <span className="text-xs font-bold text-slate-400 ml-1">({product.rating.count})</span>
              </div>
            </div>

            <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tighter leading-tight">
              {product.title}
            </h1>
            
            <div className="flex items-end gap-3 mb-8">
              <span className="text-4xl font-black text-indigo-600">{formatCurrency(product.price)}</span>
              <span className="text-xl text-slate-300 line-through mb-1.5">{formatCurrency(product.price * 1.2)}</span>
            </div>

            <p className="text-slate-500 leading-relaxed mb-8 text-lg font-medium">
              {product.description}
            </p>

            <div className="flex flex-col gap-8 pb-8 border-b border-slate-200/60 mb-8">
              <div className="flex items-center gap-6">
                <span className="font-bold text-slate-900 uppercase tracking-widest text-xs">Quantity</span>
                <div className="flex items-center bg-slate-100 rounded-2xl p-1.5">
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-white transition-all text-slate-600 shadow-sm"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="w-12 text-center font-black text-slate-800">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(q => q + 1)}
                    className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-white transition-all text-slate-600 shadow-sm"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => addToCart(product)}
                  className="flex-1 bg-slate-900 text-white rounded-full px-8 py-5 font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-indigo-600 transition-all shadow-xl shadow-indigo-500/10 active:scale-95"
                >
                  <ShoppingBag className="w-6 h-6" />
                  Add to Cart
                </button>
                <button className="px-8 py-5 bg-white border border-slate-200 rounded-full text-slate-600 hover:bg-slate-50 transition-all active:scale-95 shadow-sm">
                  <Heart className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { icon: ShieldCheck, title: 'Original', desc: '100% Genuine' },
                { icon: Truck, title: 'Safe Delivery', desc: 'Secure Shipping' },
                { icon: RefreshCcw, title: 'Easy Returns', desc: '7-Day Policy' }
              ].map((badge, i) => (
                <div key={i} className="flex items-center gap-3 text-xs">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100/20">
                    <badge.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 uppercase tracking-tighter">{badge.title}</h4>
                    <p className="text-slate-400 font-medium">{badge.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-20">
          <div className="flex border-b border-slate-100 mb-10 overflow-x-auto gap-12">
            {[
              { id: 'description', label: 'Description' },
              { id: 'specifications', label: 'Specifications' },
              { id: 'reviews', label: 'Reviews' }
            ].map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "pb-6 text-sm font-black uppercase tracking-widest transition-all relative",
                  activeTab === tab.id ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
                )}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-full" />
                )}
              </button>
            ))}
          </div>

          <div className="max-w-3xl">
            {activeTab === 'description' && (
              <div className="space-y-6 text-slate-500 leading-loose text-lg">
                <p>This premium {product.category} item is designed with both style and performance in mind. Using only the highest quality materials, it represents the pinnacle of modern craftsmanship.</p>
                <p>Equipped with industry-leading features, it offers an unparalleled user experience whether you're at home, work, or on the move. Join thousands of satisfied customers who have made NovaStore their primary choice for high-end lifestyle products.</p>
              </div>
            )}
            {activeTab === 'specifications' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { label: 'Category', value: product.category },
                  { label: 'Authentic', value: 'Yes' },
                  { label: 'Dimensions', value: '15 x 10 x 5 cm' },
                  { label: 'Weight', value: '450g' },
                  { label: 'Origin', value: 'Imported' },
                  { label: 'Warranty', value: '24 Months' }
                ].map((spec, i) => (
                  <div key={i} className="flex justify-between border-b border-slate-100 pb-4">
                    <span className="text-slate-400">{spec.label}</span>
                    <span className="font-bold text-slate-800 capitalize">{spec.value}</span>
                  </div>
                ))}
              </div>
            )}
            {activeTab === 'reviews' && (
              <div className="space-y-8">
                {[1, 2].map(i => (
                  <div key={i} className="p-8 bg-white border border-slate-100 rounded-3xl">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 font-bold">JD</div>
                        <div>
                          <h4 className="font-bold text-slate-900">John Doe</h4>
                          <span className="text-xs text-slate-400">2 weeks ago</span>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}
                      </div>
                    </div>
                    <p className="text-slate-500 leading-relaxed">Absolutely fantastic! Exceeded my expectations in every way. The shipping was incredibly fast and the packaging was premium. Highly recommended.</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <section>
           <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-black text-slate-900">Related Products</h2>
            <Link to="/products" className="text-sm font-bold text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-xl transition-colors">View All</Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {related.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default ProductDetail;
