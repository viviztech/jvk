'use client';

import { useLang } from '@/lib/LanguageContext';

const committees = [
  { icon: '📋', en: 'General Committee', ta: 'பொதுக் குழு', descEn: 'The apex decision-making body that sets policy direction and oversees all party activities.', descTa: 'கொள்கை திசையை நிர்ணயிக்கும் மற்றும் அனைத்து கட்சி நடவடிக்கைகளையும் மேற்பார்வையிடும் உச்ச முடிவெடுக்கும் அமைப்பு.' },
  { icon: '📣', en: 'Campaign Committee', ta: 'பிரச்சார குழு', descEn: 'Plans and executes public campaigns, rallies, and awareness drives across Tamil Nadu.', descTa: 'தமிழ்நாடு முழுவதும் பொது பிரச்சாரங்கள், பேரணிகள் மற்றும் விழிப்புணர்வு பிரச்சாரங்களை திட்டமிட்டு செயல்படுத்துகிறது.' },
  { icon: '📊', en: 'Policy Committee', ta: 'கொள்கை குழு', descEn: 'Researches and formulates the party\'s policy positions on governance, economy, and social issues.', descTa: 'ஆட்சி, பொருளாதாரம் மற்றும் சமூக பிரச்சினைகளில் கட்சியின் கொள்கை நிலைப்பாடுகளை ஆராய்ந்து வகுக்கிறது.' },
  { icon: '📱', en: 'Media & Communications Committee', ta: 'ஊடக மற்றும் தகவல் தொடர்பு குழு', descEn: 'Manages all media relations, social media presence, and official party communications.', descTa: 'அனைத்து ஊடக உறவுகள், சமூக ஊடக இருப்பு மற்றும் அதிகாரப்பூர்வ கட்சி தகவல்தொடர்புகளை நிர்வகிக்கிறது.' },
  { icon: '💼', en: 'Finance Committee', ta: 'நிதி குழு', descEn: 'Manages party finances transparently, ensuring ethical fundraising and proper utilisation of funds.', descTa: 'கட்சி நிதியை வெளிப்படையாக நிர்வகிக்கிறது, நெறிமுறை நிதி திரட்டல் மற்றும் நிதியின் சரியான பயன்பாட்டை உறுதிசெய்கிறது.' },
  { icon: '⚖️', en: 'Disciplinary Committee', ta: 'ஒழுங்கு குழு', descEn: 'Upholds party discipline and ethics, addressing grievances and enforcing the code of conduct.', descTa: 'கட்சி ஒழுக்கம் மற்றும் நெறிமுறைகளை நிலைநிறுத்துகிறது, குறைகளை தீர்க்கிறது மற்றும் நடத்தை விதிகளை செயல்படுத்துகிறது.' },
];

export default function CommitteesPage() {
  const { t } = useLang();

  return (
    <>
      <section className="bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white py-20">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-[#F9A825] font-semibold mb-2 text-sm uppercase tracking-widest">
            {t('How We Work', 'நாம் எப்படி செயல்படுகிறோம்')}
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            {t('Committees', 'குழுக்கள்')}
          </h1>
          <div className="w-16 h-1 bg-[#F9A825]" />
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 gap-6">
            {committees.map((c, i) => (
              <div
                key={i}
                className="card-hover flex gap-4 bg-white border border-gray-100 rounded-2xl p-6 shadow-sm"
              >
                <div className={`w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center text-2xl ${i % 2 === 0 ? 'bg-[#C62828]/10' : 'bg-[#2E7D32]/10'}`}>
                  {c.icon}
                </div>
                <div>
                  <h3 className={`font-bold text-lg mb-1 ${i % 2 === 0 ? 'text-[#C62828]' : 'text-[#2E7D32]'}`}>
                    {t(c.en, c.ta)}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{t(c.descEn, c.descTa)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
