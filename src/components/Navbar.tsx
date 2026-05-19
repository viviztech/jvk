'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLang } from '@/lib/LanguageContext';

const navItems = [
  {
    en: 'Party',
    ta: 'கட்சி',
    children: [
      { en: 'About Party', ta: 'கட்சி பற்றி', href: '/about-party' },
      { en: 'Ideology', ta: 'கொள்கைகள்', href: '/ideology' },
      { en: 'Action Plan', ta: 'செயல்திட்டம்', href: '/action-plan' },
    ],
  },
  {
    en: 'Structure',
    ta: 'கட்டமைப்பு',
    children: [
      { en: 'Leadership', ta: 'தலைமைத்துவம்', href: '/leadership' },
      { en: 'District Leadership', ta: 'மாவட்ட நிர்வாகம்', href: '/district-leadership' },
      { en: 'Affiliated Wings', ta: 'சார்பு அணிகள்', href: '/wings' },
      { en: 'Committees', ta: 'குழுக்கள்', href: '/committees' },
    ],
  },
  {
    en: 'Information',
    ta: 'தகவல்',
    children: [
      { en: 'Resolutions', ta: 'தீர்மானங்கள்', href: '/resolutions' },
      { en: 'Announcements', ta: 'அறிவிப்புகள்', href: '/announcements' },
      { en: 'Events', ta: 'நிகழ்ச்சிகள்', href: '/events' },
    ],
  },
  {
    en: 'More',
    ta: 'மேலும்',
    children: [
      { en: 'Gallery', ta: 'காட்சியகம்', href: '/gallery' },
      { en: 'Contact Us', ta: 'தொடர்புக்கு', href: '/contact-us' },
    ],
  },
];

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<number | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top accent bar */}
      <div className="h-1 bg-gradient-to-r from-[#C62828] via-[#F9A825] to-[#2E7D32]" />

      <nav className="max-w-7xl mx-auto px-4 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/flag.jpeg"
            alt="JVK Flag"
            className="h-14 w-auto rounded-md shadow-md border border-gray-200 object-cover"
          />
          <span className="font-extrabold text-[#C62828] text-base md:text-lg leading-snug whitespace-nowrap">
            {t('Jananayaga Viduthalai Katchi', 'ஜனநாயக விடுதலைக் கட்சி')}
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item, i) => (
            <div
              key={i}
              className="relative"
              onMouseEnter={() => setOpenDropdown(i)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="flex items-center gap-1 px-4 py-2 text-base font-semibold text-gray-700 hover:text-[#C62828] transition-colors rounded">
                {t(item.en, item.ta)}
                <svg className="w-3.5 h-3.5 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openDropdown === i && (
                <div className="absolute top-full left-0 bg-white shadow-xl rounded-lg py-2 min-w-52 border border-gray-100 z-50">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-5 py-3 text-base text-gray-700 hover:bg-[#C62828] hover:text-white transition-colors"
                      onClick={() => setOpenDropdown(null)}
                    >
                      {t(child.en, child.ta)}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Language toggle */}
          <div className="ml-3 flex items-center bg-gray-100 rounded-full p-0.5">
            <button
              onClick={() => setLang('en')}
              className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-all ${
                lang === 'en' ? 'bg-[#C62828] text-white shadow' : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('ta')}
              className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-all ${
                lang === 'ta' ? 'bg-[#C62828] text-white shadow' : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              தமிழ்
            </button>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded text-gray-700"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 pb-4 shadow-lg">
          {/* Language toggle mobile */}
          <div className="flex gap-2 px-4 py-3 border-b border-gray-100">
            <button
              onClick={() => setLang('en')}
              className={`flex-1 py-2 text-base font-semibold rounded-full transition-all ${
                lang === 'en' ? 'bg-[#C62828] text-white' : 'bg-gray-100 text-gray-600'
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLang('ta')}
              className={`flex-1 py-2 text-base font-semibold rounded-full transition-all ${
                lang === 'ta' ? 'bg-[#C62828] text-white' : 'bg-gray-100 text-gray-600'
              }`}
            >
              தமிழ்
            </button>
          </div>
          {navItems.map((item, i) => (
            <div key={i}>
              <button
                className="w-full flex items-center justify-between px-5 py-4 text-base font-semibold text-gray-800 hover:text-[#C62828]"
                onClick={() => setMobileExpanded(mobileExpanded === i ? null : i)}
              >
                {t(item.en, item.ta)}
                <svg className={`w-4 h-4 transition-transform ${mobileExpanded === i ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {mobileExpanded === i && (
                <div className="bg-gray-50 border-l-4 border-[#C62828] ml-4">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-5 py-3 text-base text-gray-700 hover:text-[#C62828]"
                      onClick={() => setMobileOpen(false)}
                    >
                      {t(child.en, child.ta)}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
