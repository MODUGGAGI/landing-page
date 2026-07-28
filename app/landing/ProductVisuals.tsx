"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useId } from "react";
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
  { id: "light", className: "bubble-light", label: "살짝 내쉰 한숨", detail: "작게 남아요", duration: "0:02", volume: "작게", description: "짧고 가벼운 한숨은 작은 풍선으로 기록돼요." },
  { id: "medium", className: "bubble-medium", label: "조금 깊어진 한숨", detail: "조금 더 보여요", duration: "0:04", volume: "보통", description: "조금 깊어진 한숨은 길이와 크기가 함께 커져요." },
  { id: "heavy", className: "bubble-heavy", label: "마음이 무거운 한숨", detail: "크게 퍼져요", duration: "0:07", volume: "크게", description: "길고 무거운 한숨은 큰 풍선으로 오래 남아요." },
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
        data-map-source="maps/hongdae-detail.png"
        fill
        unoptimized
        quality={82}
        sizes="(max-width: 768px) 78vw, 330px"
        src="maps/hongdae-detail.png"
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
        data-map-source="maps/seoul-overview.png"
        data-overview-map-art="true"
        fill
        unoptimized
        quality={82}
        sizes="(max-width: 768px) 78vw, 330px"
        src="maps/seoul-overview.png"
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
      {scene === "map" ? <span className="phone-interaction-hint" aria-hidden="true">탭해서 한숨 듣기</span> : null}
      <div className="phone-rim">
        <div className="phone-screen">
          <div className="phone-status"><span>9:41</span><span>● ●</span></div>
          <div className="phone-brand"><strong>모두의 한숨</strong><span /></div>
          {scene === "map" ? <MapScene /> : null}
          {scene === "overview" ? <OverviewMapScene /> : null}
          <div className="home-indicator" />
        </div>
      </div>
    </div>
  );
}

export function SighIntensityDemo() {
  const [selectedIntensity, setSelectedIntensity] = useState("medium");
  const [isPaused, setIsPaused] = useState(false);
  const selectedSample = intensitySamples.find((sample) => sample.id === selectedIntensity) ?? intensitySamples[1];

  useEffect(() => {
    if (isPaused) return;

    const interval = window.setInterval(() => {
      setSelectedIntensity((current) => {
        const currentIndex = intensitySamples.findIndex((sample) => sample.id === current);
        return intensitySamples[(currentIndex + 1) % intensitySamples.length].id;
      });
    }, 1800);

    return () => window.clearInterval(interval);
  }, [isPaused]);

  return (
    <div className="sigh-intensity-demo" data-sigh-intensity-demo="true">
      <div className="sigh-intensity-copy">
        <p className="section-kicker">한숨도 저마다 다르니까</p>
        <h3>한숨을 녹음하면<br />크기와 길이가 보여요.</h3>
        <p aria-live="polite">{selectedSample.description}</p>
      </div>
      <div className="phone-frame intensity-phone">
        <div className="phone-rim">
          <div className="phone-screen intensity-phone-screen">
            <div className="phone-status"><span>9:41</span><span>● ●</span></div>
            <div className="phone-brand"><strong>모두의 한숨</strong><span /></div>
            <div
              className="sigh-intensity-map"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsPaused(false);
              }}
              onFocus={() => setIsPaused(true)}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              role="group"
              aria-label="한숨의 무게에 따라 커지고 작아지는 풍선 예시"
            >
              <div className="recording-scene-heading">
                <small>오늘의 한숨 기록</small>
                <strong>숨을 편하게 내쉬어보세요.</strong>
              </div>
              <span className="bubble-orbit bubble-orbit-one" aria-hidden="true" />
              <span className="bubble-orbit bubble-orbit-two" aria-hidden="true" />
              <button
                aria-label={`${selectedSample.label}, ${selectedSample.detail}. 눌러서 다음 강도 보기`}
                aria-pressed="true"
                className={`sigh-bubble ${selectedSample.className} is-active`}
                data-intensity-option="true"
                onClick={() => {
                  const currentIndex = intensitySamples.findIndex((sample) => sample.id === selectedIntensity);
                  setSelectedIntensity(intensitySamples[(currentIndex + 1) % intensitySamples.length].id);
                }}
                type="button"
              >
                <span className="bubble-recording-copy">
                  <strong>{selectedSample.duration}</strong>
                  <span>한숨 기록</span>
                  <small>강도 {selectedSample.volume}</small>
                </span>
              </button>
              <div className="sigh-recording-status" aria-live="polite">
                <span className="sigh-recording-dot" aria-hidden="true" />
                <span><strong>한숨을 녹음하는 중</strong><small>길이와 크기에 따라 달라져요</small></span>
                <span className="recording-wave" aria-hidden="true"><i /><i /><i /><i /><i /></span>
              </div>
              <nav className="recording-app-nav" aria-label="앱 주요 메뉴">
                <span>지도</span><span aria-current="page">녹음</span><span>내 한숨</span>
              </nav>
            </div>
            <div className="home-indicator" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function IntensityPhone({ className = "" }: { readonly className?: string }) {
  return <div className={`phone-frame intensity-phone ${className}`.trim()}><IntensityPhoneContent /></div>;
}

