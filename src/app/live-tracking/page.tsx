"use client"
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, 
  Clock, 
  User, 
  Phone, 
  MapPin, 
  Calendar, 
  Activity, 
  RefreshCw, 
  MessageCircle, 
  Info,
  Stethoscope,
  ChevronRight,
  ShieldCheck,
  Ban
} from 'lucide-react';

// ============================================================================
// MOCK DATA: /lib/mock/tracking.json
// ============================================================================
const mockTrackingData = {
  uuid: "ABC123XYZ",
  customerName: "Arpan Halder",
  phone: "9000000000",
  doctor: "Dr Roy",
  service: "General Physician",
  bookedToken: 27,
  actualQueue: 4,
  currentServing: 23,
  customersBefore: 3,
  approxWait: "18 mins",
  status: "waiting", // 'confirmed', 'waiting', 'called', 'inside', 'visited'
  appointmentTime: "6:15 PM",
  date: "Today, May 30",
  businessName: "ABC Clinic",
  businessPhone: "+91 98765 43210",
  businessAddress: "123 Health Ave, Medical District, City",
  whatsappNumber: "1234567890",
  cancelMessage: "Cancel ABC123XYZ"
};

// ============================================================================
// COMPONENTS (/components/tracking/...)
// ============================================================================

const TopHeader = ({ businessName }: { businessName: string }) => (
  <header className="flex items-center justify-between py-4 px-5 lg:px-8 bg-white/80 backdrop-blur-xl sticky top-0 lg:top-4 z-50 border-b lg:border border-gray-200/60 shadow-sm lg:rounded-2xl transition-all duration-300">
    <div className="flex items-center gap-3 lg:gap-4">
      <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl lg:rounded-2xl bg-teal-600 flex items-center justify-center text-white font-bold text-xl shadow-teal-200 shadow-lg">
        Q
      </div>
      <div>
        <h1 className="font-bold text-gray-900 leading-tight lg:text-xl">{businessName}</h1>
        <p className="text-xs lg:text-sm text-teal-600 font-medium">Live Queue Tracking</p>
      </div>
    </div>
    <button className="bg-green-50 hover:bg-green-100 transition-colors p-2 lg:p-3 rounded-full lg:rounded-xl flex items-center gap-2 group">
      <MessageCircle size={20} className="text-green-600 group-hover:scale-110 transition-transform" />
      <span className="hidden md:inline text-sm font-semibold text-green-700 pr-2">Support</span>
    </button>
  </header>
);

const BookingCard = ({ data }: { data: typeof mockTrackingData }) => {
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'waiting': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'called': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'inside': return 'bg-teal-100 text-teal-700 border-teal-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-100 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 lg:p-8 opacity-5 pointer-events-none transform translate-x-4 -translate-y-4 lg:translate-x-0 lg:translate-y-0">
        <ShieldCheck size={120} />
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start mb-6 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-sm font-semibold mb-4 border border-green-100 shadow-sm">
            <CheckCircle2 size={16} />
            Booking Confirmed
          </div>
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 tracking-tight">{data.customerName}</h2>
          <p className="text-gray-500 text-sm lg:text-base flex items-center gap-1.5 mt-2">
            <Phone size={16} /> +91 {data.phone}
          </p>
        </div>
        <div className={`px-4 py-2 rounded-2xl text-sm lg:text-base font-bold border capitalize shadow-sm w-full sm:w-auto text-center ${getStatusColor(data.status)}`}>
          {data.status} Status
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50/80 p-5 rounded-2xl border border-gray-100">
        <div>
          <p className="text-xs lg:text-sm text-gray-500 mb-1.5 flex items-center gap-1.5"><Stethoscope size={14}/> Service / Doctor</p>
          <p className="font-bold text-gray-900 text-base lg:text-lg">{data.doctor}</p>
          <p className="text-sm text-gray-600">{data.service}</p>
        </div>
        <div>
          <p className="text-xs lg:text-sm text-gray-500 mb-1.5 flex items-center gap-1.5"><Calendar size={14}/> Appointment</p>
          <p className="font-bold text-gray-900 text-base lg:text-lg">{data.date}</p>
          <p className="text-sm text-gray-600">{data.appointmentTime}</p>
        </div>
      </div>
      
      <div className="mt-5 pt-5 border-t border-gray-100 flex justify-between items-center text-sm">
        <span className="text-gray-500 font-medium">Tracking ID</span>
        <span className="font-mono font-bold text-gray-700 bg-gray-100 px-3 py-1.5 rounded-lg border border-gray-200">{data.uuid}</span>
      </div>
    </motion.div>
  );
};

