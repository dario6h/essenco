'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import SectionHeading from '@/components/ui/SectionHeading';

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone Number',
    value: '+44 7818 177718',
    href: 'tel:+447818177718',
    clickable: true,
  },
  {
    icon: Mail,
    title: 'Email',
    value: 'info@xyz.com',
    href: 'mailto:info@xyz.com',
    clickable: true,
  },
  {
    icon: FaWhatsapp,
    title: 'WhatsApp',
    value: '+44 7818 177718',
    href: 'https://wa.me/447818177718',
    clickable: true,
  },
  {
    icon: MapPin,
    title: 'Address',
    value: '52 Shillingford Road, Manchester, England, M18 7TS',
    href: null,
    clickable: false,
  },
];

export default function ContactSection() {
  return (
    <section className="pt-16 lg:pt-20 pb-24 lg:pb-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Contact Us"
          title="Get in Touch"
          description="Have questions or need assistance? We're here to help you with your engineering needs."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Contact Cards - 2x2 Grid */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-2 gap-4">
              {contactInfo.map((item, index) => {
                const content = (
                  <div className="flex flex-col items-center text-center p-6 h-full">
                    <div className="w-14 h-14 rounded-full bg-[#C9A962]/10 flex items-center justify-center mb-4">
                      <item.icon className="w-6 h-6 text-[#C9A962]" />
                    </div>
                    <h4 className="font-semibold text-[#0A1628] mb-2">{item.title}</h4>
                    <p className="text-slate-600 text-sm">{item.value}</p>
                  </div>
                );

                return item.clickable ? (
                  <motion.a
                    key={item.title}
                    href={item.href}
                    target={item.title === 'WhatsApp' ? '_blank' : undefined}
                    rel={item.title === 'WhatsApp' ? 'noopener noreferrer' : undefined}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-slate-50 rounded-xl border border-slate-200 hover:border-[#C9A962]/50 hover:shadow-lg transition-all duration-300 cursor-pointer"
                  >
                    {content}
                  </motion.a>
                ) : (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-slate-50 rounded-xl border border-slate-200 hover:border-[#C9A962]/50 hover:shadow-lg transition-all duration-300"
                  >
                    {content}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Logo Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center justify-center"
          >
            <div className="relative w-full max-w-sm h-48 mb-6">
              <Image
                src="/images/contact-logo.png"
                alt="Essenco Limited"
                fill
                className="object-contain"
              />
            </div>
            <p className="text-slate-600 text-center italic text-lg max-w-md">
              Building excellence in engineering and industrial solutions across the globe
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
