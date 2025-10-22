import type { IExperience } from "./experience.interface.js";
import { experienceModel } from "./experience.model.js";

// 🔹 Create Experience
const createExperienceService = async (payload: IExperience) => {
  const experience = await experienceModel.create(payload);
  return experience;
};

// 🔹 Get All Experiences
const getAllExperienceService = async () => {
  const experiences = await experienceModel.find();
  return experiences;
};

const getAExperienceService = async(id:string) =>{
    const experience = await experienceModel.findById(id)
    return experience
}

const updateExperienceService = async(id:string, payload:Partial<IExperience>)=>{
    const update = await experienceModel.findByIdAndUpdate(id, payload,{new:true})
    return update
}

// 🔹 Delete Experience
const deleteExperienceService = async (id: string) => {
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
