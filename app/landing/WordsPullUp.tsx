"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

type WordsPullUpProps = {
  text: string;
  className?: string;
  showAsterisk?: boolean;
  delay?: number;
};

export function WordsPullUp({ text, className, showAsterisk = false, delay = 0 }: WordsPullUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const words = text.split(" ");

  return (
    <span ref={ref} className={className} style={{ display: "inline-block" }}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom" }}
        >
          <motion.span
            style={{ display: "inline-block", position: "relative" }}
            initial={{ y: 20, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, ease: EASE, delay: delay + index * 0.08 }}
          >
            {word}
            {showAsterisk && index === words.length - 1 ? <sup className="word-asterisk">*</sup> : null}
            {index < words.length - 1 ? "\u00A0" : null}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

type Segment = { text: string; className?: string };

export function WordsPullUpMultiStyle({
  segments,
  className,
  delay = 0,
}: {
  segments: Segment[];
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  let wordIndex = -1;

  return (
    <span
      ref={ref}
      className={className}
      style={{ display: "inline-flex", flexWrap: "wrap", justifyContent: "center" }}
    >
      {segments.map((segment) =>
        segment.text.split(" ").map((word) => {
          wordIndex += 1;
          const current = wordIndex;
          return (
            <span
              key={`${segment.text}-${current}`}
              style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom" }}
            >
              <motion.span
                className={segment.className}
                style={{ display: "inline-block" }}
                initial={{ y: 20, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.6, ease: EASE, delay: delay + current * 0.08 }}
              >
                {word}
                {"\u00A0"}
              </motion.span>
            </span>
          );
        }),
      )}
    </span>
  );
}
