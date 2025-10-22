import { model, Schema } from "mongoose";
import type { ISocialLink } from "./socialLInk.interface.js";

const SocialLinkSchema = new Schema<ISocialLink>({
  platform: { type: String, required: true },
  url: { type: String, required: true },
  icon: { type: String, required: true },
});

export const socialLinkModel = model<ISocialLink>('model',SocialLinkSchema)