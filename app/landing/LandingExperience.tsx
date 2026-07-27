"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AudienceGate } from "./AudienceGate";
import { BuilderContent } from "./BuilderContent";
import { CinematicVisual } from "./ProductVisuals";
import { SighGlyph } from "./SighGlyph";
import { audienceModes, type AudienceMode } from "./types";
import { UserContent } from "./UserContent";

gsap.registerPlugin(ScrollTrigger);

const modeLabels = {
  people: "실제 사용자",
  builders: "함께 개발할 팀원",
} as const satisfies Record<AudienceMode, string>;

export function LandingExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<AudienceMode>("people");
  const [hasEntered, setHasEntered] = useState(false);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference) and (min-width: 769px)", () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: ".cinematic-story",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
          },
        });

        timeline
          .fromTo(
            ".breath-material",
            { scale: 0.7, opacity: 0.28, filter: "saturate(112%) blur(18px)" },
            { scale: 1, opacity: 0.92, filter: "saturate(112%) blur(0px)", duration: 0.9, ease: "power2.out" },
          )
          .to(".breath-material", { scale: 0.34, opacity: 0.46, filter: "saturate(112%) blur(10px)", duration: 0.55, ease: "power2.inOut" })
          .fromTo(
            ".hero-sigh-pin",
            { scale: 0.18, rotation: -24, opacity: 0 },
            { scale: 0.94, rotation: -13, opacity: 1, duration: 0.55, ease: "back.out(1.2)" },
            "<0.18",
          )
          .to(".breath-material", { scale: 0.15, opacity: 0, duration: 0.32, ease: "power2.in" }, "<0.12")
          .to(".hero-sigh-pin", { scale: 0.62, y: -24, duration: 0.38, ease: "power2.inOut" })
          .fromTo(
            ".hero-phone",
            { yPercent: 68, rotateY: -10, opacity: 0 },
            { yPercent: 0, rotateY: 0, opacity: 1, duration: 0.9, ease: "power2.out" },
            "<0.05",
          )
          .to(".hero-sigh-pin", { x: 138, y: 34, scale: 0.18, opacity: 0, duration: 0.55, ease: "power2.inOut" }, "<0.3");

        gsap.fromTo(
          ".story-line",
          { opacity: 0.16, y: 24 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.22,
            scrollTrigger: {
              trigger: ".cinematic-story",
              start: "top top",
              end: "70% bottom",
              scrub: 0.7,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".section-heading, .feature-card, .challenge-card, .role-card").forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 38 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          },
        );
      });
    }, root);

    return () => {
      media.revert();
      context.revert();
    };
  }, [mode]);

  function chooseAudience(nextMode: AudienceMode) {
    setMode(nextMode);
    setHasEntered(true);
  }

  function switchMode(nextMode: AudienceMode) {
    if (nextMode === mode) return;
    setMode(nextMode);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="site-shell" data-entered={hasEntered} ref={rootRef}>
      <a className="skip-link" href="#main-content">본문으로 이동</a>
      <AudienceGate isOpen={!hasEntered} onChoose={chooseAudience} />

      <header className="site-header">
        <a className="wordmark" href="#main-content" aria-label="내가 제일 힘들어 처음으로">
          <span className="wordmark-pin" aria-hidden="true"><SighGlyph /></span>
          <strong>내가 제일 힘들어</strong>
        </a>
        <div
          className="mode-switcher"
          data-active-mode={mode}
          data-mode-switcher="true"
          aria-label="랜딩페이지 버전 선택"
        >
          {audienceModes.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={mode === item}
              onClick={() => switchMode(item)}
            >
              {modeLabels[item]}
            </button>
          ))}
        </div>
      </header>

      <main id="main-content">
        <section className="hero-section">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-copy" data-hero-copy="true">
            <p className="hero-kicker">익명 한숨 지도</p>
            <h1>
              <span>말하지 못한 오늘을,</span>
              <strong>한숨으로 놓아주세요.</strong>
            </h1>
            <p className="hero-lead">
              한숨 하나가 지도 위의 작은 신호가 되고,<br />서로에게 혼자가 아니라는 대답이 됩니다.
            </p>
            <a className="hero-scroll-cue" href="#story">한숨이 지도에 닿는 순간<span /></a>
          </div>
        </section>

        <section className="cinematic-story" id="story">
          <div className="cinematic-sticky">
            <div className="story-copy">
              <p className="story-line">한 번의 숨이</p>
              <p className="story-line">하나의 핀이 되고</p>
              <p className="story-line story-accent">우리 동네의 오늘이 됩니다.</p>
            </div>
            <CinematicVisual />
          </div>
        </section>

        {mode === "people" ? <UserContent /> : <BuilderContent />}

        <section className={`final-cta ${mode === "people" ? "people-cta" : "builder-cta"}`}>
          <div className="cta-breath" aria-hidden="true"><span /></div>
          <p>{mode === "people" ? "오늘의 마음은 여기 두고 가도 괜찮아요." : "아직 정답보다 질문이 더 많은 프로젝트입니다."}</p>
          <h2>{mode === "people" ? "한숨 한 번, 내쉬어볼까요?" : "이 질문들을 함께 풀어볼까요?"}</h2>
          {mode === "people" ? (
            <a
              className="primary-cta"
              data-prototype-cta="true"
              href="/prototype/sigh-map-prototype.html"
            >
              프로토타입으로 한숨 남겨보기
              <span aria-hidden="true" />
            </a>
          ) : (
            <button
              className="primary-cta placeholder-cta"
              data-team-cta="true"
              type="button"
              aria-disabled="true"
              onClick={(event) => event.preventDefault()}
            >
              프로젝트 함께하기
              <span aria-hidden="true" />
            </button>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <strong>내가 제일 힘들어</strong>
        <p>한숨은 통계가 아니라, 오늘을 버틴 사람의 흔적입니다.</p>
        <span>익명 한숨 지도 프로토타입</span>
      </footer>
    </div>
  );
}
