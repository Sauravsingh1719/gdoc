'use client'

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import { FileText, ScrollText, Scale, Stamp, Menu, X, ChevronRight, LogOut } from 'lucide-react';
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { data: session } = useSession();

  const navItems = [
    { name: 'Doc Registration', href: '/', icon: <FileText className="w-4 h-4 mr-2"/> },
    { name: 'Rent Agreement', href: '/rent-agreement', icon: <ScrollText className="w-4 h-4 mr-2"/> },
    { name: 'GPA', href: '#', icon: <Stamp className="w-4 h-4 mr-2"/> },
  ];

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/signin' });
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md shadow-sm no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {}
          <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer">
            <div className="h-9 w-9 bg-indigo-600 rounded-lg flex items-center justify-center shadow-indigo-200 shadow-md">
              <span className="text-white font-bold text-sm">GD</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-slate-800 tracking-tight leading-none">GAURAV</span>
              <span className="text-[10px] font-semibold text-slate-500 tracking-[0.2em] uppercase">Documentation</span>
            </div>
          </div>

          {}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-baseline space-x-2">
              {navItems.map((item) => {
                const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                return (
                  <Link 
                    key={item.name} 
                    href={item.href}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center",
                      isActive 
                        ? "bg-indigo-50 text-indigo-700 shadow-sm ring-1 ring-indigo-200" 
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    )}
                  >
                    {React.cloneElement(item.icon as React.ReactElement<any>, { 
                        className: cn("w-4 h-4 mr-2", isActive ? "text-indigo-600" : "text-slate-400") 
                    })}
                    {item.name}
                  </Link>
                );
              })}
            </div>

            {}
            {session && (
              <button
                onClick={handleLogout}
                className="ml-4 px-4 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors flex items-center border border-transparent hover:border-red-100"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </button>
            )}
          </div>

          {}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 focus:outline-none transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "px-3 py-3 rounded-md text-base font-medium flex items-center justify-between group",
                    isActive
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <span className="flex items-center">
                    {item.icon}
                    <span className="ml-2">{item.name}</span>
                  </span>
                  <ChevronRight className={cn("w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity", isActive && "opacity-100 text-indigo-400")} />
                </Link>
              );
            })}
            
            {}
            {session && (
              <button
                onClick={() => {
                  setIsOpen(false);
                  handleLogout();
                }}
                className="w-full text-left px-3 py-3 rounded-md text-base font-medium text-red-600 hover:bg-red-50 flex items-center mt-2 border-t border-slate-100"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}