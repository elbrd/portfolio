// Underrubriker
const SubTitle = ({ as: Component = "h4", text }) => {
  return (
    <Component
      className="
        text-xs
        font-medium
        tracking-normal
        text-(--color-text-primary)
      "
    >
      {text}
    </Component>
  );
};

export default SubTitle;
