import { peopleFeatures } from "./content";
import { AppShowcase } from "./AppShowcase";

export function UserContent() {
  return (
    <div className="mode-content user-content" data-mode-content="people">
      <section className="editorial-section builder-intro">
        <div className="builder-statement">
          <h2><span>힘든 감정을 나누고 싶어도,</span><br />쉽게 말하기 어렵습니다.</h2>
        </div>
        <div className="builder-manifesto">
          <p>
            힘든 감정을 나누면 위로가 될 수 있지만, 주변 사람에게 직접 말하기는 부담스럽습니다.<br />
            그래서 모두의 한숨은 익명 한숨과 짧은 고민을 남기고, 다른 사람의 마음을 구경한 뒤
            자연스럽게 자신의 기록으로 이어지는 서비스를 만듭니다.
          </p>
        </div>
      </section>

      <section className="editorial-section warm-section">
        <AppShowcase />
      </section>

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
