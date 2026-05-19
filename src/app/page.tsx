'use client';

import Link from 'next/link';
import { useLang } from '@/lib/LanguageContext';

const pillars = [
  {
    icon: '⚖️',
    en: 'Democracy',
    ta: 'ஜனநாயகம்',
    descEn: 'Equal rights for all, free from discrimination based on caste, religion, or language.',
    descTa: 'சாதி, மதம், மொழி பேதமின்றி அனைவருக்கும் சம உரிமை.',
  },
  {
    icon: '🤝',
    en: 'Social Justice',
    ta: 'சமூக நீதி',
    descEn: 'Proportional representation and inclusive governance for a casteless society.',
    descTa: 'சாதியற்ற சமுதாயத்திற்கான விகிதாசாரப் பிரதிநிதித்துவம்.',
  },
  {
    icon: '🌿',
    en: 'Liberation',
    ta: 'விடுதலை',
    descEn: 'Freedom from corruption, oppression, and injustice — for every citizen of Tamil Nadu.',
    descTa: 'ஊழல், அடக்குமுறை மற்றும் அநீதியிலிருந்து விடுதலை.',
  },
  {
    icon: '🏛️',
    en: 'State Autonomy',
    ta: 'மாநில சுயாட்சி',
    descEn: 'Recognising state sovereignty and reclaiming the rights of Tamil Nadu.',
    descTa: 'மாநில இறையாண்மையை அங்கீகரித்து தமிழ்நாட்டின் உரிமைகளை மீட்பது.',
  },
];

const quickLinks = [
  { en: 'About Party', ta: 'கட்சி பற்றி', href: '/about-party', color: 'bg-[#C62828]' },
  { en: 'Ideology', ta: 'கொள்கைகள்', href: '/ideology', color: 'bg-[#2E7D32]' },
  { en: 'Action Plan', ta: 'செயல்திட்டம்', href: '/action-plan', color: 'bg-[#C62828]' },
  { en: 'Leadership', ta: 'தலைமைத்துவம்', href: '/leadership', color: 'bg-[#2E7D32]' },
  { en: 'Announcements', ta: 'அறிவிப்புகள்', href: '/announcements', color: 'bg-[#C62828]' },
  { en: 'Contact Us', ta: 'தொடர்புக்கு', href: '/contact-us', color: 'bg-[#2E7D32]' },
];

