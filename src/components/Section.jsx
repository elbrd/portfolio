const Section = ({ children }) => {
  return (
    <section
      className="
      flex
      flex-row
      justify-between
      gap-4
      mx-auto 
      w-full 
      pt-10 pb-10 
      border-t border-(--color-border)
      "
    >
      {children}
    </section>
  );
};

export default Section;
