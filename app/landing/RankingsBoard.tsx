"use client";

import { useState } from "react";

const districtRankings = [
  ["서울 강남구", "328개"],
  ["성남시 분당구", "284개"],
  ["서울 마포구", "215개"],
  ["서울 관악구", "189개"],
  ["대전 유성구", "142개"],
] as const;

const empathyRankings = [
  ["익명의 직장인", "성남시 분당구", "312"],
  ["익명의 대학원생", "대전 유성구", "254"],
  ["익명의 취준생", "서울 마포구", "210"],
  ["오늘도 버틴 사람", "서울 관악구", "175"],
  ["늦은 퇴근길", "서울 강남구", "142"],
] as const;

const rankingViews = ["district", "empathy"] as const;
type RankingView = (typeof rankingViews)[number];

const rankingViewLabels = {
  district: "지역 순위",
  empathy: "공감 순위",
} as const satisfies Record<RankingView, string>;

type RankingsPhoneProps = {
  className?: string;
};

export function RankingsPhone({ className = "" }: RankingsPhoneProps) {
  const [activeView, setActiveView] = useState<RankingView>("district");
  const phoneClassName = ["phone-frame", "rankings-phone", className].filter(Boolean).join(" ");

  return (
    <div className={phoneClassName} data-rankings-phone="true">
      <span className="phone-interaction-hint rankings-interaction-hint" aria-hidden="true">탭해서 순위를 전환해보세요</span>
      <div className="phone-rim">
        <div className="phone-screen rankings-phone-screen">
          <div className="phone-status"><span>9:41</span><span>● ●</span></div>
          <div className="phone-brand"><strong>모두의 한숨</strong><span /></div>

          <div className="rankings-app-scene">
            <header className="rankings-app-header">
              <div>
                <small>오늘의 한숨 리포트</small>
                <h3>대한민국 한숨 순위</h3>
              </div>
              <span className="rankings-live"><i /> 방금 업데이트</span>
            </header>

                <div aria-label="순위 종류" className="ranking-view-tabs" role="tablist">
              {rankingViews.map((view) => (
                <button
                  aria-controls={`ranking-panel-${view}`}
                  aria-selected={activeView === view}
                  data-ranking-category-tab="true"
                  id={`ranking-tab-${view}`}
                  key={view}
                  onClick={() => setActiveView(view)}
                  role="tab"
                  type="button"
                >
                  {rankingViewLabels[view]}
                </button>
                  ))}
                </div>
                <article
              aria-labelledby="ranking-tab-district"
              className="rankings-phone-panel district-rankings"
              hidden={activeView !== "district"}
              id="ranking-panel-district"
              role="tabpanel"
            >
              <div className="rankings-panel-title">
                <h4>지역구별 한숨 순위</h4>
                <span>한숨 수 기준</span>
              </div>
              <ol>
                {districtRankings.map(([district, count], index) => (
                  <li key={district}>
                    <span className="rank-number">{index + 1}</span>
                    <strong>{district}</strong>
                    <b>{count}</b>
                    <span className="rank-meter" aria-hidden="true"><i /></span>
                  </li>
                ))}
              </ol>
            </article>

            <article
              aria-labelledby="ranking-tab-empathy"
              className="rankings-phone-panel empathy-rankings"
              hidden={activeView !== "empathy"}
              id="ranking-panel-empathy"
              role="tabpanel"
            >
              <div className="rankings-panel-title">
                <h4>이번 주 Best 공감 한숨</h4>
                <span>공감 수 기준</span>
              </div>
              <ol>
                {empathyRankings.map(([name, district, empathy], index) => (
                  <li key={`${name}-${district}`}>
                    <span className="top-label">{index + 1}</span>
                    <span className="empathy-person"><strong>{name}</strong><small>{district}</small></span>
                    <span className="sigh-listen" aria-hidden="true"><i /></span>
                    <b>{empathy}</b>
                  </li>
                ))}
              </ol>
            </article>

            <nav aria-label="앱 주요 메뉴" className="rankings-app-nav">
              <span data-ranking-app-nav-item="true">
                <svg aria-hidden="true" viewBox="0 0 20 20"><path d="M3 4.5 7.5 2l5 2.5L17 2v13.5L12.5 18l-5-2.5L3 18V4.5Zm4.5-2v13m5-11v13" /></svg>
                지도
              </span>
              <span aria-current="page" data-ranking-app-nav-active="true" data-ranking-app-nav-item="true">
                <svg aria-hidden="true" viewBox="0 0 20 20"><path d="M3 16V9h3v7H3Zm5.5 0V4h3v12h-3Zm5.5 0V7h3v9h-3Z" /></svg>
                순위
              </span>
              <span data-ranking-app-nav-item="true">
                <svg aria-hidden="true" viewBox="0 0 20 20"><path d="M10 10.2a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8Zm-6 6.4c.6-3 2.6-4.7 6-4.7s5.4 1.7 6 4.7" /></svg>
                내 한숨
              </span>
            </nav>
          </div>
          <div className="home-indicator" />
        </div>
      </div>
    </div>
  );
}
