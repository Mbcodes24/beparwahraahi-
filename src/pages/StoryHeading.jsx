import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const FIRST = "Some journeys take you to places.".split(" ");
const SECOND = "The best ones bring you closer to people.".split(" ");
const WORDS = [...FIRST, ...SECOND];

function Word({ children, progress, index, red }) {
  const still = useReducedMotion();
  const range = [index / WORDS.length, (index + 1) / WORDS.length];
  const opacity = useTransform(progress, range, [0.15, 1]);

  return (
    <motion.span
      style={{ opacity: still ? 1 : opacity, color: red ? "#f20d0d" : "#111" }}
    >
      {children}{" "}
    </motion.span>
  );
}

export default function StoryHeading() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.45"],
  });

  return (
    <h2 ref={ref}>
      {WORDS.map((word, i) => (
        <Word key={i} index={i} progress={scrollYProgress} red={i >= FIRST.length}>
          {word}
        </Word>
      ))}
    </h2>
  );
}