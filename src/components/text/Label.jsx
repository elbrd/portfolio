// Övergripande sektioner
const Label = ({ as: Component = "span", text, color, uppercase }) => {
  return (
    <Component
      className={`
        text-base
        font-normal
        tracking-wider
        ${color ? `${color}` : ""}
        ${uppercase ? "uppercase" : ""}
      `}
    >
      {text}
    </Component>
  );
};

export default Label;
