"use client";

import { useState } from "react";
import { FeedPhone, IntensityPhone, PhoneFrame } from "./ProductVisuals";
import { RankingsPhone } from "./RankingsBoard";

const screens = [
  { id: "recording", label: "한숨 녹음", eyebrow: "숨을 내쉬는 순간", title: "한숨의 크기와\n길이를 기록하고", description: "한숨을 직접 녹음하면 길이와 크기에 따라\n풍선이 자연스럽게 커지고 작아져요." },
  { id: "map", label: "한숨 듣기", eyebrow: "마음이 머문 자리에서", title: "누군가의 한숨에\n조용히 귀 기울여요", description: "지도 위 한숨을 탭하면 그 마음의 기록을\n들을 수 있어요. 익명으로 안전하게 연결됩니다." },
  { id: "overview", label: "지역별 한숨", eyebrow: "지도에서 한눈에", title: "오늘의 한숨이\n어디에 머물렀는지", description: "지역별 한숨을 버블로 확인해요.\n버블이 클수록 오늘 그곳에 머문 마음이 많아요." },
  { id: "rankings", label: "한숨 순위", eyebrow: "탭으로 간단하게", title: "지역과 공감 순위를\n번갈아 살펴보고", description: "지역 순위와 공감 순위를 버튼 하나로 전환해, 지금 가장 많이 공감받은 한숨을 만나요." },
  { id: "feed", label: "한숨 피드", eyebrow: "실시간으로 도착하는 마음", title: "누군가의 숨에\n조용히 귀 기울여요", description: "실시간으로 도착하는 한숨을 피드에서 만나보세요.\n짧은 기록에도 서로의 마음이 이어집니다." },
] as const;

type ShowcaseScreen = (typeof screens)[number]["id"];

export function AppShowcaseInteractive() {
  const [activeScreen, setActiveScreen] = useState<ShowcaseScreen>("recording");
  const active = screens.find((screen) => screen.id === activeScreen) ?? screens[0];
  const activeNav = activeScreen === "recording" ? "녹음" : activeScreen === "feed" ? "피드" : activeScreen === "rankings" ? "내 한숨" : "지도";
  const interactionHint = activeScreen === "map"
    ? "한숨들을 클릭해보세요"
    : activeScreen === "rankings"
      ? "탭해서 순위 탭을 전환해보세요"
      : null;

  return (
    <div className="phone-showcase" aria-label="새롭게 디자인한 모바일 앱 화면 예시">
      <div className="phone-showcase-device">
        <div className="phone-showcase-controls" role="tablist" aria-label="앱 화면 선택">
          {screens.map((screen) => (
            <button aria-selected={activeScreen === screen.id} className={activeScreen === screen.id ? "is-active" : ""} key={screen.id} onClick={() => setActiveScreen(screen.id)} role="tab" type="button">
              <small>{String(screens.indexOf(screen) + 1).padStart(2, "0")}</small><span>{screen.label}</span>
            </button>
          ))}
        </div>
        <p aria-live="polite" className="phone-showcase-interaction-note">{interactionHint ?? "\u00a0"}</p>
        <div className="phone-showcase-frame">
          {activeScreen === "recording" ? <IntensityPhone className="showcase-phone" /> : activeScreen === "rankings" ? <RankingsPhone className="showcase-phone" /> : activeScreen === "feed" ? <FeedPhone className="showcase-phone" /> : <PhoneFrame scene={activeScreen} className="showcase-phone" />}
          <nav className="showcase-shared-nav" aria-label="앱 주요 메뉴">{["지도", "녹음", "내 한숨", "피드"].map((item) => <span aria-current={activeNav === item ? "page" : undefined} className={activeNav === item ? "is-active" : ""} key={item}>{item}</span>)}</nav>
        </div>
      </div>
      <div className="phone-showcase-copy" role="tabpanel">
        <p className="section-kicker">{active.eyebrow}</p>
        <h3>{active.title.split("\n").map((line) => <span key={line}>{line}<br /></span>)}</h3>
        <p>{active.description.split("\n").map((line) => <span key={line}>{line}<br /></span>)}</p>
        <div className="showcase-progress" aria-hidden="true">{screens.map((screen) => <i className={activeScreen === screen.id ? "is-active" : ""} key={screen.id} />)}</div>
      </div>
    </div>
  );
}
