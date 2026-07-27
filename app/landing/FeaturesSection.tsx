"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { WordsPullUpMultiStyle } from "./WordsPullUp";

const EASE = [0.22, 1, 0.36, 1] as const;

const featureCards = [
  {
    number: "01",
    title: "한숨 녹음.",
    icon: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85",
    items: ["10초면 충분한 녹음과 파형", "미리 듣기와 다시 녹음", "짧은 글 덧붙이기", "익명 공개 동의"],
  },
  {
    number: "02",
    title: "지도와 피드.",
    icon: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85",
    items: ["개별 핀과 지역구 버블", "최신 한숨 피드", "말 대신 건네는 조용한 공감"],
  },
  {
    number: "03",
    title: "안전한 공간.",
    icon: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85",
    items: ["원클릭 신고와 사유 선택", "정확한 위치 대신 동네 단위", "운영 검토로 이어지는 필터"],
  },
] as const;

export function FeaturesSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const inView = useInView(gridRef, { once: true, margin: "-100px" });

  return (
    <section className="cinema-features">
      <div className="bg-noise" aria-hidden="true" />
      <div className="cinema-features-inner">
        <h2 className="cinema-features-heading">
          <WordsPullUpMultiStyle
            segments={[{ text: "한숨 하나에 담긴, 서비스의 모든 것." }]}
          />
          <WordsPullUpMultiStyle
            segments={[{ text: "Made for quiet empathy. Powered by sighs.", className: "features-sub" }]}
            delay={0.2}
          />
        </h2>

        <div className="cinema-features-grid" ref={gridRef}>
          <motion.article
            className="cinema-card cinema-card-video"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.7, ease: EASE, delay: 0 }}
          >
            <video
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4"
              autoPlay
              loop
              muted
              playsInline
            />
            <p>오늘의 한숨이 모이는 곳.</p>
          </motion.article>

          {featureCards.map((card, index) => (
            <motion.article
              className="cinema-card cinema-card-info"
              key={card.number}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={inView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.7, ease: EASE, delay: (index + 1) * 0.15 }}
            >
              <img src={card.icon} alt="" width={48} height={48} />
              <h3>
                <span>{card.number}</span>
                {card.title}
              </h3>
              <ul>
                {card.items.map((item) => (
                  <li key={item}>
                    <Check size={14} strokeWidth={2.4} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#main-content" className="cinema-card-link">
                더 알아보기
                <ArrowRight size={14} strokeWidth={2} style={{ transform: "rotate(-45deg)" }} />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
