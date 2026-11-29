export interface Project {
  name: string;
  description: string;
  technologies: string[];
  href?: string;
  image?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  description: string;
  period?: string;
}
