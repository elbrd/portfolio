import { useEffect } from "react";
import BodyText from "./text/BodyText";

const GalleryOverlay = ({ item, onClose, prev, next }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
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
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, prev, next]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-8"
      onClick={onClose}
    >
      <div className="relative flex max-h-full max-w-7xl flex-col gap-4">
        <button
          onClick={onClose}
          className="
          text-(--color-bg)
          text-sm 
          font-normal 
          tracking-wider
          uppercase
          absolute right-0 bottom-full
          mb-4
          cursor-pointer 
        "
        >
          Stäng
        </button>

        <img
          src={item.image}
          alt={item.title}
          className="max-h-[85vh] max-w-full object-contain"
        />

        {item.caption && <BodyText text={item.caption} />}
      </div>
    </div>
  );
};

export default GalleryOverlay;
