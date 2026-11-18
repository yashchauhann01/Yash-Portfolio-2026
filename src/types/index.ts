export interface PrivateContactDetails {
  phone: string;
  email: string;
}

export interface SocialLinks {
  linkedin: string;
  github: string;
  leetcode: string;
  codechef: string;
  hackerrank: string;
}

export interface PersonalInfo {
  name: string;
  location: string;
  roles: string[];
  headline: string;
  about: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  location: string;
  degree: string;
  fieldOfStudy?: string;
  startYear: string;
  endYear: string;
  expectedYearConfirmation: string;
  percentage?: string;
  details?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  locationType: string;
  startDate: string;
  endDate: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  duration: string;
  technologies: string[];
  description: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  role?: string;
  organization: string;
  date: string;
  type: "hackathon" | "certification" | "internship-equivalent" | "competitive";
}

export interface PublicPortfolioData {
  personalInfo: PersonalInfo;
  socialLinks: SocialLinks;
  education: EducationItem[];
  skills: SkillGroup[];
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
}

