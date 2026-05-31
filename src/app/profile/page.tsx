"use client"

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, MapPin, Clock, Settings, User, Phone, Mail, Globe, 
  CheckCircle2, Edit2, Save, Upload, QrCode, Share2, Download, 
  Printer, MessageCircle, BarChart3, ChevronRight, Bell, Palette, 
  LogOut, Lock, CalendarCheck, UserX, Timer, Power, Stethoscope, Scissors, Wrench, Briefcase, Camera
} from 'lucide-react';

// ============================================================================
// MOCK DATA
// ============================================================================
const MOCK_PROFILE_DATA = {
  businessName: "ABC Clinic",
  ownerName: "Arpan Halder",
  businessType: "Clinic",
  email: "contact@abcclinic.com",
  phone: "+91 9000000000",
  whatsapp: "+91 9000000000",
  website: "www.abcclinic.com",
  gstNumber: "22AAAAA0000A1Z5",
  description: "ABC Clinic provides top-tier general physician consultation, pediatric care, and daily appointment services with minimal wait times.",
  address: {
    line1: "Sector 5, Salt Lake City",
    line2: "Webel Bhavan, 3rd Floor",
    city: "Kolkata",
    state: "West Bengal",
    pincode: "700091",
    country: "India",
  },
  hours: [
    { day: "Monday", isOpen: true, open: "09:00", close: "20:00", break: "13:00 - 14:00" },
    { day: "Tuesday", isOpen: true, open: "09:00", close: "20:00", break: "13:00 - 14:00" },
    { day: "Wednesday", isOpen: true, open: "09:00", close: "20:00", break: "13:00 - 14:00" },
    { day: "Thursday", isOpen: true, open: "09:00", close: "20:00", break: "13:00 - 14:00" },
    { day: "Friday", isOpen: true, open: "09:00", close: "20:00", break: "13:00 - 14:00" },
    { day: "Saturday", isOpen: true, open: "10:00", close: "15:00", break: "None" },
    { day: "Sunday", isOpen: false, open: "", close: "", break: "" },
  ],
  queueSettings: {
    displayName: "ABC Clinic Appointments",
    whatsappEnabled: true,
    walkInEnabled: true,
    lateArrivalAllowed: false,
    autoCancelMins: 15,
    tokenPrefix: "Q-",
    avgSlotDuration: 15,
    maxBookings: 50,
  },
  analytics: {
    todayBookings: 42,
    monthBookings: 1045,
    noShowRate: "4.2%",
    avgWaitTime: "12 mins"
  }
};

// ============================================================================
// UI COMPONENTS
// ============================================================================

const Card = ({ children, className = "" }) => (
  <motion.div 
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className={`bg-white rounded-2xl border border-gray-100/80 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] overflow-hidden ${className}`}
  >
    {children}
  </motion.div>
);

const Input = ({ label, type = "text", value, onChange, disabled, placeholder = "", icon: Icon }) => (
  <div className="flex flex-col space-y-1.5 w-full">
    <label className="text-sm font-semibold text-gray-700 ml-1">{label}</label>
    <div className="relative flex items-center">
      {Icon && <Icon className="absolute left-3.5 text-gray-400 w-4 h-4 z-10" />}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder={placeholder}
        className={`w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 text-sm font-medium text-gray-900 transition-all duration-200
          focus:bg-white focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none
          disabled:bg-gray-100 disabled:text-gray-500 disabled:border-gray-100 disabled:cursor-not-allowed
          ${Icon ? 'pl-10 pr-4' : 'px-4'}`}
      />
    </div>
  </div>
);

const TextArea = ({ label, value, onChange, disabled, placeholder = "" }) => (
  <div className="flex flex-col space-y-1.5 w-full">
    <label className="text-sm font-semibold text-gray-700 ml-1">{label}</label>
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      placeholder={placeholder}
      rows={3}
      className={`w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium text-gray-900 transition-all duration-200
        focus:bg-white focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none
        disabled:bg-gray-100 disabled:text-gray-500 disabled:border-gray-100 disabled:cursor-not-allowed resize-none`}
    />
  </div>
);

