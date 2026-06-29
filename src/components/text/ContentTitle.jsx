// Titlar för enskilda innehållsposter
const ContentTitle = ({ text }) => {
  return (
    <span
      className="
        text-base 
        text-(--color-text-primary)
        font-light
        tracking-normal 
        leading-6
        "
    >
      {text}
    </span>
  );
};

export default ContentTitle;
