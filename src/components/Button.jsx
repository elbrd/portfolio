const Button = ({ text }) => {
  return (
    <button
      className="
      text-sm 
      font-normal 
      tracking-wider 
      uppercase 
      border-b border-(--color-border) 
      cursor-pointer hover:border-(--color-text-primary)
      "
    >
      {text}
    </button>
  );
};

export default Button;
