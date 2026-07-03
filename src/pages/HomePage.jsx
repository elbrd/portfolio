import { NavLink } from "react-router-dom";
import Label from "../components/text/Label";
import Button from "../components/Button";
import home from "../data/home.js";
import HeroReveal from "../components/motion/HeroReveal.jsx";

const HomePage = () => {
  return (
    <HeroReveal>
      <div className="flex min-h-[70vh] flex-col justify-center gap-10">
        <Label as="h2" text={home.eyebrow} />

        <h1
          className="
          text-6xl 
          text-(--color-text-primary) 
          font-light 
          tracking-wide
        "
        >
          {home.title}
        </h1>

        <p
          className="
          text-xl 
          text-(--color-text-secondary) 
          font-light 
          tracking-normal 
          max-w-xl
        "
        >
          {home.intro}
        </p>

        <nav className="flex gap-10 mt-8">
          <NavLink to="about">
            <Button text="Om mig" uppercase />
          </NavLink>

          <NavLink to="projects">
            <Button text="Mina projekt" uppercase />
          </NavLink>
        </nav>
      </div>
    </HeroReveal>
  );
};

export default HomePage;
