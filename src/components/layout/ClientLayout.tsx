"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Stethoscope,
  Bell,
  Plus,
  UserCircle2,
  LayoutDashboard,
  Clock,
  Zap, // Added Zap for the new logo
} from "lucide-react";
import Sidebar from "./Sidebar"; // Adjust this import path as needed

const BOTTOM_NAV_ITEMS_LEFT = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/queue", label: "Queue", icon: Clock },
];

const BOTTOM_NAV_ITEMS_RIGHT = [
  { href: "/services", label: "Services", icon: Stethoscope },
  { href: "/profile", label: "Profile", icon: UserCircle2 },
];

type Props = {
  children: React.ReactNode;
};

const excludedList = ["/live-tracking", "/", "/login"];

export default function DashboardLayout({ children }: Props) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  if (excludedList.includes(pathname)) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      {/* --- MOBILE HEADER --- */}
      <header className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-slate-100 z-40 flex items-center justify-between px-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5">
            {/* New Logo */}
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(79,70,229,0.4)]">
              <Zap className="w-5 h-5 text-white" fill="currentColor" />
            </div>

            {/* Gradient Brand Name */}
            <div>
              <h1 className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-purple-600">
                QueueLine
              </h1>
            </div>
          </div>
        </div>

        {/* Notification Bell */}
        <button className="relative p-2 text-slate-400 hover:text-indigo-600 transition-colors rounded-full hover:bg-slate-50 hidden">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>
        </button>
      </header>

      {/* SIDEBAR (Handles both Desktop & Mobile) */}
      <Sidebar isOpen={isMobileMenuOpen} setIsOpen={setIsMobileMenuOpen} />

      {/* MAIN CONTENT */}
      <main className="pt-16 md:pt-0 md:pl-64 min-h-screen pb-24 md:pb-0">
        <div className="p-4 md:p-8">{children}</div>
      </main>

      {/* --- MOBILE BOTTOM NAV --- */}
      <motion.nav
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 z-50 rounded-t-2xl shadow-[0_-10px_40px_rgba(0,0,0,0.03)]"
      >
        <div className="h-[4.5rem] flex items-center justify-between px-2 pb-safe">
          
          {/* LEFT ITEMS */}
          <div className="flex flex-1 justify-around">
            {BOTTOM_NAV_ITEMS_LEFT.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} className="flex flex-col items-center justify-center p-2 group w-16">
                  <div className={`p-1.5 rounded-xl transition-all duration-200 ${isActive ? 'bg-indigo-50' : 'group-hover:bg-slate-50'}`}>
                    <item.icon className={`w-[22px] h-[22px] transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                  </div>
                  <span className={`text-[10px] mt-0.5 transition-colors ${isActive ? 'text-indigo-700 font-semibold' : 'text-slate-500 font-medium group-hover:text-slate-700'}`}>
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* CENTER ADD BUTTON (Floating Action Button) */}
          <div className="w-16 flex justify-center relative">
            <button className="absolute -top-12 w-14 h-14 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-full text-white flex items-center justify-center shadow-[0_8px_20px_rgba(79,70,229,0.4)] hover:shadow-[0_10px_25px_rgba(79,70,229,0.5)] active:scale-95 transition-all duration-200 group">
              <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
            </button>
          </div>

          {/* RIGHT ITEMS */}
          <div className="flex flex-1 justify-around">
            {BOTTOM_NAV_ITEMS_RIGHT.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} className="flex flex-col items-center justify-center p-2 group w-16">
                  <div className={`p-1.5 rounded-xl transition-all duration-200 ${isActive ? 'bg-indigo-50' : 'group-hover:bg-slate-50'}`}>
                    <item.icon className={`w-[22px] h-[22px] transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                  </div>
                  <span className={`text-[10px] mt-0.5 transition-colors ${isActive ? 'text-indigo-700 font-semibold' : 'text-slate-500 font-medium group-hover:text-slate-700'}`}>
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>

        </div>
      </motion.nav>
    </div>
  );
}