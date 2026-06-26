const Button = ({ text, uppercase, position }) => {
  return (
    <button
      className={`
        text-sm 
        font-normal 
        tracking-wider 
        ${uppercase ? "uppercase" : ""}
        ${position ? position : ""}
        border-b border-(--color-border) 
        cursor-pointer hover:border-(--color-text-primary)     
      `}
    >
      {text}
    </button>
  );
};

export default Button;
