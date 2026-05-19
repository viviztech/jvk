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

const announcements = [
  {
    date: '2025-05-18',
    en: 'District Convention — Chennai',
    ta: 'மாவட்ட மாநாடு — சென்னை',
    tag: 'Event', tagTa: 'நிகழ்வு',
    color: '#C62828',
  },
  {
    date: '2025-05-10',
    en: 'State-wide Membership Drive — May 2025',
    ta: 'மாநில அளவில் உறுப்பினர் திரட்சி — மே 2025',
    tag: 'Membership', tagTa: 'உறுப்பினர்',
    color: '#2E7D32',
  },
  {
    date: '2025-04-28',
    en: 'New Party Office Opened in Coimbatore',
    ta: 'கோயம்புத்தூரில் புதிய கட்சி அலுவலகம் திறப்பு',
    tag: 'Office', tagTa: 'அலுவலகம்',
    color: '#C17900',
  },
];

const events = [
  {
    day: '05', monthEn: 'Jun', monthTa: 'ஜூன்',
    en: 'Chennai District Convention',
    ta: 'சென்னை மாவட்ட மாநாடு',
    locationEn: 'YMCA Grounds, Nandanam',
    locationTa: 'YMCA மைதானம், நந்தனம்',
    color: '#C62828',
  },
  {
    day: '15', monthEn: 'Jun', monthTa: 'ஜூன்',
    en: 'Madurai Public Meeting',
    ta: 'மதுரை பொதுக் கூட்டம்',
    locationEn: 'Arapalayam Bus Stand Grounds',
    locationTa: 'அரபாளையம் பேருந்து நிலைய மைதானம்',
    color: '#2E7D32',
  },
  {
    day: '04', monthEn: 'Jul', monthTa: 'ஜூலை',
    en: 'Youth Wing State Conference',
    ta: 'இளைஞர் அணி மாநில மாநாடு',
    locationEn: 'Government Arts College, Salem',
    locationTa: 'அரசு கலை கல்லூரி, சேலம்',
    color: '#C62828',
  },
];

const wings = [
  { icon: '👩', en: "Women's Wing", ta: 'மகளிர் அணி', color: '#C62828' },
  { icon: '🎓', en: 'Youth Wing', ta: 'இளைஞர் அணி', color: '#2E7D32' },
  { icon: '🧑‍🎓', en: 'Students Wing', ta: 'மாணவர் அணி', color: '#C62828' },
  { icon: '🌾', en: "Farmers' Wing", ta: 'விவசாயிகள் அணி', color: '#2E7D32' },
  { icon: '⚒️', en: "Workers' Wing", ta: 'தொழிலாளர் அணி', color: '#C62828' },
  { icon: '⚖️', en: 'Legal Wing', ta: 'சட்ட அணி', color: '#2E7D32' },
];

const ideologyHighlights = [
  { icon: '🕊️', en: 'Secularism', ta: 'மதச்சார்பின்மை', descEn: 'Equal treatment of all faiths under a neutral government.', descTa: 'அனைத்து மதங்களுக்கும் சம நடத்தை.' },
  { icon: '🗣️', en: 'Tamil Language', ta: 'தமிழ் மொழி', descEn: 'Tamil as the official language, protecting our cultural identity.', descTa: 'தமிழை அதிகாரப்பூர்வ மொழியாக, நம் கலாச்சார அடையாளத்தை பாதுகாத்தல்.' },
  { icon: '🧠', en: 'Rationalism', ta: 'பகுத்தறிவு', descEn: 'Scientific thinking over superstition, for a progressive society.', descTa: 'மூடநம்பிக்கையை விட அறிவியல் சிந்தனை, முற்போக்கான சமுதாயத்திற்கு.' },
  { icon: '🚫', en: 'Anti-Caste', ta: 'சாதி ஒழிப்பு', descEn: 'Absolute rejection of untouchability and caste discrimination.', descTa: 'தீண்டாமை மற்றும் சாதி பாகுபாட்டை முற்றிலும் நிராகரித்தல்.' },
];

