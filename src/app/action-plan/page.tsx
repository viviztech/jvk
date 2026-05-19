'use client';

import { useState } from 'react';
import { useLang } from '@/lib/LanguageContext';

const categories = [
  {
    en: 'Administrative Reforms',
    ta: 'நிர்வாகச் சீர்திருத்தம்',
    icon: '🏛️',
    color: '#C62828',
    points: [
      { en: 'Eliminate political interference in public and private sectors', ta: 'பொது மற்றும் தனியார் துறைகளில் அரசியல் தலையீட்டை ஒழித்தல்' },
      { en: 'Establish anti-corruption governance practices', ta: 'ஊழல் எதிர்ப்பு ஆட்சி நடைமுறைகளை நிறுவுதல்' },
      { en: 'Apply caste, religion, and gender neutrality in administration', ta: 'நிர்வாகத்தில் சாதி, மத மற்றும் பாலின நடுநிலைமையை பயன்படுத்துதல்' },
      { en: 'Establish a conduct code for legislators and ministers', ta: 'சட்டமன்ற உறுப்பினர்கள் மற்றும் அமைச்சர்களுக்கான நடத்தை விதிகளை நிறுவுதல்' },
      { en: 'Establish chief secretariat branch in Madurai', ta: 'மதுரையில் தலைமை செயலகக் கிளையை நிறுவுதல்' },
    ],
  },
  {
    en: 'Social Justice',
    ta: 'சமூக நீதி',
    icon: '⚖️',
    color: '#2E7D32',
    points: [
      { en: 'Proportional representation in all government institutions', ta: 'அனைத்து அரசு நிறுவனங்களிலும் விகிதாசாரப் பிரதிநிதித்துவம்' },
      { en: 'Special programmes for SC/ST communities', ta: 'SC/ST சமூகங்களுக்கான சிறப்பு திட்டங்கள்' },
      { en: 'Elimination of caste-based discrimination in public spaces', ta: 'பொது இடங்களில் சாதி அடிப்படையிலான பாகுபாட்டை ஒழித்தல்' },
      { en: 'Legal protection for inter-caste marriages', ta: 'சாதியிடை திருமணங்களுக்கு சட்ட பாதுகாப்பு' },
    ],
  },
  {
    en: 'Women\'s Welfare',
    ta: 'மகளிர் நலன்',
    icon: '👩',
    color: '#C62828',
    points: [
      { en: '33% reservation for women in all government posts', ta: 'அனைத்து அரசு பதவிகளிலும் பெண்களுக்கு 33% இட ஒதுக்கீடு' },
      { en: 'Equal pay for equal work across all sectors', ta: 'அனைத்து துறைகளிலும் சம வேலைக்கு சம ஊதியம்' },
      { en: 'Strict enforcement of laws against domestic violence', ta: 'குடும்ப வன்முறைக்கு எதிரான சட்டங்களை கண்டிப்பாக அமல்படுத்துதல்' },
      { en: 'Safe transport and workplace environment for women', ta: 'பெண்களுக்கு பாதுகாப்பான போக்குவரத்து மற்றும் பணியிட சூழல்' },
    ],
  },
  {
    en: 'Education',
    ta: 'கல்வி',
    icon: '📚',
    color: '#2E7D32',
    points: [
      { en: 'Free, quality education for all children up to age 18', ta: '18 வயது வரை அனைத்து குழந்தைகளுக்கும் இலவச, தரமான கல்வி' },
      { en: 'Tamil-medium education with government job priority', ta: 'அரசு வேலை முன்னுரிமையுடன் தமிழ் வழி கல்வி' },
      { en: 'Modernise government school infrastructure', ta: 'அரசு பள்ளி கட்டமைப்பை நவீனமயமாக்குதல்' },
      { en: 'Scholarship programme for first-generation students', ta: 'முதல் தலைமுறை மாணவர்களுக்கு உதவித்தொகை திட்டம்' },
    ],
  },
  {
    en: 'Healthcare',
    ta: 'சுகாதாரம்',
    icon: '🏥',
    color: '#C62828',
    points: [
      { en: 'Universal healthcare as a fundamental right', ta: 'அடிப்படை உரிமையாக உலகளாவிய சுகாதாரம்' },
      { en: 'Expand government hospital network in rural areas', ta: 'கிராமப்புற பகுதிகளில் அரசு மருத்துவமனை வலைப்பின்னலை விரிவாக்குதல்' },
      { en: 'Free medicines and diagnostic services for BPL families', ta: 'BPL குடும்பங்களுக்கு இலவச மருந்துகள் மற்றும் கண்டறியும் சேவைகள்' },
      { en: 'Mental health services in every district', ta: 'ஒவ்வொரு மாவட்டத்திலும் மனநல சேவைகள்' },
    ],
  },
  {
    en: 'Agriculture',
    ta: 'விவசாயம்',
    icon: '🌾',
    color: '#2E7D32',
    points: [
      { en: 'Guaranteed minimum support price for all crops', ta: 'அனைத்து பயிர்களுக்கும் உத்தரவாத குறைந்தபட்ச ஆதரவு விலை' },
      { en: 'Debt relief programme for marginal farmers', ta: 'விளிம்பு நிலை விவசாயிகளுக்கு கடன் நிவாரண திட்டம்' },
      { en: 'Modernise irrigation infrastructure', ta: 'நீர்ப்பாசன கட்டமைப்பை நவீனமயமாக்குதல்' },
      { en: 'Crop insurance for all agricultural land', ta: 'அனைத்து விவசாய நிலங்களுக்கும் பயிர் காப்பீடு' },
    ],
  },
  {
    en: 'Environmental Protection',
    ta: 'சுற்றுச்சூழல் பாதுகாப்பு',
    icon: '🌿',
    color: '#C62828',
    points: [
      { en: 'Ban on single-use plastics across Tamil Nadu', ta: 'தமிழ்நாடு முழுவதும் ஒரு முறை பயன்படுத்தும் பிளாஸ்டிக்கிற்கு தடை' },
      { en: 'Protect Cauvery river basin ecosystem', ta: 'காவிரி நதி பேசின் சுற்றுச்சூழல் அமைப்பை பாதுகாத்தல்' },
      { en: '30% green cover target for all urban areas', ta: 'அனைத்து நகர்ப்புற பகுதிகளுக்கும் 30% பசுமை அட்டை இலக்கு' },
      { en: 'Renewable energy for all government buildings', ta: 'அனைத்து அரசு கட்டிடங்களுக்கும் புதுப்பிக்கத்தக்க ஆற்றல்' },
    ],
  },
  {
    en: 'Language Policy',
    ta: 'மொழிக் கொள்கை',
    icon: '🗣️',
    color: '#2E7D32',
    points: [
      { en: 'Tamil as sole official language of Tamil Nadu', ta: 'தமிழ்நாட்டின் ஒரே அதிகாரப்பூர்வ மொழியாக தமிழ்' },
      { en: 'Oppose imposition of Hindi in state administration', ta: 'மாநில நிர்வாகத்தில் இந்தி திணிப்பை எதிர்த்தல்' },
      { en: 'Promote Tamil language and literature globally', ta: 'உலக அளவில் தமிழ் மொழி மற்றும் இலக்கியத்தை மேம்படுத்துதல்' },
      { en: 'Tamil medium schools in all villages', ta: 'அனைத்து கிராமங்களிலும் தமிழ் வழி பள்ளிகள்' },
    ],
  },
];

