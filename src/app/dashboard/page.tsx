'use client';
import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Users,
  Calendar,
  Activity,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  CheckCircle2,
  Clock,
  XCircle,
  Phone,
  UserPlus,
  BarChart2,
  ListOrdered,
  ChevronDown,
  LogOut,
  User,
  MoreVertical,
  PlayCircle,
  AlertCircle,
  MessageCircle,
  ArrowUpRight
} from 'lucide-react';

// --- MOCK DATA ---
const mockSummaryStats = [
  { title: 'Today Bookings', value: '42', icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-100' },
  { title: 'Waiting', value: '11', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-100' },
  { title: 'Present', value: '12', icon: User, color: 'text-teal-600', bg: 'bg-teal-100' },
  { title: 'Serving', value: '1', icon: PlayCircle, color: 'text-indigo-600', bg: 'bg-indigo-100' },
  { title: 'Visited', value: '24', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  { title: 'Late Arrivals', value: '3', icon: AlertCircle, color: 'text-rose-600', bg: 'bg-rose-100' },
  { title: 'No Show', value: '2', icon: XCircle, color: 'text-slate-600', bg: 'bg-slate-100' },
  { title: 'Cancelled', value: '2', icon: X, color: 'text-red-600', bg: 'bg-red-100' },
  { title: 'Avg Wait Time', value: '18m', icon: Activity, color: 'text-purple-600', bg: 'bg-purple-100' },
];

const mockQueue = [
  { id: 1, booked: '1', actual: '-', name: 'Rahul Sharma', attendance: 'absent', status: 'waiting', time: '10:00 AM' },
  { id: 2, booked: '2', actual: '1', name: 'Arpan Mukherjee', attendance: 'present', status: 'waiting', time: '10:15 AM' },
  { id: 3, booked: '3', actual: '2', name: 'Riya Kapoor', attendance: 'present', status: 'called', time: '10:30 AM' },
  { id: 4, booked: '4', actual: '-', name: 'Amit Patel', attendance: 'absent', status: 'waiting', time: '10:45 AM' },
  { id: 5, booked: '5', actual: '3', name: 'Priya Desai', attendance: 'present', status: 'waiting', time: '11:00 AM' },
];

const mockAppointments = [
  { id: 101, time: '11:15 AM', customer: 'Vikram Singh', service: 'General Consultation', booked: '6', actual: '-', status: 'waiting' },
  { id: 102, time: '11:30 AM', customer: 'Neha Gupta', service: 'Dental Checkup', booked: '7', actual: '-', status: 'waiting' },
  { id: 103, time: '09:45 AM', customer: 'Sunil Das', service: 'General Consultation', booked: '0', actual: '-', status: 'visited' },
  { id: 104, time: '09:30 AM', customer: 'Anita Roy', service: 'Blood Test', booked: '0', actual: '-', status: 'cancelled' },
];

const mockActivity = [
  { id: 1, text: 'Rahul booked via WhatsApp', time: '2 mins ago', type: 'booking' },
  { id: 2, text: 'Arpan marked present', time: '15 mins ago', type: 'attendance' },
  { id: 3, text: 'Priya visited successfully', time: '1 hour ago', type: 'completed' },
  { id: 4, text: 'Token 22 cancelled', time: '2 hours ago', type: 'cancelled' },
];

const mockNotifications = [
  { id: 1, text: 'Booking confirmed for Token #8', status: 'read', time: '10:45 AM' },
  { id: 2, text: 'Tracking link sent to Amit Patel', status: 'delivered', time: '10:40 AM' },
  { id: 3, text: 'Customer cancelled Token #22', status: 'read', time: '09:15 AM' },
];

// --- COMPONENTS ---

const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    waiting: 'bg-amber-100 text-amber-700 border-amber-200',
    called: 'bg-indigo-100 text-indigo-700 border-indigo-200',
    inside: 'bg-teal-100 text-teal-700 border-teal-200',
    visited: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    cancelled: 'bg-red-100 text-red-700 border-red-200',
    'no show': 'bg-slate-100 text-slate-700 border-slate-200',
    present: 'bg-teal-100 text-teal-700 border-teal-200',
    absent: 'bg-rose-100 text-rose-700 border-rose-200',
  };
  
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${styles[status.toLowerCase()] || 'bg-gray-100 text-gray-700'}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState('');
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const date = new Date();
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(date.toLocaleDateString('en-US', options));
  }, []);

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Queue Management', icon: ListOrdered },
    { name: 'Appointments', icon: Calendar },
    { name: 'Customers', icon: Users },
    { name: 'Doctors / Services', icon: Activity },
    { name: 'Analytics', icon: BarChart2 },
    { name: 'Notifications', icon: Bell },
    { name: 'Business Settings', icon: Settings },
  ];

  if (!isMounted) return null; // Prevent hydration mismatch

  return (
    // REMOVED h-screen and overflow-hidden from the outer wrapper
    <div className="w-full font-sans text-slate-900 selection:bg-teal-100 selection:text-teal-900">
      
      {/* --- INLINE STYLES FOR ANIMATIONS --- */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.4s ease-out forwards;
        }
        .stagger-1 { animation-delay: 0.1s; }
        .stagger-2 { animation-delay: 0.2s; }
        .stagger-3 { animation-delay: 0.3s; }
        .stagger-4 { animation-delay: 0.4s; }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
      `}} />

      {/* --- SIDEBAR OVERLAY (MOBILE) --- */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden transition-opacity backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* --- MAIN CONTENT --- */}
      {/* Changed <main> to <div> to prevent nested <main> tags if inside layout. Removed flex-1, h-screen, overflow-hidden */}
      <div className="flex flex-col w-full">
     
        {/* --- DASHBOARD CONTENT --- */}
        {/* Removed flex-1 and overflow-y-auto. Let the global layout handle scrolling. */}
        <div className="sm:p-6 space-y-6">
          
          {/* HERO SECTION */}
          <div className="animate-fade-in-up bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-gradient-to-br from-teal-50 to-emerald-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
            
            <div className="relative z-10">
              <p className="text-teal-600 font-semibold mb-1">{currentDate}</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">Good Morning, ABC Clinic! 👋</h2>
              <p className="text-slate-500 text-sm sm:text-base max-w-xl">
                Manage today’s bookings, live queue, customer attendance and business activity all in one place.
              </p>
            </div>

            <div className="relative z-10 flex gap-3 w-full sm:w-auto">
              <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-sm shadow-teal-200/50 active:scale-95">
                <UserPlus className="w-4 h-4" /> Add Walk-in
              </button>
            </div>
          </div>

          {/* SUMMARY CARDS */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 animate-fade-in-up stagger-1">
            {mockSummaryStats.map((stat, i) => (
              <div key={i} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group cursor-default">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">{stat.title}</p>
                    <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
                  </div>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* MAIN TWO-COLUMN LAYOUT */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 animate-fade-in-up stagger-2">
            
            {/* LEFT COLUMN (WIDER) */}
            <div className="xl:col-span-2 space-y-6">
              
              {/* LIVE QUEUE PANEL */}
              <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
                <div className="p-5 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.6)]"></div>
                    <h3 className="text-lg font-bold text-slate-800">Live Queue Manager</h3>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
                      Display Screen
                    </button>
                    <button className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-2">
                      <PlayCircle className="w-4 h-4" /> Call Next
                    </button>
                  </div>
                </div>

                {/* Live Stats Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-slate-100 border-b border-slate-100 bg-white">
                  <div className="p-5 text-center">
                    <p className="text-slate-500 text-sm font-medium mb-1">Now Serving</p>
                    <p className="text-4xl font-black text-indigo-600">12</p>
                  </div>
                  <div className="p-5 text-center">
                    <p className="text-slate-500 text-sm font-medium mb-1">Next Token</p>
                    <p className="text-4xl font-black text-slate-800">13</p>
                  </div>
                  <div className="p-5 text-center bg-rose-50/30">
                    <p className="text-slate-500 text-sm font-medium mb-1">Late Queue</p>
                    <p className="text-3xl font-bold text-rose-600 mt-1">2</p>
                  </div>
                  <div className="p-5 text-center">
                    <p className="text-slate-500 text-sm font-medium mb-1">Approx Wait</p>
                    <p className="text-3xl font-bold text-slate-700 mt-1">18<span className="text-lg text-slate-400 font-medium ml-1">mins</span></p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-6 animate-fade-in-up stagger-3">
              {/* Optional Right Column content can go back here */}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}