export default function HomePage() {
  const { t } = useLang();

  return (
    <>
      {/* ── 1. HERO ── */}
      <section className="relative overflow-hidden min-h-screen flex items-end md:items-center">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/hero.jpeg')" }}
        />
        <div
          className="absolute inset-0 z-0"
          style={{
            background:
              'linear-gradient(to right, rgba(10,5,0,0.82) 0%, rgba(10,5,0,0.55) 50%, rgba(10,5,0,0.15) 100%)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-32 z-10"
          style={{ background: 'linear-gradient(to bottom, transparent, white)' }}
        />

        <div className="relative z-20 max-w-7xl mx-auto px-4 py-28 md:py-36 w-full">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm mb-6 border border-white/20 text-white">
              <span className="w-2 h-2 rounded-full bg-[#F9A825] animate-pulse" />
              {t('Official Party Website', 'அதிகாரப்பூர்வ கட்சி இணையதளம்')}
            </div>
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
            <p className="text-white/80 text-base md:text-lg mb-3 leading-relaxed">
              {t('"For rights! For social upliftment!"', '"உரிமைக்கும்! சமூக உயர்வுக்கும்!"')}
            </p>
            <p className="text-white/60 text-sm md:text-base mb-10 leading-relaxed max-w-md">
              {t(
                "A people's movement rooted in democracy, social justice, and the liberation of Tamil Nadu.",
                'ஜனநாயகம், சமூக நீதி மற்றும் தமிழ்நாட்டின் விடுதலையில் வேரூன்றிய மக்கள் இயக்கம்.'
              )}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/about-party" className="px-7 py-3.5 bg-[#F9A825] text-gray-900 font-extrabold rounded-full hover:bg-[#FFD95A] transition-colors shadow-xl text-sm md:text-base">
                {t('Know Our Party', 'கட்சியை அறிந்துகொள்')}
              </Link>
              <Link href="/contact-us" className="px-7 py-3.5 bg-white/10 border border-white/40 text-white font-semibold rounded-full hover:bg-white/20 transition-colors backdrop-blur-sm text-sm md:text-base">
                {t('Join Us', 'இணையுங்கள்')}
              </Link>
            </div>
            <div className="mt-12 inline-flex items-center gap-3 bg-black/40 backdrop-blur-sm border border-white/10 rounded-2xl px-5 py-3">
              <div className="w-10 h-10 rounded-full bg-[#F9A825] flex items-center justify-center font-extrabold text-gray-900 text-sm flex-shrink-0">A</div>
              <div>
                <p className="text-white font-bold text-sm leading-none mb-0.5">{t('Arivazhagan', 'அறிவழகன்')}</p>
                <p className="text-[#F9A825] text-xs font-semibold">{t('Party President', 'கட்சி தலைவர்')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. CORE VALUES ── */}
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
              <div key={i} className="card-hover bg-white border border-gray-100 rounded-2xl p-6 shadow-sm text-center">
                <div className="text-4xl mb-4">{p.icon}</div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{t(p.en, p.ta)}</h3>
                <div className="w-10 h-0.5 bg-[#F9A825] mx-auto mb-3" />
                <p className="text-gray-500 text-sm leading-relaxed">{t(p.descEn, p.descTa)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. LEADER SPOTLIGHT ── */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-gradient-to-r from-[#C62828] to-[#8E0000] rounded-3xl overflow-hidden shadow-xl">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Left: photo placeholder */}
              <div className="bg-gradient-to-br from-[#8E0000] to-[#C62828] flex items-center justify-center p-12 min-h-64">
                <div className="text-center">
                  <div className="w-36 h-36 rounded-full bg-[#F9A825]/20 border-4 border-[#F9A825] mx-auto flex items-center justify-center mb-4 shadow-2xl">
                    <span className="text-6xl">✊</span>
                  </div>
                  <h3 className="text-white font-extrabold text-2xl">{t('Arivazhagan', 'அறிவழகன்')}</h3>
                  <p className="text-[#F9A825] font-semibold text-sm mt-1">{t('Party President', 'கட்சி தலைவர்')}</p>
                </div>
              </div>
              {/* Right: quote + bio */}
              <div className="p-10 flex flex-col justify-center text-white">
                <span className="text-[#F9A825] text-6xl font-serif leading-none mb-2">"</span>
                <p className="text-xl md:text-2xl font-bold leading-relaxed mb-6 -mt-4">
                  {t(
                    'Our struggle is not just political — it is a fight for the soul of Tamil Nadu, for the dignity of every farmer, worker, woman, and child.',
                    'நமது போராட்டம் வெறும் அரசியல் அல்ல — இது தமிழ்நாட்டின் ஆன்மாவிற்காக, ஒவ்வொரு விவசாயி, தொழிலாளி, பெண் மற்றும் குழந்தையின் மரியாதைக்காக நடக்கும் போர்.'
                  )}
                </p>
                <div className="w-12 h-0.5 bg-[#F9A825] mb-6" />
                <p className="text-white/70 text-sm leading-relaxed mb-8">
                  {t(
                    'A lifelong advocate for social justice, democracy, and Tamil rights, Arivazhagan founded JVK to transform the aspirations of the people of Tamil Nadu into political reality.',
                    'சமூக நீதி, ஜனநாயகம் மற்றும் தமிழர் உரிமைகளுக்காக வாழ்நாள் முழுவதும் வாதாடியவர் அறிவழகன், தமிழ்நாட்டு மக்களின் ஆசைகளை அரசியல் நிதர்சனமாக மாற்றுவதற்காக JVK-ஐ நிறுவினார்.'
                  )}
                </p>
                <Link href="/leadership" className="self-start px-6 py-3 bg-[#F9A825] text-gray-900 font-bold rounded-full hover:bg-[#FFD95A] transition-colors text-sm">
                  {t('Read Full Profile →', 'முழு சுயவிவரம் படிக்க →')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. STATS ── */}
      <section className="py-14 bg-[#C62828]">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-white text-center">
          {[
            { num: '38', label: t('Districts', 'மாவட்டங்கள்') },
            { num: '234', label: t('Constituencies', 'தொகுதிகள்') },
            { num: '6+', label: t('Wings', 'அணிகள்') },
            { num: '2025', label: t('Founded', 'நிறுவப்பட்டது') },
          ].map((s, i) => (
            <div key={i} className="border-r border-white/20 last:border-0">
              <p className="text-4xl md:text-5xl font-extrabold text-[#F9A825]">{s.num}</p>
              <p className="text-sm mt-2 text-white/80 uppercase tracking-wider">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 5. IDEOLOGY HIGHLIGHTS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#C62828] font-bold text-sm uppercase tracking-widest mb-2">
                {t('What We Believe', 'நாம் நம்புவது')}
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 gold-underline">
                {t('Our Ideology', 'நமது கொள்கைகள்')}
              </h2>
              <p className="text-gray-500 mt-6 leading-relaxed mb-8">
                {t(
                  'JVK is built on a strong ideological foundation of rationalism, secularism, social justice, and Tamil pride. We reject superstition, caste, and communalism in all their forms.',
                  'JVK பகுத்தறிவு, மதச்சார்பின்மை, சமூக நீதி மற்றும் தமிழ் பெருமை என்ற உறுதியான சித்தாந்த அடித்தளத்தில் கட்டப்பட்டுள்ளது.'
                )}
              </p>
              <Link href="/ideology" className="inline-flex items-center gap-2 px-6 py-3 bg-[#C62828] text-white font-bold rounded-full hover:bg-[#8E0000] transition-colors">
                {t('Full Ideology →', 'முழு கொள்கை →')}
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {ideologyHighlights.map((item, i) => (
                <div key={i} className="card-hover bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-2xl mb-3 ${i % 2 === 0 ? 'bg-[#C62828]/10' : 'bg-[#2E7D32]/10'}`}>
                    {item.icon}
                  </div>
                  <h4 className={`font-bold text-sm mb-1 ${i % 2 === 0 ? 'text-[#C62828]' : 'text-[#2E7D32]'}`}>
                    {t(item.en, item.ta)}
                  </h4>
                  <p className="text-gray-500 text-xs leading-relaxed">{t(item.descEn, item.descTa)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. LATEST ANNOUNCEMENTS ── */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[#C62828] font-bold text-sm uppercase tracking-widest mb-2">
                {t('Stay Updated', 'புதுப்பித்துக்கொள்ளுங்கள்')}
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 gold-underline">
                {t('Latest Announcements', 'சமீபத்திய அறிவிப்புகள்')}
              </h2>
            </div>
            <Link href="/announcements" className="hidden md:flex items-center gap-1 text-[#C62828] font-semibold hover:underline text-sm">
              {t('View All →', 'அனைத்தும் காண →')}
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {announcements.map((a, i) => (
              <div key={i} className="card-hover bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold px-3 py-1 rounded-full text-white" style={{ background: a.color }}>
                    {t(a.tag, a.tagTa)}
                  </span>
                  <span className="text-xs text-gray-400">
                    {new Date(a.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 leading-snug">{t(a.en, a.ta)}</h3>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center md:hidden">
            <Link href="/announcements" className="text-[#C62828] font-semibold hover:underline text-sm">
              {t('View All Announcements →', 'அனைத்து அறிவிப்புகளையும் காண →')}
            </Link>
          </div>
        </div>
      </section>

      {/* ── 7. UPCOMING EVENTS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[#2E7D32] font-bold text-sm uppercase tracking-widest mb-2">
                {t('Join Us', 'எங்களுடன் சேருங்கள்')}
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 gold-underline">
                {t('Upcoming Events', 'வரவிருக்கும் நிகழ்ச்சிகள்')}
              </h2>
            </div>
            <Link href="/events" className="hidden md:flex items-center gap-1 text-[#2E7D32] font-semibold hover:underline text-sm">
              {t('All Events →', 'அனைத்து நிகழ்ச்சிகள் →')}
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {events.map((ev, i) => (
              <div key={i} className="card-hover bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
                <div className="h-2" style={{ background: ev.color }} />
                <div className="p-6 flex gap-4">
                  <div className="w-16 h-16 rounded-xl flex-shrink-0 flex flex-col items-center justify-center text-white font-bold shadow" style={{ background: ev.color }}>
                    <span className="text-xs uppercase">{t(ev.monthEn, ev.monthTa)}</span>
                    <span className="text-2xl font-extrabold leading-none">{ev.day}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1 leading-snug">{t(ev.en, ev.ta)}</h3>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      📍 {t(ev.locationEn, ev.locationTa)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center md:hidden">
            <Link href="/events" className="text-[#2E7D32] font-semibold hover:underline text-sm">
              {t('View All Events →', 'அனைத்து நிகழ்ச்சிகளையும் காண →')}
            </Link>
          </div>
        </div>
      </section>

      {/* ── 8. WINGS SHOWCASE ── */}
      <section className="py-20 bg-[#2E7D32]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-[#F9A825] font-bold text-sm uppercase tracking-widest mb-2">
              {t('Organised for Everyone', 'அனைவருக்காக ஒழுங்கமைக்கப்பட்டது')}
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white section-title-center">
              {t('Our Wings', 'நமது அணிகள்')}
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-10">
            {wings.map((w, i) => (
              <Link key={i} href="/wings" className="group bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl p-5 text-center transition-all card-hover">
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{w.icon}</div>
                <p className="text-white font-bold text-sm leading-snug">{t(w.en, w.ta)}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/wings" className="inline-block px-6 py-3 bg-[#F9A825] text-gray-900 font-bold rounded-full hover:bg-[#FFD95A] transition-colors">
              {t('Explore All Wings →', 'அனைத்து அணிகளையும் காண →')}
            </Link>
          </div>
        </div>
      </section>

      {/* ── 9. QUICK LINKS ── */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-center text-gray-900 mb-12 section-title-center">
            {t('Explore', 'ஆராயுங்கள்')}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { en: 'About Party', ta: 'கட்சி பற்றி', href: '/about-party', color: 'bg-[#C62828]' },
              { en: 'Ideology', ta: 'கொள்கைகள்', href: '/ideology', color: 'bg-[#2E7D32]' },
              { en: 'Action Plan', ta: 'செயல்திட்டம்', href: '/action-plan', color: 'bg-[#C62828]' },
              { en: 'Leadership', ta: 'தலைமைத்துவம்', href: '/leadership', color: 'bg-[#2E7D32]' },
              { en: 'Gallery', ta: 'காட்சியகம்', href: '/gallery', color: 'bg-[#C62828]' },
              { en: 'Contact Us', ta: 'தொடர்புக்கு', href: '/contact-us', color: 'bg-[#2E7D32]' },
            ].map((ql) => (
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

      {/* ── 10. JOIN CTA ── */}
      <section className="py-24 bg-gray-900 relative overflow-hidden">
        {/* background fist watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 text-white text-[20rem] select-none pointer-events-none">✊</div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center text-white">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-sm mb-6 border border-white/20">
            <span className="w-2 h-2 rounded-full bg-[#F9A825] animate-pulse" />
            {t('Join the Movement', 'இயக்கத்தில் சேருங்கள்')}
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
            {t('Be Part of the', 'இயக்கத்தின்')}{' '}
            <span className="text-[#F9A825]">{t('Movement', 'ஒரு பகுதியாகுங்கள்')}</span>
          </h2>
          <p className="text-white/70 mb-10 text-lg leading-relaxed">
            {t(
              'Join thousands of citizens who believe in a just, democratic, and free Tamil Nadu. Together, we are the change.',
              'நீதியான, ஜனநாயக மற்றும் சுதந்திரமான தமிழ்நாட்டை நம்பும் ஆயிரக்கணக்கான குடிமக்களுடன் சேருங்கள். ஒன்றாக, நாமே மாற்றம்.'
            )}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact-us" className="px-8 py-4 bg-[#F9A825] text-gray-900 font-extrabold rounded-full hover:bg-[#FFD95A] transition-colors shadow-xl text-lg">
              {t('Join JVK Today', 'இன்றே JVK-ஐ சேருங்கள்')}
            </Link>
            <Link href="/about-party" className="px-8 py-4 bg-white/10 border border-white/30 text-white font-bold rounded-full hover:bg-white/20 transition-colors text-lg">
              {t('Learn More', 'மேலும் அறிக')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
