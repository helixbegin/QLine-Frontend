"use client"
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Filter, Plus, Import, RefreshCw, MoreVertical,
  Users, Clock, Calendar as CalendarIcon, CheckCircle2,
  XCircle, Stethoscope, Scissors, Wrench, Briefcase,
  Activity, Edit2, Copy, Trash2, Eye, PauseCircle, PlayCircle, X, Menu, ChevronDown
} from 'lucide-react';

// ==========================================
// TYPES & MOCK DATA
// ==========================================

type ServiceType = 'Doctor' | 'Service';
type Status = 'Active' | 'Inactive' | 'Leave';

interface Service {
  id: string;
  type: ServiceType;
  category: string;
  name: string;
  specialization: string;
  days: string[];
  startTime: string;
  endTime: string;
  slotDuration: number;
  maxBookings: number;
  status: Status;
  iconType: 'medical' | 'salon' | 'consultation' | 'repair' | 'diagnostic';
}

interface TodayQueue {
  serviceId: string;
  name: string;
  totalBookings: number;
  currentServing: number;
  nextServing: number;
  avgWaitTime: number;
  status: 'active' | 'paused';
}

const MOCK_SERVICES: Service[] = [
  {
    id: '1',
    type: 'Doctor',
    category: 'Clinic',
    name: 'Dr. A. Roy',
    specialization: 'General Physician',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    startTime: '17:00',
    endTime: '21:00',
    slotDuration: 15,
    maxBookings: 20,
    status: 'Active',
    iconType: 'medical'
  },
  {
    id: '2',
    type: 'Service',
    category: 'Salon',
    name: 'Hair Spa Premium',
    specialization: 'Hair Care',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sun'],
    startTime: '11:00',
    endTime: '19:00',
    slotDuration: 45,
    maxBookings: 10,
    status: 'Active',
    iconType: 'salon'
  },
  {
    id: '3',
    type: 'Doctor',
    category: 'Diagnostics',
    name: 'Blood Collection',
    specialization: 'Pathology',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    startTime: '07:00',
    endTime: '14:00',
    slotDuration: 10,
    maxBookings: 50,
    status: 'Active',
    iconType: 'diagnostic'
  },
  {
    id: '4',
    type: 'Service',
    category: 'Consultation',
    name: 'Tax Advisory',
    specialization: 'Finance',
    days: ['Mon', 'Wed', 'Fri'],
    startTime: '10:00',
    endTime: '16:00',
    slotDuration: 30,
    maxBookings: 8,
    status: 'Inactive',
    iconType: 'consultation'
  },
  {
    id: '5',
    type: 'Service',
    category: 'Service Center',
    name: 'AC Deep Clean',
    specialization: 'Appliance Repair',
    days: ['Mon', 'Tue', 'Thu', 'Fri', 'Sat'],
    startTime: '09:00',
    endTime: '18:00',
    slotDuration: 60,
    maxBookings: 6,
    status: 'Leave',
    iconType: 'repair'
  }
];

const MOCK_QUEUE: TodayQueue[] = [
  { serviceId: '1', name: 'Dr. A. Roy', totalBookings: 12, currentServing: 5, nextServing: 6, avgWaitTime: 18, status: 'active' },
  { serviceId: '2', name: 'Hair Spa Premium', totalBookings: 4, currentServing: 2, nextServing: 3, avgWaitTime: 5, status: 'active' },
  { serviceId: '3', name: 'Blood Collection', totalBookings: 35, currentServing: 18, nextServing: 19, avgWaitTime: 2, status: 'paused' }
];

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// ==========================================
// HELPERS
// ==========================================

const getIcon = (type: string, className = "w-5 h-5") => {
  switch (type) {
    case 'medical': return <Stethoscope className={className} />;
    case 'salon': return <Scissors className={className} />;
    case 'consultation': return <Briefcase className={className} />;
    case 'repair': return <Wrench className={className} />;
    case 'diagnostic': return <Activity className={className} />;
    default: return <Users className={className} />;
  }
};

