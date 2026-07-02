import { motion } from "motion/react";

const OverlayReveal = ({ children, onClick }) => (
  <motion.div
    className="relative flex max-h-full max-w-7xl flex-col gap-4"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.2 }}
    onClick={onClick}
  >
    {children}
  </motion.div>
);

export default OverlayReveal;
