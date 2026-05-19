'use client';

import { useState } from 'react';
import { useLang } from '@/lib/LanguageContext';

export default function ContactPage() {
  const { t } = useLang();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="bg-gradient-to-br from-[#C62828] to-[#8E0000] text-white py-20">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-[#F9A825] font-semibold mb-2 text-sm uppercase tracking-widest">
            {t('Get in Touch', 'தொடர்பு கொள்ளுங்கள்')}
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            {t('Contact Us', 'தொடர்புக்கு')}
          </h1>
          <div className="w-16 h-1 bg-[#F9A825]" />
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-12">
          {/* Info */}
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900 mb-6 gold-underline">
              {t('Party Headquarters', 'கட்சி தலைமையகம்')}
            </h2>
            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#C62828]/10 flex items-center justify-center flex-shrink-0 text-lg">
                  📍
                </div>
                <div>
                  <p className="font-semibold text-gray-800 mb-1">{t('Address', 'முகவரி')}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {t(
                      'Jananayaga Viduthalai Katchi Headquarters\nChennai, Tamil Nadu',
                      'ஜனநாயக விடுதலை கட்சி தலைமையகம்\nசென்னை, தமிழ்நாடு'
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#2E7D32]/10 flex items-center justify-center flex-shrink-0 text-lg">
                  ✉️
                </div>
                <div>
                  <p className="font-semibold text-gray-800 mb-1">{t('Email', 'மின்னஞ்சல்')}</p>
                  <a href="mailto:info@jvkparty.org" className="text-[#C62828] text-sm hover:underline">
                    info@jvkparty.org
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#C62828]/10 flex items-center justify-center flex-shrink-0 text-lg">
                  📞
                </div>
                <div>
                  <p className="font-semibold text-gray-800 mb-1">{t('Phone', 'தொலைபேசி')}</p>
                  <p className="text-gray-600 text-sm">+91 (Chennai office)</p>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="mt-8">
              <h3 className="font-semibold text-gray-800 mb-4">{t('Follow Us', 'எங்களை பின்தொடருங்கள்')}</h3>
              <div className="flex gap-3">
                {[
                  { label: 'X (Twitter)', icon: '𝕏' },
                  { label: 'Facebook', icon: 'f' },
                  { label: 'Instagram', icon: '📷' },
                  { label: 'YouTube', icon: '▶' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    className="w-10 h-10 rounded-full bg-gray-100 hover:bg-[#C62828] hover:text-white text-gray-700 flex items-center justify-center font-bold text-sm transition-colors"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Join CTA */}
            <div className="mt-8 bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] rounded-2xl p-6 text-white">
              <h3 className="font-bold text-lg mb-2">{t('Want to Join JVK?', 'JVK-ல் சேர விரும்புகிறீர்களா?')}</h3>
              <p className="text-white/80 text-sm mb-3">
                {t(
                  'Become a member and be part of the movement for a just Tamil Nadu.',
                  'உறுப்பினராகி நீதியான தமிழ்நாட்டிற்கான இயக்கத்தின் ஒரு பகுதியாகுங்கள்.'
                )}
              </p>
              <div className="text-[#F9A825] font-bold text-sm">
                📧 membership@jvkparty.org
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            {submitted ? (
              <div className="bg-[#F1F8F1] border border-[#2E7D32]/30 rounded-2xl p-8 text-center">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="font-extrabold text-2xl text-[#2E7D32] mb-2">
                  {t('Message Sent!', 'செய்தி அனுப்பப்பட்டது!')}
                </h3>
                <p className="text-gray-600 text-sm">
                  {t(
                    'Thank you for reaching out. We will get back to you shortly.',
                    'தொடர்பு கொண்டதற்கு நன்றி. நாங்கள் விரைவில் உங்களை தொடர்பு கொள்வோம்.'
                  )}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-[#C62828] text-sm font-semibold hover:underline"
                >
                  {t('Send another message', 'மற்றொரு செய்தி அனுப்பு')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm space-y-4">
                <h2 className="text-xl font-extrabold text-gray-900 mb-2">{t('Send a Message', 'செய்தி அனுப்புங்கள்')}</h2>
                <div className="w-8 h-0.5 bg-[#F9A825] mb-4" />

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">{t('Full Name', 'முழு பெயர்')} *</label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#C62828]"
                    placeholder={t('Your name', 'உங்கள் பெயர்')}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">{t('Email', 'மின்னஞ்சல்')} *</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#C62828]"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">{t('Phone', 'தொலைபேசி')}</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#C62828]"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">{t('Subject', 'தலைப்பு')} *</label>
                  <input
                    required
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#C62828]"
                    placeholder={t('Subject of your message', 'உங்கள் செய்தியின் தலைப்பு')}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">{t('Message', 'செய்தி')} *</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#C62828] resize-none"
                    placeholder={t('Your message...', 'உங்கள் செய்தி...')}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#C62828] text-white font-bold rounded-xl hover:bg-[#8E0000] transition-colors shadow-md"
                >
                  {t('Send Message', 'செய்தி அனுப்பு')}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
