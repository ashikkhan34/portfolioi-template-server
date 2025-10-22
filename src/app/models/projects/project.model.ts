import { model, Schema } from "mongoose";
import type { IProject } from "./project.interface.js";


const ProjectSchema = new Schema<IProject>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: String,
  liveLink: String,
  githubLink: String,
  techStack: [String],
});

export const projectModel = model<IProject>('project',ProjectSchema)