export function FeedPhone({ className = "" }: { readonly className?: string }) {
  const [likedItems, setLikedItems] = useState<Set<string>>(new Set());
  const feedItems = [
    ["서울 마포구", "0:07", "오늘도 버틴 사람", "조금 무거운 숨", "오늘도 괜찮은 척 하루를 넘겼어요. 집에 와서야 마음이 조금 무너집니다."],
    ["성남시 분당구", "0:04", "익명의 누군가", "괜찮아지고 싶은 밤", "괜찮아지고 싶은데 어디서부터 손대야 할지 모르겠어요. 잠깐만 같이 있어주세요."],
    ["대전 유성구", "0:02", "늦은 퇴근길", "짧게 내쉰 한숨", "오늘도 해야 할 일은 끝이 없고, 잘하고 있는지 자신이 없어졌어요."],
    ["서울 관악구", "0:05", "고시생 K", "오늘도 여기까지", "결과를 기다리는 시간이 길어질수록 불안도 커져요. 그래도 오늘은 여기까지 해볼게요."],
    ["서울 강남구", "0:03", "퇴근 직전 J", "말없이 쉬어가는 중", "힘들다고 말하면 분위기를 무겁게 만들까 봐 또 삼켰어요. 잠깐 숨만 고르고 갑니다."],
    ["서울 서대문구", "0:06", "졸업반 M", "잘하고 있는 걸까", "주변은 다 앞으로 가는 것 같은데 나만 멈춘 기분이에요. 오늘은 조금 지쳤습니다."],
    ["부산 수영구", "0:04", "익명의 마음", "파도처럼 지나가길", "괜찮은 날도 다시 올까요? 지금의 답답함이 파도처럼 지나가길 바라고 있어요."],
  ];

  return (
    <div className={`phone-frame feed-phone ${className}`.trim()}>
      <div className="phone-rim"><div className="phone-screen feed-phone-screen">
        <div className="phone-status"><span>9:41</span><span>● ●</span></div>
        <div className="phone-brand"><strong>모두의 한숨</strong><span /></div>
        <div className="feed-app-scene">
          <header className="feed-app-header"><small>실시간으로 도착하는 마음</small><h3>한숨 피드</h3><span><i /> 지금 업데이트</span></header>
          <p className="feed-intro">누군가의 숨에<br /><strong>조용히 귀 기울여보세요.</strong></p>
          <div className="feed-list">
            {feedItems.map(([district, duration, author, title, body], index) => {
              const liked = likedItems.has(author);
              return <article className="feed-card" key={author}>
                <div className="feed-card-top"><span>{district}</span><small>{index === 0 ? "방금 전" : `${index * 8 + 2}분 전`}</small></div>
                <div className="feed-card-main"><button aria-label={`${author}의 한숨 ${duration} 듣기`} type="button"><i /></button><span><strong>{title}</strong><p>{body}</p><small>{author} · {duration}</small></span><button aria-label={`${author}의 한숨에 공감하기`} aria-pressed={liked} className="feed-like-button" onClick={() => setLikedItems((current) => { const next = new Set(current); if (next.has(author)) next.delete(author); else next.add(author); return next; })} type="button"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z" /></svg></button></div>
              </article>
            })}
          </div>
          <nav className="feed-app-nav" aria-label="앱 주요 메뉴"><span>지도</span><span>녹음</span><span aria-current="page">피드</span></nav>
        </div>
        <div className="home-indicator" />
      </div></div>
    </div>
  );
}

function IntensityPhoneContent() {
  const [selectedIntensity, setSelectedIntensity] = useState("medium");
  const [isPaused, setIsPaused] = useState(false);
  const selectedSample = intensitySamples.find((sample) => sample.id === selectedIntensity) ?? intensitySamples[1];

  useEffect(() => {
    if (isPaused) return;
    const interval = window.setInterval(() => {
      setSelectedIntensity((current) => {
        const currentIndex = intensitySamples.findIndex((sample) => sample.id === current);
        return intensitySamples[(currentIndex + 1) % intensitySamples.length].id;
      });
    }, 1800);
    return () => window.clearInterval(interval);
  }, [isPaused]);

  return (
    <div className="phone-rim"><div className="phone-screen intensity-phone-screen">
      <div className="phone-status"><span>9:41</span><span>● ●</span></div>
      <div className="phone-brand"><strong>모두의 한숨</strong><span /></div>
      <div className="sigh-intensity-map" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsPaused(false); }} onFocus={() => setIsPaused(true)} onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)} role="group" aria-label="한숨의 무게에 따라 커지고 작아지는 풍선 예시">
        <div className="recording-scene-heading"><small>오늘의 한숨 기록</small><strong>숨을 편하게 내쉬어보세요.</strong></div>
        <span className="bubble-orbit bubble-orbit-one" aria-hidden="true" /><span className="bubble-orbit bubble-orbit-two" aria-hidden="true" />
        <button aria-label={`${selectedSample.label}, ${selectedSample.detail}. 눌러서 다음 강도 보기`} aria-pressed="true" className={`sigh-bubble ${selectedSample.className} is-active`} data-intensity-option="true" onClick={() => { const currentIndex = intensitySamples.findIndex((sample) => sample.id === selectedIntensity); setSelectedIntensity(intensitySamples[(currentIndex + 1) % intensitySamples.length].id); }} type="button">
          <span className="bubble-recording-copy"><strong>{selectedSample.duration}</strong><span>한숨 기록</span><small>강도 {selectedSample.volume}</small></span>
        </button>
        <div className="sigh-recording-status" aria-live="polite"><span className="sigh-recording-dot" aria-hidden="true" /><span><strong>한숨을 녹음하는 중</strong><small>길이와 크기에 따라 달라져요</small></span><span className="recording-wave" aria-hidden="true"><i /><i /><i /><i /><i /></span></div>
        <nav className="recording-app-nav" aria-label="앱 주요 메뉴"><span>지도</span><span aria-current="page">녹음</span><span>내 한숨</span></nav>
      </div>
      <div className="home-indicator" />
    </div></div>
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
