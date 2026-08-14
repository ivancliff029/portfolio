"use client";
import Image from 'next/image';
import { useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { FaHome, FaBriefcase, FaBlog, FaStar } from 'react-icons/fa';
import type { IconType } from 'react-icons';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavItem {
  href: string;
  label: string;
  icon: IconType;
}



export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const navShadow = useTransform(scrollY, [0, 80], ['0 0 0 rgba(15, 23, 42, 0)', '0 12px 30px rgba(15, 23, 42, 0.08)']);

  const navItems: NavItem[] = [
    { href: '/', label: 'Home', icon: FaHome },
    { href: '/portfolio', label: 'Portfolio', icon: FaBriefcase },
    { href: '/blogs', label: 'Blog', icon: FaBlog },
    { href: '/reviews', label: 'Reviews', icon: FaStar },
  ];


  return (
    <motion.nav
      className="sticky top-0 z-50 border-b border-stone-900/10 bg-[rgba(245,243,238,0.82)] text-slate-950 backdrop-blur-xl"
      style={{ boxShadow: navShadow }}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <div className="mx-auto flex max-w-screen-xl flex-wrap items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
          <motion.div whileHover={{ scale: 1.03 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }}>
            <Image 
              src="/img/favicon.png" 
              className="h-10 w-10 rounded-full border border-stone-900/10 bg-white p-1 sm:h-11 sm:w-11" 
              alt="My logo" 
              width={48} 
              height={48} 
              priority
            />
          </motion.div>
          <div className="flex flex-col">
            <span className="self-center whitespace-nowrap text-lg font-semibold sm:text-xl">Odeke Ivan</span>
            <span className="hidden text-xs uppercase tracking-[0.24em] text-slate-500 sm:block">Software engineer</span>
          </div>
        </Link>
        
        <div className="flex items-center md:order-2">
          <motion.button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-900/10 bg-white/70 text-sm text-slate-900 md:hidden"
            aria-controls="navbar-user"
            aria-expanded={isMenuOpen}
            whileTap={{ scale: 0.94 }}
            whileHover={{ backgroundColor: 'rgba(255,255,255,0.98)' }}
          >
            <span className="sr-only">Open main menu</span>
            <motion.svg className="h-5 w-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14" animate={{ rotate: isMenuOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15"/>
            </motion.svg>
          </motion.button>
        </div>

        <AnimatePresence initial={false}>
          {(isMenuOpen || typeof window === 'undefined') && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="w-full overflow-hidden md:hidden"
              id="navbar-user"
            >
              <ul className="mt-4 flex flex-col gap-2 rounded-3xl border border-stone-900/10 bg-white/90 p-3 font-medium shadow-[0_16px_32px_rgba(15,23,42,0.08)]">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={`flex items-center gap-3 rounded-2xl px-4 py-3 transition-colors ${
                          isActive ? 'bg-slate-950 text-white' : 'text-slate-700 hover:bg-stone-100'
                        }`}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        <item.icon />
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="hidden items-center justify-center md:order-1 md:flex md:w-auto" id="navbar-user">
          <ul className="flex items-center gap-1 rounded-full border border-stone-900/10 bg-white/78 p-1.5 font-medium shadow-[0_10px_24px_rgba(15,23,42,0.05)] lg:gap-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <li key={item.href}>
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Link 
                      href={item.href} 
                      className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm transition-colors lg:px-5 ${
                        isActive ? 'bg-slate-950 text-white' : 'text-slate-600 hover:bg-stone-100 hover:text-slate-950'
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <item.icon className="text-sm" />
                      {item.label}
                    </Link>
                  </motion.div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </motion.nav>
  );
}