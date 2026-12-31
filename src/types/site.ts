export interface SiteConfig {
  name: string;
  fullName: string;
  vision: string;
  mission: string;
  footer: string;
  search: { title: string; description: string };
  socials: {
    linkedin: string;
    twitter: string;
    github: string;
  };
  contact: {
    email: string;
    phone: string;
    address: string;
  };
}
