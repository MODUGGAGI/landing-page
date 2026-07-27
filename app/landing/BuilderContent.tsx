import { builderChallenges, builderContracts, builderRoles } from "./content";

export function BuilderContent() {
  return (
    <div className="mode-content builder-content" data-mode-content="builders">
      <section className="editorial-section builder-intro">
        <div className="builder-statement">
          <p className="section-kicker">우리가 풀고 싶은 문제</p>
          <h2>기술을 보여주기 위한 기능보다,<br />감정을 지키기 위한 판단을 만듭니다.</h2>
        </div>
        <div className="builder-manifesto">
          <p>
            한숨 하나를 지도에 올리는 일은 단순해 보입니다. 하지만 위치를 어디까지 흐릴지,
            수많은 핀을 어떻게 보여줄지, 실시간 순위를 언제 갱신할지, 자동 필터가 놓친
            콘텐츠를 어떻게 다룰지는 모두 제품의 태도가 됩니다.
          </p>
          <span>정답이 정해진 기술 스택보다, 함께 판단할 문제를 먼저 꺼냅니다.</span>
        </div>
      </section>

      <section className="challenge-section paper-section">
        <div className="section-heading compact-heading">
          <p className="section-kicker">함께 만날 기술적 도전</p>
          <h2>작게 시작하고,<br />데이터와 함께 진화해요.</h2>
        </div>
        <div className="challenge-grid">
          {builderChallenges.map((challenge, index) => (
            <article className={`challenge-card challenge-${index + 1}`} key={challenge.title}>
              <span className={`challenge-symbol symbol-${challenge.accent}`} aria-hidden="true" />
              <p>{String(index + 1).padStart(2, "0")}</p>
              <h3>{challenge.title}</h3>
              <span>{challenge.description}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="role-section dark-section">
        <div className="section-heading role-heading">
          <p className="section-kicker">각자의 자리에서 얻는 경험</p>
          <h2>하나의 한숨이<br />서비스가 되기까지.</h2>
        </div>
        <div className="role-grid">
          {builderRoles.map((role) => (
            <article className="role-card role-card-detail" key={role.title}>
              <div className="role-card-head">
                <h3>{role.title}</h3>
                <p>{role.summary}</p>
                <ul className="role-keywords" aria-label={`${role.title} 기술 키워드`}>
                  {role.keywords.map((keyword) => <li key={keyword}>{keyword}</li>)}
                </ul>
              </div>
              <div className="role-lists">
                <div className="role-list">
                  <h4>이런 걸 만들어요</h4>
                  <ul>
                    {role.build.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
                <div className="role-list">
                  <h4>이런 걸 얻어가요</h4>
                  <ul>
                    {role.gain.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contract-section dark-section">
        <div className="section-heading compact-heading">
          <p className="section-kicker">함께 정하는 규칙</p>
          <h2><span>정답이 없는</span><span>문제는</span><span>앱과 서버가</span><span>같이 정해요.</span></h2>
        </div>
        <ul className="contract-list">
          {builderContracts.map((contract, index) => (
            <li key={contract}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{contract}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="decision-section warm-section">
        <p className="section-kicker">기술 선택의 기준</p>
        <h2>클러스터링도, SSE도<br />필요해지는 순간에 선택합니다.</h2>
        <p>
          초기에는 지역구 집계와 폴링처럼 이해하기 쉬운 방식으로 시작합니다. 데이터가 늘고
          사용자의 기다림이 보일 때 현재 뷰포트 조회, 서버 집계, SSE를 비교합니다. 기술의
          이름보다 선택의 근거와 개선 전후를 함께 남깁니다.
        </p>
        <div className="decision-flow" aria-label="점진적인 기술 선택 흐름">
          <span>작은 MVP</span><i /><span>관측</span><i /><span>병목 발견</span><i /><span>근거 있는 개선</span>
        </div>
      </section>
    </div>
  );
}
