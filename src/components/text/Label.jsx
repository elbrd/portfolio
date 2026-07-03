// Övergripande sektioner
const Label = ({ as: Component = "span", text, color }) => {
  return (
    <Component
      className={`
        text-sm
        font-normal
        tracking-wider
        uppercase
        text-(--color-text-tertiary)     
      `}
    >
      {text}
    </Component>
  );
};

export default Label;
