// Sektioner inom ett innehållsblock
const SubLabel = ({ as: Component = "h3", text }) => {
  return (
    <Component
      className="
        text-sm
        font-normal
        tracking-wider
        uppercase
        text-(--color-text-primary)
      "
    >
      {text}
    </Component>
  );
};

export default SubLabel;
