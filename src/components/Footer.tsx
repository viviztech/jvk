'use client';

import Link from 'next/link';
import { useLang } from '@/lib/LanguageContext';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-gray-900 text-white">
      {/* Flag stripe */}
      <div className="h-1 bg-gradient-to-r from-[#C62828] via-[#F9A825] to-[#2E7D32]" />

      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <img
              src="/flag.jpeg"
              alt="JVK Flag"
              className="h-12 w-auto rounded shadow-lg border-2 border-[#F9A825] object-cover"
            />
            <div>
              <p className="font-extrabold text-[#F9A825] text-sm leading-snug whitespace-nowrap">
                {t('Jananayaga Viduthalai Katchi', 'ஜனநாயக விடுதலைக் கட்சி')}
              </p>
            </div>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            {t(
              'A movement for democracy, justice, and liberation of the people of Tamil Nadu.',
              'தமிழ்நாட்டு மக்களின் ஜனநாயகம், நீதி மற்றும் விடுதலைக்கான இயக்கம்.'
            )}
          </p>
          {/* Social */}
          <div className="flex gap-3 mt-4">
            {['X', 'FB', 'YT', 'IG'].map((s) => (
              <a
                key={s}
                href="#"
                className="w-8 h-8 bg-gray-800 hover:bg-[#C62828] rounded-full flex items-center justify-center text-xs font-bold transition-colors"
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Party */}
        <div>
          <h4 className="font-semibold text-[#F9A825] mb-4 text-sm uppercase tracking-wider">
            {t('Party', 'கட்சி')}
          </h4>
          <ul className="space-y-2">
            {[
              { en: 'About Party', ta: 'கட்சி பற்றி', href: '/about-party' },
              { en: 'Ideology', ta: 'கொள்கைகள்', href: '/ideology' },
              { en: 'Action Plan', ta: 'செயல்திட்டம்', href: '/action-plan' },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                  {t(l.en, l.ta)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Structure */}
        <div>
          <h4 className="font-semibold text-[#F9A825] mb-4 text-sm uppercase tracking-wider">
            {t('Structure', 'கட்டமைப்பு')}
          </h4>
          <ul className="space-y-2">
            {[
              { en: 'Leadership', ta: 'தலைமைத்துவம்', href: '/leadership' },
              { en: 'District Leadership', ta: 'மாவட்ட நிர்வாகம்', href: '/district-leadership' },
              { en: 'Affiliated Wings', ta: 'சார்பு அணிகள்', href: '/wings' },
              { en: 'Committees', ta: 'குழுக்கள்', href: '/committees' },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                  {t(l.en, l.ta)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Info */}
        <div>
          <h4 className="font-semibold text-[#F9A825] mb-4 text-sm uppercase tracking-wider">
            {t('Information', 'தகவல்')}
          </h4>
          <ul className="space-y-2">
            {[
              { en: 'Resolutions', ta: 'தீர்மானங்கள்', href: '/resolutions' },
              { en: 'Announcements', ta: 'அறிவிப்புகள்', href: '/announcements' },
              { en: 'Events', ta: 'நிகழ்ச்சிகள்', href: '/events' },
              { en: 'Gallery', ta: 'காட்சியகம்', href: '/gallery' },
              { en: 'Contact Us', ta: 'தொடர்புக்கு', href: '/contact-us' },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                  {t(l.en, l.ta)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 text-center text-xs text-gray-500">
        © 2025 {t('Jananayaga Viduthalai Katchi. All rights reserved.', 'ஜனநாயக விடுதலை கட்சி. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.')}
      </div>
    </footer>
  );
}
