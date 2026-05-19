'use client';

import { useLang } from '@/lib/LanguageContext';

const events = [
  {
    date: '2025-06-05',
    monthEn: 'Jun',
    monthTa: 'ஜூன்',
    day: '05',
    en: 'Chennai District Convention',
    ta: 'சென்னை மாவட்ட மாநாடு',
    locationEn: 'YMCA Grounds, Nandanam, Chennai',
    locationTa: 'YMCA மைதானம், நந்தனம், சென்னை',
    timeEn: '9:00 AM – 5:00 PM',
    timeTa: 'காலை 9:00 – மாலை 5:00',
    descEn: 'Annual district convention to discuss party strategy, elect district office bearers, and welcome new members.',
    descTa: 'கட்சி உத்தியை விவாதிக்கவும், மாவட்ட பதவி வகிப்பாளர்களை தேர்ந்தெடுக்கவும் மற்றும் புதிய உறுப்பினர்களை வரவேற்கவும் வருடாந்திர மாவட்ட மாநாடு.',
    color: '#C62828',
    upcoming: true,
  },
  {
    date: '2025-06-15',
    monthEn: 'Jun',
    monthTa: 'ஜூன்',
    day: '15',
    en: 'Madurai Public Meeting',
    ta: 'மதுரை பொதுக் கூட்டம்',
    locationEn: 'Arapalayam Bus Stand Grounds, Madurai',
    locationTa: 'அரபாளையம் பேருந்து நிலைய மைதானம், மதுரை',
    timeEn: '4:00 PM – 8:00 PM',
    timeTa: 'மாலை 4:00 – இரவு 8:00',
    descEn: 'Large public meeting addressed by Party President Arivazhagan on farmers\' rights and state autonomy.',
    descTa: 'விவசாயிகளின் உரிமைகள் மற்றும் மாநில சுயாட்சி குறித்து கட்சி தலைவர் அறிவழகன் உரையாற்றும் பெரிய பொதுக் கூட்டம்.',
    color: '#2E7D32',
    upcoming: true,
  },
  {
    date: '2025-07-04',
    monthEn: 'Jul',
    monthTa: 'ஜூலை',
    day: '04',
    en: 'Youth Wing State Conference',
    ta: 'இளைஞர் அணி மாநில மாநாடு',
    locationEn: 'Government Arts College, Salem',
    locationTa: 'அரசு கலை கல்லூரி, சேலம்',
    timeEn: '10:00 AM – 4:00 PM',
    timeTa: 'காலை 10:00 – மாலை 4:00',
    descEn: 'State-level conference for JVK Youth Wing members to discuss youth employment, education, and political participation.',
    descTa: 'இளைஞர் வேலைவாய்ப்பு, கல்வி மற்றும் அரசியல் பங்கேற்பை விவாதிக்க JVK இளைஞர் அணி உறுப்பினர்களுக்கான மாநில அளவிலான மாநாடு.',
    color: '#C62828',
    upcoming: true,
  },
  {
    date: '2025-04-14',
    monthEn: 'Apr',
    monthTa: 'ஏப்ரல்',
    day: '14',
    en: 'Ambedkar Jayanthi Celebration',
    ta: 'அம்பேத்கர் ஜெயந்தி கொண்டாட்டம்',
    locationEn: 'Party Headquarters, Chennai',
    locationTa: 'கட்சி தலைமையகம், சென்னை',
    timeEn: '10:00 AM – 12:00 PM',
    timeTa: 'காலை 10:00 – 12:00',
    descEn: 'Celebration of Dr. Ambedkar\'s birth anniversary with a special lecture on the Constitution and social justice.',
    descTa: 'அரசியலமைப்பு மற்றும் சமூக நீதி குறித்த சிறப்பு உரையுடன் டாக்டர் அம்பேத்கரின் பிறந்தநாள் கொண்டாட்டம்.',
    color: '#2E7D32',
    upcoming: false,
  },
];

export default function EventsPage() {
  const { t } = useLang();
  const upcoming = events.filter((e) => e.upcoming);
  const past = events.filter((e) => !e.upcoming);

  return (
    <>
      <section className="bg-gradient-to-br from-[#C62828] to-[#2E7D32] text-white py-20">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-[#F9A825] font-semibold mb-2 text-sm uppercase tracking-widest">
            {t('Join Us', 'எங்களுடன் சேருங்கள்')}
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            {t('Events', 'நிகழ்ச்சிகள்')}
          </h1>
          <div className="w-16 h-1 bg-[#F9A825]" />
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-8">{t('Upcoming Events', 'வரவிருக்கும் நிகழ்ச்சிகள்')}</h2>
          <div className="space-y-5 mb-14">
            {upcoming.map((ev, i) => (
              <div key={i} className="card-hover bg-white border border-gray-100 rounded-2xl p-5 shadow-sm flex gap-5">
                <div
                  className="w-16 h-16 flex-shrink-0 rounded-xl flex flex-col items-center justify-center text-white"
                  style={{ background: ev.color }}
                >
                  <span className="text-xs font-semibold uppercase">{t(ev.monthEn, ev.monthTa)}</span>
                  <span className="text-2xl font-extrabold leading-none">{ev.day}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-gray-900 mb-1">{t(ev.en, ev.ta)}</h3>
                  <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-2">
                    <span>📍 {t(ev.locationEn, ev.locationTa)}</span>
                    <span>🕐 {t(ev.timeEn, ev.timeTa)}</span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{t(ev.descEn, ev.descTa)}</p>
                </div>
              </div>
            ))}
          </div>

          {past.length > 0 && (
            <>
              <h2 className="text-2xl font-extrabold text-gray-900 mb-8">{t('Past Events', 'கடந்த நிகழ்ச்சிகள்')}</h2>
              <div className="space-y-5 opacity-70">
                {past.map((ev, i) => (
                  <div key={i} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm flex gap-5">
                    <div className="w-16 h-16 flex-shrink-0 rounded-xl flex flex-col items-center justify-center text-white bg-gray-400">
                      <span className="text-xs font-semibold uppercase">{t(ev.monthEn, ev.monthTa)}</span>
                      <span className="text-2xl font-extrabold leading-none">{ev.day}</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-gray-700 mb-1">{t(ev.en, ev.ta)}</h3>
                      <div className="flex flex-wrap gap-3 text-xs text-gray-400 mb-2">
                        <span>📍 {t(ev.locationEn, ev.locationTa)}</span>
                      </div>
                      <p className="text-gray-500 text-sm leading-relaxed">{t(ev.descEn, ev.descTa)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
