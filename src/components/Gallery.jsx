import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Button from "./Button";
import BodyText from "./text/BodyText.jsx";
import GalleryOverlay from "./GalleryOverlay.jsx";
import HoverImage from "./motion/HoverImage";

const Gallery = ({ items }) => {
  const [current, setCurrent] = useState(0);
  const [overlay, setOverlay] = useState(null);

  const prev = () => setCurrent((i) => (i === 0 ? items.length - 1 : i - 1));
  const next = () => setCurrent((i) => (i === items.length - 1 ? 0 : i + 1));
  const showOverlay = () => setOverlay(true);
  const hideOverlay = () => setOverlay(false);

  const item = items[current];

  return (
    <>
      <AnimatePresence>
        {overlay && (
          <GalleryOverlay
            item={item}
            qty={items.length}
            current={current}
            prev={prev}
            next={next}
            hideOverlay={hideOverlay}
          />
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-4">
        <div className="w-full">
          <HoverImage>
            <img
              onClick={showOverlay}
              src={item.image}
              alt={item.title}
              className="
              block 
              w-full h-auto
              cursor-pointer
            "
            />
          </HoverImage>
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
    </>
  );
};

export default Gallery;
