
'use client';
import React, { useState, useMemo, useEffect } from 'react';
import { 
  Users, UserPlus, RefreshCw, CheckCircle, XCircle, Clock, 
  Search, Filter, Play, Pause, ChevronRight, Phone, Stethoscope, 
  MoreVertical, Calendar, User, AlertCircle, ArrowRightCircle
} from 'lucide-react';

// --- MOCK DATA ---
const initialBookings = [
  { id: 101, customerName: "Arpan Biswas", phone: "9876543210", doctor: "Dr. Roy (Cardio)", bookedToken: 1, actualToken: 1, attendance: "present", status: "visited", time: "09:00 AM" },
  { id: 102, customerName: "Riya Sharma", phone: "9876543211", doctor: "Dr. Roy (Cardio)", bookedToken: 2, actualToken: 2, attendance: "present", status: "inside", time: "09:15 AM" },
  { id: 103, customerName: "Amit Patel", phone: "9876543212", doctor: "Dr. Sen (Ortho)", bookedToken: 3, actualToken: 3, attendance: "present", status: "called", time: "09:30 AM" },
  { id: 104, customerName: "Priya Singh", phone: "9876543213", doctor: "Dr. Roy (Cardio)", bookedToken: 4, actualToken: 4, attendance: "present", status: "waiting", time: "09:45 AM" },
  { id: 105, customerName: "Rahul Verma", phone: "9876543214", doctor: "Dr. Sen (Ortho)", bookedToken: 5, actualToken: null, attendance: "absent", status: "waiting", time: "10:00 AM" },
  { id: 106, customerName: "Sneha Gupta", phone: "9876543215", doctor: "Dr. Roy (Cardio)", bookedToken: 6, actualToken: null, attendance: "late", status: "waiting", time: "10:15 AM" },
  { id: 107, customerName: "Vikram Das", phone: "9876543216", doctor: "Dr. Sen (Ortho)", bookedToken: 7, actualToken: 5, attendance: "present", status: "waiting", time: "10:30 AM" },
  { id: 108, customerName: "Neha Kapoor", phone: "9876543217", doctor: "Dr. Roy (Cardio)", bookedToken: 8, actualToken: null, attendance: "pending", status: "waiting", time: "10:45 AM" },
  { id: 109, customerName: "Karan Johar", phone: "9876543218", doctor: "Dr. Sen (Ortho)", bookedToken: 9, actualToken: null, attendance: "pending", status: "waiting", time: "11:00 AM" },
  { id: 110, customerName: "Anjali Nair", phone: "9876543219", doctor: "Dr. Roy (Cardio)", bookedToken: 10, actualToken: null, attendance: "pending", status: "waiting", time: "11:15 AM" },
  { id: 111, customerName: "Rohan Mehta", phone: "9876543220", doctor: "Dr. Sen (Ortho)", bookedToken: 11, actualToken: null, attendance: "pending", status: "waiting", time: "11:30 AM" },
  { id: 112, customerName: "Pooja Hegde", phone: "9876543221", doctor: "Dr. Roy (Cardio)", bookedToken: 12, actualToken: null, attendance: "pending", status: "waiting", time: "11:45 AM" },
];

