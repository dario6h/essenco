'use client';

import React from 'react';
import Image from 'next/image';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

const footerLinks = {
  quickLinks: [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Industries', href: '#industries' },
    { name: 'Contact', href: '#contact' },
  ],
  company: [
    { name: 'About Us', href: '#about' },
    { name: 'Our Services', href: '#services' },
    { name: 'Industries', href: '#industries' },
  ],
  support: [
    { name: 'Contact Us', href: '#contact' },
    { name: 'Request Quote', href: '#contact' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-50 text-slate-900">
      {/* Elegant Top Border */}
      <div className="relative">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A962]/40 to-transparent blur-sm" />
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="relative w-40 h-16 mb-6">
              <Image
                src="/images/footer-logo.png"
                alt="Essenco Limited"
                fill
                className="object-contain object-left"
              />
            </div>
            <p className="text-slate-600 leading-relaxed mb-8 max-w-sm">
              International engineering products trading and services.
              Your trusted partner for precision, quality, and reliability.
            </p>
            <div className="space-y-3">
              <a href="mailto:info@essenco.uk" className="flex items-center gap-3 text-slate-600 hover:text-[#C9A962] transition-colors">
                <Mail size={18} />
                <span>info@essenco.uk</span>
              </a>
              <a href="tel:+447818177718" className="flex items-center gap-3 text-slate-600 hover:text-[#C9A962] transition-colors">
                <Phone size={18} />
                <span>+44 7818 177718</span>
              </a>
              <a href="https://wa.me/447818177718" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-600 hover:text-[#C9A962] transition-colors">
                <FaWhatsapp size={18} />
                <span>+44 7818 177718</span>
              </a>
              <div className="flex items-start gap-3 text-slate-600">
                <MapPin size={18} className="mt-0.5 flex-shrink-0" />
                <span>52 Shillingford Road, Manchester, England, M18 7TS</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-6 text-slate-700">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-600 hover:text-[#C9A962] transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-6 text-slate-700">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-600 hover:text-[#C9A962] transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-6 text-slate-700">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-600 hover:text-[#C9A962] transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} Essenco Limited. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-slate-500 hover:text-[#C9A962] transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-slate-500 hover:text-[#C9A962] transition-colors text-sm">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
