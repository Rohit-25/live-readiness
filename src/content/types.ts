export type CloudServices = {
  azure: string;
  aws: string;
  gcp: string;
};

export type Point = {
  id: string;
  title: string;
  summary: string;
  why: string;
  ifMissed: string;
  example: string;
  gain: string;
  note?: string;
  onlyIf?: string;
  owner: string;
  goodEnough: string;
  howOften: string;
  proof: string;
  onCloud?: CloudServices;
  avoid?: CloudServices | string;
};

export type Step = {
  id: string;
  title: string;
  teaser: string;
  intro: string;
  outcome: string;
  group?: string;
  onlyIf?: string;
  points: Point[];
};

export type Stage = {
  id: string;
  label: string;
  title: string;
  intro: string;
  steps: Step[];
};

export function services(azure: string, aws: string, gcp: string): CloudServices {
  return { azure, aws, gcp };
}
