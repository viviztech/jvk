'use client';

import { useLang } from '@/lib/LanguageContext';

const resolutions = [
  {
    id: 'RES-001',
    date: '2025-03-15',
    en: 'Resolution on State Autonomy',
    ta: 'மாநில சுயாட்சி குறித்த தீர்மானம்',
    summaryEn: 'JVK reaffirms its commitment to reclaiming all constitutionally guaranteed powers of Tamil Nadu from the central government, including rights over finance, education, and natural resources.',
    summaryTa: 'நிதி, கல்வி மற்றும் இயற்கை வளங்கள் உள்ளிட்ட அரசியலமைப்பு உத்தரவாத அதிகாரங்களை மத்திய அரசிடமிருந்து மீட்பதற்கான JVK-ன் உறுதிப்பாட்டை மறுதொடக்கம் செய்கிறது.',
    tag: 'State Rights',
    tagTa: 'மாநில உரிமைகள்',
    color: '#C62828',
  },
  {
    id: 'RES-002',
    date: '2025-04-01',
    en: 'Resolution on Education Reforms',
    ta: 'கல்வி சீர்திருத்தம் குறித்த தீர்மானம்',
    summaryEn: 'JVK resolves to push for universal free education up to the age of 18, increased government school budgets, and Tamil-medium priority in government employment.',
    summaryTa: '18 வயது வரை உலகளாவிய இலவசக் கல்வி, அரசு பள்ளி பட்ஜெட் அதிகரிப்பு மற்றும் அரசு வேலைவாய்ப்பில் தமிழ் வழிக்கு முன்னுரிமை ஆகியவற்றை நிறுத்துவதற்கு JVK முடிவு செய்கிறது.',
    tag: 'Education',
    tagTa: 'கல்வி',
    color: '#2E7D32',
  },
  {
    id: 'RES-003',
    date: '2025-04-20',
    en: 'Resolution on Farmers\' Welfare',
    ta: 'விவசாயிகள் நலன் குறித்த தீர்மானம்',
    summaryEn: 'JVK demands a comprehensive debt waiver for all marginal farmers and guaranteed minimum support prices tied to actual production costs.',
    summaryTa: 'அனைத்து விளிம்பு நிலை விவசாயிகளுக்கும் விரிவான கடன் தள்ளுபடி மற்றும் உண்மையான உற்பத்தி செலவுகளுடன் இணைக்கப்பட்ட உத்தரவாத குறைந்தபட்ச ஆதரவு விலைகளை JVK கோருகிறது.',
    tag: 'Agriculture',
    tagTa: 'விவசாயம்',
    color: '#C62828',
  },
  {
    id: 'RES-004',
    date: '2025-05-10',
    en: 'Resolution Against Hindi Imposition',
    ta: 'இந்தி திணிப்புக்கு எதிரான தீர்மானம்',
    summaryEn: 'JVK strongly opposes any attempt to impose Hindi as a compulsory language in Tamil Nadu and reaffirms Tamil as the sole official language of the state.',
    summaryTa: 'தமிழ்நாட்டில் இந்தியை கட்டாய மொழியாக திணிக்கும் எந்த முயற்சியையும் JVK கடுமையாக எதிர்க்கிறது மற்றும் தமிழை மாநிலத்தின் ஒரே அதிகாரப்பூர்வ மொழியாக மறுதொடக்கம் செய்கிறது.',
    tag: 'Language',
    tagTa: 'மொழி',
    color: '#2E7D32',
  },
];

export default function ResolutionsPage() {
  const { t } = useLang();

  return (
    <>
      <section className="bg-gradient-to-br from-[#C62828] to-[#8E0000] text-white py-20">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-[#F9A825] font-semibold mb-2 text-sm uppercase tracking-widest">
            {t('Our Stands', 'நமது நிலைப்பாடுகள்')}
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            {t('Resolutions', 'தீர்மானங்கள்')}
          </h1>
          <div className="w-16 h-1 bg-[#F9A825]" />
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          {resolutions.map((r) => (
            <div key={r.id} className="card-hover bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-gray-400">{r.id}</span>
                  <span
                    className="text-xs font-semibold px-2 py-0.5 rounded-full text-white"
                    style={{ background: r.color }}
                  >
                    {t(r.tag, r.tagTa)}
                  </span>
                </div>
                <span className="text-xs text-gray-400">{new Date(r.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">{t(r.en, r.ta)}</h3>
              <div className="w-8 h-0.5 bg-[#F9A825] mb-3" />
              <p className="text-gray-600 text-sm leading-relaxed">{t(r.summaryEn, r.summaryTa)}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
