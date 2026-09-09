import { motion } from 'framer-motion';

const CERTIFICATIONS = [
  { label: 'FSC', desc: 'Forest Stewardship Council' },
  { label: 'BRCGS', desc: 'Global Standard' },
  { label: 'FDA', desc: 'US Food & Drug Admin' },
  { label: 'ISO 9001', desc: 'Quality Management' },
  { label: 'ISO 14001', desc: 'Environmental Mgmt' },
  { label: 'OK Compost', desc: 'TÜV Austria Certified' },
  { label: 'BPI', desc: 'Compostable Certified' },
  { label: 'LFGB', desc: 'German Food Safety' },
];

const TrustBadges: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 px-4"
    >
      {CERTIFICATIONS.map((cert, i) => (
        <motion.div
          key={cert.label}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.5 + i * 0.05 }}
          className="liquid-glass rounded-full px-4 py-2 text-center group cursor-default"
          title={cert.desc}
        >
          <span className="font-body text-xs font-medium text-white/90 tracking-wide">
            {cert.label}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default TrustBadges;
