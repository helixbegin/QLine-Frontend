"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, 
  CalendarDays, 
  CheckCircle2, 
  Clock, 
  Eye, 
  EyeOff, 
  LayoutDashboard, 
  MessageSquare, 
  Users, 
  Activity,
  ArrowRight
} from 'lucide-react';

// Features list for the hero section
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
    <div className="hidden lg:flex flex-col justify-between w-full lg:w-1/2 p-12 xl:p-20 bg-gradient-to-br from-teal-900 via-teal-800 to-emerald-900 text-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <motion.div 
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full bg-emerald-500 blur-[120px]"
        />
        <motion.div 
          animate={{ 
            rotate: [360, 0],
            scale: [1, 1.3, 1]
          }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-teal-400 blur-[100px]"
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
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/20 shadow-[0_0_15px_rgba(20,184,166,0.3)]">
            <Users className="w-6 h-6 text-teal-300" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-white drop-shadow-sm">QueueLine</span>
        </motion.div>

        {/* Main Content */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h1 className="text-4xl xl:text-5xl font-bold leading-tight mb-4 tracking-tight">
              Smart Queue Management <br className="hidden xl:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-200 to-emerald-200">
                for Modern Businesses
              </span>
            </h1>
            <p className="text-teal-50 text-lg xl:text-xl leading-relaxed max-w-xl opacity-90">
              Manage appointments, live queues, customer attendance, and walk-ins from one powerful dashboard. Built for clinics, salons, service centers and appointment-based businesses.
            </p>
          </motion.div>

          {/* Features List */}
          <motion.ul 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4 pt-4"
          >
            {features.map((feature, index) => (
              <motion.li 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="flex items-center gap-3 text-teal-100"
              >
                <div className="w-6 h-6 rounded-full bg-teal-800/50 flex items-center justify-center border border-teal-600/30">
                  <feature.icon className="w-3.5 h-3.5 text-teal-300" />
                </div>
                <span className="text-[15px] font-medium">{feature.text}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>

      {/* Footer Trust Line */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="relative z-10 mt-16 flex items-center gap-3 border-t border-teal-700/50 pt-8"
      >
        <div className="flex -space-x-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="w-8 h-8 rounded-full bg-teal-800 border-2 border-teal-900 flex items-center justify-center text-xs font-bold shadow-sm">
              <span className="text-teal-200">{String.fromCharCode(64 + i)}</span>
            </div>
          ))}
        </div>
        <div>
          <p className="text-sm font-semibold text-teal-100">Simple. Fast. Reliable.</p>
          <p className="text-xs text-teal-300/80">Trusted by 1000+ businesses</p>
        </div>
      </motion.div>
    </div>
  );
};

const LoginCard = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => setIsLoading(false), 1500);
  };

  return (
    <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-6 sm:p-12 bg-slate-50 relative min-h-screen">
      
      {/* Mobile Logo (Visible only on mobile/tablet) */}
      <div className="absolute top-8 left-8 lg:hidden flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center shadow-md">
          <Users className="w-5 h-5 text-white" />
        </div>
        <span className="text-xl font-bold text-slate-800">QueueLine</span>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-8 sm:p-10 relative overflow-hidden group">
          
          {/* Subtle top gradient bar */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-400 to-emerald-500" />
          
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Welcome back</h2>
            <p className="text-slate-500 text-sm">Sign in to your business dashboard to manage queues and appointments.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-4">
              {/* Email Field */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700" htmlFor="identifier">
                  Business Email / Phone
                </label>
                <div className="relative group/input">
                  <input 
                    id="identifier"
                    type="text" 
                    placeholder="name@business.com" 
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all duration-200"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-slate-700" htmlFor="password">
                    Password
                  </label>
                  <a href="#" className="text-xs font-medium text-teal-600 hover:text-teal-700 transition-colors">
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <input 
                    id="password"
                    type={showPassword ? "text" : "password"} 
                    placeholder="••••••••" 
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all duration-200"
                    required
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500/20 rounded-md"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center">
              <label className="flex items-center cursor-pointer gap-2 group/cb">
                <div className="relative flex items-center justify-center">
                  <input type="checkbox" className="peer sr-only" id="remember" />
                  <div className="w-5 h-5 rounded border border-slate-300 peer-checked:bg-teal-600 peer-checked:border-teal-600 transition-colors duration-200 peer-focus:ring-2 peer-focus:ring-teal-500/20"></div>
                  <CheckCircle2 className="w-3.5 h-3.5 text-white absolute opacity-0 peer-checked:opacity-100 transition-opacity duration-200" />
                </div>
                <span className="text-sm font-medium text-slate-600 group-hover/cb:text-slate-800 transition-colors">Remember me</span>
              </label>
            </div>

            {/* Actions */}
            <div className="space-y-4 pt-2">
              <button 
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 px-4 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-semibold shadow-[0_4px_14px_0_rgba(13,148,136,0.39)] hover:shadow-[0_6px_20px_rgba(13,148,136,0.23)] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group/btn relative overflow-hidden"
              >
                {isLoading ? (
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  />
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

        {/* Footer Link */}
        <p className="text-center mt-8 text-sm text-slate-600">
          Don't have an account?{' '}
          <a href="#" className="font-semibold text-teal-600 hover:text-teal-700 transition-colors">
            Create Business Account
          </a>
        </p>
      </motion.div>
    </div>
  );
};

export default function LoginPage() {
  return (
    <div className="min-h-screen w-full flex bg-slate-50 font-sans selection:bg-teal-200 selection:text-teal-900">
      <AuthHero />
      <LoginCard />
    </div>
  );
}