export default function ActionPlanPage() {
  const { t } = useLang();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
      <section className="bg-gradient-to-br from-[#C62828] to-[#2E7D32] text-white py-20">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-[#F9A825] font-semibold mb-2 text-sm uppercase tracking-widest">
            {t('What We Will Do', 'நாம் என்ன செய்வோம்')}
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            {t('Action Plan', 'செயல்திட்டம்')}
          </h1>
          <div className="w-16 h-1 bg-[#F9A825]" />
          <p className="mt-6 text-white/80 max-w-2xl">
            {t(
              'JVK commits to concrete, people-centred action across all sectors — not promises, but plans with accountability.',
              'JVK அனைத்து துறைகளிலும் திட்டவட்டமான, மக்கள் சார்ந்த செயல்களுக்கு உறுதியளிக்கிறது — வாக்குறுதிகள் அல்ல, பொறுப்புணர்வுடன் கூடிய திட்டங்கள்.'
            )}
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row gap-8">
          {/* Sidebar tabs */}
          <div className="md:w-72 flex-shrink-0">
            <div className="bg-[#F5F5F5] rounded-2xl p-2 space-y-1">
              {categories.map((cat, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-semibold transition-all ${
                    activeIndex === i
                      ? 'bg-white shadow text-gray-900 border-l-4 border-[#C62828]'
                      : 'text-gray-600 hover:bg-white/70'
                  }`}
                >
                  <span className="text-xl">{cat.icon}</span>
                  <span>{t(cat.en, cat.ta)}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Content panel */}
          <div className="flex-1">
            <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">{categories[activeIndex].icon}</span>
                <h2
                  className="text-2xl font-extrabold"
                  style={{ color: categories[activeIndex].color }}
                >
                  {t(categories[activeIndex].en, categories[activeIndex].ta)}
                </h2>
              </div>
              <div className="w-12 h-1 bg-[#F9A825] mb-6" />
              <ul className="space-y-4">
                {categories[activeIndex].points.map((point, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <span
                      className="mt-1 w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center"
                      style={{ background: categories[activeIndex].color + '20' }}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ background: categories[activeIndex].color }}
                      />
                    </span>
                    <span className="text-gray-700 leading-relaxed">{t(point.en, point.ta)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
