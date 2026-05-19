'use client';

import { useLang } from '@/lib/LanguageContext';

const wings = [
  {
    icon: '👩',
    en: "Women's Wing",
    ta: 'மகளிர் அணி',
    descEn: "Empowering women through political participation, legal awareness, and welfare programmes. Champions gender equality across all aspects of Tamil Nadu society.",
    descTa: "அரசியல் பங்கேற்பு, சட்ட விழிப்புணர்வு மற்றும் நல திட்டங்கள் மூலம் பெண்களை மேம்படுத்துதல்.",
    color: '#C62828',
  },
  {
    icon: '🎓',
    en: "Youth Wing",
    ta: 'இளைஞர் அணி',
    descEn: "Mobilising the youth of Tamil Nadu for democratic values, education rights, and employment opportunities. The future of JVK.",
    descTa: "ஜனநாயக விழுமியங்கள், கல்வி உரிமைகள் மற்றும் வேலைவாய்ப்புகளுக்காக தமிழ்நாட்டு இளைஞர்களை அணிதிரட்டுதல்.",
    color: '#2E7D32',
  },
  {
    icon: '🧑‍🎓',
    en: "Students Wing",
    ta: 'மாணவர் அணி',
    descEn: "Representing the voices of students in campuses, fighting for educational rights, affordable education, and fair examination systems.",
    descTa: "கல்வி உரிமைகள், கட்டுபடியாகும் கல்வி மற்றும் நியாயமான தேர்வு முறைகளுக்காக வளாகங்களில் மாணவர்களின் குரல்களை பிரதிநிதித்துவப்படுத்துதல்.",
    color: '#C62828',
  },
  {
    icon: '🌾',
    en: "Farmers Wing",
    ta: 'விவசாயிகள் அணி',
    descEn: "Advocating for farmers' rights, fair crop prices, debt relief, and modern agricultural support across rural Tamil Nadu.",
    descTa: "விவசாயிகளின் உரிமைகள், நியாயமான பயிர் விலைகள், கடன் நிவாரணம் மற்றும் நவீன விவசாய ஆதரவிற்காக வாதாடுதல்.",
    color: '#2E7D32',
  },
  {
    icon: '⚒️',
    en: "Workers Wing",
    ta: 'தொழிலாளர் அணி',
    descEn: "Fighting for workers' rights, fair wages, safe working conditions, and the dignity of labour in all sectors.",
    descTa: "தொழிலாளர்களின் உரிமைகள், நியாயமான ஊதியம், பாதுகாப்பான பணி சூழல் மற்றும் அனைத்து துறைகளிலும் உழைப்பின் மரியாதைக்காக போராடுதல்.",
    color: '#C62828',
  },
  {
    icon: '⚖️',
    en: "Legal Wing",
    ta: 'சட்ட அணி',
    descEn: "Providing legal aid, awareness, and advocacy for citizens who face discrimination, injustice, or constitutional violations.",
    descTa: "பாகுபாடு, அநீதி அல்லது அரசியலமைப்பு மீறல்களை எதிர்கொள்ளும் குடிமக்களுக்கு சட்ட உதவி, விழிப்புணர்வு மற்றும் வாதாட்டம் வழங்குதல்.",
    color: '#2E7D32',
  },
];

export default function WingsPage() {
  const { t } = useLang();

  return (
    <>
      <section className="bg-gradient-to-br from-[#C62828] to-[#2E7D32] text-white py-20">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-[#F9A825] font-semibold mb-2 text-sm uppercase tracking-widest">
            {t('Our Wings', 'நமது அணிகள்')}
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            {t('Affiliated Wings', 'சார்பு அணிகள்')}
          </h1>
          <div className="w-16 h-1 bg-[#F9A825]" />
          <p className="mt-6 text-white/80 max-w-2xl">
            {t(
              'JVK\'s wings represent every segment of society — ensuring that no community is left unheard.',
              'JVK-ன் அணிகள் சமூகத்தின் ஒவ்வொரு பிரிவையும் பிரதிநிதித்துவப்படுத்துகின்றன — எந்த சமூகமும் கேட்கப்படாமல் விடப்படவில்லை என்று உறுதிசெய்கின்றன.'
            )}
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wings.map((wing, i) => (
              <div
                key={i}
                className="card-hover bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm"
              >
                <div
                  className="h-2"
                  style={{ background: wing.color }}
                />
                <div className="p-6">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-4"
                    style={{ background: wing.color + '15' }}
                  >
                    {wing.icon}
                  </div>
                  <h3 className="font-bold text-xl text-gray-900 mb-2" style={{ color: wing.color }}>
                    {t(wing.en, wing.ta)}
                  </h3>
                  <div className="w-8 h-0.5 bg-[#F9A825] mb-3" />
                  <p className="text-gray-600 text-sm leading-relaxed">{t(wing.descEn, wing.descTa)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
