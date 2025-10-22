import { model, Schema } from "mongoose";
const ExperienceSchema = new Schema({
    company: { type: String, required: true },
    position: { type: String, required: true },
    duration: { type: String, required: true },
    description: String,
    technologies: [String],
});
export const experienceModel = model('experience', ExperienceSchema);
//# sourceMappingURL=experience.model.js.map