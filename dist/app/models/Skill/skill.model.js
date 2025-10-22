import { model, Schema } from "mongoose";
const SkillSchema = new Schema({
    name: { type: String, required: true },
    level: String,
    icon: String,
    category: String,
});
export const skillModel = model('skill', SkillSchema);
//# sourceMappingURL=skill.model.js.map