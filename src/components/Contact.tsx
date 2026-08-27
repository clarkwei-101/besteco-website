import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import FadingVideo from './FadingVideo';
import { ArrowUpRight } from './Icons';
import { SITE } from '@/content';

const HERO_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260619_191346_9d19d66e-86a4-47f7-8dc6-712c1788c3b2.mp4';

const fadeUp = {
  initial: { filter: 'blur(10px)', opacity: 0, y: 20 },
  whileInView: { filter: 'blur(0px)', opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, ease: 'easeOut' as const },
};

interface InquiryType { value: string; label: string }

interface FormState {
  name: string;
  phone: string;
  email: string;
  type: string;
  message: string;
}

const Contact: React.FC = () => {
  const { t } = useTranslation();
  const types = t('contact.form.types', { returnObjects: true }) as InquiryType[];

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    type: types[0]?.value ?? 'product',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>(
    'idle'
  );

  const onChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const subject = encodeURIComponent(`[Inquiry · ${form.type}] ${form.name}`);
    const body = encodeURIComponent(
      `Name/Company: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nType: ${form.type}\n\n${form.message}`
    );
    try {
      window.location.href = `mailto:${SITE.contact.info.email}?subject=${subject}&body=${body}`;
      setStatus('success');
      setForm({ name: '', phone: '', email: '', type: types[0]?.value ?? 'product', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen overflow-hidden bg-black relative scroll-mt-20"
    >
      {/* Hero video background */}
      <FadingVideo
        src={HERO_VIDEO}
        className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0"
        style={{ width: '120%', height: '120%' }}
      />
      <div className="absolute inset-0 bg-black/65 z-0" />

      <div className="relative z-10 px-8 md:px-16 lg:px-20 pt-24 pb-16 flex flex-col min-h-screen">
        <div className="mb-12">
          <motion.div
            {...fadeUp}
            className="text-sm font-body text-white/80 mb-6"
          >
            {t('contact.label')}
          </motion.div>
          <motion.h2
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.15 }}
            className="font-heading italic text-5xl md:text-6xl lg:text-[5.5rem] leading-[0.9] tracking-[-3px] text-white max-w-3xl"
          >
            {t('contact.title')}
          </motion.h2>
          <motion.p
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.3 }}
            className="mt-6 text-sm md:text-base text-white/85 font-body font-light max-w-2xl leading-snug"
          >
            {t('contact.description')}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* Info */}
          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.4 }}
            className="liquid-glass rounded-[1.25rem] p-6 md:p-8 flex flex-col gap-5"
          >
            <div>
              <div className="text-xs text-white/70 font-body tracking-wide mb-1">
                {t('contact.info.labels.contact')}
              </div>
              <div className="text-lg text-white font-body font-medium">
                {t('contact.info.contactPerson')}
              </div>
            </div>

            <div className="h-px bg-white/10" />

            <div>
              <div className="text-xs text-white/70 font-body tracking-wide mb-1">
                {t('contact.info.labels.phone')}
              </div>
              <a
                href={`tel:${SITE.contact.info.phone}`}
                className="font-heading italic text-3xl md:text-4xl tracking-[-1px] leading-none text-white hover:text-white/80 transition-colors"
              >
                {SITE.contact.info.phone}
              </a>
            </div>

            <div className="h-px bg-white/10" />

            <div>
              <div className="text-xs text-white/70 font-body tracking-wide mb-1">
                {t('contact.info.labels.email')}
              </div>
              <a
                href={`mailto:${SITE.contact.info.email}`}
                className="text-base md:text-lg text-white font-body hover:text-white/80 transition-colors break-all"
              >
                {SITE.contact.info.email}
              </a>
            </div>

            <div className="h-px bg-white/10" />

            <div>
              <div className="text-xs text-white/70 font-body tracking-wide mb-1">
                {t('contact.info.labels.address')}
              </div>
              <div className="text-sm md:text-base text-white font-body font-light leading-relaxed">
                {t('contact.info.address')}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.55 }}
            onSubmit={onSubmit}
            className="liquid-glass rounded-[1.25rem] p-6 md:p-8 flex flex-col gap-4"
          >
            <div className="text-sm font-body text-white/80 mb-2">
              {t('contact.formTitle')}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-white/70 font-body tracking-wide block mb-1.5">
                  {t('contact.form.name')}
                </label>
                <input
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={onChange}
                  placeholder={t('contact.form.placeholder.name')}
                  className="w-full liquid-glass rounded-full px-4 py-2.5 text-sm font-body font-light text-white placeholder-white/40 outline-none focus:bg-white/10 transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-white/70 font-body tracking-wide block mb-1.5">
                  {t('contact.form.phone')}
                </label>
                <input
                  name="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={onChange}
                  placeholder={t('contact.form.placeholder.phone')}
                  className="w-full liquid-glass rounded-full px-4 py-2.5 text-sm font-body font-light text-white placeholder-white/40 outline-none focus:bg-white/10 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-white/70 font-body tracking-wide block mb-1.5">
                {t('contact.form.email')}
              </label>
              <input
                name="email"
                type="email"
                required
                value={form.email}
                onChange={onChange}
                placeholder={t('contact.form.placeholder.email')}
                className="w-full liquid-glass rounded-full px-4 py-2.5 text-sm font-body font-light text-white placeholder-white/40 outline-none focus:bg-white/10 transition-colors"
              />
            </div>

            <div>
              <label className="text-xs text-white/70 font-body tracking-wide block mb-1.5">
                {t('contact.form.type')}
              </label>
              <select
                name="type"
                value={form.type}
                onChange={onChange}
                className="w-full liquid-glass rounded-full px-4 py-2.5 text-sm font-body font-light text-white outline-none appearance-none"
                style={{ backgroundColor: 'rgba(20, 20, 20, 0.6)' }}
              >
                {types.map((tt) => (
                  <option
                    key={tt.value}
                    value={tt.value}
                    style={{ background: '#111', color: '#fff' }}
                  >
                    {tt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs text-white/70 font-body tracking-wide block mb-1.5">
                {t('contact.form.message')}
              </label>
              <textarea
                name="message"
                required
                rows={4}
                value={form.message}
                onChange={onChange}
                placeholder={t('contact.form.placeholder.message')}
                className="w-full liquid-glass rounded-2xl px-4 py-3 text-sm font-body font-light text-white placeholder-white/40 outline-none focus:bg-white/10 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="liquid-glass-strong rounded-full px-6 py-3 inline-flex items-center justify-center gap-2 text-white text-sm font-body font-medium hover:bg-white/10 transition-colors disabled:opacity-50"
            >
              {status === 'sending' ? t('contact.form.sending') : t('contact.form.submit')}
              <ArrowUpRight size={16} />
            </button>

            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="liquid-glass rounded-full px-4 py-2 text-center text-sm text-white font-body"
              >
                {t('contact.form.success')}
              </motion.div>
            )}
            {status === 'error' && (
              <div className="text-sm text-red-300 font-body text-center">
                {t('contact.form.error')}
              </div>
            )}
          </motion.form>
        </div>

        {/* Footer */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.7 }}
          className="mt-auto pt-12"
        >
          <div className="liquid-glass rounded-[1.25rem] p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="font-heading italic text-2xl md:text-3xl tracking-[-1px] text-white">
                {t('footer.company')}
              </div>
              <div className="text-xs text-white/70 font-body font-light mt-1">
                {t('footer.copyright')} · {t('footer.rights')}
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {SITE.nav.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    document
                      .getElementById(item.id)
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="liquid-glass rounded-full px-4 py-2 text-sm text-white/90 font-body hover:text-white hover:bg-white/10 transition-colors"
                >
                  {t(item.labelKey)}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;