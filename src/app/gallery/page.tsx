'use client';

import { useState } from 'react';
import { useLang } from '@/lib/LanguageContext';

const categories = ['All', 'Events', 'Meetings', 'Campaigns', 'Leadership'];
const categoriesTa = ['அனைத்தும்', 'நிகழ்வுகள்', 'கூட்டங்கள்', 'பிரச்சாரங்கள்', 'தலைமை'];

const placeholderColors = [
  '#C62828', '#2E7D32', '#C62828', '#2E7D32', '#C62828',
  '#2E7D32', '#C62828', '#2E7D32', '#C62828', '#2E7D32',
  '#C62828', '#2E7D32',
];

const galleryItems = [
  { en: 'State Convention 2025', ta: 'மாநில மாநாடு 2025', category: 'Events', icon: '🎤' },
  { en: 'Central Committee Meeting', ta: 'மத்தியக் குழு கூட்டம்', category: 'Meetings', icon: '📋' },
  { en: 'Farmers Rally — Thanjavur', ta: 'விவசாயிகள் பேரணி — தஞ்சாவூர்', category: 'Campaigns', icon: '✊' },
  { en: 'Party President — Press Meet', ta: 'கட்சி தலைவர் — செய்தியாளர் சந்திப்பு', category: 'Leadership', icon: '📰' },
  { en: 'Youth Wing Conference', ta: 'இளைஞர் அணி மாநாடு', category: 'Events', icon: '🎓' },
  { en: 'Women\'s Wing Rally', ta: 'மகளிர் அணி பேரணி', category: 'Campaigns', icon: '👩' },
  { en: 'District Leaders Meet', ta: 'மாவட்ட தலைவர்கள் கூட்டம்', category: 'Meetings', icon: '🤝' },
  { en: 'Flag Hoisting Ceremony', ta: 'கொடியேற்றும் விழா', category: 'Events', icon: '🚩' },
  { en: 'Environmental Campaign', ta: 'சுற்றுச்சூழல் பிரச்சாரம்', category: 'Campaigns', icon: '🌿' },
  { en: 'Arivazhagan — Public Address', ta: 'அறிவழகன் — பொது உரை', category: 'Leadership', icon: '🎙️' },
  { en: 'Membership Drive', ta: 'உறுப்பினர் திரட்சி', category: 'Campaigns', icon: '📝' },
  { en: 'Students Wing Event', ta: 'மாணவர் அணி நிகழ்ச்சி', category: 'Events', icon: '📚' },
];

export default function GalleryPage() {
  const { t } = useLang();
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = galleryItems.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  return (
    <>
      <section className="bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white py-20">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-[#F9A825] font-semibold mb-2 text-sm uppercase tracking-widest">
            {t('Our Moments', 'நமது தருணங்கள்')}
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            {t('Gallery', 'காட்சியகம்')}
          </h1>
          <div className="w-16 h-1 bg-[#F9A825]" />
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat, i) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-[#C62828] text-white shadow'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {t(cat, categoriesTa[i])}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((item, i) => (
              <div
                key={i}
                className="card-hover rounded-2xl overflow-hidden shadow-sm cursor-pointer group"
              >
                {/* Placeholder image block */}
                <div
                  className="h-44 flex flex-col items-center justify-center text-white relative"
                  style={{ background: placeholderColors[i % placeholderColors.length] }}
                >
                  <span className="text-5xl mb-2 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </span>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all" />
                </div>
                <div className="bg-white p-3">
                  <p className="text-sm font-semibold text-gray-800 leading-tight">{t(item.en, item.ta)}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{item.category}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-400 text-sm mt-10">
            {t('Photos will be added as events take place.', 'நிகழ்ச்சிகள் நடக்கும்போது படங்கள் சேர்க்கப்படும்.')}
          </p>
        </div>
      </section>
    </>
  );
}
