import { model, Schema } from "mongoose";
const UserSchema = new Schema({
    name: { type: String, required: true },
    title: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: String,
    location: String,
    about: { type: Schema.Types.ObjectId, ref: "About", required: true },
    skills: [{ type: Schema.Types.ObjectId, ref: "Skill" }],
    projects: [{ type: Schema.Types.ObjectId, ref: "Project" }],
    experiences: [{ type: Schema.Types.ObjectId, ref: "Experience" }],
    education: {
        type: Schema.Types.ObjectId,
        ref: "Education",
        required: true,
    },
    socialLinks: [{ type: Schema.Types.ObjectId, ref: "SocialLink" }],
}, { timestamps: true });
export const portfolioDataModel = model("User", UserSchema);
//# sourceMappingURL=portfolioData.model.js.map