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
  Activity,
  LayoutDashboard,
  Clock,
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

export default function DashboardLayout({ children }: Props) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  console.log(pathname)
  if(pathname==="/"){
    return <>{children}</>
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      {/* MOBILE HEADER */}
      <header className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b z-40 flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>

            <div>
              <h1 className="font-bold text-slate-800 text-xl">QueueLine</h1>
            </div>
          </div>
        </div>

        <Bell className="w-5 h-5 text-slate-500" />
      </header>

      {/* SIDEBAR (Handles both Desktop & Mobile) */}
      <Sidebar isOpen={isMobileMenuOpen} setIsOpen={setIsMobileMenuOpen} />

      {/* MAIN CONTENT */}
      <main className="pt-16 md:pt-0 md:pl-64 min-h-screen pb-24 md:pb-0">
        <div className="p-4 md:p-8">{children}</div>
      </main>

      {/* MOBILE BOTTOM NAV */}
      <motion.nav
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t z-50"
      >
        <div className="h-[4.5rem] flex items-center justify-between px-2">
          
          {/* LEFT ITEMS */}
          <div className="flex flex-1 justify-around">
            {BOTTOM_NAV_ITEMS_LEFT.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} className="flex flex-col items-center justify-center p-2">
                  <item.icon className={`w-6 h-6 transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-500'}`} />
                  <span className={`text-[10px] mt-1 ${isActive ? 'text-indigo-600 font-medium' : 'text-slate-500'}`}>
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* CENTER ADD BUTTON */}
          <div className="w-16 flex justify-center">
            <button className="w-14 h-14 bg-indigo-600 rounded-full text-white flex items-center justify-center -mt-8 shadow-lg active:scale-95 transition-transform">
              <Plus className="w-6 h-6" />
            </button>
          </div>

          {/* RIGHT ITEMS */}
          <div className="flex flex-1 justify-around">
            {BOTTOM_NAV_ITEMS_RIGHT.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} className="flex flex-col items-center justify-center p-2">
                  <item.icon className={`w-6 h-6 transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-500'}`} />
                  <span className={`text-[10px] mt-1 ${isActive ? 'text-indigo-600 font-medium' : 'text-slate-500'}`}>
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