export default function HomePage() {
  const { t } = useLang();

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden min-h-screen flex items-end md:items-center">
        {/* Full background image */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/hero.jpeg')" }}
        />
        {/* Dark gradient overlay — stronger on left for text legibility, fades right so leader is visible */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background:
              'linear-gradient(to right, rgba(10,5,0,0.82) 0%, rgba(10,5,0,0.55) 50%, rgba(10,5,0,0.15) 100%)',
          }}
        />
        {/* Bottom fade to white (for smooth transition to next section) */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 z-10"
          style={{ background: 'linear-gradient(to bottom, transparent, white)' }}
        />

        <div className="relative z-20 max-w-7xl mx-auto px-4 py-28 md:py-36 w-full">
          <div className="max-w-xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm mb-6 border border-white/20 text-white">
              <span className="w-2 h-2 rounded-full bg-[#F9A825] animate-pulse" />
              {t('Official Party Website', 'அதிகாரப்பூர்வ கட்சி இணையதளம்')}
            </div>

            {/* Slogan from the image */}
            <p className="text-[#F9A825] font-bold text-lg md:text-xl mb-3 tracking-wide">
              {t('For a New Dawn —', 'புது விடியலுக்காக —')}
            </p>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white mb-2">
              {t('Jananayaga', 'ஜனநாயக')}
              <br />
              <span className="text-[#F9A825]">{t('Viduthalai', 'விடுதலை')}</span>
            </h1>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white mb-6">
              {t('Katchi', 'கட்சி')}
            </h1>

            {/* Sub-slogan */}
            <p className="text-white/80 text-base md:text-lg mb-3 leading-relaxed">
              {t(
                '"For rights! For social upliftment!"',
                '"உரிமைக்கும்! சமூக உயர்வுக்கும்!"'
              )}
            </p>
            <p className="text-white/60 text-sm md:text-base mb-10 leading-relaxed max-w-md">
              {t(
                'A people\'s movement rooted in democracy, social justice, and the liberation of Tamil Nadu.',
                'ஜனநாயகம், சமூக நீதி மற்றும் தமிழ்நாட்டின் விடுதலையில் வேரூன்றிய மக்கள் இயக்கம்.'
              )}
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="/about-party"
                className="px-7 py-3.5 bg-[#F9A825] text-gray-900 font-extrabold rounded-full hover:bg-[#FFD95A] transition-colors shadow-xl text-sm md:text-base"
              >
                {t('Know Our Party', 'கட்சியை அறிந்துகொள்')}
              </Link>
              <Link
                href="/contact-us"
                className="px-7 py-3.5 bg-white/10 border border-white/40 text-white font-semibold rounded-full hover:bg-white/20 transition-colors backdrop-blur-sm text-sm md:text-base"
              >
                {t('Join Us', 'இணையுங்கள்')}
              </Link>
            </div>

            {/* Leader name tag — bottom left */}
            <div className="mt-12 inline-flex items-center gap-3 bg-black/40 backdrop-blur-sm border border-white/10 rounded-2xl px-5 py-3">
              <div className="w-10 h-10 rounded-full bg-[#F9A825] flex items-center justify-center font-extrabold text-gray-900 text-sm flex-shrink-0">
                A
              </div>
              <div>
                <p className="text-white font-bold text-sm leading-none mb-0.5">{t('Arivazhagan', 'அறிவழகன்')}</p>
                <p className="text-[#F9A825] text-xs font-semibold">{t('Party President', 'கட்சி தலைவர்')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Four Pillars ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 section-title-center">
              {t('Our Core Values', 'நமது மையக் கொள்கைகள்')}
            </h2>
            <p className="mt-6 text-gray-500 max-w-xl mx-auto">
              {t(
                'JVK stands on four unshakeable pillars that guide every policy and action.',
                'JVK நான்கு உறுதியான தூண்களில் நிற்கிறது, அவை ஒவ்வொரு கொள்கையையும் வழிநடத்துகின்றன.'
              )}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p, i) => (
              <div
                key={i}
                className="card-hover bg-white border border-gray-100 rounded-2xl p-6 shadow-sm text-center"
              >
                <div className="text-4xl mb-4">{p.icon}</div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{t(p.en, p.ta)}</h3>
                <div className="w-10 h-0.5 bg-[#F9A825] mx-auto mb-3" />
                <p className="text-gray-500 text-sm leading-relaxed">{t(p.descEn, p.descTa)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats banner ── */}
      <section className="py-12 bg-[#C62828]">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-white text-center">
          {[
            { num: '38', label: t('Districts', 'மாவட்டங்கள்') },
            { num: '234', label: t('Constituencies', 'தொகுதிகள்') },
            { num: '6+', label: t('Wings', 'அணிகள்') },
            { num: '2025', label: t('Founded', 'நிறுவப்பட்டது') },
          ].map((s, i) => (
            <div key={i}>
              <p className="text-4xl font-extrabold text-[#F9A825]">{s.num}</p>
              <p className="text-sm mt-1 text-white/80">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Quick links ── */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-center text-gray-900 mb-12 section-title-center">
            {t('Explore', 'ஆராயுங்கள்')}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {quickLinks.map((ql) => (
              <Link
                key={ql.href}
                href={ql.href}
                className={`${ql.color} text-white rounded-2xl p-6 font-bold text-lg card-hover flex items-center justify-between group shadow-md`}
              >
                <span>{t(ql.en, ql.ta)}</span>
                <span className="text-2xl group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Join CTA ── */}
      <section className="py-20 bg-[#2E7D32]">
        <div className="max-w-3xl mx-auto px-4 text-center text-white">
          <div className="text-5xl mb-6">✊</div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            {t('Be Part of the Movement', 'இயக்கத்தின் ஒரு பகுதியாகுங்கள்')}
          </h2>
          <p className="text-white/80 mb-8 text-lg">
            {t(
              'Join thousands of citizens who believe in a just, democratic, and free Tamil Nadu.',
              'நீதியான, ஜனநாயக மற்றும் சுதந்திரமான தமிழ்நாட்டை நம்பும் ஆயிரக்கணக்கான குடிமக்களுடன் சேருங்கள்.'
            )}
          </p>
          <Link
            href="/contact-us"
            className="inline-block px-8 py-4 bg-[#F9A825] text-gray-900 font-extrabold rounded-full hover:bg-[#FFD95A] transition-colors shadow-xl text-lg"
          >
            {t('Join JVK Today', 'இன்றே JVK-ஐ சேருங்கள்')}
          </Link>
        </div>
      </section>
    </>
  );
}
