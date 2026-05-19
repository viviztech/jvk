'use client';

import { useLang } from '@/lib/LanguageContext';

const leaders = [
  {
    nameEn: 'Arivazhagan',
    nameTa: 'அறிவழகன்',
    roleEn: 'Party President',
    roleTa: 'கட்சி தலைவர்',
    bioEn: 'Arivazhagan is the founding president of Jananayaga Viduthalai Katchi. A lifelong advocate for social justice, democracy, and Tamil rights, he founded the party to transform the aspirations of the people of Tamil Nadu into political reality.',
    bioTa: 'அறிவழகன் ஜனநாயக விடுதலை கட்சியின் நிறுவனர் தலைவராவார். சமூக நீதி, ஜனநாயகம் மற்றும் தமிழர் உரிமைகளுக்காக வாழ்நாள் முழுவதும் வாதாடியவர், தமிழ்நாட்டு மக்களின் ஆசைகளை அரசியல் நிதர்சனமாக மாற்றுவதற்காக கட்சியை தொடங்கினார்.',
    initials: 'A',
    bg: '#C62828',
  },
  {
    nameEn: 'General Secretary',
    nameTa: 'பொதுச்செயலாளர்',
    roleEn: 'General Secretary',
    roleTa: 'பொதுச்செயலாளர்',
    bioEn: 'The General Secretary oversees the day-to-day administration of the party, coordinating between district units, wings, and the central leadership.',
    bioTa: 'பொதுச்செயலாளர் கட்சியின் அன்றாட நிர்வாகத்தை மேற்பார்வையிடுகிறார், மாவட்ட அலகுகள், அணிகள் மற்றும் மத்திய தலைமைக்கு இடையே ஒருங்கிணைக்கிறார்.',
    initials: 'GS',
    bg: '#2E7D32',
  },
  {
    nameEn: 'Treasurer',
    nameTa: 'பொருளாளர்',
    roleEn: 'Treasurer',
    roleTa: 'பொருளாளர்',
    bioEn: 'The Treasurer manages the financial affairs of the party with full transparency, ensuring all funds are used exclusively for the party\'s welfare activities.',
    bioTa: 'பொருளாளர் கட்சியின் நிதி விவகாரங்களை முழு வெளிப்படையுடன் நிர்வகிக்கிறார், அனைத்து நிதிகளும் கட்சியின் நல செயல்பாடுகளுக்கு மட்டுமே பயன்படுத்தப்படுவதை உறுதிசெய்கிறார்.',
    initials: 'T',
    bg: '#C62828',
  },
  {
    nameEn: 'Joint Secretary',
    nameTa: 'இணைச் செயலாளர்',
    roleEn: 'Joint Secretary',
    roleTa: 'இணைச் செயலாளர்',
    bioEn: 'The Joint Secretary assists the General Secretary in administrative duties and leads outreach programmes across the state.',
    bioTa: 'இணைச் செயலாளர் நிர்வாக கடமைகளில் பொதுச்செயலாளருக்கு உதவுகிறார் மற்றும் மாநிலம் முழுவதும் விழிப்புணர்வு திட்டங்களை வழிநடத்துகிறார்.',
    initials: 'JS',
    bg: '#2E7D32',
  },
];

export default function LeadershipPage() {
  const { t } = useLang();

  return (
    <>
      <section className="bg-gradient-to-br from-[#C62828] to-[#8E0000] text-white py-20">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-[#F9A825] font-semibold mb-2 text-sm uppercase tracking-widest">
            {t('Who Leads Us', 'நம்மை வழிநடத்துவோர்')}
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            {t('Leadership', 'தலைமைத்துவம்')}
          </h1>
          <div className="w-16 h-1 bg-[#F9A825]" />
        </div>
      </section>

      {/* President spotlight */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-gradient-to-r from-[#FFF8F4] to-[#FFF] border border-[#C62828]/10 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center shadow-sm mb-16">
            <div className="w-36 h-36 md:w-48 md:h-48 rounded-full bg-[#C62828] flex-shrink-0 flex items-center justify-center shadow-xl border-4 border-[#F9A825]">
              <span className="text-white text-5xl font-extrabold">✊</span>
            </div>
            <div className="flex-1">
              <span className="text-[#C62828] text-sm font-bold uppercase tracking-widest">{t('Party President', 'கட்சி தலைவர்')}</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-1 mb-4">{t('Arivazhagan', 'அறிவழகன்')}</h2>
              <div className="w-12 h-1 bg-[#F9A825] mb-4" />
              <p className="text-gray-600 leading-relaxed mb-4">
                {t(
                  'Arivazhagan is the founding president of Jananayaga Viduthalai Katchi. A lifelong advocate for social justice, democracy, and Tamil rights, he founded the party to transform the aspirations of the people of Tamil Nadu into political reality.',
                  'அறிவழகன் ஜனநாயக விடுதலை கட்சியின் நிறுவனர் தலைவராவார். சமூக நீதி, ஜனநாயகம் மற்றும் தமிழர் உரிமைகளுக்காக வாழ்நாள் முழுவதும் வாதாடியவர்.'
                )}
              </p>
              <blockquote className="border-l-4 border-[#F9A825] pl-4 italic text-gray-500">
                {t(
                  '"Our struggle is for the rights and dignity of every citizen of Tamil Nadu."',
                  '"தமிழ்நாட்டின் ஒவ்வொரு குடிமகனின் உரிமைக்காகவும் மரியாதைக்காகவும் நம் போராட்டம்."'
                )}
              </blockquote>
            </div>
          </div>

          {/* Other leaders grid */}
          <h2 className="text-2xl font-extrabold text-gray-900 mb-8 text-center section-title-center">
            {t('Central Committee', 'மத்தியக் குழு')}
          </h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {leaders.slice(1).map((leader, i) => (
              <div key={i} className="card-hover bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col items-center text-center">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center text-white font-extrabold text-xl mb-4 shadow-md"
                  style={{ background: leader.bg }}
                >
                  {leader.initials}
                </div>
                <h3 className="font-bold text-gray-900 text-lg">{t(leader.nameEn, leader.nameTa)}</h3>
                <p className="text-sm font-semibold mb-3" style={{ color: leader.bg }}>{t(leader.roleEn, leader.roleTa)}</p>
                <div className="w-8 h-0.5 bg-[#F9A825] mb-3" />
                <p className="text-gray-500 text-sm leading-relaxed">{t(leader.bioEn, leader.bioTa)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
