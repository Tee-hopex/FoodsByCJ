import { motion } from 'framer-motion';

interface Props {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
}

export default function PageHeader({ eyebrow, title, subtitle, image }: Props) {
  return (
    <section className="relative h-[46vh] min-h-[360px] flex items-end overflow-hidden">
      <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="relative container-custom pb-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block font-body text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-gold mb-3">
            {eyebrow}
          </span>
          <h1 className="font-heading text-4xl md:text-5xl text-cream mb-3 text-balance">{title}</h1>
          {subtitle && <p className="text-cream/75 max-w-xl">{subtitle}</p>}
        </motion.div>
      </div>
    </section>
  );
}
