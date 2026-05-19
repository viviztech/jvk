'use client';

import { useLang } from '@/lib/LanguageContext';

const ideologyPoints = [
  {
    icon: '🗳️',
    en: 'Democracy',
    ta: 'ஜனநாயகம்',
    descEn: 'Ensuring equal rights across ethnic, religious, linguistic, and caste lines. Countering any state or union actions that violate basic freedoms.',
    descTa: 'இன, மத, மொழி மற்றும் சாதி அடிப்படையில் சம உரிமைகளை உறுதி செய்தல். அடிப்படை சுதந்திரங்களை மீறும் மாநில அல்லது மத்திய நடவடிக்கைகளை எதிர்த்தல்.',
    color: '#C62828',
  },
  {
    icon: '⚖️',
    en: 'Equitable Social Justice',
    ta: 'நியாயமான சமூக நீதி',
    descEn: 'Proportional representation across all sectors, aiming toward a casteless society through inclusive and fair representation.',
    descTa: 'அனைத்து துறைகளிலும் விகிதாசாரப் பிரதிநிதித்துவம், உள்ளடக்கிய பிரதிநிதித்துவம் மூலம் சாதியற்ற சமுதாயத்தை நோக்கி.',
    color: '#2E7D32',
  },
  {
    icon: '🤝',
    en: 'Equality',
    ta: 'சமத்துவம்',
    descEn: 'Rights encompassing caste, religion, ethnicity, colour, language, economics, class, and gender — with women, third-gender individuals, and persons with disabilities treated as equals.',
    descTa: 'சாதி, மதம், இனம், நிறம், மொழி, பொருளாதாரம், வர்க்கம் மற்றும் பாலினம் ஆகியவற்றை உள்ளடக்கிய உரிமைகள்.',
    color: '#C62828',
  },
  {
    icon: '🕊️',
    en: 'Secularism',
    ta: 'மதச்சார்பின்மை',
    descEn: 'Government administration without religious bias, treating all faith communities and non-believers equally under the law.',
    descTa: 'மத சார்பின்றி அரசு நிர்வாகம், சட்டத்தின் கீழ் அனைத்து மத சமூகங்களையும் சம்மதமின்மை கொண்டவர்களையும் சமானமாக நடத்துதல்.',
    color: '#2E7D32',
  },
  {
    icon: '🏛️',
    en: 'State Autonomy',
    ta: 'மாநில சுயாட்சி',
    descEn: 'Recognising state sovereignty as a primary right and reclaiming the associated constitutional powers of Tamil Nadu.',
    descTa: 'மாநில இறையாண்மையை முதன்மை உரிமையாக அங்கீகரித்து தமிழ்நாட்டின் அரசியலமைப்பு அதிகாரங்களை மீட்பது.',
    color: '#C62828',
  },
  {
    icon: '🗣️',
    en: 'Language Policy',
    ta: 'மொழிக் கொள்கை',
    descEn: 'Tamil as official language with English as global connector. Tamil-medium education receives government job priority.',
    descTa: 'தமிழ் அதிகாரப்பூர்வ மொழியாகவும், ஆங்கிலம் உலகளாவிய இணைப்பாகவும். தமிழ் வழி கல்விக்கு அரசு வேலையில் முன்னுரிமை.',
    color: '#2E7D32',
  },
  {
    icon: '🛡️',
    en: 'Administrative Integrity',
    ta: 'நிர்வாக நேர்மை',
    descEn: 'Politics-free, corruption-free administration ensuring education, healthcare, clean air, and water as fundamental rights.',
    descTa: 'அரசியல் தலையீடற்ற, ஊழலற்ற நிர்வாகம் — கல்வி, சுகாதாரம், சுத்தமான காற்று மற்றும் தண்ணீரை அடிப்படை உரிமைகளாக உறுதி செய்தல்.',
    color: '#C62828',
  },
  {
    icon: '🧠',
    en: 'Rationalist Mindset',
    ta: 'பகுத்தறிவு சிந்தனை',
    descEn: 'Rejecting regressive ideologies and superstitions harmful to human welfare and scientific progress.',
    descTa: 'மனித நலனுக்கும் அறிவியல் முன்னேற்றத்திற்கும் தீங்கான பிற்போக்கு சித்தாந்தங்களையும் மூடநம்பிக்கைகளையும் நிராகரித்தல்.',
    color: '#2E7D32',
  },
  {
    icon: '🌱',
    en: 'Environmental Protection',
    ta: 'சுற்றுச்சூழல் பாதுகாப்பு',
    descEn: 'Regional, sustainable development that addresses ecological challenges and combats climate change for future generations.',
    descTa: 'சுற்றுச்சூழல் சவால்களை எதிர்கொள்ளும் மற்றும் வருங்கால தலைமுறைகளுக்கான தட்பவெப்ப மாற்றத்தை எதிர்க்கும் நிலையான வளர்ச்சி.',
    color: '#C62828',
  },
  {
    icon: '🚫',
    en: 'Untouchability Elimination',
    ta: 'தீண்டாமை ஒழிப்பு',
    descEn: 'Rejecting all archaic practices of untouchability as the first and most essential step toward social liberation.',
    descTa: 'சமூக விடுதலையின் முதல் மற்றும் மிக அவசியமான படியாக தீண்டாமையின் அனைத்து பழமையான நடைமுறைகளையும் நிராகரித்தல்.',
    color: '#2E7D32',
  },
];

export default function IdeologyPage() {
  const { t } = useLang();

  return (
    <>
      <section className="bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white py-20">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-[#F9A825] font-semibold mb-2 text-sm uppercase tracking-widest">
            {t('What We Stand For', 'நாம் எதற்காக நிற்கிறோம்')}
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            {t('Our Ideology', 'நமது கொள்கைகள்')}
          </h1>
          <div className="w-16 h-1 bg-[#F9A825]" />
          <p className="mt-6 text-white/80 max-w-2xl text-lg">
            {t(
              'JVK operates on the foundation of "equality for all in all matters" — promoting secular, rational, and people-first governance.',
              'JVK "அனைத்திலும் அனைவருக்கும் சமத்துவம்" என்ற அடித்தளத்தில் செயல்படுகிறது — மதச்சார்பற்ற, பகுத்தறிவுபூர்வமான, மக்கள் முதன்மையான ஆட்சியை மேம்படுத்துகிறது.'
            )}
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ideologyPoints.map((item, i) => (
              <div
                key={i}
                className="card-hover bg-white border border-gray-100 rounded-2xl p-6 shadow-sm"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                  style={{ background: item.color + '15' }}
                >
                  {item.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-1" style={{ color: item.color }}>
                  {t(item.en, item.ta)}
                </h3>
                <div className="w-8 h-0.5 bg-[#F9A825] mb-3" />
                <p className="text-gray-600 text-sm leading-relaxed">{t(item.descEn, item.descTa)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ideological inspirations */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">
            {t('Our Ideological Inspirations', 'நமது சித்தாந்த உத்வேகங்கள்')}
          </h2>
          <div className="w-12 h-0.5 bg-[#F9A825] mx-auto mb-8" />
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { en: 'Periyar', ta: 'பெரியார்' },
              { en: 'Ambedkar', ta: 'அம்பேத்கர்' },
              { en: 'Kamarajar', ta: 'காமராஜர்' },
              { en: 'Velu Nachiyar', ta: 'வேலு நாச்சியார்' },
              { en: 'Anjalai Ammal', ta: 'அஞ்சலையம்மாள்' },
            ].map((name, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200 rounded-full px-6 py-2.5 font-semibold text-gray-800 shadow-sm"
              >
                {t(name.en, name.ta)}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
