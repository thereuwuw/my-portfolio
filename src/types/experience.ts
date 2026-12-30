export interface Experience {
  id: string;
  organization: string;
  position: string;
  period: string;
  description: string;
  contributions: string[];
  /** Shown on the homepage when true. */
  highlighted: boolean;
  /** Marks template entries so they are never presented as real history. */
  isPlaceholder: boolean;
}

export interface Education {
  id: string;
  institution: string;
  major: string;
  period: string;
  activities: string[];
  achievements: string[];
  isPlaceholder: boolean;
}
