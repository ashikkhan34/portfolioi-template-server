import { skillModel } from "./skill.model.js";
// 🔹 Create Skill
const createSkillService = async (payload) => {
    const skill = await skillModel.create(payload);
    return skill;
};
// 🔹 Get All Skills
const getAllSkillsService = async () => {
    const skills = await skillModel.find();
    return skills;
};
// 🔹 Get Single Skill by ID
const getSkillByIdService = async (id) => {
    const skill = await skillModel.findById(id);
    return skill;
};
// 🔹 Update Skill
const updateSkillService = async (id, payload) => {
    const updated = await skillModel.findByIdAndUpdate(id, payload, { new: true });
    return updated;
};
// 🔹 Delete Skill
const deleteSkillService = async (id) => {
    const deleted = await skillModel.findByIdAndDelete(id);
    return deleted;
};
export const skillService = {
    createSkillService,
    getAllSkillsService,
    getSkillByIdService,
    updateSkillService,
    deleteSkillService,
};
//# sourceMappingURL=skill.service.js.map