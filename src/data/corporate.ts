import type { Metric, ProjectImage } from "./projects";

export type Leader = {
  approved: boolean;
  verified: boolean;
  name: string;
  designation: string;
  biography: string;
  responsibilities: string;
  portrait: ProjectImage;
  profile?: string;
};

// Only separately cleared parent-company material belongs here.
export const leadership: Leader[] = [];
export const corporateResults: Metric[] = [];
