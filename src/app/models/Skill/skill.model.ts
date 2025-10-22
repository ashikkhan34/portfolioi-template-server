import { model, Schema } from "mongoose";
import type { ISkill } from "./skill.interface.js";



const SkillSchema = new Schema<ISkill>({
  name: { type: String, required: true },
  level: String,
  icon: String,
  category: String,
});

export const skillModel = model<ISkill>('skill',SkillSchema)