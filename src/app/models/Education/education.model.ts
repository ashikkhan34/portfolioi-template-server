import { model, Schema } from "mongoose";
import type { IEducation } from "./education.interface.js";

const EducationSchema = new Schema<IEducation>({
  institution: { type: String, required: true },
  degree: { type: String, required: true },
  field: { type: String, required: true },
  startYear: { type: String, required: true },
  endYear: String,
});

export const educationModel = model<IEducation>('education',EducationSchema)