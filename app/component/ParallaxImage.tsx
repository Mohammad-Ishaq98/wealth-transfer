import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import  Image from "next/image";
const ParallaxImage = ({
  src,
  alt,
  speed = 60,
}: {
  src: string;
  alt: string;
  speed?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed]);

  return (
    <div ref={ref} className="relative h-[23.625rem] overflow-hidden rounded-xl">
      <motion.div style={{ y }} className="absolute inset-0 will-change-transform">
        <Image
          src={src}
          fill
          alt={alt}
          className="object-contain lg:object-cover"
        />
      </motion.div>
    </div>
  );
};

export default ParallaxImage;