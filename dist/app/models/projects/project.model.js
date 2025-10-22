import { model, Schema } from "mongoose";
const ProjectSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    image: String,
    liveLink: String,
    githubLink: String,
    techStack: [String],
});
export const projectModel = model('project', ProjectSchema);
//# sourceMappingURL=project.model.js.map