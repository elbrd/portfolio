import { motion } from "motion/react";

const SectionReveal = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.4 }}
  >
    {children}
  </motion.div>
);

export default SectionReveal;
