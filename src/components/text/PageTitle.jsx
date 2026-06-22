const PageTitle = ({ text }) => {
  return (
    <h1
      className="
      text-base 
      text-(--color-text-primary) 
      font-medium 
      tracking-wider 
      uppercase
      "
    >
      {text}
    </h1>
  );
};

export default PageTitle;
