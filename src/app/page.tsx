'use client';
import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Smartphone, Users, Clock, Link as LinkIcon, LayoutDashboard, 
  Briefcase, CheckCircle2, ChevronRight, Activity, CalendarCheck, ShieldCheck, 
  Zap, ArrowRight, ScanLine, MessageSquare, Ticket, Settings2, BarChart3, 
  Stethoscope, Scissors, Wrench, Glasses, Store
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 text-white p-1.5 rounded-lg">
              <Zap size={24} fill="currentColor" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-purple-600">
              QueueLine
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-slate-600 hover:text-indigo-600 font-medium transition-colors text-sm">
                  {link.name}
                </a>
              ))}
            </div>
            <div className="flex items-center space-x-4 border-l pl-6 border-slate-200">
              <button className="text-slate-600 hover:text-indigo-600 font-medium text-sm transition-colors">
                Login
              </button>
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-full font-medium text-sm transition-all shadow-md shadow-indigo-200 hover:shadow-lg hover:-translate-y-0.5">
                Register Business
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          {/* <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 hover:text-indigo-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div> */}
        </div>
      </div>

  
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative pt-24 pb-20  lg:pb-32 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-200/50 blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-200/50 blur-[100px]" />
        <div className="absolute top-[20%] right-[10%] w-[20%] h-[20%] rounded-full bg-blue-200/40 blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
              Smart Queue Management for <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Modern Businesses</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-600 mb-6 leading-relaxed">
              QueueLine helps businesses manage appointments, customer queues, live token tracking and attendance — all powered through WhatsApp and one easy dashboard.
            </p>
            
            <p className="text-sm font-medium text-slate-500 mb-8 border-l-2 border-indigo-200 pl-4">
              Built for clinics, salons, service centers, consultation offices and appointment-based businesses.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-lg shadow-indigo-200 hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2">
                Register Business
                <ArrowRight size={20} />
              </button>
              <button className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center">
                Login to Dashboard
              </button>
            </div>
            
            <div className="mt-10 flex items-center gap-4 text-sm text-slate-500">
              <div className="flex -space-x-2">
                {[1,2,3,4].map((i) => (
                  <img key={i} className="w-8 h-8 rounded-full border-2 border-white" src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                ))}
              </div>
              <p>Trusted by <span className="font-semibold text-slate-700">500+</span> businesses</p>
            </div>
          </motion.div>

          {/* Hero Illustration / Dashboard Preview */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
            {/* Abstract Decorative Elements */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-100 to-white rounded-3xl transform rotate-3 scale-105 opacity-50 border border-white/50 shadow-xl" />
            <div className="absolute inset-0 bg-gradient-to-bl from-purple-100 to-white rounded-3xl transform -rotate-2 scale-105 opacity-50 border border-white/50 shadow-xl" />
            
            {/* Main Dashboard UI Mockup */}
            <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-10 flex flex-col h-[500px]">
              
              {/* Mockup Header */}
              <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                </div>
                <div className="text-xs font-medium text-slate-400">QueueLine Admin</div>
                <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-xs font-bold">A</div>
              </div>

              {/* Mockup Content */}
              <div className="p-5 flex-1 overflow-hidden flex flex-col gap-4 bg-slate-50/50">
                {/* Stats Row */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                    <div className="text-xs text-slate-500 font-medium mb-1 flex items-center gap-1"><Users size={12}/> Waiting</div>
                    <div className="text-2xl font-bold text-slate-800">12</div>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm relative overflow-hidden">
                    <div className="absolute right-0 bottom-0 opacity-10">
                      <Zap size={40} />
                    </div>
                    <div className="text-xs text-emerald-600 font-medium mb-1 flex items-center gap-1"><Activity size={12}/> Serving Now</div>
                    <div className="text-2xl font-bold text-emerald-600">T-42</div>
                  </div>
                </div>

                {/* Live Queue List */}
                <div className="bg-white rounded-xl border border-slate-100 shadow-sm flex-1 flex flex-col overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                    <h3 className="text-sm font-semibold text-slate-700">Live Queue</h3>
                    <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-medium animate-pulse">Live</span>
                  </div>
                  
                  <div className="flex-1 p-2 space-y-2 overflow-hidden relative">
                    {/* Gradient fade for bottom */}
                    <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-white to-transparent z-10" />
                    
                    {/* Active Token */}
                    <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-lg flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="bg-emerald-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-sm shadow-emerald-200">
                          42
                        </div>
                        <div>
                          <div className="text-sm font-bold text-slate-800">Rahul S.</div>
                          <div className="text-xs text-emerald-600 font-medium flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> In Progress
                          </div>
                        </div>
                      </div>
                      <button className="text-xs bg-white text-emerald-700 border border-emerald-200 px-2 py-1 rounded shadow-sm hover:bg-emerald-50">Complete</button>
                    </div>

                    {/* Next Tokens */}
                    <div className="p-3 bg-white border border-slate-100 rounded-lg flex items-center justify-between opacity-90">
                      <div className="flex items-center gap-3">
                        <div className="bg-slate-100 text-slate-600 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                          43
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-slate-700">Priya M.</div>
                          <div className="text-xs text-amber-500 font-medium flex items-center gap-1">
                            Waiting (5m)
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <button className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded hover:bg-indigo-100 font-medium">Call</button>
                      </div>
                    </div>

                    <div className="p-3 bg-white border border-slate-100 rounded-lg flex items-center justify-between opacity-70">
                      <div className="flex items-center gap-3">
                        <div className="bg-slate-100 text-slate-600 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                          44
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-slate-700">Amit K.</div>
                          <div className="text-xs text-slate-400 font-medium flex items-center gap-1">
                            Waiting (15m)
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

           

          </motion.div>
        </div>
      </div>
    </section>
  );
};

const WhyQueueLine = () => {
  const reasons = [
    {
      icon: <MessageSquare className="text-green-500" size={28} />,
      title: "WhatsApp Booking",
      desc: "Customers scan a QR code and book their spot instantly via WhatsApp without downloading any app.",
      bgColor: "bg-green-50",
      borderColor: "border-green-100"
    },
    {
      icon: <Activity className="text-indigo-500" size={28} />,
      title: "Smart Queue Tracking",
      desc: "Live token tracking provides customers with their real-time position in the queue, reducing perceived wait time.",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-100"
    },
    {
      icon: <CalendarCheck className="text-amber-500" size={28} />,
      title: "Attendance Management",
      desc: "Easily mark customers as present, absent, or late arrivals with smart queue re-ordering.",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-100"
    },
    {
      icon: <LinkIcon className="text-blue-500" size={28} />,
      title: "No Login for Customers",
      desc: "Provide a simple tracking link via SMS/WhatsApp. Customers don't need to create accounts to track wait times.",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-100"
    },
    {
      icon: <LayoutDashboard className="text-purple-500" size={28} />,
      title: "Live Dashboard",
      desc: "Business owners can manage everything—walk-ins, bookings, and active queues—from one comprehensive dashboard.",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-100"
    },
    {
      icon: <Briefcase className="text-rose-500" size={28} />,
      title: "Works for Any Business",
      desc: "Highly adaptable for doctors, salons, service centers, diagnostics, and any appointment-based operation.",
      bgColor: "bg-rose-50",
      borderColor: "border-rose-100"
    }
  ];

  return (
    <section id="features" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-indigo-600 font-semibold tracking-wide uppercase text-sm mb-2">Why Choose Us</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Why QueueLine?</h3>
          <p className="text-lg text-slate-600">
            Long queues, missed customers, and manual token systems create confusion. QueueLine simplifies everything with WhatsApp based booking and live queue management.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${reason.bgColor} border ${reason.borderColor} group-hover:scale-110 transition-transform`}>
                {reason.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{reason.title}</h4>
              <p className="text-slate-600 leading-relaxed">
                {reason.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { num: "01", title: "Customer scans QR", desc: "Scan the QR code placed at your storefront or share via link.", icon: <ScanLine size={24}/> },
    { num: "02", title: "WhatsApp opens", desc: "Automatically opens a WhatsApp chat with a pre-filled message.", icon: <MessageSquare size={24}/> },
    { num: "03", title: "Book appointment", desc: "Customer confirms their details and books their spot.", icon: <CalendarCheck size={24}/> },
    { num: "04", title: "Get tracking link", desc: "QueueLine generates a token number and live tracking link.", icon: <LinkIcon size={24}/> },
    { num: "05", title: "Admin manages live", desc: "You manage the queue order from your dashboard.", icon: <LayoutDashboard size={24}/> },
    { num: "06", title: "Live wait tracking", desc: "Customer tracks their wait time on their phone, arriving just in time.", icon: <Clock size={24}/> },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-indigo-600 font-semibold tracking-wide uppercase text-sm mb-2">Process</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How It Works</h3>
          <p className="text-lg text-slate-600">A seamless experience from booking to service delivery.</p>
        </div>

        {/* Desktop/Tablet Timeline */}
        <div className="hidden md:block relative">
          {/* Connection Line - Fixed position to center with icons (h-16 = 4rem, so top-8 = 2rem) */}
          <div className="absolute top-8 left-0 w-full h-0.5 bg-indigo-100 -translate-y-1/2" />
          
          <div className="grid grid-cols-3 lg:grid-cols-6 gap-6 relative z-10">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-md transition-all duration-300 group-hover:scale-110 
                  ${index % 2 === 0 ? 'bg-white border-2 border-indigo-600 text-indigo-600' : 'bg-indigo-600 text-white border-2 border-indigo-600'}`}>
                  {step.icon}
                </div>
                <div className="text-indigo-600 font-bold mb-2">Step {step.num}</div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h4>
                <p className="text-sm text-slate-600">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="md:hidden relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-indigo-200 before:to-transparent">
          {steps.map((step, index) => (
            <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-indigo-100 text-indigo-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                 <span className="font-bold text-xs">{step.num}</span>
              </div>
              
              <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-slate-100 bg-white shadow-sm ml-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="text-indigo-500">{step.icon}</div>
                  <h4 className="font-bold text-slate-900">{step.title}</h4>
                </div>
                <p className="text-sm text-slate-600">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

const FeatureShowcase = () => {
  const features = [
    { title: "WhatsApp Booking", icon: <MessageSquare size={20}/>, desc: "Instant bookings without app downloads." },
    { title: "Live Dashboard", icon: <LayoutDashboard size={20}/>, desc: "See your whole queue at a glance." },
    { title: "Smart Token System", icon: <Ticket size={20}/>, desc: "Separate 'booked' and 'actual' queue tokens." },
    { title: "Late Arrival Handling", icon: <Clock size={20}/>, desc: "Automatically handle customers who show up late." },
    { title: "Walk-in Support", icon: <Users size={20}/>, desc: "Seamlessly merge online and walk-in customers." },
    { title: "Multi-Service Mgt", icon: <Settings2 size={20}/>, desc: "Manage multiple doctors or services." },
    { title: "Analytics & Reports", icon: <BarChart3 size={20}/>, desc: "Track peak hours, average wait times, etc." },
    { title: "Public Tracking Page", icon: <LinkIcon size={20}/>, desc: "Let customers wait anywhere comfortably." },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-indigo-600 font-semibold tracking-wide uppercase text-sm mb-2">Comprehensive Platform</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Everything You Need To Manage Your Queue</h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white p-6 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:shadow-lg transition-all duration-300 group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                {feature.icon}
              </div>
              <h4 className="text-lg font-bold text-slate-800 mb-2">{feature.title}</h4>
              <p className="text-sm text-slate-600">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BusinessTypes = () => {
  const businesses = [
    { name: "Clinics", icon: <Stethoscope size={32} strokeWidth={1.5}/>, color: "text-blue-500", bg: "bg-blue-50" },
    { name: "Salons", icon: <Scissors size={32} strokeWidth={1.5}/>, color: "text-pink-500", bg: "bg-pink-50" },
    { name: "Diagnostics", icon: <Activity size={32} strokeWidth={1.5}/>, color: "text-teal-500", bg: "bg-teal-50" },
    { name: "Consultation", icon: <Briefcase size={32} strokeWidth={1.5}/>, color: "text-amber-500", bg: "bg-amber-50" },
    { name: "Service Center", icon: <Wrench size={32} strokeWidth={1.5}/>, color: "text-indigo-500", bg: "bg-indigo-50" },
    { name: "Retail Shops", icon: <Store size={32} strokeWidth={1.5}/>, color: "text-emerald-500", bg: "bg-emerald-50" },
  ];

  return (
    <section className="py-24 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold text-slate-900">Built for every appointment based business</h3>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-8">
          {businesses.map((biz, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -5 }}
              className="flex flex-col items-center p-6 bg-white rounded-2xl border border-slate-100 hover:shadow-xl transition-all cursor-pointer"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${biz.bg} ${biz.color}`}>
                {biz.icon}
              </div>
              <h4 className="font-semibold text-slate-800 text-center">{biz.name}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Benefits = () => {
  const customerBenefits = [
    "No long waiting line",
    "Live wait tracking",
    "Easy WhatsApp booking",
    "Cancel anytime",
    "Faster experience"
  ];

  const ownerBenefits = [
    "Better queue control",
    "Less confusion",
    "Faster service",
    "Easy attendance",
    "Track no-show",
    "Professional experience"
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Customer Benefits */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 lg:p-12 shadow-sm border border-slate-100 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Users size={120} />
            </div>
            <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-8 relative z-10">
              Benefits for your <span className="text-indigo-600">customers</span>
            </h3>
            <ul className="space-y-4 relative z-10">
              {customerBenefits.map((benefit, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="bg-emerald-100 p-1 rounded-full text-emerald-600">
                    <CheckCircle2 size={20} />
                  </div>
                  <span className="text-lg text-slate-700 font-medium">{benefit}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Owner Benefits */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-indigo-600 rounded-3xl p-8 lg:p-12 shadow-xl shadow-indigo-200 relative overflow-hidden text-white"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Briefcase size={120} />
            </div>
            <h3 className="text-2xl lg:text-3xl font-bold mb-8 relative z-10">
              Benefits for <span className="text-indigo-200">business owners</span>
            </h3>
            <ul className="space-y-4 relative z-10">
              {ownerBenefits.map((benefit, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="bg-indigo-500 p-1 rounded-full text-white">
                    <CheckCircle2 size={20} />
                  </div>
                  <span className="text-lg font-medium">{benefit}</span>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

const DashboardPreview = () => {
  return (
    <section className="py-24 bg-white overflow-hidden relative">
      {/* Decorative bg */}
      <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-slate-50 to-white" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Command Center For Your Business</h2>
          <p className="text-lg text-slate-600">Manage walk-ins, online bookings, and late arrivals beautifully from one single screen.</p>
        </div>

        {/* Big Dashboard Mockup */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden"
        >
          {/* Browser / App Header */}
          <div className="bg-slate-100 px-4 py-3 border-b border-slate-200 flex items-center gap-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-slate-300"></div>
              <div className="w-3 h-3 rounded-full bg-slate-300"></div>
              <div className="w-3 h-3 rounded-full bg-slate-300"></div>
            </div>
            <div className="bg-white rounded-md px-3 py-1 flex-1 max-w-md mx-auto text-center text-xs text-slate-400 border border-slate-200 flex items-center justify-center gap-2">
              <Zap size={12} className="text-indigo-500" /> admin.queueline.app
            </div>
          </div>

          <div className="flex h-[600px] bg-slate-50">
            {/* Sidebar Mockup */}
            <div className="w-64 bg-white border-r border-slate-200 p-4 hidden md:flex flex-col gap-6">
              <div className="flex items-center gap-2 px-2">
                <div className="bg-indigo-600 p-1.5 rounded-lg text-white"><Zap size={20} /></div>
                <span className="font-bold text-lg text-slate-800">QueueLine</span>
              </div>
              <div className="space-y-1">
                {['Dashboard', 'Live Queue', 'Bookings', 'Customers', 'Settings'].map((item, i) => (
                  <div key={item} className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-3 ${i === 1 ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                    {i === 1 && <Activity size={18}/>}
                    {i !== 1 && <div className="w-4 h-4 rounded bg-slate-200"></div>}
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Main Content Mockup */}
            <div className="flex-1 p-6 lg:p-8 flex flex-col gap-6 overflow-hidden">
              {/* Header */}
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">Live Queue</h2>
                  <p className="text-sm text-slate-500">Dr. Sharma Clinic - General OPD</p>
                </div>
                <div className="flex gap-3">
                  <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium shadow-sm">Pause Queue</button>
                  <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm">+ Add Walk-in</button>
                </div>
              </div>

              {/* Stats Widgets */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Today Bookings', val: '42', color: 'text-blue-600', bg: 'bg-blue-50' },
                  { label: 'Now Serving', val: '12', color: 'text-emerald-600', bg: 'bg-emerald-50' },
                  { label: 'Waiting', val: '8', color: 'text-amber-600', bg: 'bg-amber-50' },
                  { label: 'Late Arrivals', val: '3', color: 'text-rose-600', bg: 'bg-rose-50' }
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <div className="text-sm text-slate-500 font-medium mb-2">{stat.label}</div>
                    <div className={`text-3xl font-bold ${stat.color}`}>{stat.val}</div>
                  </div>
                ))}
              </div>

              {/* Table Mockup */}
              <div className="bg-white border border-slate-200 rounded-xl shadow-sm flex-1 overflow-hidden flex flex-col">
                <div className="grid grid-cols-5 gap-4 px-6 py-3 border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <div className="col-span-1">Token</div>
                  <div className="col-span-2">Customer</div>
                  <div className="col-span-1">Status</div>
                  <div className="col-span-1 text-right">Action</div>
                </div>
                
                <div className="flex-1 overflow-hidden p-2 space-y-2">
                  {/* Row 1 - Serving */}
                  <div className="grid grid-cols-5 gap-4 px-4 py-3 bg-emerald-50 rounded-lg border border-emerald-100 items-center">
                    <div className="col-span-1"><span className="bg-emerald-500 text-white font-bold w-8 h-8 rounded-full flex items-center justify-center">12</span></div>
                    <div className="col-span-2"><div className="font-semibold text-slate-800">Rahul Sharma</div><div className="text-xs text-slate-500">Walk-in</div></div>
                    <div className="col-span-1"><span className="text-emerald-700 bg-emerald-100 px-2 py-1 rounded text-xs font-medium">Serving Now</span></div>
                    <div className="col-span-1 text-right"><button className="bg-white text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded text-xs font-medium shadow-sm">Complete</button></div>
                  </div>

                  {/* Row 2 - Waiting */}
                  <div className="grid grid-cols-5 gap-4 px-4 py-3 bg-white rounded-lg border border-slate-100 items-center hover:bg-slate-50">
                    <div className="col-span-1"><span className="bg-slate-100 text-slate-700 font-bold w-8 h-8 rounded-full flex items-center justify-center">13</span></div>
                    <div className="col-span-2"><div className="font-semibold text-slate-800">Priya Patel</div><div className="text-xs text-slate-500">WhatsApp Booking</div></div>
                    <div className="col-span-1"><span className="text-amber-700 bg-amber-50 px-2 py-1 rounded text-xs font-medium">Waiting (Arrived)</span></div>
                    <div className="col-span-1 text-right"><button className="bg-indigo-50 text-indigo-700 border border-indigo-100 px-3 py-1.5 rounded text-xs font-medium shadow-sm">Call Next</button></div>
                  </div>

                  {/* Row 3 - Not Arrived */}
                  <div className="grid grid-cols-5 gap-4 px-4 py-3 bg-white rounded-lg border border-slate-100 items-center opacity-70">
                    <div className="col-span-1"><span className="bg-slate-100 text-slate-500 font-bold w-8 h-8 rounded-full flex items-center justify-center">14</span></div>
                    <div className="col-span-2"><div className="font-medium text-slate-600">Amit Kumar</div><div className="text-xs text-slate-400">WhatsApp Booking</div></div>
                    <div className="col-span-1"><span className="text-slate-500 bg-slate-100 px-2 py-1 rounded text-xs font-medium">Not Arrived</span></div>
                    <div className="col-span-1 text-right"><button className="text-slate-400 hover:text-slate-600"><Settings2 size={16}/></button></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background with modern gradient */}
      <div className="absolute inset-0 bg-slate-900" />
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/50 to-purple-900/50" />
      
      {/* Abstract shapes */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-purple-500/20 blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Ready to manage your queue <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">smarter?</span>
          </h2>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join QueueLine and manage appointments, queues, and customer flow with ease. Upgrade your business experience today.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button className="w-full sm:w-auto bg-indigo-500 hover:bg-indigo-400 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:-translate-y-1">
              Register Business
            </button>
            <button className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-white border border-white/30 px-8 py-4 rounded-xl font-bold text-lg transition-all">
              Login to Dashboard
            </button>
          </div>
          <p className="mt-6 text-sm text-slate-400">Set up your business in less than 5 minutes.</p>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-indigo-600 text-white p-1 rounded-lg">
                <Zap size={20} fill="currentColor" />
              </div>
              <span className="text-xl font-bold text-slate-900">
                QueueLine
              </span>
            </div>
            <p className="text-slate-500 max-w-sm mb-6">
              Smart queue & appointment management powered by WhatsApp. Make waiting seamless for your customers and effortless for you.
            </p>
            <div className="flex gap-4">
              {/* Social Placeholders */}
              {[1,2,3].map(i => (
                <div key={i} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 transition-colors cursor-pointer">
                  <div className="w-4 h-4 bg-current rounded-sm"></div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4">Product</h4>
            <ul className="space-y-3">
              {['Home', 'Features', 'How It Works'].map(link => (
                <li key={link}>
                  <a href="#" className="text-slate-500 hover:text-indigo-600 transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4">Company</h4>
            <ul className="space-y-3">
              {['About Us', 'Contact', 'Privacy Policy', 'Terms of Service'].map(link => (
                <li key={link}>
                  <a href="#" className="text-slate-500 hover:text-indigo-600 transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} QueueLine. All rights reserved.
          </p>
          <div className="text-slate-400 text-sm flex items-center gap-1">
            Built with <span className="text-red-500">♥</span> for better businesses
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-indigo-100 selection:text-indigo-900 text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <BusinessTypes />
        <WhyQueueLine />
        <HowItWorks />
        <DashboardPreview />
        <FeatureShowcase />
        <Benefits />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}