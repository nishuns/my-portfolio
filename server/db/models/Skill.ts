import mongoose, { Schema, Document } from 'mongoose';

export interface ISkill extends Document {
  category: string;
  icon: string;
  skills: string[];
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const SkillSchema = new Schema<ISkill>(
  {
    category: { type: String, required: true },
    icon: { type: String, required: true },
    skills: [{ type: String, required: true }],
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

export const Skill = mongoose.model<ISkill>('Skill', SkillSchema);
