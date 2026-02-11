import { useQuery } from '@tanstack/react-query';
import { portfolioConfig as fallbackConfig } from '@/portfolio-config';

export interface PortfolioConfig {
  personal: {
    name: string;
    title: string;
    tagline: string;
    bio: string;
    email: string;
    phone: string;
    location: string;
    experience: string;
    specialization: string;
    detailedBio: string;
    professionalFocus: string;
  };
  social: {
    github: string;
    linkedin: string;
    email: string;
    portfolio: string;
  };
  sections: Array<{
    id: string;
    title: string;
    bg: string;
    image: string;
    type: string;
  }>;
  experience: Array<{
    id: number;
    title: string;
    company: string;
    period: string;
    responsibilities: string[];
  }>;
  skills: Array<{
    category: string;
    icon: string;
    skills: string[];
  }>;
  projects: Array<{
    id: number;
    title: string;
    description: string;
    technologies: string[];
    demoUrl: string;
    codeUrl: string;
  }>;
  achievements: Array<{
    id: number;
    title: string;
    description: string;
    year: string;
  }>;
  blogs: Array<{
    id: number;
    title: string;
    description: string;
    date: string;
    url: string;
  }>;
}

async function fetchPortfolioConfig(): Promise<PortfolioConfig> {
  // If we're in production (e.g., GH Pages), we should just use the bundled config
  // as there is no backend server to fetch from.
  if (import.meta.env.PROD) {
    return fallbackConfig as PortfolioConfig;
  }

  try {
    const response = await fetch('/api/portfolio/config');

    if (!response.ok) {
      console.warn('Failed to fetch config from API, using bundled config');
      return fallbackConfig as PortfolioConfig;
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.warn('Error fetching config, using bundled config:', error);
    return fallbackConfig as PortfolioConfig;
  }
}

export function usePortfolioConfig() {
  return useQuery({
    queryKey: ['portfolio-config'],
    queryFn: fetchPortfolioConfig,
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: false, // Don't retry on failure, just use fallback
    // Use fallback config as initial data
    initialData: fallbackConfig as PortfolioConfig,
  });
}
