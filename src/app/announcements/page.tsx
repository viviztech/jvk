'use client';

import { useLang } from '@/lib/LanguageContext';

const announcements = [
  {
    date: '2025-05-18',
    en: 'District Convention — Chennai',
    ta: 'மாவட்ட மாநாடு — சென்னை',
    bodyEn: 'JVK will hold its Chennai District Convention on June 5, 2025 at YMCA Grounds, Nandanam. All district members and supporters are invited to attend.',
    bodyTa: 'JVK தனது சென்னை மாவட்ட மாநாட்டை 2025 ஜூன் 5 அன்று நந்தனம் YMCA மைதானத்தில் நடத்தும். அனைத்து மாவட்ட உறுப்பினர்கள் மற்றும் ஆதரவாளர்கள் கலந்துகொள்ள அழைக்கப்படுகின்றனர்.',
    type: 'Event',
    typeTa: 'நிகழ்வு',
    urgent: true,
  },
  {
    date: '2025-05-10',
    en: 'Membership Drive — May 2025',
    ta: 'உறுப்பினர் திரட்சி — மே 2025',
    bodyEn: 'JVK has launched a state-wide membership drive throughout May 2025. Citizens who wish to join the party may contact their nearest district office or register online.',
    bodyTa: 'JVK மே 2025 மாதம் முழுவதும் மாநில அளவில் உறுப்பினர் திரட்சியை தொடங்கியுள்ளது. கட்சியில் சேர விரும்பும் குடிமக்கள் தங்கள் அருகிலுள்ள மாவட்ட அலுவலகத்தை தொடர்பு கொள்ளலாம்.',
    type: 'Membership',
    typeTa: 'உறுப்பினர்',
    urgent: false,
  },
  {
    date: '2025-04-28',
    en: 'New Office — Coimbatore',
    ta: 'புதிய அலுவலகம் — கோயம்புத்தூர்',
    bodyEn: 'JVK has opened a new district office in Coimbatore to better serve our members and supporters in western Tamil Nadu.',
    bodyTa: 'மேற்கு தமிழ்நாட்டில் உள்ள உறுப்பினர்கள் மற்றும் ஆதரவாளர்களுக்கு சிறப்பாக சேவை செய்ய கோயம்புத்தூரில் புதிய மாவட்ட அலுவலகத்தை JVK திறந்துள்ளது.',
    type: 'Office',
    typeTa: 'அலுவலகம்',
    urgent: false,
  },
  {
    date: '2025-04-15',
    en: 'Press Conference on Education Policy',
    ta: 'கல்விக் கொள்கை குறித்த பத்திரிகையாளர் சந்திப்பு',
    bodyEn: 'Party President Arivazhagan held a press conference outlining JVK\'s comprehensive education reform proposals. Full text available on request.',
    bodyTa: 'கட்சி தலைவர் அறிவழகன் JVK-ன் விரிவான கல்வி சீர்திருத்த முன்மொழிவுகளை கோடிட்டு காட்டி பத்திரிகையாளர் சந்திப்பு நடத்தினார்.',
    type: 'Press',
    typeTa: 'செய்தி',
    urgent: false,
  },
];

const typeColors: Record<string, string> = {
  Event: '#C62828',
  Membership: '#2E7D32',
  Office: '#F9A825',
  Press: '#1565C0',
};

export default function AnnouncementsPage() {
  const { t } = useLang();

  return (
    <>
      <section className="bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white py-20">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-[#F9A825] font-semibold mb-2 text-sm uppercase tracking-widest">
            {t('Latest Updates', 'சமீபத்திய புதுப்பிப்புகள்')}
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            {t('Announcements', 'அறிவிப்புகள்')}
          </h1>
          <div className="w-16 h-1 bg-[#F9A825]" />
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 space-y-5">
          {announcements.map((a, i) => (
            <div
              key={i}
              className={`card-hover bg-white rounded-2xl p-6 shadow-sm border ${a.urgent ? 'border-[#C62828]' : 'border-gray-100'}`}
            >
              {a.urgent && (
                <div className="flex items-center gap-1.5 text-[#C62828] text-xs font-bold mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C62828] animate-pulse" />
                  {t('Latest', 'புதியது')}
                </div>
              )}
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full text-white"
                  style={{ background: typeColors[a.type] }}
                >
                  {t(a.type, a.typeTa)}
                </span>
                <span className="text-xs text-gray-400">
                  {new Date(a.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">{t(a.en, a.ta)}</h3>
              <div className="w-8 h-0.5 bg-[#F9A825] mb-3" />
              <p className="text-gray-600 text-sm leading-relaxed">{t(a.bodyEn, a.bodyTa)}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
