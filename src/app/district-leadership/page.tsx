'use client';

import { useState } from 'react';
import { useLang } from '@/lib/LanguageContext';

const districts = [
  'Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli',
  'Erode', 'Vellore', 'Thoothukkudi', 'Dindigul', 'Thanjavur', 'Ranipet',
  'Tiruppur', 'Kancheepuram', 'Cuddalore', 'Kanyakumari', 'Nagapattinam',
  'Namakkal', 'Nilgiris', 'Perambalur', 'Pudukkottai', 'Ramanathapuram',
  'Sivaganga', 'Tenkasi', 'Tiruvannamalai', 'Tiruvarur', 'Viridhunagar',
  'Chengalpattu', 'Kallakurichi', 'Mayiladuthurai', 'Tenkasi', 'Viluppuram',
  'Ariyalur', 'Krishnagiri', 'Dharmapuri', 'Karur', 'Tirupattur', 'Tirupur',
];

const uniqueDistricts = [...new Set(districts)];

export default function DistrictLeadershipPage() {
  const { t } = useLang();
  const [search, setSearch] = useState('');

  const filtered = uniqueDistricts.filter((d) =>
    d.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <section className="bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white py-20">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-[#F9A825] font-semibold mb-2 text-sm uppercase tracking-widest">
            {t('Across Tamil Nadu', 'தமிழ்நாடு முழுவதும்')}
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            {t('District Leadership', 'மாவட்ட நிர்வாக அமைப்பு')}
          </h1>
          <div className="w-16 h-1 bg-[#F9A825]" />
          <p className="mt-6 text-white/80">
            {t(
              'JVK has active leadership and committees in all 38 districts of Tamil Nadu.',
              'JVK தமிழ்நாட்டின் அனைத்து 38 மாவட்டங்களிலும் செயலில் உள்ள தலைமை மற்றும் குழுக்களைக் கொண்டுள்ளது.'
            )}
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          {/* Search */}
          <div className="mb-8 max-w-md">
            <input
              type="text"
              placeholder={t('Search district...', 'மாவட்டம் தேடுக...')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#C62828] shadow-sm"
            />
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((district, i) => (
              <div
                key={i}
                className="card-hover bg-white border border-gray-100 rounded-2xl p-5 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm ${i % 2 === 0 ? 'bg-[#C62828]' : 'bg-[#2E7D32]'}`}>
                    {district.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{district}</p>
                    <p className="text-xs text-gray-500">{t('District', 'மாவட்டம்')}</p>
                  </div>
                </div>
                <div className="space-y-1 text-xs text-gray-500">
                  <p>🧑‍💼 {t('President', 'தலைவர்')}: <span className="text-gray-400 italic">{t('To be announced', 'அறிவிக்கப்படும்')}</span></p>
                  <p>📋 {t('Secretary', 'செயலாளர்')}: <span className="text-gray-400 italic">{t('To be announced', 'அறிவிக்கப்படும்')}</span></p>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <p className="text-4xl mb-4">🔍</p>
              <p>{t('No districts found.', 'மாவட்டங்கள் காணவில்லை.')}</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
