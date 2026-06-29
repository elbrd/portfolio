// Underrubriker
const SubTitle = ({ as: Component = "h4", text }) => {
  return (
    <Component
      className="
        text-sm
        font-light
        tracking-normal
        text-(--color-text-secondary)
        uppercase
      "
    >
      {text}
    </Component>
  );
};

export default SubTitle;
