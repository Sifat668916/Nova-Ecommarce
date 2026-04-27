import React from 'react';
import { Layout } from '../components/Layout';
import { useCart } from '../context/CartContext';
import { Trash2, Minus, Plus, ArrowRight, ShoppingBag, Truck, ShieldCheck, RefreshCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency, cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = React.useState('bkash');
  const [isOrdered, setIsOrdered] = React.useState(false);
  const [shippingInfo, setShippingInfo] = React.useState({
    name: '',
    phone: '',
    address: '',
    city: 'Dhaka',
  });
  const [errors, setErrors] = React.useState({});

  const shippingCost = cartTotal > 500 ? 0 : 60;
  const tax = cartTotal * 0.05;
  const finalTotal = cartTotal + shippingCost + tax;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!shippingInfo.name) newErrors.name = 'Name is required';
    if (!shippingInfo.phone) newErrors.phone = 'Phone is required';
    if (!shippingInfo.address) newErrors.address = 'Address is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = () => {
    if (validate()) {
      setIsOrdered(true);
      window.scrollTo(0, 0);
      // In a real app, you'd send this to a server
      console.log('Order Placed:', { cart, shippingInfo, paymentMethod, finalTotal });
      // clearCart() would happen after some delay or on closing success screen
    }
  };

  if (isOrdered) {
    return (
      <Layout>
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 text-green-600"
          >
            <ShieldCheck className="w-12 h-12" />
          </motion.div>
          <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">Order Placed Successfully!</h1>
          <p className="text-lg text-slate-600 mb-10 font-medium">Thank you for your purchase, {shippingInfo.name}. Your order will reach your doorstep via {paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod}.</p>
          
          <div className="bg-slate-50 rounded-[2.5rem] p-10 mb-10 text-left border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-4 uppercase tracking-widest text-xs">Delivery Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm">
              <div>
                <p className="text-slate-400 mb-1">Name</p>
                <p className="font-bold text-slate-900">{shippingInfo.name}</p>
              </div>
              <div>
                <p className="text-slate-400 mb-1">Phone</p>
                <p className="font-bold text-slate-900">{shippingInfo.phone}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-slate-400 mb-1">Address</p>
                <p className="font-bold text-slate-900">{shippingInfo.address}, {shippingInfo.city}</p>
              </div>
              <div>
                <p className="text-slate-400 mb-1">Estimated Arrival</p>
                <p className="font-bold text-indigo-600 italic">2-3 Business Days</p>
              </div>
              <div>
                <p className="text-slate-400 mb-1">Total Paid/Payable</p>
                <p className="font-bold text-slate-900">{formatCurrency(finalTotal)}</p>
              </div>
            </div>
          </div>

          <button 
            onClick={() => {
              clearCart();
              setIsOrdered(false);
            }}
            className="inline-flex items-center gap-3 px-10 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-indigo-600 transition-all shadow-xl shadow-indigo-500/10"
          >
            Go Back Home
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </Layout>
    );
  }

  if (cart.length === 0) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-8 border border-dashed border-slate-300">
            <ShoppingBag className="w-10 h-10 text-slate-300" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 mb-4">Your bag is empty</h1>
          <p className="text-slate-500 mb-10 max-w-sm mx-auto">Start your shopping journey today! Pick something amazing from our collection.</p>
          <Link 
            to="/products"
            className="inline-flex items-center gap-3 px-10 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-blue-600 transition-all shadow-xl shadow-blue-500/10 active:scale-95"
          >
            Explore Products
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </Layout>
    );
  }

  const paymentMethods = [
    { id: 'bkash', name: 'bKash', color: 'bg-[#D12053]' },
    { id: 'nagad', name: 'Nagad', color: 'bg-[#ED1C24]' },
    { id: 'rocket', name: 'Rocket', color: 'bg-[#8B2385]' },
    { id: 'cod', name: 'Cash on Delivery', color: 'bg-slate-700' },
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">My Shopping Bag</h1>
          <button 
            onClick={clearCart}
            className="text-sm font-bold text-slate-400 hover:text-red-500 transition-colors"
          >
            Clear Bag
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white rounded-[2rem] border border-slate-100 p-6 flex flex-col md:flex-row items-center gap-8 group hover:shadow-xl hover:shadow-slate-200/50 transition-all"
                >
                  <div className="w-40 h-40 bg-slate-50 rounded-3xl p-6 flex items-center justify-center relative flex-shrink-0 overflow-hidden">
                    <img src={item.image} alt={item.title} className="max-h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  
                  <div className="flex-1 flex flex-col gap-4">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h3 className="font-bold text-slate-900 text-lg line-clamp-1 group-hover:text-indigo-600 transition-colors">
                          <Link to={`/product/${item.id}`}>{item.title}</Link>
                        </h3>
                        <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">{item.category}</span>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="p-2.5 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-6 mt-auto">
                      <div className="flex items-center bg-slate-100 rounded-xl p-1">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white transition-all text-slate-600 shadow-sm"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-10 text-center font-bold text-slate-800 text-sm">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white transition-all text-slate-600 shadow-sm"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <div className="text-right">
                        <span className="block text-2xl font-black text-slate-900 tracking-tighter">{formatCurrency(item.price * item.quantity)}</span>
                        <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-widest">{formatCurrency(item.price)} per unit</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {/* Free Delivery Banner */}
            {cartTotal < 500 && (
              <div className="p-8 bg-indigo-50 border border-indigo-100/50 rounded-[2.5rem] flex flex-col sm:flex-row items-center gap-6 text-indigo-700 relative overflow-hidden group">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-xl shadow-indigo-500/10 flex items-center justify-center flex-shrink-0 group-hover:rotate-12 transition-transform">
                  <Truck className="w-6 h-6" />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <p className="text-xl font-black tracking-tight">Free Delivery Magic</p>
                  <p className="text-sm opacity-80 font-medium">Add {formatCurrency(500 - cartTotal)} more to unlock free home delivery!</p>
                </div>
                <Link to="/products" className="px-8 py-3 bg-indigo-600 text-white rounded-full text-xs font-black uppercase tracking-widest hover:bg-indigo-700 shadow-lg shadow-indigo-600/20 transition-all active:scale-95">Keep Shopping</Link>
              </div>
            )}

            {/* Delivery Address Form */}
            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8">
              <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
                <Truck className="w-5 h-5 text-indigo-600" />
                Home Delivery Details
              </h3>
              <p className="text-sm text-slate-500 mb-8 font-medium">Please provide your valid address for faster delivery.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Full Name</label>
                  <input 
                    name="name"
                    value={shippingInfo.name}
                    onChange={handleInputChange}
                    type="text" 
                    placeholder="Enter your name" 
                    className={cn(
                      "bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none text-sm font-medium transition-all focus:ring-2 focus:ring-indigo-500/10",
                      errors.name && "border-red-200 bg-red-50"
                    )}
                  />
                  {errors.name && <span className="text-[10px] text-red-500 font-bold px-1 uppercase tracking-widest">{errors.name}</span>}
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Phone Number</label>
                  <input 
                    name="phone"
                    value={shippingInfo.phone}
                    onChange={handleInputChange}
                    type="tel" 
                    placeholder="01xxxxxxxxx" 
                    className={cn(
                      "bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none text-sm font-medium transition-all focus:ring-2 focus:ring-indigo-500/10",
                      errors.phone && "border-red-200 bg-red-50"
                    )}
                  />
                   {errors.phone && <span className="text-[10px] text-red-500 font-bold px-1 uppercase tracking-widest">{errors.phone}</span>}
                </div>
                <div className="flex flex-col gap-2 sm:col-span-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Full Address</label>
                  <textarea 
                    name="address"
                    value={shippingInfo.address}
                    onChange={handleInputChange}
                    rows="3"
                    placeholder="Sector, Road, House No. etc." 
                    className={cn(
                      "bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none text-sm font-medium transition-all focus:ring-2 focus:ring-indigo-500/10 resize-none",
                      errors.address && "border-red-200 bg-red-50"
                    )}
                  />
                  {errors.address && <span className="text-[10px] text-red-500 font-bold px-1 uppercase tracking-widest">{errors.address}</span>}
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">City</label>
                  <select 
                    name="city"
                    value={shippingInfo.city}
                    onChange={handleInputChange}
                    className="bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none text-sm font-medium transition-all focus:ring-2 focus:ring-indigo-500/10 cursor-pointer"
                  >
                    <option value="Dhaka">Dhaka</option>
                    <option value="Chittagong">Chittagong</option>
                    <option value="Sylhet">Sylhet</option>
                    <option value="Rajshahi">Rajshahi</option>
                    <option value="Khulna">Khulna</option>
                    <option value="Barisal">Barisal</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8">
              <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-indigo-600" />
                Secure Checkout
              </h3>
              <p className="text-sm text-slate-500 mb-8 font-medium">Choose your preferred payment method for a seamless experience.</p>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={cn(
                      "relative p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 group",
                      paymentMethod === method.id 
                        ? "border-indigo-600 bg-indigo-50/50" 
                        : "border-slate-100 hover:border-slate-200"
                    )}
                  >
                    <div className={cn("w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-[10px]", method.color)}>
                      {method.name.charAt(0)}
                    </div>
                    <span className="text-xs font-bold text-slate-800">{method.name}</span>
                    {paymentMethod === method.id && (
                      <div className="absolute top-2 right-2 w-4 h-4 bg-indigo-600 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Summary Sidebar */}
          <aside className="lg:sticky lg:top-28 h-fit space-y-8">
            <div className="bg-slate-900 text-white rounded-[2.5rem] p-10 shadow-2xl shadow-indigo-900/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-600/10 translate-x-16 -translate-y-16 rounded-full blur-3xl" />
              
              <h2 className="text-3xl font-black mb-10 z-10 relative tracking-tighter">Summary</h2>
              
              <div className="space-y-6 mb-10 z-10 relative">
                <div className="flex justify-between text-slate-400 font-bold text-xs uppercase tracking-[0.2em]">
                  <span>Subtotal</span>
                  <span className="text-white">{formatCurrency(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-slate-400 font-bold text-xs uppercase tracking-[0.2em]">
                  <span>Shipping</span>
                  <span className={cn(shippingCost === 0 ? "text-indigo-400" : "text-white")}>
                    {shippingCost === 0 ? 'FREE' : formatCurrency(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400 font-bold text-xs uppercase tracking-[0.2em]">
                  <span>Vat/Tax</span>
                  <span className="text-white">{formatCurrency(tax)}</span>
                </div>
                
                <div className="pt-8 border-t border-slate-800 flex justify-between items-end">
                  <div className="flex flex-col">
                    <span className="text-xs uppercase text-slate-500 font-black tracking-widest mb-1">Payable Amount</span>
                    <span className="text-4xl font-black text-white tracking-tighter">{formatCurrency(finalTotal)}</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={handlePlaceOrder}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-full py-5 font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-indigo-600/30 transition-all active:scale-95 flex items-center justify-center gap-3 z-10 relative group"
              >
                Place Order
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <div className="mt-8 pt-8 border-t border-slate-800 flex justify-center gap-8 text-[10px] font-bold text-slate-500 z-10 relative">
                 <div className="flex items-center gap-2">
                   <ShieldCheck className="w-4 h-4" />
                   SECURE
                 </div>
                 <div className="flex items-center gap-2">
                   <RefreshCcw className="w-4 h-4" />
                   7 DAYS RETURN
                 </div>
              </div>
            </div>
          
          {/* Promo */}
          <div className="bg-white border border-slate-100 rounded-[2rem] p-8">
             <h4 className="font-bold text-slate-900 mb-4 tracking-tight">Do you have a voucher?</h4>
             <div className="flex gap-2">
               <input type="text" placeholder="Promo code" className="bg-slate-100 border-none rounded-xl px-5 py-3 flex-1 outline-none text-sm font-medium focus:ring-2 focus:ring-indigo-500/10 transition-all" />
               <button className="px-6 py-3 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-indigo-600 transition-colors shadow-lg shadow-slate-900/5">Apply</button>
             </div>
          </div>
        </aside>
      </div>
    </div>
  </Layout>
  );
};

export default CartPage;
