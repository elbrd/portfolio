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
        <span
          className="
            text-sm
            font-normal
            tracking-wider
            text-(--color-text-tertiary)
          "
        >
          Elias Bared
        </span>

        <span
          className="
            text-sm
            font-normal
            tracking-wider
            text-(--color-text-tertiary)
          "
        >
          {new Date().getFullYear()}
        </span>
      </div>
    </footer>
  );
};

export default Footer;
