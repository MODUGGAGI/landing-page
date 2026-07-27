import { SighGlyph } from "./SighGlyph";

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

export function RankingsBoard() {
  return (
    <section className="rankings-showcase" data-rankings-board="true">
      <div className="section-heading rankings-heading">
        <p className="section-kicker">지역의 흐름과 이번 주의 한숨</p>
        <h2>어디가 가장 지쳤는지,<br />어떤 한숨에 마음이 닿았는지.</h2>
        <p>지역별 한숨 수는 계속 갱신되고, 공감을 많이 받은 익명의 한숨은 이번 주 순위에서 함께 들을 수 있어요.</p>
      </div>

      <div className="rankings-board">
        <header className="rankings-board-header">
          <span className="rankings-board-mark" aria-hidden="true"><SighGlyph /></span>
          <div>
            <small>오늘의 한숨 리포트</small>
            <strong>대한민국 한숨 종합 순위</strong>
          </div>
          <span className="rankings-live"><i /> 계속 업데이트 중</span>
        </header>

        <div className="rankings-columns">
          <article className="rankings-panel district-rankings">
            <div className="rankings-panel-title">
              <h3>지역구별 한숨 순위</h3>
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

          <article className="rankings-panel empathy-rankings">
            <div className="rankings-panel-title">
              <h3>이번 주 Best 공감 한숨</h3>
              <span>공감 수 기준</span>
            </div>
            <ol>
              {empathyRankings.map(([name, district, empathy], index) => (
                <li key={`${name}-${district}`}>
                  <span className="top-label">TOP {index + 1}</span>
                  <span className="empathy-person"><strong>{name}</strong><small>{district}</small></span>
                  <span className="sigh-listen" aria-hidden="true"><i /></span>
                  <b>공감 {empathy}</b>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </div>
    </section>
  );
}
