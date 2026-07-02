import { useEffect } from "react";
import BodyText from "./text/BodyText";
import OverlayReveal from "./motion/OverlayReveal";
import OverlayImage from "./motion/OverlayImage";

const GalleryOverlay = ({ item, qty, current, hideOverlay, prev, next }) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        hideOverlay();
      }

      if (e.key === "ArrowLeft") {
        prev();
      }

      if (e.key === "ArrowRight") {
        next();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [hideOverlay, prev, next]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-8"
      onClick={hideOverlay}
    >
      <OverlayReveal onClick={(e) => e.stopPropagation()}>
        <button
          onClick={hideOverlay}
          className="
              text-(--color-bg)
              text-sm 
              tracking-wider
              uppercase
              absolute right-0 bottom-full
              mb-4
              cursor-pointer 
            "
        >
          Stäng
        </button>

        <OverlayImage>
          <img
            src={item.image}
            alt={item.title}
            className="max-h-[78vh] max-w-full object-contain"
          />
        </OverlayImage>

        {item.caption && (
          <BodyText text={item.caption} color="text-(--color-text-tertiary)" />
        )}

        <div className="flex flex-row justify-between">
          <button
            onClick={prev}
            className="
                text-(--color-bg)
                text-xl
                cursor-pointer 
              "
          >
            ←
          </button>

          <span className="text-(--color-text-tertiary)">
            {current + 1} / {qty}
          </span>

          <button
            onClick={next}
            className="
                text-(--color-bg)
                text-xl
                cursor-pointer 
              "
          >
            →
          </button>
        </div>
      </OverlayReveal>
    </div>
  );
};

export default GalleryOverlay;
