// Sektioner inom ett innehållsblock
const SubLabel = ({ as: Component = "h3", text }) => {
  return (
    <Component
      className="
        text-xs
        font-normal
        tracking-wider
        uppercase
        text-(--color-text-secondary)
      "
    >
      {text}
    </Component>
  );
};

export default SubLabel;
