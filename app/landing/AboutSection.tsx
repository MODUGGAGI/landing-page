"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { WordsPullUpMultiStyle } from "./WordsPullUp";

const bodyText =
  "지난 1년, 우리는 퇴근길 버스 안에서, 시험을 앞둔 독서실에서, 잠들지 못하는 새벽의 자취방에서 새어 나온 한숨을 모았습니다. 그 한숨들은 지도 위에서 서로를 향한 작은 신호가 되었고, 혼자라고 믿었던 밤에 조용한 대답이 되었습니다.";

function AnimatedLetter({
  char,
  index,
  total,
  progress,
}: {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const charProgress = index / total;
  const opacity = useTransform(progress, [charProgress - 0.1, charProgress + 0.05], [0.2, 1]);
  return <motion.span style={{ opacity }}>{char}</motion.span>;
}

export function AboutSection() {
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: bodyRef,
    offset: ["start 0.8", "end 0.2"],
  });

  return (
    <section className="cinema-about">
      <div className="cinema-about-card">
        <p className="cinema-about-label">익명 감정 지도</p>
        <h2 className="cinema-about-heading">
          <WordsPullUpMultiStyle
            segments={[
              { text: "힘들다는 말이 나오지 않는 날," },
              { text: "just breathe it out.", className: "serif-italic" },
              { text: "한숨 하나가 가장 솔직한 기록이 됩니다." },
            ]}
          />
        </h2>
        <p ref={bodyRef} className="cinema-about-body" aria-label={bodyText}>
          {bodyText.split("").map((char, index) => (
            <AnimatedLetter
              key={index}
              char={char}
              index={index}
              total={bodyText.length}
              progress={scrollYProgress}
            />
          ))}
        </p>
      </div>
    </section>
  );
}
