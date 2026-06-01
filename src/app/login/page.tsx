"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, 
  CheckCircle2, 
  Clock, 
  Eye, 
  EyeOff, 
  LayoutDashboard, 
  MessageSquare, 
  Users, 
  Activity,
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';

// Features list for the desktop hero section
const features = [
  { icon: MessageSquare, text: "WhatsApp appointment booking" },
  { icon: Activity, text: "Live queue tracking" },
  { icon: Users, text: "Attendance based smart token system" },
  { icon: Clock, text: "No-show & late-arrival handling" },
  { icon: LayoutDashboard, text: "Real-time dashboard" },
  { icon: Building2, text: "Built for multiple business types" },
];

const AuthHero = () => {
  return (
    <div className="hidden lg:flex flex-col justify-between w-full lg:w-1/2 p-12 xl:p-20 bg-gradient-to-br from-indigo-950 via-indigo-900 to-purple-900 text-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-30">
        <motion.div 
          animate={{ rotate: [0, 360], scale: [1, 1.2, 1] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full bg-purple-600 blur-[120px]"
        />
        <motion.div 
          animate={{ rotate: [360, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-indigo-500 blur-[100px]"
        />
      </div>

      <div className="relative z-10 flex-1 flex flex-col justify-center">
        {/* Logo Area */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-16"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-[0_0_20px_rgba(79,70,229,0.4)]">
            <Zap className="w-5 h-5 text-white" fill="currentColor" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-white drop-shadow-sm">QueueLine</span>
        </motion.div>

        {/* Main Content */}
        <div className="space-y-8">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <h1 className="text-4xl xl:text-5xl font-bold leading-tight mb-4 tracking-tight">
              Smart Queue Management <br className="hidden xl:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-purple-300">
                for Modern Businesses
              </span>
            </h1>
            <p className="text-indigo-100 text-lg xl:text-xl leading-relaxed max-w-xl opacity-90">
              Manage appointments, live queues, customer attendance, and walk-ins from one powerful dashboard.
            </p>
          </motion.div>

          {/* Features List */}
          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.4 }} className="space-y-4 pt-4">
            {features.map((feature, index) => (
              <motion.li key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }} className="flex items-center gap-3 text-indigo-100">
                <div className="w-6 h-6 rounded-full bg-indigo-800/60 flex items-center justify-center border border-indigo-600/40">
                  <feature.icon className="w-3.5 h-3.5 text-indigo-300" />
                </div>
                <span className="text-[15px] font-medium">{feature.text}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </div>
  );
};

const LoginCard = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1500);
  };

  return (
    <div className="w-full lg:w-1/2 flex flex-col items-center justify-start lg:justify-center bg-slate-50 relative min-h-screen overflow-x-hidden">
      
      {/* --- MOBILE ONLY BEAUTIFUL HEADER --- */}
      <div className="w-full lg:hidden h-[40vh] min-h-[300px] bg-gradient-to-br from-indigo-950 via-indigo-900 to-purple-900 relative overflow-hidden rounded-b-[2.5rem] px-6 pt-10 flex flex-col items-center text-center">
        {/* Animated Background blobs for mobile */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[20%] -left-[10%] w-[200px] h-[200px] rounded-full bg-purple-500 blur-[60px]"
        />
        <motion.div 
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[30%] -right-[10%] w-[150px] h-[150px] rounded-full bg-indigo-500 blur-[50px]"
        />
        
        {/* Mobile Logo */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="relative z-10 flex flex-col items-center gap-3 mt-4"
        >
          <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center shadow-[0_0_20px_rgba(79,70,229,0.5)]">
            <Zap className="w-6 h-6 text-white" fill="currentColor" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-white drop-shadow-md">QueueLine</span>
          <p className="text-indigo-200/80 text-sm mt-1 max-w-[250px]">Manage your business effortlessly</p>
        </motion.div>
      </div>
      {/* ---------------------------------- */}

      {/* Login Card (Pulled up on mobile to overlap the header) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="w-full max-w-md px-4 sm:px-6 relative z-10 -mt-24 lg:mt-0 mb-8 lg:mb-0"
      >
        <div className="bg-white rounded-3xl shadow-[0_20px_40px_rgb(0,0,0,0.08)] lg:shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-8 sm:p-10 relative overflow-hidden group">
          
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-600" />
          
          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Welcome back</h2>
            <p className="text-slate-500 text-sm">Sign in to your business dashboard.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700" htmlFor="identifier">
                  Business Email / Phone
                </label>
                <input 
                  id="identifier" type="text" placeholder="name@business.com" 
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200"
                  required
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-slate-700" htmlFor="password">Password</label>
                  <a href="#" className="text-xs font-medium text-indigo-600 hover:text-indigo-700 transition-colors">
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <input 
                    id="password" type={showPassword ? "text" : "password"} placeholder="••••••••" 
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200"
                    required
                  />
                  <button 
                    type="button" onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 focus:outline-none rounded-md"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center">
              <label className="flex items-center cursor-pointer gap-2 group/cb">
                <div className="relative flex items-center justify-center">
                  <input type="checkbox" className="peer sr-only" id="remember" />
                  <div className="w-5 h-5 rounded border border-slate-300 peer-checked:bg-indigo-600 peer-checked:border-indigo-600 transition-colors duration-200"></div>
                  <CheckCircle2 className="w-3.5 h-3.5 text-white absolute opacity-0 peer-checked:opacity-100 transition-opacity duration-200" />
                </div>
                <span className="text-sm font-medium text-slate-600 group-hover/cb:text-slate-800">Remember me</span>
              </label>
            </div>

            <div className="pt-2">
              <button 
                type="submit" disabled={isLoading}
                className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold shadow-[0_4px_14px_0_rgba(79,70,229,0.39)] hover:shadow-[0_6px_20px_rgba(79,70,229,0.23)] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-70 group/btn relative overflow-hidden"
              >
                {isLoading ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                ) : (
                  <>
                    <span>Login to QueueLine</span>
                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </motion.div>

      {/* --- MOBILE ONLY FOOTER FILLER --- */}
      <div className="mt-auto pb-8 lg:hidden flex flex-col items-center justify-center gap-2 opacity-60">
        <ShieldCheck className="w-6 h-6 text-slate-400" />
        <span className="text-xs font-medium text-slate-500">Secure Business Portal</span>
      </div>
      {/* ---------------------------------- */}

    </div>
  );
};

export default function LoginPage() {
  return (
    <div className="min-h-screen w-full flex bg-slate-50 font-sans selection:bg-indigo-200 selection:text-indigo-900">
      <AuthHero />
      <LoginCard />
    </div>
  );
}