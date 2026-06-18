const Label = ({ as: Component = "span", text, uppercase }) => {
  return (
    <Component
      className={`text-sm text-(--color-text-secondary) font-normal tracking-wider ${uppercase ? "uppercase" : ""}`}
    >
      {text}
    </Component>
  );
};

export default Label;
