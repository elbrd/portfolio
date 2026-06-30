import Label from "./text/Label";

const Footer = () => {
  return (
    <footer className="border-t border-(--color-border)">
      <div
        className="
        mx-auto 
        w-full 
        max-w-6xl 
        px-4 md:px-8 
        py-6 
        flex items-center justify-between
      "
      >
        <Label text="Elias Bared" color="text-(--color-text-tertiary)" />
        <Label
          text={new Date().getFullYear()}
          color="text-(--color-text-tertiary)"
        />
      </div>
    </footer>
  );
};

export default Footer;
