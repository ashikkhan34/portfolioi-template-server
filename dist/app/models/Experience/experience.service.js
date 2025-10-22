import { experienceModel } from "./experience.model.js";
// 🔹 Create Experience
const createExperienceService = async (payload) => {
    const experience = await experienceModel.create(payload);
    return experience;
};
// 🔹 Get All Experiences
const getAllExperienceService = async () => {
    const experiences = await experienceModel.find();
    return experiences;
};
const getAExperienceService = async (id) => {
    const experience = await experienceModel.findById(id);
    return experience;
};
const updateExperienceService = async (id, payload) => {
    const update = await experienceModel.findByIdAndUpdate(id, payload, { new: true });
    return update;
};
// 🔹 Delete Experience
const deleteExperienceService = async (id) => {
    const result = await experienceModel.findByIdAndDelete(id);
    return result;
};
export const experienceService = {
    createExperienceService,
    getAllExperienceService,
    deleteExperienceService,
    getAExperienceService,
    updateExperienceService
};
//# sourceMappingURL=experience.service.js.map