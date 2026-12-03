'use client';

import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Terminal } from 'lucide-react';

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-24 bg-[#F8FAFC] dark:bg-[#0A0A0A] overflow-hidden px-4 transition-colors duration-300"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-blue/10 dark:bg-accent-blue/5 rounded-full filter blur-[120px] pointer-events-none z-0" />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold tracking-widest uppercase text-accent-purple mb-2">
            Get In Touch
          </h2>
          <h3 className="text-3xl sm:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
            Contact & Connect
          </h3>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto mt-4 rounded-full" />
        </div>

        {/* Centered Social Connection Card */}
        <div className="glass-card p-8 sm:p-12 rounded-3xl border-zinc-900/5 dark:border-white/5 hover:border-accent-purple/25 dark:hover:border-accent-purple/20 transition-all text-center max-w-3xl mx-auto">
          <h4 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white mb-4">
            Let&apos;s build something awesome!
          </h4>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed max-w-lg mx-auto mb-10 font-normal">
            Whether you have an interesting project idea, open-source collaboration, internship opportunities, or just want to say hi, feel free to reach out. I&apos;ll get back to you as soon as possible.
          </p>

          {/* Direct Contact info cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
            {/* Email */}
            <div className="glass-card p-5 rounded-2xl border-zinc-900/5 dark:border-white/5 flex flex-col items-center text-center group hover:border-accent-blue/30 transition-all">
              <div className="p-3 rounded-full bg-zinc-900/[0.04] dark:bg-white/5 border border-zinc-900/5 dark:border-white/5 text-accent-blue mb-3 group-hover:scale-110 transition-transform">
                <Mail size={20} />
              </div>
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">
                Email
              </span>
              <a
                href="mailto:devaryankhare@gmail.com"
                className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-white hover:text-accent-blue transition-colors break-all"
              >
                devaryankhare@gmail.com
              </a>
            </div>

            {/* Phone */}
            <div className="glass-card p-5 rounded-2xl border-zinc-900/5 dark:border-white/5 flex flex-col items-center text-center group hover:border-accent-purple/30 transition-all">
              <div className="p-3 rounded-full bg-zinc-900/[0.04] dark:bg-white/5 border border-zinc-900/5 dark:border-white/5 text-accent-purple mb-3 group-hover:scale-110 transition-transform">
                <Phone size={20} />
              </div>
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">
                Phone
              </span>
              <a
                href="tel:+918827790621"
                className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-white hover:text-accent-purple transition-colors"
              >
                +91 8827790621
              </a>
            </div>

            {/* Location */}
            <div className="glass-card p-5 rounded-2xl border-zinc-900/5 dark:border-white/5 flex flex-col items-center text-center group hover:border-accent-pink/30 transition-all">
              <div className="p-3 rounded-full bg-zinc-900/[0.04] dark:bg-white/5 border border-zinc-900/5 dark:border-white/5 text-accent-pink mb-3 group-hover:scale-110 transition-transform">
                <MapPin size={20} />
              </div>
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">
                Location
              </span>
              <span className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-white">
                Bhopal, India
              </span>
            </div>
          </div>

          {/* Social Channels grid */}
          <div className="border-t border-zinc-900/10 dark:border-white/10 pt-10">
            <span className="block text-xs text-zinc-500 font-bold uppercase tracking-widest mb-6">
              Connect Online
            </span>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {/* GitHub */}
              <a
                href="https://github.com/devaryankhare"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-zinc-900/[0.04] dark:bg-white/5 border border-zinc-900/10 dark:border-white/5 hover:border-accent-purple/25 dark:hover:border-accent-purple/20 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-all text-sm font-semibold hover:-translate-y-0.5"
              >
                <Github size={18} className="text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors" /> GitHub
              </a>
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/dev-aryan-khare-31jul2005/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-zinc-900/[0.04] dark:bg-white/5 border border-zinc-900/10 dark:border-white/5 hover:border-accent-purple/25 dark:hover:border-accent-purple/20 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-all text-sm font-semibold hover:-translate-y-0.5"
              >
                <Linkedin size={18} className="text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors" /> LinkedIn
              </a>
              {/* LeetCode */}
              <a
                href="https://leetcode.com/u/devaryankhare/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-zinc-900/[0.04] dark:bg-white/5 border border-zinc-900/10 dark:border-white/5 hover:border-accent-purple/25 dark:hover:border-accent-purple/20 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-all text-sm font-semibold hover:-translate-y-0.5"
              >
                <Terminal size={18} className="text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors" /> LeetCode
              </a>
              {/* CodeChef */}
              <a
                href="https://www.codechef.com/users/devkhare31"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-zinc-900/[0.04] dark:bg-white/5 border border-zinc-900/10 dark:border-white/5 hover:border-accent-purple/25 dark:hover:border-accent-purple/20 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-all text-sm font-semibold hover:-translate-y-0.5"
              >
                <Terminal size={18} className="text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors" /> CodeChef
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
