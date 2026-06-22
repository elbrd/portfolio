const BodyText = ({ text }) => {
  return (
    <p
      className="
        text-base
        text-(--color-text-secondary) 
        font-light 
        tracking-normal 
        leading-6
        max-w-2xl
        "
    >
      {text}
    </p>
  );
};

export default BodyText;
