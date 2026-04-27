import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Mail, Lock, User, Github, Chrome, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100">
          
          {/* Form Side */}
          <div className="p-8 md:p-12 lg:p-16">
            <div className="mb-12 text-center md:text-left">
               <div className="text-3xl font-black italic tracking-tighter text-indigo-600 mb-8">
                NOVA.
              </div>
              <h1 className="text-4xl font-black text-slate-900 mb-2 tracking-tighter">
                {isLogin ? 'Access Node' : 'Register ID'}
              </h1>
              <p className="text-slate-400 font-medium">
                {isLogin ? 'Welcome back to the collective.' : 'Begin your journey into the Nexus.'}
              </p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <AnimatePresence mode="wait">
                {!isLogin && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-3"
                  >
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Identity Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                      <input 
                        type="text" 
                        placeholder="e.g. John Doe"
                        className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-bold text-sm text-slate-800" 
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Network Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                  <input 
                    type="email" 
                    placeholder="name@nexus.com"
                    className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-bold text-sm text-slate-800" 
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Access Key</label>
                  {isLogin && <button className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:underline">Lost access?</button>}
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                  <input 
                    type={showPassword ? 'text' : 'password'} 
                    placeholder="••••••••"
                    className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-12 outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-bold text-sm text-slate-800" 
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-indigo-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button className="w-full bg-slate-900 text-white rounded-full py-5 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-indigo-600 transition-all shadow-xl shadow-indigo-500/10 group mt-4 active:scale-95">
                {isLogin ? 'Synchronize' : 'Register ID'}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
                <div className="relative flex justify-center text-[10px] uppercase font-black tracking-[0.2em]"><span className="bg-white px-6 text-slate-300">Third-party Link</span></div>
              </div>

              <div className="flex gap-4">
                <button className="flex-1 flex items-center justify-center gap-3 px-6 py-4 border border-slate-200 rounded-full hover:bg-slate-50 transition-colors font-bold text-xs uppercase tracking-widest text-slate-600">
                  <Chrome className="w-4 h-4" />
                  Google
                </button>
              </div>

              <p className="text-center text-sm font-medium text-slate-400 mt-10">
                {isLogin ? "No Nexus ID?" : "Already part of the collective?"}
                <button 
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-indigo-600 font-black ml-2 hover:underline underline-offset-4"
                >
                  {isLogin ? 'Register ID' : 'Access Node'}
                </button>
              </p>
            </form>
          </div>

          {/* Visual Side */}
          <div className="hidden md:flex flex-col bg-slate-900 relative p-12 lg:p-20 justify-between overflow-hidden">
             {/* Abstract Decorations */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px] translate-y-1/4 -translate-x-1/4" />
            
            <div className="relative z-10 max-w-sm">
              <span className="text-indigo-400 font-black uppercase tracking-[0.3em] text-[10px] mb-8 block">Network Status: Online</span>
              <h2 className="text-5xl lg:text-6xl font-black text-white leading-[0.95] mb-8 tracking-tighter">
                Access the <br/><span className="text-indigo-400">Next Gen</span> <br/>Interface.
              </h2>
              <p className="text-lg text-indigo-100/60 font-medium leading-relaxed">
                Connect to our high-performance stream for exclusive product drops and predictive fashion.
              </p>
            </div>

            <div className="relative z-10 mt-auto">
               <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-10 shadow-2xl">
                 <div className="flex -space-x-3 mb-8">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="w-12 h-12 rounded-full border-4 border-slate-900 bg-slate-800 flex items-center justify-center overflow-hidden">
                        {i === 4 ? <span className="text-[10px] font-black text-white">+12k</span> : <img src={`https://i.pravatar.cc/100?u=${i}`} className="w-full h-full object-cover" alt="" />}
                      </div>
                    ))}
                 </div>
                 <div className="flex flex-col gap-1">
                    <p className="text-white font-black text-lg tracking-tight">Active Node Status</p>
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">12,402 Entities Synced</span>
                    </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AuthPage;
