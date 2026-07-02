import { motion } from "motion/react";

const HoverImage = ({ children }) => (
  <motion.div whileHover={{ opacity: 0.9 }} transition={{ duration: 0.2 }}>
    {children}
  </motion.div>
);

export default HoverImage;
