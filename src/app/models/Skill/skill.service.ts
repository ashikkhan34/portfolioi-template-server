import { skillModel } from "./skill.model.js";
import type { ISkill } from "./skill.interface.js";

// 🔹 Create Skill
const createSkillService = async (payload: ISkill) => {
  const skill = await skillModel.create(payload);
  return skill;
};

// 🔹 Get All Skills
const getAllSkillsService = async () => {
  const skills = await skillModel.find();
  return skills;
};

// 🔹 Get Single Skill by ID
const getSkillByIdService = async (id: string) => {
  const skill = await skillModel.findById(id);
  return skill;
};

// 🔹 Update Skill
const updateSkillService = async (id: string, payload: Partial<ISkill>) => {
  const updated = await skillModel.findByIdAndUpdate(id, payload, { new: true });
  return updated;
};

// 🔹 Delete Skill
const deleteSkillService = async (id: string) => {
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
