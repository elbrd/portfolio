// Titlar för enskilda innehållsposter
const ContentTitle = ({ as: Component = "span", text, weight }) => {
  return (
    <Component
      className={`
        text-base 
        text-(--color-text-primary)
        tracking-normal 
        leading-6
        ${weight ? weight : "font-light"}
      `}
    >
      {text}
    </Component>
  );
};

export default ContentTitle;
