import { motion } from "motion/react";

const HeroReveal = ({ children }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.6 }}
  >
    {children}
  </motion.div>
);

export default HeroReveal;
