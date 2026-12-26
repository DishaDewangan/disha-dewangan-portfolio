import rawProjects from "./projects.json";

export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  images: string[];
  tags: string[];
  techStack: string[];
  category: string;
  featured: boolean;
  githubUrl?: string;
  liveUrl?: string;
  features: string[];
  challenges: string[];
  metrics: {
    value: string;
    label: string;
    description?: string;
  }[];
  implementation: {
    approach: string;
    technologies: {
      name: string;
      reason: string;
    }[];
  };
  architecture?: string;
  documentation: Record<string, any>;
  repoNotes?: Record<string, any>;
}

// Keep the featured portfolio aligned with Disha's README and resume.
const featuredProjectIds = [
  "matchhire",
  "intervue",
  "agenthive",
  "greenfield",
  "learnitt",
  "calorix",
  "visionwrite",
];

export const projectsData = featuredProjectIds
  .map((id) => (rawProjects as Project[]).find((project) => project.id === id))
  .filter((project): project is Project => Boolean(project));
