import { NavLink } from "react-router-dom";
import Label from "./text/Label";
import Button from "./Button";

const Navigation = () => {
  return (
    <header className="border-b border-(--color-border)">
      <nav
        className="
          mx-auto 
          w-full 
          max-w-6xl 
          px-4 md:px-8 
          py-6 
          flex items-center justify-between
        "
      >
        <NavLink to="/" className="text-base text-(--color-text-primary)">
          Elias Bared
        </NavLink>

        <div className="flex items-center gap-10">
          <NavLink
            to="about"
            className={({ isActive }) =>
              `
              hover:text-(--color-text-primary)
              ${
                isActive
                  ? "text-(--color-text-primary)"
                  : "text-(--color-text-tertiary)"
              }
              `
            }
          >
            <span
              className="
                text-sm
                font-normal
                tracking-wider
                uppercase
              "
            >
              Om mig
            </span>
          </NavLink>

          <NavLink
            to="projects"
            className={({ isActive }) =>
              `
              hover:text-(--color-text-primary)
              ${
                isActive
                  ? "text-(--color-text-primary)"
                  : "text-(--color-text-tertiary)"
              }
              `
            }
          >
            <span
              className="
                text-sm
                font-normal
                tracking-wider
                uppercase
              "
            >
              Mina projekt
            </span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
};

export default Navigation;
