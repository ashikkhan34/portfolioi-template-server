import { model, Schema } from "mongoose";
const SocialLinkSchema = new Schema({
    platform: { type: String, required: true },
    url: { type: String, required: true },
    icon: { type: String, required: true },
});
export const socialLinkModel = model('model', SocialLinkSchema);
//# sourceMappingURL=socialLInk.model.js.map