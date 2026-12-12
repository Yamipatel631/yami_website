export interface ProfileData {
  fullName: string;
  initials: string;
  professionalTitle: string;
  defaultRoleHeadline: string;
  /**
   * Optional confirmed experience duration (e.g. "1.5 Years").
   * Keep null until an exact duration is confirmed so no unsupported figure is published.
   */
  experienceDuration: string | null;
  heroBadge: string;
  heroHeadlinePrefix: string;
  heroHeadlineHighlight: string;
  heroHeadlineSuffix: string;
  heroSupportingText: string;
  professionalHeadline: string;
  alternativeHeadline: string;
  introduction: string[];
  aboutDetails: {
    role: string;
    location: string;
    primaryFocus: string;
    additionalKnowledge: string;
    workPreference: string;
  };
  contact: {
    email: string;
    phoneDisplay: string;
    whatsappNumber: string;
    whatsappPrefilledMessage: string;
    location: string;
    linkedinUrl: string;
    githubUrl: string;
    existingPortfolioUrl: string;
    availability: string;
  };
  resume: {
    path: string;
    filename: string;
  };
}
