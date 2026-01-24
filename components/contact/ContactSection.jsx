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
    value: 'info@essenco.uk',
    href: 'mailto:info@essenco.uk',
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
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background - Same as OurProcess Section */}
      <div className="absolute inset-0">
        <Image
          src="/images/contact-bg.png"
          alt=""
          fill
          quality={85}
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/95 via-[#0A1628]/80 to-[#0A1628]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-transparent to-transparent opacity-50" />
      </div>

      {/* Geometric Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 border border-white/5 rounded-full" />
        <div className="absolute bottom-1/4 right-1/3 w-64 h-64 border border-white/5 rounded-full" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/3 right-1/4 w-[500px] h-[500px] border border-white/10 rounded-full"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Contact Us"
          title="Get in Touch"
          description="Have questions or need assistance? We're here to help you with your engineering needs."
          light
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
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#C9A962] to-[#A68B4B] flex items-center justify-center mb-4">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-semibold text-white mb-2">{item.title}</h4>
                    <p className="text-white/70 text-sm">{item.value}</p>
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
                    className="bg-white/10 backdrop-blur-sm rounded-none border border-white/10 hover:border-[#C9A962]/50 hover:shadow-lg transition-all duration-300 cursor-pointer"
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
                    className="bg-white/10 backdrop-blur-sm rounded-none border border-white/10 hover:border-[#C9A962]/50 hover:shadow-lg transition-all duration-300"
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
            <div className="bg-white/10 backdrop-blur-sm border border-white/10 p-8 rounded-2xl transition-all duration-300">
              <div className="relative w-full max-w-sm h-48 mb-3">
                <Image
                  src="/images/contact-logo.png"
                  alt="Essenco Limited"
                  fill
                  className="object-contain"
                />
              </div>

              {/* Elegant Separator */}
              <div className="flex items-center justify-center mb-4 px-8">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C9A962]/30 to-transparent" />
                <div className="mx-4">
                  <div className="w-2 h-2 rounded-full bg-[#C9A962]/50 animate-pulse" />
                </div>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C9A962]/30 to-transparent" />
              </div>

              <p className="text-white/70 text-center italic text-lg max-w-md">
                Building excellence in engineering and industrial solutions across the globe
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
