import { NavLink } from "react-router-dom";
import Label from "../components/text/Label";
import Button from "../components/Button";

const HomePage = () => {
  return (
    <div className="flex flex-col gap-10">
      <Label as="h2" text="UX, Test, Frontend" uppercase />
      <h1 className="text-6xl font-light tracking-wide">Elias Bared</h1>
      <p className="text-base text-(--color-text-secondary) font-light tracking-normal max-w-xl">
        Jag arbetar med UX, test och frontendutveckling – med fokus på tydliga
        lösningar, hög kvalitet och digitala produkter som är enkla att
        underhålla över tid.
      </p>
      <nav>
        <NavLink to="about">
          <Button text="Om mig" />
        </NavLink>
      </nav>
    </div>
  );
};

export default HomePage;
