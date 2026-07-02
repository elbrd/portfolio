import { motion } from "motion/react";

const Button = ({ text, uppercase, position, onClick }) => {
  return (
    <motion.button
      className={`
        text-sm 
        font-normal 
        tracking-wider 
        ${uppercase ? "uppercase" : ""}
        ${position ? position : ""}
        border-b border-(--color-border) 
        cursor-pointer hover:border-(--color-text-primary)     
      `}
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.15 }}
    >
      {text}
    </motion.button>
  );
};

export default Button;
