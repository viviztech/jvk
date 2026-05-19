'use client';

import { useLang } from '@/lib/LanguageContext';
import Link from 'next/link';

const milestones = [
  { year: '2023', en: 'Foundation of the movement', ta: 'இயக்கத்தின் அடித்தளம்' },
  { year: '2024', en: 'District-level organisation established', ta: 'மாவட்ட அளவிலான அமைப்பு நிறுவப்பட்டது' },
  { year: '2025', en: 'Jananayaga Viduthalai Katchi officially registered', ta: 'ஜனநாயக விடுதலை கட்சி அதிகாரப்பூர்வமாக பதிவு செய்யப்பட்டது' },
];

export default function AboutPartyPage() {
  const { t } = useLang();

  return (
    <>
      {/* Page hero */}
      <section className="bg-gradient-to-br from-[#C62828] to-[#8E0000] text-white py-20">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-[#F9A825] font-semibold mb-2 text-sm uppercase tracking-widest">
            {t('Our Story', 'நம் கதை')}
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            {t('About the Party', 'கட்சி பற்றி')}
          </h1>
          <div className="w-16 h-1 bg-[#F9A825]" />
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900 mb-4 gold-underline">
              {t('Who We Are', 'நாம் யார்')}
            </h2>
            <p className="text-gray-600 leading-relaxed mt-6 mb-4">
              {t(
                'Jananayaga Viduthalai Katchi (JVK) is a political movement founded on the principles of democracy, social justice, and the liberation of the people of Tamil Nadu. We are committed to building a society where every citizen — regardless of caste, religion, gender, or economic status — enjoys equal rights and dignity.',
                'ஜனநாயக விடுதலை கட்சி (JVK) என்பது ஜனநாயகம், சமூக நீதி மற்றும் தமிழ்நாட்டு மக்களின் விடுதலை என்ற கொள்கைகளின் அடிப்படையில் தோற்றுவிக்கப்பட்ட ஒரு அரசியல் இயக்கமாகும்.'
              )}
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              {t(
                'Under the leadership of Arivazhagan, JVK emerged as the voice of the voiceless — a party that truly represents the aspirations of farmers, workers, women, and youth across Tamil Nadu.',
                'அறிவழகனின் தலைமையில், JVK குரலற்றோரின் குரலாக உருவெடுத்தது — தமிழ்நாடு முழுவதும் உள்ள விவசாயிகள், தொழிலாளர்கள், பெண்கள் மற்றும் இளைஞர்களின் ஆசைகளை உண்மையாக பிரதிநிதித்துவப்படுத்தும் ஒரு கட்சி.'
              )}
            </p>
            <p className="text-gray-600 leading-relaxed">
              {t(
                'Our guiding principle is simple: "Everyone should have access to everything" — equal opportunities in education, healthcare, governance, and economic life.',
                'நமது வழிகாட்டும் கொள்கை எளிமையானது: "அனைவருக்கும் அனைத்தும் கிடைக்க வேண்டும்" — கல்வி, சுகாதாரம், ஆட்சி மற்றும் பொருளாதார வாழ்வில் சம வாய்ப்புகள்.'
              )}
            </p>
          </div>

          {/* Right: Mission + Vision */}
          <div className="space-y-6">
            <div className="bg-[#FFF8F4] border-l-4 border-[#C62828] rounded-xl p-6">
              <h3 className="font-bold text-[#C62828] text-lg mb-2">{t('Our Mission', 'நமது நோக்கம்')}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {t(
                  'To transform Tamil Nadu through welfare-oriented, people-centred politics that eliminate corruption, caste discrimination, and injustice.',
                  'ஊழல், சாதி பாகுபாடு மற்றும் அநீதியை ஒழிக்கும் மக்கள் சார்ந்த அரசியல் மூலம் தமிழ்நாட்டை மாற்றுவது.'
                )}
              </p>
            </div>
            <div className="bg-[#F1F8F1] border-l-4 border-[#2E7D32] rounded-xl p-6">
              <h3 className="font-bold text-[#2E7D32] text-lg mb-2">{t('Our Vision', 'நமது தொலைநோக்கு')}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {t(
                  'A casteless, secular, progressive Tamil Nadu where every citizen lives with dignity, freedom, and opportunity.',
                  'சாதியற்ற, மதச்சார்பற்ற, முற்போக்கான தமிழ்நாடு, அங்கு ஒவ்வொரு குடிமகனும் கண்ணியத்துடன், சுதந்திரத்துடன் வாழ்கிறார்.'
                )}
              </p>
            </div>
            <div className="bg-[#FFFDE7] border-l-4 border-[#F9A825] rounded-xl p-6">
              <h3 className="font-bold text-[#C17900] text-lg mb-2">{t('Our Commitment', 'நமது உறுதிமொழி')}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {t(
                  'Politics without compromise — rooted in rationalism, secularism, and unwavering dedication to the people.',
                  'சமரசமற்ற அரசியல் — பகுத்தறிவு, மதச்சார்பின்மை மற்றும் மக்களுக்கான அசைக்கமுடியாத அர்ப்பணிப்பில் வேரூன்றியது.'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Journey / Timeline */}
      <section className="py-16 bg-[#F5F5F5]">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-center text-gray-900 mb-12 section-title-center">
            {t('Our Journey', 'நமது பயணம்')}
          </h2>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-[#C62828]/20" />
            {milestones.map((m, i) => (
              <div key={i} className="flex gap-6 mb-8 relative">
                <div className="w-12 h-12 rounded-full bg-[#C62828] text-white flex items-center justify-center font-bold text-xs flex-shrink-0 shadow-lg z-10">
                  {m.year}
                </div>
                <div className="bg-white rounded-xl p-5 shadow-sm flex-1 border border-gray-100">
                  <p className="font-semibold text-gray-800">{t(m.en, m.ta)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-[#2E7D32] text-white text-center">
        <h3 className="text-2xl font-extrabold mb-4">{t('Ready to Join?', 'சேர தயாரா?')}</h3>
        <Link
          href="/contact-us"
          className="inline-block px-8 py-3 bg-[#F9A825] text-gray-900 font-bold rounded-full hover:bg-[#FFD95A] transition-colors"
        >
          {t('Become a Member', 'உறுப்பினராகுங்கள்')}
        </Link>
      </section>
    </>
  );
}
