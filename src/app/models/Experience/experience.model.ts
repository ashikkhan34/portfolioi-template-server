import { model, Schema } from "mongoose";
import type { IExperience } from "./experience.interface.js";

 const ExperienceSchema = new Schema<IExperience>({
  company: { type: String, required: true },
  position: { type: String, required: true },
  duration: { type: String, required: true },
  description: String,
  technologies: [String],
});


export const experienceModel = model<IExperience>('experience', ExperienceSchema)