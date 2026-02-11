import mongoose, { Schema, Document } from 'mongoose';

export interface IExperience extends Document {
  title: string;
  company: string;
  period: string;
  responsibilities: string[];
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const ExperienceSchema = new Schema<IExperience>(
  {
    title: { type: String, required: true },
    company: { type: String, required: true },
    period: { type: String, required: true },
    responsibilities: [{ type: String, required: true }],
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

export const Experience = mongoose.model<IExperience>('Experience', ExperienceSchema);
