import SectionReveal from "./motion/SectionReveal";

const Section = ({ children }) => {
  return (
    <SectionReveal>
      <section
        className="
        flex
        flex-col
        md:flex-row
        justify-between
        gap-6
        mx-auto
        w-full
        py-10
        border-t border-(--color-border)
      "
      >
        {children}
      </section>
    </SectionReveal>
  );
};

export default Section;