// --- HELPER COMPONENTS ---
const Badge = ({ children, variant = 'gray' }) => {
  const variants = {
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    rose: 'bg-rose-50 text-rose-700 border-rose-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
    blue: 'bg-blue-50 text-blue-700 border-blue-200',
    purple: 'bg-purple-50 text-purple-700 border-purple-200',
    teal: 'bg-teal-50 text-teal-700 border-teal-200',
    gray: 'bg-slate-50 text-slate-700 border-slate-200',
  };
  return (
    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${variants[variant]}`}>
      {children}
    </span>
  );
};

const StatCard = ({ title, value, color }) => (
  <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow">
    <span className="text-slate-500 text-sm font-medium">{title}</span>
    <span className={`text-2xl font-bold mt-2 ${color}`}>{value}</span>
  </div>
);

// --- MAIN APPLICATION COMPONENT ---
export default function QueueManagementApp() {
  const [bookings, setBookings] = useState(initialBookings);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isQueuePaused, setIsQueuePaused] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  
  // Real-time Clock
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })), 1000);
    return () => clearInterval(timer);
  }, []);

  // --- LOGIC HANDLERS ---
  const handleMarkAttendance = (id, status) => {
    setBookings(prev => prev.map(b => {
      if (b.id === id) {
        let actual = b.actualToken;
        if (status === 'present' && !actual) {
          const maxActual = Math.max(0, ...prev.map(p => p.actualToken || 0));
          actual = maxActual + 1;
        }
        return { ...b, attendance: status, actualToken: actual };
      }
      return b;
    }));
  };

  const handleUpdateStatus = (id, newStatus) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: newStatus } : b));
  };

  const handleAddWalkIn = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const maxBooked = Math.max(0, ...bookings.map(b => b.bookedToken || 0));
    const maxActual = Math.max(0, ...bookings.map(b => b.actualToken || 0));
    
    const newBooking = {
      id: Date.now(),
      customerName: formData.get('name'),
      phone: formData.get('phone'),
      doctor: formData.get('service'),
      bookedToken: maxBooked + 1,
      actualToken: maxActual + 1, // Walk-ins get actual token immediately
      attendance: 'present',
      status: 'waiting',
      time: currentTime
    };
    
    setBookings([...bookings, newBooking]);
    setIsModalOpen(false);
  };

  const toggleDropdown = (id) => {
    setActiveDropdown(activeDropdown === id ? null : id);
  };

  // --- DERIVED STATE ---
  const stats = useMemo(() => ({
    total: bookings.length,
    waiting: bookings.filter(b => b.status === 'waiting' && b.attendance !== 'absent').length,
    present: bookings.filter(b => b.attendance === 'present').length,
    serving: bookings.filter(b => b.status === 'inside').length,
    late: bookings.filter(b => b.attendance === 'late').length,
    visited: bookings.filter(b => b.status === 'visited').length,
    noShow: bookings.filter(b => b.status === 'no_show').length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length,
  }), [bookings]);

  const currentlyServing = bookings.find(b => b.status === 'inside') || bookings.find(b => b.status === 'called');
  const nextInLine = bookings.filter(b => b.status === 'waiting' && b.attendance === 'present').sort((a, b) => a.actualToken - b.actualToken)[0];
  const pendingAttendance = bookings.filter(b => b.attendance === 'pending').sort((a, b) => a.bookedToken - b.bookedToken).slice(0, 5);
  const lateArrivals = bookings.filter(b => b.attendance === 'late' && b.status === 'waiting');

  const filteredBookings = useMemo(() => {
    return bookings.filter(b => {
      const matchesSearch = b.customerName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            b.phone.includes(searchQuery) || 
                            b.bookedToken.toString() === searchQuery;
      const matchesFilter = filterStatus === 'all' || b.status === filterStatus || b.attendance === filterStatus;
      return matchesSearch && matchesFilter;
    }).sort((a, b) => (a.actualToken || 999) - (b.actualToken || 999));
  }, [bookings, searchQuery, filterStatus]);

  // --- RENDER HELPERS ---
  const getAttendanceBadge = (status) => {
    switch (status) {
      case 'present': return <Badge variant="emerald">Present</Badge>;
      case 'absent': return <Badge variant="rose">Absent</Badge>;
      case 'late': return <Badge variant="amber">Late Arrival</Badge>;
      default: return <Badge variant="gray">Pending</Badge>;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'waiting': return <Badge variant="blue">Waiting</Badge>;
      case 'called': return <Badge variant="purple">Called</Badge>;
      case 'inside': return <Badge variant="teal">Inside</Badge>;
      case 'visited': return <Badge variant="gray">Visited</Badge>;
      case 'no_show': return <Badge variant="rose">No Show</Badge>;
      case 'cancelled': return <Badge variant="rose">Cancelled</Badge>;
      default: return <Badge variant="gray">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-20 md:pb-0 selection:bg-teal-100 selection:text-teal-900">
      
      {/* TOP NAVIGATION */}
      <header className="bg-white border-b border-slate-200  z-0 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Users className="h-6 w-6 text-teal-600" /> QueueLine
            </h1>
            <p className="text-sm text-slate-500 mt-1">Manage today's queue, attendance, and live serving order.</p>
          </div>
          <div className="flex w-full sm:w-auto items-center gap-3">
            <button className="p-2 text-slate-500 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors border border-slate-200 sm:border-none" title="Refresh Queue">
              <RefreshCw className="h-5 w-5" />
            </button>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-sm shadow-teal-200"
            >
              <UserPlus className="h-5 w-5" /> Add Walk-In
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* SUMMARY CARDS */}
        {/* <section className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          <StatCard title="Today" value={stats.total} color="text-slate-800" />
          <StatCard title="Waiting" value={stats.waiting} color="text-blue-600" />
          <StatCard title="Present" value={stats.present} color="text-emerald-600" />
          <StatCard title="Serving" value={stats.serving} color="text-teal-600" />
          <StatCard title="Late" value={stats.late} color="text-amber-600" />
          <StatCard title="Visited" value={stats.visited} color="text-slate-400" />
          <StatCard title="No Show" value={stats.noShow} color="text-rose-400" />
          <StatCard title="Cancelled" value={stats.cancelled} color="text-rose-600" />
        </section> */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* NOW SERVING - HERO SECTION */}
          <section className="lg:col-span-2 space-y-6">
            <div className={`bg-white rounded-3xl p-6 sm:p-8 shadow-sm border ${isQueuePaused ? 'border-amber-200 bg-amber-50' : 'border-teal-100 bg-gradient-to-br from-teal-50/50 to-white'}`}>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-sm font-bold tracking-wider text-teal-600 uppercase mb-1">Now Serving</h2>
                  <p className="text-slate-500 text-sm flex items-center gap-2">
                    <Clock className="h-4 w-4" /> Approx Wait: {stats.waiting * 5} mins
                  </p>
                </div>
                <button 
                  onClick={() => setIsQueuePaused(!isQueuePaused)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${isQueuePaused ? 'bg-amber-100 text-amber-800 border-amber-200' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                >
                  {isQueuePaused ? <><Play className="h-4 w-4"/> Resume</> : <><Pause className="h-4 w-4"/> Pause Queue</>}
                </button>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-8 mb-8">
                <div className="text-center sm:text-left flex-1">
                  {currentlyServing ? (
                    <>
                      <div className="text-6xl sm:text-7xl font-black text-slate-900 tracking-tighter">
                        {currentlyServing.actualToken < 10 ? `0${currentlyServing.actualToken}` : currentlyServing.actualToken}
                      </div>
                      <h3 className="text-2xl font-bold text-slate-800 mt-2">{currentlyServing.customerName}</h3>
                      <p className="text-slate-500 font-medium">{currentlyServing.doctor}</p>
                    </>
                  ) : (
                    <div className="text-slate-400 py-8">
                      <div className="text-5xl font-black mb-2">--</div>
                      <p className="text-lg">No one is currently inside</p>
                    </div>
                  )}
                </div>
                
                {nextInLine && (
                  <div className="hidden sm:block w-px h-24 bg-slate-200"></div>
                )}

                {nextInLine && (
                  <div className="text-center sm:text-left bg-white p-4 rounded-2xl border border-slate-100 shadow-sm w-full sm:w-auto">
                    <div className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-1">Up Next</div>
                    <div className="text-3xl font-bold text-slate-800">
                      {nextInLine.actualToken < 10 ? `0${nextInLine.actualToken}` : nextInLine.actualToken}
                    </div>
                    <p className="text-slate-600 font-medium">{nextInLine.customerName}</p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <button 
                  onClick={() => {
                    if (currentlyServing) handleUpdateStatus(currentlyServing.id, 'visited');
                    if (nextInLine) handleUpdateStatus(nextInLine.id, 'called');
                  }}
                  className="col-span-2 sm:col-span-1 bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-xl font-semibold transition-colors flex justify-center items-center gap-2"
                >
                  Call Next <ArrowRightCircle className="h-5 w-5" />
                </button>
                <button 
                  onClick={() => currentlyServing && handleUpdateStatus(currentlyServing.id, 'inside')}
                  disabled={!currentlyServing || currentlyServing.status === 'inside'}
                  className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 py-3 rounded-xl font-medium transition-colors disabled:opacity-50"
                >
                  Mark Inside
                </button>
                <button 
                  onClick={() => currentlyServing && handleUpdateStatus(currentlyServing.id, 'visited')}
                  disabled={!currentlyServing}
                  className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 py-3 rounded-xl font-medium transition-colors disabled:opacity-50"
                >
                  Mark Visited
                </button>
                <button 
                   onClick={() => currentlyServing && handleUpdateStatus(currentlyServing.id, 'no_show')}
                   disabled={!currentlyServing}
                  className="bg-white border border-slate-200 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 text-slate-700 py-3 rounded-xl font-medium transition-colors disabled:opacity-50"
                >
                  No Show
                </button>
              </div>
            </div>

            {/* MAIN QUEUE LIST */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-4 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                <h3 className="text-lg font-bold text-slate-800 w-full sm:w-auto">Live Queue</h3>
                
                <div className="flex w-full sm:w-auto gap-3">
                  <div className="relative flex-1 sm:w-64">
                    <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Search name, phone..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all"
                    />
                  </div>
                  <div className="relative">
                    <Filter className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <select 
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="pl-9 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all"
                    >
                      <option value="all">All Status</option>
                      <option value="waiting">Waiting</option>
                      <option value="present">Present</option>
                      <option value="late">Late</option>
                      <option value="visited">Visited</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-600">
                  <thead className="bg-slate-50 text-slate-500 uppercase text-xs font-semibold">
                    <tr>
                      <th className="px-6 py-4">Tokens (B/A)</th>
                      <th className="px-6 py-4">Customer</th>
                      <th className="px-6 py-4">Service</th>
                      <th className="px-6 py-4">Attendance</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredBookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <span className="w-6 h-6 rounded bg-slate-100 flex items-center justify-center text-xs font-medium text-slate-500" title="Booked Token">{booking.bookedToken}</span>
                            <span className="text-slate-300">/</span>
                            {booking.actualToken ? (
                               <span className="w-6 h-6 rounded bg-teal-100 flex items-center justify-center text-xs font-bold text-teal-700" title="Actual Live Token">{booking.actualToken}</span>
                            ) : (
                               <span className="w-6 h-6 rounded bg-slate-50 border border-dashed border-slate-300 flex items-center justify-center text-xs text-slate-400">-</span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="font-medium text-slate-900">{booking.customerName}</div>
                          <div className="text-slate-400 text-xs mt-0.5">{booking.phone}</div>
                        </td>
                        <td className="px-6 py-4">{booking.doctor}</td>
                        <td className="px-6 py-4">{getAttendanceBadge(booking.attendance)}</td>
                        <td className="px-6 py-4">{getStatusBadge(booking.status)}</td>
                        <td className="px-6 py-4 text-right relative">
                           <button 
                             onClick={() => toggleDropdown(booking.id)}
                             className="text-slate-400 hover:text-teal-600 p-1 rounded-lg hover:bg-slate-100 transition-colors relative z-10"
                           >
                             <MoreVertical className="h-5 w-5" />
                           </button>
                           
                           {/* Actions Dropdown */}
                           {activeDropdown === booking.id && (
                             <>
                               <div className="fixed inset-0 z-40" onClick={() => setActiveDropdown(null)}></div>
                               <div className="absolute right-8 top-10 w-48 bg-white rounded-xl shadow-lg border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95 duration-100 text-left">
                                 <div className="px-3 py-1 text-xs font-semibold text-slate-400 uppercase tracking-wider">Attendance</div>
                                 <button onClick={() => { handleMarkAttendance(booking.id, 'present'); setActiveDropdown(null); }} className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-emerald-600 transition-colors">Mark Present</button>
                                 <button onClick={() => { handleMarkAttendance(booking.id, 'absent'); setActiveDropdown(null); }} className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-rose-600 transition-colors">Mark Absent</button>
                                 
                                 <div className="h-px bg-slate-100 my-1"></div>
                                 
                                 <div className="px-3 py-1 text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</div>
                                 <button onClick={() => { handleUpdateStatus(booking.id, 'inside'); setActiveDropdown(null); }} className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-teal-600 transition-colors">Mark Inside</button>
                                 <button onClick={() => { handleUpdateStatus(booking.id, 'visited'); setActiveDropdown(null); }} className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-teal-600 transition-colors">Mark Visited</button>
                                 <button onClick={() => { handleUpdateStatus(booking.id, 'cancelled'); setActiveDropdown(null); }} className="w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 transition-colors">Cancel Booking</button>
                               </div>
                             </>
                           )}
                        </td>
                      </tr>
                    ))}
                    {filteredBookings.length === 0 && (
                      <tr>
                        <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                          No bookings found matching your criteria.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="block md:hidden divide-y divide-slate-100">
                {filteredBookings.map((booking) => (
                  <div key={booking.id} className="p-4 space-y-3 bg-white relative">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-bold text-slate-900">{booking.customerName}</div>
                        <div className="text-sm text-slate-500 flex items-center gap-1 mt-1"><Phone className="h-3 w-3"/> {booking.phone}</div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <div className="flex items-center gap-2">
                          {getAttendanceBadge(booking.attendance)}
                          {getStatusBadge(booking.status)}
                          <button 
                             onClick={() => toggleDropdown(booking.id)}
                             className="text-slate-400 hover:text-teal-600 p-1 -mr-2 relative z-10 rounded-lg hover:bg-slate-100 transition-colors"
                           >
                             <MoreVertical className="h-5 w-5" />
                           </button>
                        </div>
                      </div>
                    </div>

                    {/* Actions Dropdown for Mobile */}
                    {activeDropdown === booking.id && (
                       <>
                         <div className="fixed inset-0 z-40" onClick={() => setActiveDropdown(null)}></div>
                         <div className="absolute right-4 top-12 w-48 bg-white rounded-xl shadow-lg border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95 duration-100 text-left">
                           <div className="px-3 py-1 text-xs font-semibold text-slate-400 uppercase tracking-wider">Attendance</div>
                           <button onClick={() => { handleMarkAttendance(booking.id, 'present'); setActiveDropdown(null); }} className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-emerald-600 transition-colors">Mark Present</button>
                           <button onClick={() => { handleMarkAttendance(booking.id, 'absent'); setActiveDropdown(null); }} className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-rose-600 transition-colors">Mark Absent</button>
                           
                           <div className="h-px bg-slate-100 my-1"></div>
                           
                           <div className="px-3 py-1 text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</div>
                           <button onClick={() => { handleUpdateStatus(booking.id, 'inside'); setActiveDropdown(null); }} className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-teal-600 transition-colors">Mark Inside</button>
                           <button onClick={() => { handleUpdateStatus(booking.id, 'visited'); setActiveDropdown(null); }} className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-teal-600 transition-colors">Mark Visited</button>
                           <button onClick={() => { handleUpdateStatus(booking.id, 'cancelled'); setActiveDropdown(null); }} className="w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 transition-colors">Cancel Booking</button>
                         </div>
                       </>
                     )}

                    <div className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-100">
                       <div className="text-sm">
                          <span className="text-slate-500">Booked:</span> <strong className="text-slate-800">{booking.bookedToken}</strong>
                       </div>
                       <div className="w-px h-4 bg-slate-200"></div>
                       <div className="text-sm">
                          <span className="text-slate-500">Live:</span> <strong className="text-teal-700 font-bold">{booking.actualToken || '-'}</strong>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* RIGHT SIDEBAR */}
          <aside className="space-y-6">
            
            {/* FAST ATTENDANCE */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-emerald-500" /> Next Attendances
              </h3>
              
              {pendingAttendance.length > 0 ? (
                <div className="space-y-4">
                  {pendingAttendance.map((customer) => (
                    <div key={customer.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <div>
                        <div className="font-medium text-slate-900 text-sm">
                          <span className="text-slate-400 mr-2">#{customer.bookedToken}</span>
                          {customer.customerName}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">{customer.time}</div>
                      </div>
                      <div className="flex gap-2 w-full sm:w-auto">
                        <button 
                          onClick={() => handleMarkAttendance(customer.id, 'present')}
                          className="flex-1 sm:flex-none px-3 py-1.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 rounded-lg text-xs font-semibold transition-colors"
                        >
                          Present
                        </button>
                        <button 
                          onClick={() => handleMarkAttendance(customer.id, 'absent')}
                          className="flex-1 sm:flex-none px-3 py-1.5 bg-rose-100 hover:bg-rose-200 text-rose-700 rounded-lg text-xs font-semibold transition-colors"
                        >
                          Absent
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  <CheckCircle className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-sm">All caught up! No pending attendances.</p>
                </div>
              )}
            </div>

            {/* LATE ARRIVALS */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
               <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-amber-500" /> Late Arrivals
              </h3>

              {lateArrivals.length > 0 ? (
                 <div className="space-y-4">
                 {lateArrivals.map((customer) => (
                   <div key={customer.id} className="p-4 bg-amber-50/50 rounded-xl border border-amber-100">
                     <div className="flex justify-between items-start mb-3">
                       <div>
                         <div className="font-medium text-slate-900 text-sm">{customer.customerName}</div>
                         <div className="text-xs text-amber-700 mt-0.5">Booked Token: {customer.bookedToken}</div>
                       </div>
                       <Badge variant="amber">Late</Badge>
                     </div>
                     <div className="grid grid-cols-2 gap-2 mt-2">
                       <button 
                         onClick={() => handleMarkAttendance(customer.id, 'present')}
                         className="px-2 py-1.5 bg-white border border-slate-200 hover:border-teal-300 hover:text-teal-700 rounded-lg text-xs font-medium transition-colors"
                       >
                         Add to Queue
                       </button>
                       <button 
                         onClick={() => handleUpdateStatus(customer.id, 'cancelled')}
                         className="px-2 py-1.5 bg-white border border-slate-200 hover:border-rose-300 hover:text-rose-700 rounded-lg text-xs font-medium transition-colors"
                       >
                         Cancel
                       </button>
                     </div>
                   </div>
                 ))}
               </div>
              ) : (
                 <div className="text-center py-6 text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  <p className="text-sm">No late arrivals waiting.</p>
                </div>
              )}
            </div>

          </aside>
        </div>
      </main>

      {/* WALK-IN MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h2 className="text-xl font-bold text-slate-800">Add Walk-In</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 bg-white rounded-full p-1 border border-slate-200 shadow-sm">
                <XCircle className="h-6 w-6" />
              </button>
            </div>
            
            <form onSubmit={handleAddWalkIn} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Customer Name</label>
                <div className="relative">
                  <User className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input required name="name" type="text" className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all" placeholder="Enter name" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                <div className="relative">
                  <Phone className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input required name="phone" type="tel" className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all" placeholder="Enter 10-digit number" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Doctor / Service</label>
                <div className="relative">
                  <Stethoscope className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <select name="service" className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all">
                    <option>Dr. Roy (Cardio)</option>
                    <option>Dr. Sen (Ortho)</option>
                    <option>General Checkup</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-2.5 text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl font-medium transition-colors">
                  Cancel
                </button>
                <button type="submit" className="flex-1 px-4 py-2.5 text-white bg-teal-600 hover:bg-teal-700 rounded-xl font-medium transition-colors shadow-sm shadow-teal-200">
                  Generate Token
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      {/* MOBILE BOTTOM NAVIGATION (Decorative for real app feel) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center z-40 pb-safe">
         <button className="flex flex-col items-center gap-1 text-teal-600">
           <Users className="h-5 w-5" />
           <span className="text-[10px] font-bold">Queue</span>
         </button>
         <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-slate-600">
           <Calendar className="h-5 w-5" />
           <span className="text-[10px] font-medium">Bookings</span>
         </button>
         <button onClick={() => setIsModalOpen(true)} className="flex flex-col items-center justify-center w-12 h-12 bg-teal-600 text-white rounded-full shadow-lg shadow-teal-200 -mt-8 border-4 border-slate-50">
           <UserPlus className="h-5 w-5" />
         </button>
         <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-slate-600">
           <AlertCircle className="h-5 w-5" />
           <span className="text-[10px] font-medium">Alerts</span>
         </button>
         <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-slate-600">
           <MoreVertical className="h-5 w-5" />
           <span className="text-[10px] font-medium">Menu</span>
         </button>
      </div>

    </div>
  );
}