const QueueStatusCard = ({ data, isRefreshing }: { data: typeof mockTrackingData, isRefreshing: boolean }) => {
  const progress = Math.min(100, Math.max(0, (data.currentServing / data.bookedToken) * 100));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-gradient-to-br from-teal-500 via-teal-600 to-teal-800 rounded-3xl p-1.5 shadow-xl shadow-teal-200/50"
    >
      <div className="bg-white rounded-[22px] p-6 lg:p-8 h-full w-full relative overflow-hidden">
        <motion.div 
          animate={{ opacity: isRefreshing ? 0.4 : 0 }}
          className="absolute inset-0 bg-teal-50 z-0"
        />

        <div className="relative z-10">
          <div className="flex flex-row justify-between items-end mb-8 lg:mb-10 gap-2">
            <div className="text-center flex-1 sm:flex-none">
              <p className="text-gray-500 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-2 lg:mb-3">Current Serving</p>
              <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 mx-auto rounded-2xl bg-gray-50 border-2 border-gray-100 flex items-center justify-center text-2xl sm:text-3xl lg:text-4xl font-black text-gray-400 shadow-inner">
                {data.currentServing}
              </div>
            </div>

            <div className="flex-1 hidden sm:flex flex-col items-center px-6 pb-4 lg:pb-6">
              <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden mb-3 relative shadow-inner">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-teal-400 to-teal-500 rounded-full relative"
                >
                  <div className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_2s_infinite]" style={{ backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)' }} />
                </motion.div>
              </div>
              <p className="text-xs lg:text-sm text-gray-400 font-bold tracking-wide uppercase whitespace-nowrap">Queue Progress</p>
            </div>

            <div className="text-center flex-1 sm:flex-none">
              <p className="text-teal-600 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-2 lg:mb-3">Your Token</p>
              <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 mx-auto rounded-2xl bg-teal-50 border-2 border-teal-200 flex items-center justify-center text-3xl sm:text-4xl lg:text-5xl font-black text-teal-700 shadow-md shadow-teal-100/50 relative">
                {data.bookedToken}
                <span className="absolute -top-2 -right-2 flex h-5 w-5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-5 w-5 bg-teal-500 border-2 border-white"></span>
                </span>
              </div>
            </div>
          </div>

          {/* Mobile only progress bar */}
          <div className="sm:hidden w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-8 relative shadow-inner">
             <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-teal-400 to-teal-500 rounded-full"
              />
          </div>

          <div className="bg-teal-50/80 rounded-2xl p-5 lg:p-6 border border-teal-100">
            <div className="text-center mb-5">
              <h3 className="text-teal-900 font-black text-xl lg:text-2xl mb-1">Your turn is coming soon!</h3>
              <p className="text-teal-700 text-sm lg:text-base font-medium">{data.customersBefore} customers before you</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
              <div className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm border border-teal-50">
                <div className="bg-amber-100 p-2.5 rounded-lg">
                  <Clock size={24} className="text-amber-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Approx Wait</p>
                  <p className="font-black text-gray-900 text-lg">{data.approxWait}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm border border-teal-50">
                <div className="bg-blue-100 p-2.5 rounded-lg">
                  <Activity size={24} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Actual Queue</p>
                  <p className="font-black text-gray-900 text-lg">#{data.actualQueue}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ProgressTimeline = ({ currentStatus }: { currentStatus: string }) => {
  const steps = [
    { id: 'confirmed', label: 'Booking Confirmed', icon: CheckCircle2, desc: 'Your spot is secured' },
    { id: 'waiting', label: 'Waiting', icon: Clock, desc: 'Queue is moving' },
    { id: 'called', label: 'Called', icon: Activity, desc: 'Proceed to reception' },
    { id: 'inside', label: 'Inside', icon: User, desc: 'Consultation ongoing' },
    { id: 'visited', label: 'Visited', icon: CheckCircle2, desc: 'Appointment complete' },
  ];

  const currentIndex = steps.findIndex(s => s.id === currentStatus);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white rounded-3xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
    >
      <h3 className="font-bold text-gray-900 text-lg mb-6 flex items-center gap-2">
        <Activity size={20} className="text-teal-600" />
        Booking Status
      </h3>
      <div className="relative pl-2">
        <div className="absolute left-[27px] top-5 bottom-5 w-0.5 bg-gray-100"></div>
        <div 
          className="absolute left-[27px] top-5 w-0.5 bg-teal-500 transition-all duration-1000"
          style={{ height: `${(currentIndex / (steps.length - 1)) * 100}%` }}
        />
        
        <div className="space-y-6 lg:space-y-8">
          {steps.map((step, index) => {
            const isCompleted = index < currentIndex;
            const isCurrent = index === currentIndex;
            
            const Icon = step.icon;

            return (
              <div key={step.id} className="relative flex items-start gap-5">
                <div className={`w-10 h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center relative z-10 transition-colors duration-300 shrink-0 ${
                  isCompleted ? 'bg-teal-500 text-white shadow-md' : 
                  isCurrent ? 'bg-white border-[3px] border-teal-500 text-teal-600 shadow-md' : 
                  'bg-gray-50 border-2 border-gray-200 text-gray-400'
                }`}>
                  <Icon size={isCurrent ? 20 : 18} className={isCurrent ? 'animate-pulse' : ''} />
                </div>
                <div className="pt-1 lg:pt-1.5">
                  <p className={`font-bold text-base lg:text-lg leading-tight ${
                    isCompleted || isCurrent ? 'text-gray-900' : 'text-gray-400'
                  }`}>
                    {step.label}
                  </p>
                  <p className={`text-xs lg:text-sm mt-1 ${isCurrent ? 'text-teal-600 font-medium' : 'text-gray-500'}`}>
                    {isCurrent ? 'Current stage' : step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

const ContactCard = ({ data }: { data: typeof mockTrackingData }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-white rounded-3xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
    >
      <h3 className="font-bold text-gray-900 text-lg mb-5 flex items-center gap-2">
        <MapPin size={20} className="text-teal-600" />
        Clinic Information
      </h3>
      <div className="space-y-5">
        <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
          <div className="bg-white p-2.5 rounded-xl text-teal-600 shadow-sm shrink-0 border border-gray-100">
            <MapPin size={20} />
          </div>
          <div>
            <p className="font-bold text-gray-900 text-lg">{data.businessName}</p>
            <p className="text-sm text-gray-600 leading-relaxed mt-1">{data.businessAddress}</p>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button onClick={() => window.open(`tel:${data.businessPhone}`)} className="flex-1 bg-white hover:bg-gray-50 text-gray-800 font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors border-2 border-gray-100 shadow-sm">
            <Phone size={18} className="text-gray-500" />
            Call Clinic
          </button>
          <button onClick={() => window.open(`https://wa.me/${data.whatsappNumber}`)} className="flex-1 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#128C7E] font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors border-2 border-[#25D366]/20 shadow-sm">
            <MessageCircle size={18} />
            WhatsApp
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// ============================================================================
// MAIN PAGE COMPONENT (/app/live-tracking/[uuid]/page.tsx)
// ============================================================================

export default function LiveTrackingPage() {
  const [data, setData] = useState(mockTrackingData);
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setData(prev => ({
        ...prev,
        currentServing: Math.min(prev.currentServing + 1, prev.bookedToken),
        customersBefore: Math.max(0, prev.customersBefore - 1),
        approxWait: prev.customersBefore > 1 ? `${Math.max(0, parseInt(prev.approxWait) - 5)} mins` : 'Next!'
      }));
      setIsRefreshing(false);
    }, 1500);
  };

  const number=6294267705
  const mess="gandu"

  const handleCancel = () => {
    const encodedMessage = encodeURIComponent(data.cancelMessage);
    const whatsappUrl = `https://wa.me/${number}?text=${mess}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-teal-50/30 pb-28 lg:pb-12 font-sans selection:bg-teal-100">
      <div className="max-w-6xl mx-auto px-0 sm:px-6 lg:px-8">
        
        {/* Desktop & Mobile Header - Sticky on both but differently styled */}
        <div className="px-4 sm:px-0 pt-0 lg:pt-6">
          <TopHeader businessName={data.businessName} />
        </div>
        
        {/* Responsive Grid Layout */}
        <main className="p-4 sm:p-0 mt-2 lg:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-start">
          
          {/* LEFT COLUMN: Main Booking Info & Queue Status */}
          <div className="lg:col-span-7 xl:col-span-7 flex flex-col gap-6 lg:gap-8">
            <BookingCard data={data} />
            <QueueStatusCard data={data} isRefreshing={isRefreshing} />
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="flex justify-center lg:justify-start"
            >
              <button 
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="flex items-center gap-2 text-sm lg:text-base font-bold text-teal-700 bg-white hover:bg-teal-50 px-8 py-3 rounded-xl transition-all shadow-sm hover:shadow border border-teal-100 active:scale-95"
              >
                <RefreshCw size={18} className={isRefreshing ? 'animate-spin text-teal-500' : 'text-teal-500'} />
                {isRefreshing ? 'Updating status...' : 'Refresh Live Status'}
              </button>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Timeline, Contact, and Help */}
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col gap-6 lg:gap-8 lg:sticky lg:top-32">
            <ProgressTimeline currentStatus={data.status} />
            <ContactCard data={data} />

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-blue-50/80 border border-blue-100 rounded-2xl p-5 flex gap-4 text-sm text-blue-900 shadow-sm"
            >
              <Info size={24} className="text-blue-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-base mb-1">Running late?</p>
                <p className="text-blue-700/90 leading-relaxed">Please contact the clinic reception immediately to avoid token cancellation. Live queue updates automatically every few seconds.</p>
              </div>
            </motion.div>

            {/* Desktop Cancel Button (Hidden on Mobile) */}
            {/* <div className="hidden lg:block pt-2">
              <button 
                onClick={handleCancel}
                className="w-full bg-white hover:bg-red-50 text-red-600 border-2 border-red-100 font-bold text-lg py-4 px-6 rounded-2xl shadow-sm flex items-center justify-center gap-3 transition-colors active:scale-95 group"
              >
                <Ban size={22} className="text-red-500 group-hover:scale-110 transition-transform" />
                Cancel Booking
              </button>
              <p className="text-center text-xs text-gray-400 mt-3 font-medium">Opens WhatsApp to process cancellation</p>
            </div> */}
          </div>

        </main>

        {/* Mobile Sticky Cancel Button (Hidden on Desktop) */}
        {/* <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white via-white/95 to-transparent z-40 pb-6 pointer-events-none">
          <div className="max-w-md mx-auto pointer-events-auto">
            <button 
              onClick={handleCancel}
              className="w-full bg-[#25D366] hover:bg-[#1DA851] text-white font-bold text-lg py-4 px-6 rounded-2xl shadow-xl shadow-green-200 flex items-center justify-center gap-3 transition-transform active:scale-95"
            >
              <Ban size={22} className="text-white/90" />
              Cancel Booking
            </button>
          </div>
        </div> */}

      </div>
    </div>
  );
}