const Select = ({ label, value, onChange, disabled, options, icon: Icon }) => (
  <div className="flex flex-col space-y-1.5 w-full">
    <label className="text-sm font-semibold text-gray-700 ml-1">{label}</label>
    <div className="relative flex items-center">
      {Icon && <Icon className="absolute left-3.5 text-gray-400 w-4 h-4 z-10" />}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={`w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 text-sm font-medium text-gray-900 transition-all duration-200 appearance-none
          focus:bg-white focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none
          disabled:bg-gray-100 disabled:text-gray-500 disabled:border-gray-100 disabled:cursor-not-allowed
          ${Icon ? 'pl-10 pr-10' : 'px-4 pr-10'}`}
      >
        {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
      </select>
      <ChevronRight className="absolute right-4 text-gray-400 w-4 h-4 rotate-90 pointer-events-none" />
    </div>
  </div>
);

const Toggle = ({ checked, onChange, disabled = false }) => (
  <button
    type="button"
    onClick={() => !disabled && onChange(!checked)}
    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-teal-500/20
      ${checked ? 'bg-teal-500' : 'bg-gray-200'}
      ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
  >
    <span
      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform duration-300 ease-in-out
        ${checked ? 'translate-x-5' : 'translate-x-0.5'}`}
    />
  </button>
);

// ============================================================================
// PAGE SECTIONS
// ============================================================================

const PageHeader = ({ isEditing, setIsEditing, handleSave }) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">Business Profile</h1>
      <p className="text-gray-500 text-sm mt-1.5 max-w-xl">Manage your business information, WhatsApp booking details, timings and branding settings.</p>
    </div>
    <div className="flex items-center gap-3">
      {!isEditing ? (
        <button 
          onClick={() => setIsEditing(true)}
          className="flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm"
        >
          <Edit2 className="w-4 h-4" />
          Edit Profile
        </button>
      ) : (
        <>
          <button 
            onClick={() => setIsEditing(false)}
            className="flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-600 px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-all"
          >
            Cancel
          </button>
          <button 
            onClick={handleSave}
            className="flex items-center justify-center gap-2 bg-teal-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-teal-700 transition-all shadow-md shadow-teal-600/20"
          >
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </>
      )}
    </div>
  </div>
);

const ProfileHero = ({ data }) => {
  const getIcon = () => {
    switch(data.businessType.toLowerCase()) {
      case 'clinic': return <Stethoscope className="w-8 h-8 text-teal-600" />;
      case 'salon': return <Scissors className="w-8 h-8 text-teal-600" />;
      case 'service center': return <Wrench className="w-8 h-8 text-teal-600" />;
      default: return <Building2 className="w-8 h-8 text-teal-600" />;
    }
  };

  return (
    <Card className="overflow-visible">
      {/* Dynamic Header Background */}
      <div className="h-36 bg-gradient-to-r from-slate-800 via-teal-900 to-emerald-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] [background-size:20px_20px]"></div>
      </div>
      
      <div className="px-6 sm:px-8 pb-6 relative bg-white rounded-b-2xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 -mt-14 mb-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-5 text-center sm:text-left">
            {/* Avatar */}
            <div className="w-28 h-28 bg-white rounded-2xl p-2 shadow-lg border border-gray-100 flex items-center justify-center relative group z-10 shrink-0">
              <div className="w-full h-full bg-teal-50/50 rounded-xl flex items-center justify-center border border-teal-100/50">
                {getIcon()}
              </div>
              <button className="absolute inset-2 bg-black/50 rounded-xl flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 cursor-pointer text-white">
                <Camera className="w-5 h-5 mb-1" />
                <span className="text-[10px] font-medium uppercase tracking-wider">Update</span>
              </button>
            </div>
            
            {/* Titles */}
            <div className="mb-1 space-y-1">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">{data.businessName}</h2>
                <CheckCircle2 className="w-6 h-6 text-blue-500 fill-blue-50 shrink-0" />
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-3 text-sm text-gray-500 font-medium">
                <span className="bg-gray-100 px-2.5 py-0.5 rounded-md text-gray-600">{data.businessType}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span> 
                <span className="flex items-center gap-1.5"><User className="w-4 h-4" /> {data.ownerName}</span>
              </div>
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex justify-center sm:justify-end shrink-0 sm:mb-2">
            <span className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wide bg-emerald-50 text-emerald-700 border border-emerald-100 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Active
            </span>
          </div>
        </div>
        
        {/* Quick Actions */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-5 border-t border-gray-100">
          <button className="flex items-center justify-center gap-2 text-sm font-semibold text-gray-700 bg-white border border-gray-200 px-4 py-2.5 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm w-full sm:w-auto">
            <Upload className="w-4 h-4 text-gray-500" /> Upload Logo
          </button>
          <button className="flex items-center justify-center gap-2 text-sm font-semibold text-teal-700 bg-teal-50 border border-teal-100 px-4 py-2.5 rounded-xl hover:bg-teal-100 transition-all shadow-sm w-full sm:w-auto">
            <QrCode className="w-4 h-4" /> View QR Code
          </button>
        </div>
      </div>
    </Card>
  );
};

const BusinessInfo = ({ data, isEditing, onChange }) => {
  const typeOptions = [
    { label: "Clinic / Healthcare", value: "Clinic" },
    { label: "Salon / Spa", value: "Salon" },
    { label: "Diagnostics Center", value: "Diagnostics" },
    { label: "Consultation Office", value: "Consultation" },
    { label: "Service Center", value: "Service Center" },
  ];

  return (
    <Card className="p-6 sm:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 shadow-sm">
          <Briefcase className="w-5 h-5" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 tracking-tight">Business Information</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 mb-6">
        <Input label="Business Name" value={data.businessName} disabled={!isEditing} icon={Building2} onChange={(val) => onChange('businessName', val)} />
        <Input label="Owner Name" value={data.ownerName} disabled={!isEditing} icon={User} onChange={(val) => onChange('ownerName', val)} />
        <Select label="Business Type" value={data.businessType} options={typeOptions} disabled={!isEditing} icon={Building2} onChange={(val) => onChange('businessType', val)} />
        <Input label="GST Number (Optional)" value={data.gstNumber} disabled={!isEditing} onChange={(val) => onChange('gstNumber', val)} />
        <Input label="Email Address" type="email" value={data.email} disabled={!isEditing} icon={Mail} onChange={(val) => onChange('email', val)} />
        <Input label="Phone Number" value={data.phone} disabled={!isEditing} icon={Phone} onChange={(val) => onChange('phone', val)} />
        <Input label="WhatsApp Booking Number" value={data.whatsapp} disabled={!isEditing} icon={MessageCircle} onChange={(val) => onChange('whatsapp', val)} />
        <Input label="Website (Optional)" value={data.website} disabled={!isEditing} icon={Globe} onChange={(val) => onChange('website', val)} />
      </div>
      
      <TextArea label="Description / About Business" value={data.description} disabled={!isEditing} onChange={(val) => onChange('description', val)} />
    </Card>
  );
};

const AddressSection = ({ data, isEditing, onChange }) => (
  <Card className="p-6 sm:p-8">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 shadow-sm">
          <MapPin className="w-5 h-5" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 tracking-tight">Address Details</h3>
      </div>
      <button className="text-sm font-semibold text-teal-600 hover:text-teal-700 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-teal-50 transition-colors w-full sm:w-auto">
        <MapPin className="w-4 h-4" /> View on Map
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
      <div className="md:col-span-2">
        <Input label="Address Line 1" value={data.line1} disabled={!isEditing} onChange={(val) => onChange('line1', val)} />
      </div>
      <div className="md:col-span-2">
        <Input label="Address Line 2" value={data.line2} disabled={!isEditing} onChange={(val) => onChange('line2', val)} />
      </div>
      <Input label="City" value={data.city} disabled={!isEditing} onChange={(val) => onChange('city', val)} />
      <Input label="State" value={data.state} disabled={!isEditing} onChange={(val) => onChange('state', val)} />
      <Input label="Pincode" value={data.pincode} disabled={!isEditing} onChange={(val) => onChange('pincode', val)} />
      <Input label="Country" value={data.country} disabled={!isEditing} onChange={(val) => onChange('country', val)} />
    </div>

    <div className="mt-6 w-full h-48 bg-gray-50 rounded-xl border border-gray-200 flex flex-col items-center justify-center text-gray-400 overflow-hidden relative group">
      <MapPin className="w-8 h-8 mb-2 opacity-40 group-hover:scale-110 transition-transform duration-300" />
      <span className="text-sm font-medium">Google Maps integration preview</span>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
    </div>
  </Card>
);

const BusinessHours = ({ data, isEditing, onChange }) => (
  <Card className="p-6 sm:p-8">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 shadow-sm">
        <Clock className="w-5 h-5" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 tracking-tight">Business Hours</h3>
    </div>

    <div className="space-y-3">
      {/* Desktop Header */}
      <div className="hidden md:grid grid-cols-[110px_80px_1fr_1fr] gap-6 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
        <div>Day</div>
        <div className="text-center">Status</div>
        <div>Open Hours</div>
        <div>Break Time</div>
      </div>

      {data.map((day, idx) => (
        <div key={day.day} className={`flex flex-col md:grid md:grid-cols-[110px_80px_1fr_1fr] gap-4 md:gap-6 md:items-center p-4 sm:px-5 rounded-xl border transition-colors ${day.isOpen ? 'border-gray-200 bg-white shadow-sm' : 'border-transparent bg-gray-50/80'}`}>
          
          {/* Day & Toggle Row (Mobile friendly) */}
          <div className="flex items-center justify-between md:contents">
            <div className="font-semibold text-gray-900 w-[110px] shrink-0">{day.day}</div>
            <div className="flex items-center justify-center w-[80px] shrink-0">
              <Toggle 
                checked={day.isOpen} 
                disabled={!isEditing}
                onChange={(val) => {
                  const newHours = [...data];
                  newHours[idx].isOpen = val;
                  onChange(newHours);
                }} 
              />
              <span className="ml-3 text-sm font-medium text-gray-500 md:hidden">{day.isOpen ? 'Open' : 'Closed'}</span>
            </div>
          </div>
          
          {/* Times */}
          <AnimatePresence mode="popLayout">
            {day.isOpen ? (
              <motion.div 
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 0 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 md:contents gap-4 overflow-hidden pt-2 md:pt-0"
              >
                {/* Open/Close */}
                <div className="flex items-center gap-2">
                  <input 
                    type="time" 
                    value={day.open} 
                    disabled={!isEditing}
                    onChange={(e) => {
                      const newHours = [...data];
                      newHours[idx].open = e.target.value;
                      onChange(newHours);
                    }}
                    className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm font-medium w-full outline-none focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all disabled:opacity-70 disabled:cursor-not-allowed text-center"
                  />
                  <span className="text-gray-400 font-medium">-</span>
                  <input 
                    type="time" 
                    value={day.close} 
                    disabled={!isEditing}
                    onChange={(e) => {
                      const newHours = [...data];
                      newHours[idx].close = e.target.value;
                      onChange(newHours);
                    }}
                    className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm font-medium w-full outline-none focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all disabled:opacity-70 disabled:cursor-not-allowed text-center"
                  />
                </div>
                {/* Break */}
                <div>
                  <input 
                    type="text" 
                    value={day.break} 
                    placeholder="e.g. 13:00 - 14:00"
                    disabled={!isEditing}
                    onChange={(e) => {
                      const newHours = [...data];
                      newHours[idx].break = e.target.value;
                      onChange(newHours);
                    }}
                    className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-sm font-medium w-full outline-none focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all disabled:opacity-70 disabled:cursor-not-allowed placeholder:text-gray-400"
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div className="hidden md:flex text-sm text-gray-400 font-medium italic col-span-2 items-center">
                Closed all day
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  </Card>
);

const QueueSettings = ({ data, isEditing, onChange }) => (
  <Card className="p-6 sm:p-8">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 shadow-sm">
        <Settings className="w-5 h-5" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 tracking-tight">Queue Settings</h3>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-8">
      <div className="col-span-1 lg:col-span-2">
        <Input 
          label="Queue Display Name" 
          value={data.displayName} 
          disabled={!isEditing} 
          onChange={(val) => onChange('displayName', val)} 
        />
        <p className="text-xs text-gray-500 mt-2 font-medium ml-1">This name will be shown to customers on WhatsApp and the live tracking page.</p>
      </div>

      {/* Toggles */}
      <div className="space-y-1 bg-gray-50/80 p-2 rounded-2xl border border-gray-100">
        <div className="flex items-center justify-between p-4 rounded-xl hover:bg-white transition-colors">
          <div>
            <span className="text-sm font-bold text-gray-900 block">WhatsApp Booking</span>
            <span className="text-xs text-gray-500 font-medium mt-0.5 block">Allow customers to book via WhatsApp</span>
          </div>
          <Toggle checked={data.whatsappEnabled} disabled={!isEditing} onChange={(val) => onChange('whatsappEnabled', val)} />
        </div>
        <div className="w-full h-px bg-gray-200/60 mx-auto max-w-[90%]"></div>
        <div className="flex items-center justify-between p-4 rounded-xl hover:bg-white transition-colors">
          <div>
            <span className="text-sm font-bold text-gray-900 block">Walk-in Allowed</span>
            <span className="text-xs text-gray-500 font-medium mt-0.5 block">Generate tokens for physical walk-ins</span>
          </div>
          <Toggle checked={data.walkInEnabled} disabled={!isEditing} onChange={(val) => onChange('walkInEnabled', val)} />
        </div>
        <div className="w-full h-px bg-gray-200/60 mx-auto max-w-[90%]"></div>
        <div className="flex items-center justify-between p-4 rounded-xl hover:bg-white transition-colors">
          <div>
            <span className="text-sm font-bold text-gray-900 block">Late Arrival Setup</span>
            <span className="text-xs text-gray-500 font-medium mt-0.5 block">Allow customers to join if they arrive late</span>
          </div>
          <Toggle checked={data.lateArrivalAllowed} disabled={!isEditing} onChange={(val) => onChange('lateArrivalAllowed', val)} />
        </div>
      </div>

      {/* Numeric Inputs */}
      <div className="space-y-5 flex flex-col justify-center">
        <Input 
          type="number" 
          label="Auto Cancel No-Show (Mins)" 
          value={data.autoCancelMins} 
          disabled={!isEditing} 
          onChange={(val) => onChange('autoCancelMins', val)} 
        />
        <div className="flex items-start gap-4">
          <div className="w-full">
            <Input 
              label="Token Prefix" 
              value={data.tokenPrefix} 
              disabled={!isEditing} 
              onChange={(val) => onChange('tokenPrefix', val)} 
              placeholder="e.g. Q-"
            />
          </div>
          <div className="w-full">
            <Input 
              type="number" 
              label="Avg. Slot (Mins)" 
              value={data.avgSlotDuration} 
              disabled={!isEditing} 
              onChange={(val) => onChange('avgSlotDuration', val)} 
            />
          </div>
        </div>
        <Input 
          type="number" 
          label="Max Bookings Per Day" 
          value={data.maxBookings} 
          disabled={!isEditing} 
          onChange={(val) => onChange('maxBookings', val)} 
        />
      </div>
    </div>
  </Card>
);

const AnalyticsSnapshot = ({ data }) => {
  const stats = [
    { label: "Today's Bookings", value: data.todayBookings, icon: CalendarCheck, color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100" },
    { label: "This Month", value: data.monthBookings, icon: BarChart3, color: "text-indigo-600", bg: "bg-indigo-50", border: "border-indigo-100" },
    { label: "No-Show Rate", value: data.noShowRate, icon: UserX, color: "text-rose-600", bg: "bg-rose-50", border: "border-rose-100" },
    { label: "Avg Wait Time", value: data.avgWaitTime, icon: Timer, color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-100" },
  ];

  return (
    <Card className="p-6">
      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 ml-1">Analytics Snapshot</h3>
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className={`bg-white border ${stat.border} rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow group`}>
            <div className={`w-9 h-9 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
              <stat.icon className="w-4 h-4" />
            </div>
            <p className="text-2xl font-black text-gray-900 mb-0.5 tracking-tight">{stat.value}</p>
            <p className="text-xs font-semibold text-gray-500">{stat.label}</p>
          </div>
        ))}
      </div>
    </Card>
  );
};

