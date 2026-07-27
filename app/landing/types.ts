export const audienceModes = ["people", "builders"] as const;

export type AudienceMode = (typeof audienceModes)[number];

export type AudienceChoice = {
  readonly mode: AudienceMode;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
};

export type Feature = {
  readonly title: string;
  readonly description: string;
  readonly accent: string;
};
