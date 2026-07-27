"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { WordsPullUp } from "./WordsPullUp";

const EASE = [0.16, 1, 0.3, 1] as const;

const navItems = ["한숨 지도", "랭킹", "피드", "우리의 이야기", "문의"] as const;

export function HeroSection() {
  return (
    <section className="cinema-hero">
      <div className="cinema-hero-frame">
        <video
          className="cinema-hero-video"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="noise-overlay" aria-hidden="true" />
        <div className="cinema-hero-gradient" aria-hidden="true" />

        <nav className="cinema-nav" aria-label="주요 메뉴">
          {navItems.map((item) => (
            <a key={item} href="#main-content">
              {item}
            </a>
          ))}
        </nav>

        <div className="cinema-hero-content">
          <div className="cinema-hero-title">
            <h1>
              <WordsPullUp text="내가 제일 힘들어" showAsterisk />
            </h1>
          </div>
          <div className="cinema-hero-side">
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.5 }}
            >
              내가 제일 힘들어는 말하지 못한 피로를 한숨으로 남기고, 지도 위에서 서로의
              존재를 확인하는 익명 감정 지도입니다. 장소도, 이름도 아닌 오직 오늘의 숨으로
              연결됩니다.
            </motion.p>
            <motion.a
              className="cinema-cta"
              href="/prototype/sigh-map-prototype.html"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.7 }}
            >
              <span>한숨 남겨보기</span>
              <i className="cinema-cta-circle">
                <ArrowRight size={16} strokeWidth={2} />
              </i>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