const QRCodeCard = () => (
  <Card className="p-6">
    <div className="flex items-center justify-between mb-2">
      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Booking QR Code</h3>
      <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600">
        <QrCode className="w-4 h-4" />
      </div>
    </div>
    
    <p className="text-sm font-medium text-gray-500 mb-6 ml-1">
      Customers scan this QR to instantly view your profile.
    </p>

    <div className="flex justify-center mb-6">
      <div className="p-4 bg-white border-2 border-dashed border-gray-200 rounded-[2rem] relative group hover:border-teal-300 transition-colors">
        <div className="w-48 h-48 bg-gray-50 flex flex-col items-center justify-center text-gray-400 rounded-3xl relative overflow-hidden shadow-inner">
          <QrCode className="w-16 h-16 mb-2 z-10 text-gray-300" />
          <span className="text-xs font-bold z-10 text-gray-400 uppercase tracking-widest">Preview</span>
        </div>
      </div>
    </div>

    <div className="flex flex-col gap-3">
      <button className="w-full flex items-center justify-center gap-2 bg-teal-600 text-white py-3 rounded-xl text-sm font-bold hover:bg-teal-700 transition-all shadow-md shadow-teal-600/20 active:scale-[0.98]">
        <Download className="w-4 h-4" /> Download PNG
      </button>
      <div className="grid grid-cols-2 gap-3">
        <button className="flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-700 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-50 hover:border-gray-300 transition-all active:scale-[0.98]">
          <Share2 className="w-4 h-4" /> Share
        </button>
        <button className="flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-700 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-50 hover:border-gray-300 transition-all active:scale-[0.98]">
          <Printer className="w-4 h-4" /> Print
        </button>
      </div>
    </div>
  </Card>
);

