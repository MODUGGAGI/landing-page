"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { SighGlyph } from "./SighGlyph";

type PhoneScene = "map" | "overview";

type PhoneFrameProps = {
  readonly scene: PhoneScene;
  readonly className?: string;
};

const overviewBubbles = [
  ["강남구", "328"],
  ["분당구", "284"],
  ["마포구", "215"],
  ["관악구", "189"],
] as const;

type SighPreview = {
  readonly id: string;
  readonly pinClass: string;
  readonly author: string;
  readonly time: string;
  readonly comment: string;
  readonly district: string;
  readonly likes: number;
};

const interactiveSighs = [
  { id: "exam", pinClass: "pin-one", author: "고시생 K", time: "42분 전", comment: "언제쯤 합격할 수 있을까", district: "서울 관악구", likes: 175 },
  { id: "office", pinClass: "pin-four", author: "퇴근 직전 J", time: "18분 전", comment: "오늘도 할 일을 다 못 끝냈다", district: "서울 마포구", likes: 128 },
  { id: "graduate", pinClass: "pin-seven", author: "졸업반 M", time: "7분 전", comment: "잘하고 있는 건지 모르겠어", district: "서울 서대문구", likes: 96 },
  { id: "anonymous", pinClass: "pin-eleven", author: "익명의 누군가", time: "3분 전", comment: "그래도 오늘은 여기까지 왔다", district: "서울 영등포구", likes: 81 },
] as const satisfies readonly SighPreview[];

const decorativePinClasses = [
  "pin-two",
  "pin-three",
  "pin-five",
  "pin-six",
  "pin-eight",
  "pin-nine",
  "pin-ten",
  "pin-twelve",
  "pin-thirteen",
  "pin-fourteen",
  "pin-fifteen",
] as const;

const intensitySamples = [
  { className: "intensity-ping-light", label: "살짝 내쉰 한숨", detail: "작게 남아요" },
  { className: "intensity-ping-medium", label: "조금 깊어진 한숨", detail: "조금 더 보여요" },
  { className: "intensity-ping-heavy", label: "마음이 무거운 한숨", detail: "크게 퍼져요" },
] as const;

function MapScene() {
  const cardId = useId();
  const [selectedSigh, setSelectedSigh] = useState<SighPreview | null>(null);
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState(false);

  return (
    <div className="phone-map-scene">
      <Image
        alt=""
        className="map-background map-background-detail"
        data-detail-map-art="true"
        data-map-source="/maps/hongdae-detail.png"
        fill
        unoptimized
        quality={82}
        sizes="(max-width: 768px) 78vw, 330px"
        src="/maps/hongdae-detail.png"
      />
      {decorativePinClasses.map((pinClass) => (
        <span aria-hidden="true" className={`mini-pin ${pinClass}`} data-sigh-pin="true" key={pinClass}>
          <SighGlyph />
        </span>
      ))}
      {interactiveSighs.map((sigh) => {
        const selected = selectedSigh?.id === sigh.id;

        return (
          <button
            aria-controls={`${cardId}-${sigh.id}`}
            aria-expanded={selected}
            aria-label={`${sigh.author}의 한숨 보기`}
            className={`mini-pin mini-pin-button ${sigh.pinClass}${selected ? " is-selected" : ""}`}
            data-interactive-sigh-pin="true"
            data-sigh-pin="true"
            key={sigh.id}
            onClick={() => {
              setSelectedSigh((current) => current?.id === sigh.id ? null : sigh);
              setPlaying(false);
              setLiked(false);
            }}
            type="button"
          >
            <SighGlyph />
          </button>
        );
      })}
      {selectedSigh ? (
        <article
          aria-live="polite"
          className="sigh-detail-card"
          data-sigh-card-for={selectedSigh.id}
          data-sigh-detail-card="true"
          id={`${cardId}-${selectedSigh.id}`}
        >
          <header>
            <strong>{selectedSigh.author}</strong>
            <span>{selectedSigh.time}</span>
          </header>
          <p>“{selectedSigh.comment}”</p>
          <span className="sigh-card-location">
            <svg aria-hidden="true" viewBox="0 0 20 20">
              <path d="M10 1.8a6 6 0 0 0-6 6c0 4.5 6 10.4 6 10.4s6-5.9 6-10.4a6 6 0 0 0-6-6Zm0 8.2a2.2 2.2 0 1 1 0-4.4a2.2 2.2 0 0 1 0 4.4Z" />
            </svg>
            {selectedSigh.district}
          </span>
          <div className="sigh-card-actions">
            <button
              aria-pressed={playing}
              className="sigh-listen-action"
              data-sigh-play="true"
              onClick={() => setPlaying((current) => !current)}
              type="button"
            >
              <svg aria-hidden="true" viewBox="0 0 20 20"><path d="m6 4 10 6-10 6V4Z" /></svg>
              {playing ? "재생 중" : "듣기"}
            </button>
            <button
              aria-label="이 한숨에 공감하기"
              aria-pressed={liked}
              className="sigh-like-action"
              data-sigh-like="true"
              onClick={() => setLiked((current) => !current)}
              type="button"
            >
              <svg aria-hidden="true" viewBox="0 0 20 20">
                <path d="M10 17.2 2.9 10.5A4.7 4.7 0 0 1 9.5 3.8l.5.5.5-.5a4.7 4.7 0 0 1 6.6 6.7L10 17.2Z" />
              </svg>
              <strong>{selectedSigh.likes + (liked ? 1 : 0)}</strong>
            </button>
          </div>
        </article>
      ) : null}
      <div className="map-sheet">
        <span className="sheet-handle" />
        <strong>오늘 서울의 한숨</strong>
        <span>8,421개의 마음이 머물렀어요</span>
      </div>
    </div>
  );
}

