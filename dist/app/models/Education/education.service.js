import { educationModel } from "./education.model.js";
// 🔹 Create new education
export const createEducationService = async (payload) => {
    const education = await educationModel.create(payload);
    return education;
};
// 🔹 Get all education records
export const getAllEducationService = async () => {
    const educationList = await educationModel.find();
    return educationList;
};
// 🔹 Get single education by ID
export const getSingleEducationService = async (id) => {
    const education = await educationModel.findById(id);
    return education;
};
// 🔹 Update education
export const updateEducationService = async (id, payload) => {
    const updatedEducation = await educationModel.findByIdAndUpdate(id, payload, { new: true });
    return updatedEducation;
};
// 🔹 Delete education
export const deleteEducationService = async (id) => {
    const deletedEducation = await educationModel.findByIdAndDelete(id);
    return deletedEducation;
};
//# sourceMappingURL=education.service.js.map