const WhatsAppConfig = ({ number, isEditing }) => (
  <Card className="p-0 overflow-hidden border-emerald-100 bg-gradient-to-br from-emerald-50/50 to-teal-50/50">
    <div className="p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
          <MessageCircle className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-gray-900">WhatsApp Integration</h3>
          <div className="flex items-center gap-1.5 mt-0.5">
             <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
             <p className="text-xs text-emerald-700 font-bold uppercase tracking-wider">Bot Active</p>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-2xl p-5 border border-emerald-100 mb-4 shadow-sm flex flex-col items-center text-center">
        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Assigned Number</span>
        <p className="text-xl font-black text-gray-900 font-mono tracking-tight">{number}</p>
      </div>

      <div className="space-y-3">
        <div className="bg-white rounded-xl p-3.5 border border-gray-100 flex items-center justify-between shadow-sm">
           <span className="text-xs font-bold text-gray-500">Booking Keyword</span>
           <span className="text-sm font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">Hi</span>
        </div>
        <div className="bg-white rounded-xl p-3.5 border border-gray-100 flex items-center justify-between shadow-sm">
           <span className="text-xs font-bold text-gray-500">Cancel Keyword</span>
           <span className="text-sm font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-md">Cancel [Token]</span>
        </div>
      </div>
    </div>
  </Card>
);