function OverviewMapScene() {
  return (
    <div className="phone-overview-scene" data-region-overview="true">
      <Image
        alt=""
        className="map-background map-background-overview"
        data-map-source="/maps/seoul-overview.png"
        data-overview-map-art="true"
        fill
        unoptimized
        quality={82}
        sizes="(max-width: 768px) 78vw, 330px"
        src="/maps/seoul-overview.png"
      />
      <div className="overview-heading">
        <small>오늘 서울</small>
        <strong>지역별 한숨</strong>
      </div>
      <div className="overview-bubbles" aria-label="지역별 오늘의 한숨">
        {overviewBubbles.map(([district, count], index) => (
          <span className={`overview-bubble overview-bubble-${index + 1}`} key={district}>
            <strong>{count}</strong>
            <small>{district}</small>
          </span>
        ))}
      </div>
      <p className="overview-caption">버블이 클수록<br />오늘의 한숨이 많은 지역이에요.</p>
    </div>
  );
}

export function PhoneFrame({ scene, className = "" }: PhoneFrameProps) {
  return (
    <div className={`phone-frame ${className}`} data-phone-scene={scene}>
      <div className="phone-rim">
        <div className="phone-screen">
          <div className="phone-status"><span>9:41</span><span>● ●</span></div>
          <div className="phone-brand"><strong>내가 제일 힘들어</strong><span /></div>
          {scene === "map" ? <MapScene /> : null}
          {scene === "overview" ? <OverviewMapScene /> : null}
          <div className="home-indicator" />
        </div>
      </div>
    </div>
  );
}

export function SighIntensityDemo() {
  return (
    <div className="sigh-intensity-demo" data-sigh-intensity-demo="true">
      <div className="sigh-intensity-copy">
        <p className="section-kicker">한숨도 저마다 다르니까</p>
        <h3>작은 한숨은 작게,<br />깊은 한숨은 더 크게.</h3>
        <p>
          가볍게 내쉰 한숨은 조그맣게 남고, 마음 깊은 곳에서 나온 한숨은
          지도 위에서 조금 더 크게 퍼져요. 오늘의 무게도, 있는 그대로 보여줄게요.
        </p>
      </div>
      <div className="sigh-intensity-map" role="img" aria-label="한숨의 세기에 따라 크기가 달라지는 지도 핑 예시">
        <span className="map-route map-route-one" aria-hidden="true" />
        <span className="map-route map-route-two" aria-hidden="true" />
        <span className="map-district-label map-district-one" aria-hidden="true">마포구</span>
        <span className="map-district-label map-district-two" aria-hidden="true">성동구</span>
        <div className="intensity-ping intensity-ping-light" aria-hidden="true" />
        <div className="intensity-ping intensity-ping-medium" aria-hidden="true" />
        <div className="intensity-ping intensity-ping-heavy" aria-hidden="true" />
        <div className="intensity-legend" role="list" aria-label="한숨 세기 범례">
          {intensitySamples.map((sample) => (
            <div className="intensity-legend-item" key={sample.className} role="listitem">
              <span className={`intensity-legend-dot ${sample.className}`} aria-hidden="true" />
              <span><strong>{sample.label}</strong><small>{sample.detail}</small></span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CinematicVisual() {
  return (
    <div className="cinematic-visual">
      <div aria-hidden="true" className="breath-material"><span /></div>
      <div aria-hidden="true" className="hero-sigh-pin"><SighGlyph /></div>
      <PhoneFrame scene="map" className="hero-phone" />
    </div>
  );
}
