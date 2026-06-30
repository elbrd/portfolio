import { useState } from "react";
import Button from "./Button";
import BodyText from "./text/BodyText.jsx";

const Gallery = ({ items }) => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((i) => (i === 0 ? items.length - 1 : i - 1));
  const next = () => setCurrent((i) => (i === items.length - 1 ? 0 : i + 1));

  const item = items[current];

  return (
    <div className="flex flex-col gap-4">
      <div className="w-full">
        <img
          src={item.image}
          alt={item.title}
          className="block w-full h-auto"
        />
      </div>

      {item.caption && (
        <BodyText text={item.caption} color="text-(--color-text-tertiary)" />
      )}

      <div className="flex flex-row gap-8">
        <Button text="Föregående" uppercase onClick={prev} />
        <Button text="Nästa" uppercase onClick={next} />
        <span className="text-(--color-text-tertiary)">
          {current + 1} / {items.length}
        </span>
      </div>
    </div>
  );
};

export default Gallery;
