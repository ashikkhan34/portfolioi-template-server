import { model, Schema } from "mongoose";
const EducationSchema = new Schema({
    institution: { type: String, required: true },
    degree: { type: String, required: true },
    field: { type: String, required: true },
    startYear: { type: String, required: true },
    endYear: String,
});
export const educationModel = model('education', EducationSchema);
//# sourceMappingURL=education.model.js.map