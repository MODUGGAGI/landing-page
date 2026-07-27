import { audienceChoices } from "./content";
import type { AudienceMode } from "./types";

type AudienceGateProps = {
  readonly isOpen: boolean;
  readonly onChoose: (mode: AudienceMode) => void;
};

export function AudienceGate({ isOpen, onChoose }: AudienceGateProps) {
  return (
    <div
      className="audience-gate"
      data-audience-gate="true"
      data-open={isOpen}
      aria-hidden={!isOpen}
    >
      <div className="gate-atmosphere" aria-hidden="true">
        <span className="gate-breath gate-breath-one" />
        <span className="gate-breath gate-breath-two" />
      </div>
      <div className="gate-inner">
        <p className="gate-kicker">내가 제일 힘들어</p>
        <h1>어떤 마음으로<br />여기에 왔나요?</h1>
        <div className="audience-choices">
          {audienceChoices.map((choice) => (
            <button
              className="audience-choice"
              key={choice.mode}
              type="button"
              onClick={() => onChoose(choice.mode)}
              disabled={!isOpen}
            >
              <span className="choice-index" aria-hidden="true">
                {choice.mode === "people" ? "01" : "02"}
              </span>
              <span className="choice-copy">
                <span className="choice-eyebrow">{choice.eyebrow}</span>
                <strong>{choice.title}</strong>
                <span>{choice.description}</span>
              </span>
              <span className="choice-arrow" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