const ProfileSettingsList = () => {
  const settings = [
    { label: "Change Password", icon: Lock, color: "text-slate-500", bg: "bg-slate-50" },
    { label: "Notification Preferences", icon: Bell, color: "text-amber-500", bg: "bg-amber-50" },
    { label: "Language", icon: Globe, color: "text-blue-500", bg: "bg-blue-50" },
    { label: "Theme & Branding", icon: Palette, color: "text-purple-500", bg: "bg-purple-50" },
  ];

  return (
    <Card className="p-2">
      <div className="px-4 py-3">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Account Settings</h3>
      </div>
      <div className="flex flex-col gap-1 px-2 pb-2">
        {settings.map((item, i) => (
          <button key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 transition-all rounded-xl group w-full text-left">
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-lg ${item.bg} flex items-center justify-center`}>
                 <item.icon className={`w-4 h-4 ${item.color}`} />
              </div>
              <span className="text-sm font-semibold text-gray-700 group-hover:text-gray-900">{item.label}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-gray-500 transition-colors" />
          </button>
        ))}
        <div className="my-1.5 h-px bg-gray-100 mx-3"></div>
        <button className="flex items-center justify-between p-3 hover:bg-rose-50 transition-all rounded-xl group w-full text-left">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center group-hover:bg-rose-100 transition-colors">
               <LogOut className="w-4 h-4 text-rose-500" />
            </div>
            <span className="text-sm font-bold text-rose-600">Sign Out</span>
          </div>
        </button>
      </div>
    </Card>
  );
};


// ============================================================================
// MAIN PAGE COMPONENT
// ============================================================================

export default function App() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState(MOCK_PROFILE_DATA);

  const handleUpdate = (key, value) => {
    setProfileData(prev => ({ ...prev, [key]: value }));
  };

  const handleAddressUpdate = (key, value) => {
    setProfileData(prev => ({
      ...prev,
      address: { ...prev.address, [key]: value }
    }));
  };

  const handleQueueUpdate = (key, value) => {
    setProfileData(prev => ({
      ...prev,
      queueSettings: { ...prev.queueSettings, [key]: value }
    }));
  };

  const handleHoursUpdate = (newHours) => {
    setProfileData(prev => ({ ...prev, hours: newHours }));
  };

  const handleSave = () => {
    console.log("Saving data:", profileData);
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-gray-900 font-sans pb-20 selection:bg-teal-200 selection:text-teal-900">
      {/* Top Navigation Bar */}
      {/* <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-teal-500 to-teal-700 rounded-xl flex items-center justify-center shadow-inner">
               <Power className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-black tracking-tight text-gray-900">Queue<span className="text-teal-600">Line</span></span>
          </div>
          <div className="flex items-center gap-4">
             <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-500 transition-colors relative">
               <Bell className="w-5 h-5" />
               <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
             </button>
             <div className="w-10 h-10 rounded-full bg-teal-100 border-2 border-white shadow-sm flex items-center justify-center text-teal-700 font-bold text-sm cursor-pointer hover:bg-teal-200 transition-colors">
                AH
             </div>
          </div>
        </div>
      </nav> */}

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-8">
        <PageHeader 
          isEditing={isEditing} 
          setIsEditing={setIsEditing} 
          handleSave={handleSave} 
        />

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          {/* Left Column - Main Details */}
          <div className="xl:col-span-8 space-y-8">
            <ProfileHero data={profileData} />
            <BusinessInfo 
              data={profileData} 
              isEditing={isEditing} 
              onChange={handleUpdate} 
            />
            <AddressSection 
              data={profileData.address} 
              isEditing={isEditing} 
              onChange={handleAddressUpdate} 
            />
            <BusinessHours 
              data={profileData.hours} 
              isEditing={isEditing} 
              onChange={handleHoursUpdate} 
            />
            <QueueSettings 
              data={profileData.queueSettings} 
              isEditing={isEditing} 
              onChange={handleQueueUpdate} 
            />
          </div>

          {/* Right Column - Widgets & Settings */}
          <div className="xl:col-span-4 space-y-8">
            <AnalyticsSnapshot data={profileData.analytics} />
            <WhatsAppConfig number={profileData.whatsapp} isEditing={isEditing} />
            <QRCodeCard />
            <ProfileSettingsList />
          </div>
        </div>
      </main>
    </div>
  );
}