// Underrubriker
const SubTitle = ({ as: Component = "h4", text }) => {
  return (
    <Component
      className="
        text-sm
        font-light
        tracking-wider
        text-(--color-text-primary)
        uppercase
      "
    >
      {text}
    </Component>
  );
};

export default SubTitle;
