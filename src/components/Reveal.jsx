import { motion } from 'framer-motion';

/** Aparición progresiva al entrar en pantalla. */
export default function Reveal({ children, delay = 0, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, delay }}
    >
      {children}
    </motion.div>
  );
}
