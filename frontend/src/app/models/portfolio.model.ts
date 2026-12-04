export interface PortfolioProfile {
  name: string;
  firstName: string;
  lastName: string;
  photoUrl?: string;
  roles: string[];
  heroDesc: string;
  aboutSub: string;
  aboutBio1: string;
  aboutBio2: string;
  dob: string;
  location: string;
  fullAddress: string;
  languages: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  experience: {
    duration: string;
    title: string;
    company: string;
    points: string[];
  }[];
  education: {
    periodAndScore: string;
    degree: string;
    institution: string;
  }[];
  certifications: {
    title: string;
    issuer: string;
    icon: string;
    isAchievement: boolean;
  }[];
  skills: {
    languages: { name: string; level: number }[];
    web: { name: string; level: number }[];
    databasesAndTools: { name: string; level: number }[];
    coreConcepts: string[];
  };
  projects: {
    title: string;
    description: string;
    icon: string;
    tech: string[];
    githubUrl: string;
    liveUrl?: string;
    featured: boolean;
  }[];
}
