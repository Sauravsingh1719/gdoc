'use client'

import React from 'react';
import Link from 'next/link';
import { FileText, ScrollText, MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 no-print mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-2 space-y-6">
            <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-3">
              <div className="h-8 w-8 bg-indigo-600 rounded flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-indigo-900/20">GD</div>
              <span className="bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">GAURAV DOCS</span>
            </h3>
            <p className="text-sm leading-relaxed text-slate-500 max-w-sm">
              Simplifying legal documentation for everyone. We provide secure, fast, and reliable services for Rent Agreements, Affidavits, and Property Registration.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-white font-semibold text-sm tracking-wide">Services</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-indigo-400 transition-colors flex items-center group">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-700 mr-2 group-hover:bg-indigo-500 transition-colors"></span>
                  Document Registration
                </Link>
              </li>
              <li>
                <Link href="/rent-agreement" className="hover:text-indigo-400 transition-colors flex items-center group">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-700 mr-2 group-hover:bg-indigo-500 transition-colors"></span>
                  Rent Agreements
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-indigo-400 transition-colors flex items-center group">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-700 mr-2 group-hover:bg-indigo-500 transition-colors"></span>
                  Affidavits & Notary
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-white font-semibold text-sm tracking-wide">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 group">
                <MapPin className="h-5 w-5 text-indigo-500 group-hover:text-white transition-colors shrink-0 mt-0.5" />
                <span className="group-hover:text-slate-300 transition-colors">
                  Shop No. 12, Main Market,<br/>
                  Najafgarh, New Delhi - 110043
                </span>
              </li>
              <li className="flex items-center gap-3 group">
                <Phone className="h-4 w-4 text-indigo-500 group-hover:text-white transition-colors shrink-0" />
                <span className="group-hover:text-slate-300 transition-colors font-mono">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 group">
                <Mail className="h-4 w-4 text-indigo-500 group-hover:text-white transition-colors shrink-0" />
                <span className="group-hover:text-slate-300 transition-colors">contact@gauravdocs.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-900 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-600">
          <p>&copy; {new Date().getFullYear()} Gaurav Documentation. Built for efficiency.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-indigo-400 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-indigo-400 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}