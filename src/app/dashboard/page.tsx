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

// Added mock data for Today's Doctors
const mockDoctors = [
  { id: 1, name: 'Dr. R.K. Sharma', specialty: 'General Physician', time: '09:00 AM - 02:00 PM', booked: 18, status: 'Serving' },
  { id: 2, name: 'Dr. Anita Desai', specialty: 'Pediatrician', time: '10:00 AM - 04:00 PM', booked: 12, status: 'Available' },
  { id: 3, name: 'Dr. Sunil Das', specialty: 'Cardiologist', time: '12:00 PM - 05:00 PM', booked: 5, status: 'Offline' },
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

  if (!isMounted) return null;

  return (
    <div className="w-full font-sans text-slate-900 selection:bg-teal-100 selection:text-teal-900">
      {/* --- SIDEBAR OVERLAY (MOBILE) --- */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden transition-opacity backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* --- MAIN CONTENT --- */}
      <div className="flex flex-col w-full">

        {/* --- DASHBOARD CONTENT --- */}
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
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 animate-fade-in-up">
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

          {/* TODAY'S DOCTORS SECTION */}
          <div className="animate-fade-in-up space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Activity className="w-5 h-5 text-teal-600" /> Today's Doctors on Duty
              </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockDoctors.map((doc) => (
                <div key={doc.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between gap-4 transition-all hover:shadow-md hover:border-teal-100">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center text-teal-600">
                        <User className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-800">{doc.name}</h4>
                        <p className="text-sm text-slate-500">{doc.specialty}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full ${
                      doc.status === 'Serving' ? 'bg-indigo-100 text-indigo-700' : 
                      doc.status === 'Available' ? 'bg-emerald-100 text-emerald-700' : 
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {doc.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-2">
                    <div className="flex flex-col">
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {doc.time}
                      </span>
                      <span className="text-sm mt-1">
                        <span className="text-slate-500">Booked Patients:</span> <span className="font-bold text-slate-800">{doc.booked}</span>
                      </span>
                    </div>
                    {/* BUTTON TO NAVIGATE TO QUEUE */}
                    <button className="text-sm font-medium text-teal-600 hover:text-teal-700 bg-teal-50 hover:bg-teal-100 px-3 py-2 rounded-xl transition-colors flex items-center gap-1.5 active:scale-95">
                      View Queue <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}