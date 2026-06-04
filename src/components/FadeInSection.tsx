import { motion } from 'framer-motion';
import type { PropsWithChildren } from 'react';

type FadeInSectionProps = PropsWithChildren<{
  className?: string;
}>;

export const FadeInSection = ({ className, children }: FadeInSectionProps) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
};
