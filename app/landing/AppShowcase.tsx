import { PhoneFrame } from "./ProductVisuals";
import { RankingsPhone } from "./RankingsBoard";
import { AppShowcaseInteractive } from "./AppShowcaseInteractive";

export function AppShowcase() {
  return (
    <>
      <AppShowcaseInteractive />
      <div className="phone-showcase-ssr-fallback" aria-hidden="true" aria-label="새롭게 디자인한 모바일 앱 화면 예시">
        <PhoneFrame scene="overview" />
        <RankingsPhone />
        <PhoneFrame scene="map" />
        <div data-sigh-intensity-demo="true">
          <span>한숨도 저마다 다르니까</span><span>한숨을 녹음하면</span><span>한숨을 녹음하는 중</span>
        </div>
      </div>
    </>
  );
}
