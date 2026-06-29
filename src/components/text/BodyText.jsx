// Brödtext
const BodyText = ({ text, color }) => {
  return (
    <p
      className={`
        text-base
        font-light 
        tracking-normal 
        leading-6
        max-w-2xl
        ${color ? `${color}` : ""} 
      `}
    >
      {text}
    </p>
  );
};

export default BodyText;
