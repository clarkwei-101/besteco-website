import { motion } from 'framer-motion';

const CERTIFICATIONS = [
  { label: 'FSC', desc: 'Forest Stewardship Council', color: '#009B3A' },
  { label: 'BRCGS', desc: 'Global Standard', color: '#E63329' },
  { label: 'FDA', desc: 'US Food & Drug Admin', color: '#007FFF' },
  { label: 'ISO 9001', desc: 'Quality Management', color: '#005EB8' },
  { label: 'ISO 14001', desc: 'Environmental Mgmt', color: '#00A651' },
  { label: 'OK Compost', desc: 'TÜV Austria Certified', color: '#7AB800' },
  { label: 'BPI', desc: 'Compostable Certified', color: '#006B3F' },
  { label: 'LFGB', desc: 'German Food Safety', color: '#FFD700' },
];

const TrustBadges: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="flex flex-wrap items-center justify-center gap-3 mt-10 px-4"
    >
      {CERTIFICATIONS.map((cert, i) => (
        <motion.div
          key={cert.label}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.5 + i * 0.05 }}
          className="liquid-glass rounded-full px-4 py-2 flex items-center gap-2 group hover:bg-white/[0.07] transition-colors cursor-default"
          title={cert.desc}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: cert.color }}
          />
          <span className="text-xs font-body font-medium text-white/90">
            {cert.label}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default TrustBadges;
