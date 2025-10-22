import { model, Schema } from "mongoose";
import type { IAbout } from "./about.interface.js";

const AboutSchema = new Schema<IAbout>({
  name: { type: String, required: true },
  bio: { type: String, required: true },
  profileImage: { type: String, required: true },
  resumeUrl: String,
});

export const aboutModel = model<IAbout>("about", AboutSchema);
