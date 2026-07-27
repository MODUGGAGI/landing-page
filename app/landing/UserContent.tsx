import { peopleFeatures } from "./content";
import { PhoneFrame, SighIntensityDemo } from "./ProductVisuals";
import { RankingsBoard } from "./RankingsBoard";

export function UserContent() {
  return (
    <div className="mode-content user-content" data-mode-content="people">
      <section className="editorial-section warm-section">
        <div className="section-heading">
          <p className="section-kicker">한숨이 필요한 순간</p>
          <h2>긴 설명은 없어도 돼요.<br />지금의 숨이면 충분하니까.</h2>
          <p>
            힘들다는 말을 꺼낼 기운조차 없는 날, 한숨은 가장 짧고 솔직한 기록이 됩니다.
            우리는 그 한숨을 경쟁시키지 않고, 지도 위에 조용히 머물게 합니다.
          </p>
        </div>
        <div className="phone-gallery" aria-label="새롭게 디자인한 모바일 앱 화면 예시">
          <PhoneFrame scene="overview" className="gallery-phone gallery-phone-overview" />
          <PhoneFrame scene="map" className="gallery-phone gallery-phone-detail" />
        </div>
        <SighIntensityDemo />
      </section>

      <RankingsBoard />

      <section className="feature-section paper-section">
        <div className="section-heading compact-heading">
          <p className="section-kicker">한숨을 남기는 방식</p>
          <h2>가볍게 남기고,<br />조용히 연결돼요.</h2>
        </div>
        <div className="feature-grid">
          {peopleFeatures.map((feature, index) => (
            <article className={`feature-card feature-${index + 1}`} key={feature.title}>
              <span className={`feature-mark mark-${feature.accent}`} aria-hidden="true" />
              <p>{String(index + 1).padStart(2, "0")}</p>
              <h3>{feature.title}</h3>
              <span>{feature.description}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="safety-section dark-section">
        <div className="safety-orbit" aria-hidden="true">
          <span className="orbit-core" />
          <span className="orbit-line orbit-one" />
          <span className="orbit-line orbit-two" />
        </div>
        <div className="section-heading safety-copy">
          <p className="section-kicker">익명이어도 안전하게</p>
          <h2>당신의 위치보다<br />마음이 먼저 보여야 하니까.</h2>
          <p>
            정확한 GPS 좌표는 공개하지 않습니다. 글과 녹음은 자동 필터와 신고 기능으로 함께
            관리하고, 원하지 않는 한숨은 다시 마주치지 않도록 합니다.
          </p>
        </div>
      </section>
    </div>
  );
}
