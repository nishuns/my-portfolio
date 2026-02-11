import mongoose, { Schema, Document } from 'mongoose';

export interface IPortfolioConfig extends Document {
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
  updatedAt: Date;
}

const PortfolioConfigSchema = new Schema<IPortfolioConfig>(
  {
    personal: {
      name: { type: String, required: true },
      title: { type: String, required: true },
      tagline: { type: String, required: true },
      bio: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      location: { type: String, required: true },
      experience: { type: String, required: true },
      specialization: { type: String, required: true },
      detailedBio: { type: String, required: true },
      professionalFocus: { type: String, required: true },
    },
    social: {
      github: { type: String, required: true },
      linkedin: { type: String, required: true },
      email: { type: String, required: true },
      portfolio: { type: String, required: true },
    },
    sections: [
      {
        id: { type: String, required: true },
        title: { type: String, required: true },
        bg: { type: String, required: true },
        image: { type: String, required: true },
        type: { type: String, required: true },
      },
    ],
    experience: [
      {
        id: { type: Number, required: true },
        title: { type: String, required: true },
        company: { type: String, required: true },
        period: { type: String, required: true },
        responsibilities: [{ type: String, required: true }],
      },
    ],
    skills: [
      {
        category: { type: String, required: true },
        icon: { type: String, required: true },
        skills: [{ type: String, required: true }],
      },
    ],
    projects: [
      {
        id: { type: Number, required: true },
        title: { type: String, required: true },
        description: { type: String, required: true },
        technologies: [{ type: String, required: true }],
        demoUrl: { type: String, required: true },
        codeUrl: { type: String, required: true },
      },
    ],
    achievements: [
      {
        id: { type: Number, required: true },
        title: { type: String, required: true },
        description: { type: String, required: true },
        year: { type: String, required: true },
      },
    ],
    blogs: [
      {
        id: { type: Number, required: true },
        title: { type: String, required: true },
        description: { type: String, required: true },
        date: { type: String, required: true },
        url: { type: String, required: true },
      },
    ],
  },
  {
    timestamps: true,
  }
);

export const PortfolioConfig = mongoose.model<IPortfolioConfig>(
  'PortfolioConfig',
  PortfolioConfigSchema
);
