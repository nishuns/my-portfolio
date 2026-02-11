import mongoose, { Schema, Document } from 'mongoose';

export interface ISettings extends Document {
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
  updatedAt: Date;
}

const SettingsSchema = new Schema<ISettings>(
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
  },
  {
    timestamps: true,
  }
);

export const Settings = mongoose.model<ISettings>('Settings', SettingsSchema);
