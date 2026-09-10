import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  ArrowUpRight,
  YouTubeIcon,
  TikTokIcon,
  FacebookIcon,
  LinkedInIcon,
  ParentSiteIcon,
} from './Icons';
import { fadeUp } from '@/lib/motion';
import { useTranslationObject } from '@/hooks';
import { SITE } from '@/content';

interface InquiryType { value: string; label: string }

interface FormState {
  name: string;
  phone: string;
  email: string;
  type: string;
  message: string;
}

/**
 * Contact — editorial split with mono info card on left, form on right
 * - Top: section number + headline + subline
 * - Split: info card with hairline rows (left, 5 cols) + form (right, 7 cols)
 * - Sage accents throughout
 * - Real factory photo as background
 */
const Contact: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const pathMap: Record<string, string> = {
    about: '/about',
    capabilities: '/products',
    advantages: '/advantages',
    team: '/team',
    showcase: '/showcase',
    partners: '/partners',
    news: '/news',
    certificates: '/certificates',
    contact: '/contact',
  };
  const rawTypes = useTranslationObject<unknown>('contact.form.types') ?? [];
  const types = useMemo<InquiryType[]>(() => {
    if (Array.isArray(rawTypes)) return rawTypes as InquiryType[];
    if (rawTypes && typeof rawTypes === 'object') {
      return Object.entries(rawTypes as Record<string, string>).map(([value, label]) => ({
        value,
        label,
      }));
    }
    return [];
  }, [rawTypes]);

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    type: types[0]?.value ?? 'product',
    message: '',
  });
  // Honeypot field: real users will leave this empty, bots typically fill
  // every input they see. The component renders it as `tabIndex={-1}`,
  // `autoComplete="off"`, and visually hidden so screen readers skip it.
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>(
    'idle'
  );
  const [lastResult, setLastResult] = useState<{
    recipients: string[];
    previewUrl: string | null;
    transport: string;
  } | null>(null);

  const onChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // If the honeypot was filled, silently "succeed" without doing
    // anything — bots see a success page, real users never trip it.
    if (honeypot) {
      setStatus('success');
      return;
    }
    setStatus('sending');
    setLastResult(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          type: form.type,
          message: form.message,
        }),
      });
      const data = await res.json().catch(() => ({ ok: false }));
      if (res.ok && data.ok) {
        setStatus('success');
        setLastResult({
          recipients: data.recipients ?? [],
          previewUrl: data.previewUrl ?? null,
          transport: data.transport ?? 'smtp',
        });
        setForm({ name: '', phone: '', email: '', type: types[0]?.value ?? 'product', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error('[Contact form] submit failed', err);
      setStatus('error');
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen overflow-hidden scroll-mt-20"
      style={{ background: 'var(--paper)' }}
    >
      {/* Real bamboo forest photo as background — eco forest theme */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <img
          src={SITE.about.bambooForest}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-paper/90 via-paper/75 to-paper/90 pointer-events-none" />
      <div className="absolute inset-0 eco-veins opacity-50 pointer-events-none" style={{ filter: 'invert(1)' }} />

      <div className="relative z-10 px-6 md:px-10 lg:px-16 pt-24 md:pt-32 pb-16 md:pb-24">
        {/* Header */}
        <motion.div
          {...fadeUp}
          className="flex items-center gap-3 mb-8"
        >
          <span className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-600 flex items-center gap-2">
            <span className="eco-leaf-icon" />
            {t('contact.sectionLabel')}
          </span>
          <span className="h-px flex-1 max-w-[80px] bg-forest-800/20" />
          <span className="font-mono text-[10px] uppercase tracking-eyebrow text-forest-800/45">
            {t('contact.locales')}
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-12 items-end mb-12 md:mb-16">
          <motion.h2
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.15 }}
            className="lg:col-span-8 text-[clamp(2rem,5.5vw,5rem)] font-display text-forest-950 tracking-[-0.04em] leading-[0.92] headline-safe whitespace-pre-line max-w-[14ch]"
          >
            {t('contact.title')}
          </motion.h2>

          <motion.p
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.3 }}
            className="lg:col-span-4 lg:pl-6 lg:border-l lg:border-forest-800/15 text-sm md:text-base text-forest-900/80 font-body font-light leading-snug max-w-[44ch] self-end"
          >
            {t('contact.description')}
          </motion.p>
        </div>

        {/* Split: info (5 cols) + form (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-10">
          {/* Info — editorial card with hairline rows */}
          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.4 }}
            className="lg:col-span-5"
          >
            <div className="border-t border-forest-800/20">
              <div className="py-5 border-b border-forest-800/15">
                <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-600 mb-1 flex items-center gap-2">
                  <span className="eco-leaf-icon" />
                  {t('contact.info.labels.contact')}
                </div>
                <div className="text-xl md:text-2xl font-display text-forest-950 tracking-[-0.02em]">
                  {t('contact.info.contactPerson')}
                </div>
              </div>
              <div className="py-5 border-b border-forest-800/15">
                <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-600 mb-1">
                  {t('contact.info.labels.phone')}
                </div>
                <a
                  href={`tel:${SITE.contact.info.phone}`}
                  className="font-mono text-2xl md:text-3xl text-forest-950 tabular-nums tracking-[-0.02em] hover:text-sage-700 transition-colors"
                >
                  {SITE.contact.info.phone}
                </a>
              </div>
              <div className="py-5 border-b border-forest-800/15">
                <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-600 mb-1">
                  {t('contact.info.labels.email')}
                </div>
                <a
                  href={`mailto:${SITE.contact.info.email}`}
                  className="text-base md:text-lg text-forest-950 font-body hover:text-sage-700 transition-colors break-all"
                >
                  {SITE.contact.info.email}
                </a>
                {SITE.contact.info.secondEmail && (
                  <>
                    <br />
                    <a
                      href={`mailto:${SITE.contact.info.secondEmail}`}
                      className="text-base md:text-lg text-forest-950 font-body hover:text-sage-700 transition-colors break-all"
                    >
                      {SITE.contact.info.secondEmail}
                    </a>
                  </>
                )}
              </div>
              <div className="py-5 border-b border-forest-800/15">
                <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-600 mb-1">
                  {t('contact.info.labels.address')}
                </div>
                <div className="text-sm md:text-base text-forest-900/85 font-body font-light leading-snug max-w-[40ch]">
                  {t('contact.info.address')}
                </div>
              </div>
            </div>

            {/* Social media + parent site — icon row */}
            <motion.div
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.55 }}
              className="mt-8"
            >
              <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-600 mb-3 flex items-center gap-2">
                <span className="eco-leaf-icon" />
                {t('contact.followUs')}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://www.youtube.com/@besteco"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('social.youtube')}
                  className="w-10 h-10 rounded-full border border-forest-800/20 flex items-center justify-center text-forest-800 hover:bg-sage-500 hover:text-forest-950 hover:border-sage-500 transition-colors"
                >
                  <YouTubeIcon size={18} />
                </a>
                <a
                  href="https://www.tiktok.com/@bestecolena?_r=1&_t=ZP-93gWmcf5aBz"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('social.tiktok')}
                  className="w-10 h-10 rounded-full border border-forest-800/20 flex items-center justify-center text-forest-800 hover:bg-sage-500 hover:text-forest-950 hover:border-sage-500 transition-colors"
                >
                  <TikTokIcon size={18} />
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61583636902449"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('social.facebook')}
                  className="w-10 h-10 rounded-full border border-forest-800/20 flex items-center justify-center text-forest-800 hover:bg-sage-500 hover:text-forest-950 hover:border-sage-500 transition-colors"
                >
                  <FacebookIcon size={18} />
                </a>
                <a
                  href="https://www.linkedin.com/notifications/?filter=all"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('social.linkedin')}
                  className="w-10 h-10 rounded-full border border-forest-800/20 flex items-center justify-center text-forest-800 hover:bg-sage-500 hover:text-forest-950 hover:border-sage-500 transition-colors"
                >
                  <LinkedInIcon size={18} />
                </a>
                <a
                  href="http://www.bestinc.com.hk"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('social.parent')}
                  className="w-10 h-10 rounded-full border border-forest-800/20 flex items-center justify-center text-forest-800 hover:bg-sage-500 hover:text-forest-950 hover:border-sage-500 transition-colors"
                >
                  <ParentSiteIcon size={18} />
                </a>
              </div>
            </motion.div>

            {/* Closing editorial line */}
            <p className="mt-8 text-lg md:text-xl font-display text-forest-950 tracking-[-0.025em] leading-snug max-w-[36ch]">
              {t('contact.replyWindow')}
            </p>
          </motion.div>

          {/* Form */}
          <motion.form
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.55 }}
            onSubmit={onSubmit}
            className="lg:col-span-7 lg:pl-8 lg:border-l lg:border-forest-800/15"
          >
            <div className="font-mono text-[10px] uppercase tracking-eyebrow text-sage-600 mb-6 flex items-center gap-2">
              <span className="eco-leaf-icon" />
              {t('contact.formTitle')}
            </div>

            <div className="space-y-5">
              <div>
                <label className="font-mono text-[10px] uppercase tracking-eyebrow text-forest-800/55 block mb-2">
                  {t('contact.form.name')}
                </label>
                <input
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={onChange}
                  placeholder={t('contact.form.placeholder.name')}
                  className="w-full bg-transparent border-b border-forest-800/25 focus:border-sage-600 py-2.5 text-base text-forest-950 font-body font-light placeholder-forest-800/35 outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-eyebrow text-forest-800/55 block mb-2">
                    {t('contact.form.phone')}
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={onChange}
                    placeholder={t('contact.form.placeholder.phone')}
                    className="w-full bg-transparent border-b border-forest-800/25 focus:border-sage-600 py-2.5 text-base text-forest-950 font-body font-light placeholder-forest-800/35 outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-eyebrow text-forest-800/55 block mb-2">
                    {t('contact.form.email')}
                  </label>
                  <input
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={onChange}
                    placeholder={t('contact.form.placeholder.email')}
                    className="w-full bg-transparent border-b border-forest-800/25 focus:border-sage-600 py-2.5 text-base text-forest-950 font-body font-light placeholder-forest-800/35 outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="font-mono text-[10px] uppercase tracking-eyebrow text-forest-800/55 block mb-2">
                  {t('contact.form.type')}
                </label>
                <select
                  name="type"
                  value={form.type}
                  onChange={onChange}
                  className="w-full bg-transparent border-b border-forest-800/25 focus:border-sage-600 py-2.5 text-base text-forest-950 font-body font-light outline-none transition-colors appearance-none cursor-pointer"
                >
                  {types.map((tt) => (
                    <option key={tt.value} value={tt.value}>
                      {tt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-mono text-[10px] uppercase tracking-eyebrow text-forest-800/55 block mb-2">
                  {t('contact.form.message')}
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={onChange}
                  placeholder={t('contact.form.placeholder.message')}
                  className="w-full bg-transparent border-b border-forest-800/25 focus:border-sage-600 py-2.5 text-base text-forest-950 font-body font-light placeholder-forest-800/35 outline-none transition-colors resize-none"
                />
              </div>

              {/* Honeypot — hidden from real users, fills in to trap bots. */}
              <div className="absolute opacity-0 pointer-events-none -left-[10000px]" aria-hidden="true">
                <label htmlFor="website">Website (leave empty)</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2 rounded-full bg-sage-500 text-forest-950 px-7 py-3 font-body font-semibold hover:bg-sage-400 active:scale-[0.98] transition-all disabled:opacity-50"
                >
                  {status === 'sending' ? t('contact.form.sending') : t('contact.form.submit')}
                  <ArrowUpRight size={16} />
                </button>
                {status === 'success' && (
                  <div role="status" aria-live="polite" className="w-full">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="font-mono text-xs uppercase tracking-eyebrow text-sage-700 inline-flex items-center gap-2"
                    >
                      <span className="w-5 h-5 rounded-full bg-sage-600 text-white text-[10px] inline-flex items-center justify-center">✓</span>
                      {t('contact.form.success')}
                    </motion.div>
                    {lastResult && (
                      <div className="mt-3 text-xs font-body text-forest-900/70 space-y-2">
                        <div>
                          <span className="font-mono uppercase tracking-eyebrow text-sage-600 mr-2">
                            {t('contact.form.sentTo', { defaultValue: 'Sent to' })}
                          </span>
                          {lastResult.recipients.map((r, i) => (
                            <span key={r} className="mr-2">
                              <a href={`mailto:${r}`} className="underline underline-offset-2 hover:text-sage-700">{r}</a>
                              {i < lastResult.recipients.length - 1 ? ',' : ''}
                            </span>
                          ))}
                        </div>
                        {lastResult.previewUrl && (
                          <div>
                            <span className="font-mono uppercase tracking-eyebrow text-sage-600 mr-2">
                              {t('contact.form.preview', { defaultValue: 'Preview' })}
                            </span>
                            <a
                              href={lastResult.previewUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-forest-950 underline underline-offset-2 hover:text-sage-700 break-all"
                            >
                              {lastResult.previewUrl}
                            </a>
                          </div>
                        )}
                        {lastResult.transport === 'ethereal' && (
                          <div className="text-forest-900/55 italic">
                            {t('contact.form.previewNote', {
                              defaultValue:
                                'Live preview (no SMTP configured yet). To deliver to real inboxes, set SMTP_HOST / SMTP_USER / SMTP_PASS env vars on Vercel.',
                            })}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
                {status === 'error' && (
                  <span role="alert" className="text-sm text-red-700 font-body inline-flex items-center gap-3 flex-wrap">
                    {t('contact.form.error')}
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="text-xs underline underline-offset-2 hover:text-red-800"
                    >
                      {t('contact.form.retry', { defaultValue: 'Try again' })}
                    </button>
                  </span>
                )}
              </div>
            </div>
          </motion.form>
        </div>

        {/* Footer */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.7 }}
          className="mt-16 md:mt-24 pt-8 border-t border-forest-800/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-eyebrow text-forest-800/55"
        >
          <span className="flex items-center gap-2">
            <span className="eco-leaf-icon text-sage-600" />
            © {new Date().getFullYear()} {t('footer.company')} · {t('footer.rights')}
          </span>
          <span className="flex items-center gap-3 flex-wrap">
            {SITE.nav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(pathMap[item.id] ?? `/${item.id}`)}
                className="text-forest-800/65 hover:text-sage-700 transition-colors"
              >
                {t(item.labelKey)}
              </button>
            ))}
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;