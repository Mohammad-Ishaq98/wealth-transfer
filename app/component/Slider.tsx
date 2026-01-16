import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, ReactNode } from "react";

type CarouselProps<T> = {
  items: T[];
  renderItem: (item: T) => ReactNode;
  className?: string;
};

export default function Slider<T>({
  items,
  renderItem,
  className = "",
}: CarouselProps<T>) {
  const [index, setIndex] = useState(0);

  const paginate = (direction: number) => {
    setIndex((prev) => (prev + direction + items.length) % items.length);
  };

  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          className="absolute inset-0 flex items-center justify-center"
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -80, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {renderItem(items[index])}

          {/* Controls */}
          <button
            onClick={() => paginate(-1)}
            className="
            absolute
            h-[2.25rem] w-[2.25rem]
            xl:left-[14%] lg:left-[14%] left-[1%] 
             top-1/2 -translate-y-1/2
            z-50
            bg-tertiary
            rounded-full
            flex items-center justify-center
            "
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={() => paginate(-1)}
            className="
            absolute
            h-[2.25rem] w-[2.25rem]
            xl:right-[14%] lg:right-[14%] right-[1%] 
             top-1/2 -translate-y-1/2
            z-50
            bg-tertiary
            rounded-full
            flex items-center justify-center
            "
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