const getStatusBadge = (status: Status) => {
  switch (status) {
    case 'Active': return <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-600 border border-emerald-100">Active</span>;
    case 'Inactive': return <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 border border-slate-200">Inactive</span>;
    case 'Leave': return <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-50 text-amber-600 border border-amber-100">Leave</span>;
  }
};

// ==========================================
// COMPONENTS
// ==========================================

const SummaryCards = ({ services, queue }: { services: Service[], queue: TodayQueue[] }) => {
  const stats = {
    totalActive: services.filter(s => s.status === 'Active').length,
    availableToday: services.filter(s => s.status === 'Active' && s.days.includes('Mon')).length, // Mocking 'Mon' as today
    onLeave: services.filter(s => s.status === 'Leave').length,
    bookedToday: queue.reduce((acc, q) => acc + q.totalBookings, 0),
  };

  const cards = [
    { title: 'Active Services', value: stats.totalActive, icon: Activity, color: 'text-teal-600', bg: 'bg-teal-50' },
    { title: 'Available Today', value: stats.availableToday, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: 'On Leave', value: stats.onLeave, icon: XCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
    { title: 'Bookings Today', value: stats.bookedToday, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8">
      {cards.map((card, idx) => (
        <motion.div 
          key={idx}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100/50 flex flex-col md:flex-row md:items-center gap-3 md:gap-4"
        >
          <div className={`p-2.5 rounded-full w-fit ${card.bg} ${card.color}`}>
            <card.icon className="w-5 h-5 md:w-6 md:h-6" />
          </div>
          <div>
            <p className="text-[11px] md:text-sm font-medium text-slate-500 mb-0.5">{card.title}</p>
            <p className="text-xl md:text-2xl font-bold text-slate-800">{card.value}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

const TodayQueuePreview = ({ queue }: { queue: TodayQueue[] }) => {
  return (
    <div className="mb-8">
      <h2 className="text-sm md:text-lg font-bold text-slate-800 mb-3 md:mb-4 px-1">Today's Live Queue</h2>
      <div className="flex gap-3 overflow-x-auto pb-4 snap-x hide-scrollbar">
        {queue.map((q, idx) => (
          <motion.div 
            key={q.serviceId}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="min-w-[280px] md:min-w-[300px] bg-white rounded-2xl shadow-sm border border-slate-100/50 p-4 md:p-5 snap-start flex-shrink-0"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-slate-800 text-base">{q.name}</h3>
                <div className="mt-1">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${q.status === 'active' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-amber-50 text-amber-600 border border-amber-100'}`}>
                    {q.status === 'active' ? 'Serving' : 'Paused'}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-slate-800 leading-none">{q.totalBookings}</p>
                <p className="text-[10px] text-slate-500 mt-1">Bookings</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100/50">
                <p className="text-[11px] text-slate-500 mb-1 font-medium">Serving Token</p>
                <p className="text-lg font-bold text-teal-600">#{q.currentServing}</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100/50">
                <p className="text-[11px] text-slate-500 mb-1 font-medium">Avg Wait</p>
                <p className="text-lg font-bold text-slate-700">{q.avgWaitTime} <span className="text-xs font-normal text-slate-500">min</span></p>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 bg-teal-50 hover:bg-teal-100 text-teal-700 text-xs md:text-sm font-semibold py-2.5 rounded-xl transition-colors">
                View Queue
              </button>
              <button className="p-2.5 border border-slate-200 hover:bg-slate-50 rounded-xl text-slate-600 transition-colors flex items-center justify-center">
                {q.status === 'active' ? <PauseCircle className="w-4 h-4 md:w-5 md:h-5" /> : <PlayCircle className="w-4 h-4 md:w-5 md:h-5" />}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const CustomSelect = ({ value, onChange, options }: { value: string, onChange: (val: string) => void, options: string[] }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-white border border-slate-200 text-slate-800 rounded-xl px-4 py-2.5 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all text-sm flex items-center justify-between shadow-sm"
      >
        <span className="truncate">{value}</span>
        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)}></div>
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
              className="absolute z-50 w-full mt-1 bg-white border border-slate-100 rounded-xl shadow-lg overflow-hidden py-1 max-h-48 overflow-y-auto"
            >
              {options.map(opt => (
                <div
                  key={opt}
                  onClick={() => { onChange(opt); setIsOpen(false); }}
                  className={`px-4 py-2.5 text-sm cursor-pointer transition-colors ${
                    value === opt ? 'bg-teal-50 text-teal-700 font-bold' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {opt}
                </div>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

const AddEditModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [businessType, setBusinessType] = useState('Clinic');
  const [docType, setDocType] = useState('Doctor');
  const [slotDuration, setSlotDuration] = useState('30');
  const [status, setStatus] = useState('Active');

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/30 backdrop-blur-sm"
        />
        
        {/* Drawer */}
        <motion.div 
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10"
        >
          <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-white">
            <h2 className="text-lg font-bold text-slate-800">Add Doctor / Service</h2>
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar bg-slate-50/50">
            {/* Basic Info */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Basic Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-600">Business Type</label>
                  <CustomSelect 
                    value={businessType} 
                    onChange={setBusinessType} 
                    options={['Clinic', 'Salon', 'Consultation', 'Service Center', 'Diagnostics']} 
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-600">Type</label>
                  <CustomSelect 
                    value={docType} 
                    onChange={setDocType} 
                    options={['Doctor', 'Service']} 
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">Name</label>
                <input type="text" placeholder="e.g. Dr. John Doe or Hair Spa" className="w-full bg-white border border-slate-200 text-slate-800 rounded-xl px-4 py-2.5 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all text-sm" />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">Specialization / Category</label>
                <input type="text" placeholder="e.g. General Physician" className="w-full bg-white border border-slate-200 text-slate-800 rounded-xl px-4 py-2.5 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all text-sm" />
              </div>
            </div>

            {/* Schedule Info */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Schedule & Timing</h3>
              
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-600">Available Days</label>
                <div className="flex flex-wrap gap-2">
                  {WEEK_DAYS.map(day => (
                    <label key={day} className="flex items-center cursor-pointer">
                      <input type="checkbox" className="peer sr-only" defaultChecked={['Mon','Tue','Wed','Thu','Fri'].includes(day)} />
                      <div className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 border border-slate-200 bg-white peer-checked:bg-teal-50 peer-checked:text-teal-700 peer-checked:border-teal-200 transition-all">
                        {day}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-600">Start Time</label>
                  <input type="time" defaultValue="09:00" className="w-full bg-white border border-slate-200 text-slate-800 rounded-xl px-4 py-2.5 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all text-sm" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-600">End Time</label>
                  <input type="time" defaultValue="17:00" className="w-full bg-white border border-slate-200 text-slate-800 rounded-xl px-4 py-2.5 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all text-sm" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-600">Slot Duration (min)</label>
                  <CustomSelect 
                    value={slotDuration} 
                    onChange={setSlotDuration} 
                    options={['10', '15', '30', '45', '60']} 
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-600">Max Bookings/Day</label>
                  <input type="number" defaultValue="20" className="w-full bg-white border border-slate-200 text-slate-800 rounded-xl px-4 py-2.5 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all text-sm" />
                </div>
              </div>
            </div>

            {/* Settings */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Additional Settings</h3>
              
              <label className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-2xl cursor-pointer hover:bg-slate-50 transition-colors shadow-sm">
                <div>
                  <p className="font-semibold text-sm text-slate-800">WhatsApp Booking</p>
                  <p className="text-xs text-slate-500 mt-0.5">Allow customers to book via WA</p>
                </div>
                <div className="relative inline-block w-11 h-6 rounded-full bg-slate-200 peer-checked:bg-teal-500 transition-colors">
                  <input type="checkbox" defaultChecked className="peer sr-only" />
                  <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform peer-checked:translate-x-5 shadow-sm"></div>
                </div>
              </label>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">Status</label>
                <CustomSelect 
                  value={status} 
                  onChange={setStatus} 
                  options={['Active', 'Inactive']} 
                />
              </div>
            </div>
          </div>

          <div className="p-5 border-t border-slate-100 bg-white flex gap-3">
            <button onClick={onClose} className="flex-1 px-4 py-3 border border-slate-200 text-slate-700 bg-white rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors">
              Cancel
            </button>
            <button className="flex-1 px-4 py-3 bg-teal-600 text-white rounded-xl text-sm font-semibold hover:bg-teal-700 transition-colors shadow-sm shadow-teal-600/20">
              Save Details
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredServices = useMemo(() => {
    return MOCK_SERVICES.filter(service => {
      const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            service.specialization.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = filterType === 'All' || service.type === filterType;
      return matchesSearch && matchesType;
    });
  }, [searchQuery, filterType]);

  return (
    <div className="min-h-screen bg-[#F8F9FA] font-sans text-slate-900 pb-20">
      
      {/* HEADER */}
      <header className="bg-white sticky top-0  shadow-sm border-b border-slate-100">
      

        {/* Page Title & Actions */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:h-20 flex items-center justify-between">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">Doctors & Services</h1>
            <p className="text-sm text-slate-500 hidden sm:block mt-0.5">Manage doctors, services, and booking slots.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="hidden sm:flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all shadow-sm">
              <Import className="w-4 h-4" />
              Import
            </button>
            <button className="hidden sm:flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all shadow-sm">
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
            {/* Action button - Teal rounded square on mobile, full button on desktop */}
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center justify-center w-10 h-10 sm:w-auto sm:px-4 sm:py-2.5 text-sm font-semibold text-white bg-teal-600 rounded-xl hover:bg-teal-700 transition-all shadow-sm shadow-teal-600/20"
            >
              <Plus className="w-5 h-5 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline sm:ml-2">Add New</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        
        {/* SUMMARY METRICS */}
        <SummaryCards services={MOCK_SERVICES} queue={MOCK_QUEUE} />

        {/* LIVE QUEUE PREVIEW */}
        <TodayQueuePreview queue={MOCK_QUEUE} />

        {/* MAIN LIST & FILTERS AREA */}
        <div className="flex flex-col gap-4 mb-8">
          
          {/* TOOLBAR */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative w-full sm:max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search by name or specialization..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all shadow-sm placeholder:text-slate-400"
              />
            </div>
            
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 hide-scrollbar">
              {['All', 'Doctor', 'Service'].map(type => (
                <button 
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-5 py-2 rounded-full text-xs font-bold tracking-wide uppercase whitespace-nowrap transition-all shadow-sm border ${
                    filterType === type 
                      ? 'bg-slate-900 text-white border-slate-900 shadow-slate-900/20' 
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {type}
                </button>
              ))}
              <button className="flex items-center justify-center min-w-[40px] w-10 h-10 bg-white border border-slate-200 rounded-full text-slate-600 hover:bg-slate-50 transition-all shadow-sm ml-auto sm:ml-0">
                <Filter className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* DESKTOP TABLE VIEW */}
          <div className="hidden md:block bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 text-xs font-bold uppercase tracking-wider">
                  <th className="px-6 py-4 rounded-tl-2xl">Profile</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Timing</th>
                  <th className="px-6 py-4">Capacity</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right rounded-tr-2xl">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredServices.map((service) => (
                  <tr key={service.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 border border-slate-200/60">
                          {getIcon(service.iconType, "w-4 h-4")}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800">{service.name}</p>
                          <p className="text-xs text-slate-500 font-medium mt-0.5">{service.specialization}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 text-slate-700">
                        {service.type} • {service.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-sm text-slate-700 font-medium mb-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {service.startTime} - {service.endTime}
                      </div>
                      <div className="flex gap-1">
                        {WEEK_DAYS.map(day => (
                          <span key={day} className={`text-[10px] w-5 h-5 flex items-center justify-center rounded-full ${
                            service.days.includes(day) ? 'bg-teal-100 text-teal-700 font-bold' : 'text-slate-300 font-medium'
                          }`}>
                            {day.charAt(0)}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-slate-800 font-bold">{service.slotDuration} min <span className="font-normal text-slate-500">/ slot</span></p>
                      <p className="text-xs text-slate-500 mt-0.5">Max {service.maxBookings} per day</p>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(service.status)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors" title="Edit">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors" title="Duplicate">
                          <Copy className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredServices.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                      No doctors or services found matching your criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* MOBILE CARDS VIEW */}
          <div className="md:hidden flex flex-col gap-3">
            {filteredServices.map((service) => (
              <motion.div 
                key={service.id} 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100/50 relative overflow-hidden"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 border border-slate-100">
                      {getIcon(service.iconType, "w-4 h-4")}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 text-base">{service.name}</h3>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">{service.specialization} • {service.category}</p>
                    </div>
                  </div>
                  <div>
                    {getStatusBadge(service.status)}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3 mb-4 bg-[#F8F9FA] p-3 rounded-xl border border-slate-100">
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Timing</p>
                    <p className="text-xs font-bold text-slate-700">{service.startTime} - {service.endTime}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Duration</p>
                    <p className="text-xs font-bold text-slate-700">{service.slotDuration} mins</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-2">
                  <button className="flex-1 py-2 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-xl shadow-sm hover:bg-slate-50 transition-colors">
                    View
                  </button>
                  <button className="flex-1 py-2 text-xs font-bold text-teal-700 bg-teal-50 border border-teal-100 rounded-xl shadow-sm hover:bg-teal-100 transition-colors">
                    Edit
                  </button>
                  <button className="p-2 text-slate-400 border border-slate-200 rounded-xl shadow-sm hover:bg-slate-50 transition-colors">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
            {filteredServices.length === 0 && (
              <div className="p-8 text-center text-slate-500 bg-white rounded-2xl shadow-sm border border-slate-100/50">
                No doctors or services found.
              </div>
            )}
          </div>
        </div>

        {/* WEEKLY AVAILABILITY (MINI CALENDAR VIEW) */}
        <div className="bg-white border border-slate-100/50 rounded-2xl shadow-sm p-5 md:p-6 mb-8">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-sm md:text-lg font-bold text-slate-800">Weekly Schedule</h2>
              <p className="text-xs md:text-sm text-slate-500 mt-0.5">Overview of working hours across all services.</p>
            </div>
            <button className="text-teal-600 hover:text-teal-700 text-xs md:text-sm font-semibold flex items-center gap-1 bg-teal-50 px-3 py-1.5 rounded-lg">
              <CalendarIcon className="w-3.5 h-3.5 md:w-4 md:h-4" /> <span className="hidden sm:inline">Full Calendar</span>
            </button>
          </div>
          
          <div className="overflow-x-auto hide-scrollbar -mx-2 px-2 pb-2">
            <div className="min-w-[700px] flex gap-3">
              {WEEK_DAYS.map(day => (
                <div key={day} className="flex-1 bg-slate-50/80 rounded-2xl border border-slate-100 p-3 md:p-4">
                  <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-200 pb-2 mb-3">{day}</h3>
                  <div className="space-y-2">
                    {filteredServices.filter(s => s.days.includes(day) && s.status === 'Active').map(s => (
                      <div key={s.id} className="bg-white border border-slate-200/60 p-2 rounded-xl shadow-sm flex items-center justify-between group cursor-pointer hover:border-teal-300 transition-colors">
                        <div className="flex items-center gap-2 truncate">
                           <div className="text-teal-600">
                             {getIcon(s.iconType, "w-3 h-3")}
                           </div>
                           <span className="text-[11px] font-bold text-slate-700 truncate">{s.name}</span>
                        </div>
                      </div>
                    ))}
                    {filteredServices.filter(s => s.days.includes(day) && s.status === 'Active').length === 0 && (
                      <p className="text-[10px] text-slate-400 italic px-1">No services</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </main>

      {/* MODALS */}
      <AddEditModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      
    </div>
  );
}