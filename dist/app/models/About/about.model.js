import { model, Schema } from "mongoose";
const AboutSchema = new Schema({
    name: { type: String, required: true },
    bio: { type: String, required: true },
    profileImage: { type: String, required: true },
    resumeUrl: String,
});
export const aboutModel = model("about", AboutSchema);
//# sourceMappingURL=about.model.js.map