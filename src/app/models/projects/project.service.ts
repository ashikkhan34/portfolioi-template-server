import type { IProject } from "./project.interface.js";
import { projectModel } from "./project.model.js";


// 🔹 Create Project
const createProjectService = async (payload: IProject) => {
  const project = await projectModel.create(payload);
  return project;
};

// 🔹 Get All Projects
const getAllProjectsService = async () => {
  const projects = await projectModel.find();
  return projects;
};

// 🔹 Get Single Project
const getProjectByIdService = async (id: string) => {
  const project = await projectModel.findById(id);
  return project;
};

// 🔹 Update Project
const updateProjectService = async (id: string, payload: Partial<IProject>) => {
  const project = await projectModel.findByIdAndUpdate(id, payload, { new: true });
  return project;
};

// 🔹 Delete Project
const deleteProjectService = async (id: string) => {
  const project = await projectModel.findByIdAndDelete(id);
  return project;
};

export const projectService = {
  createProjectService,
  getAllProjectsService,
  getProjectByIdService,
  updateProjectService,
  deleteProjectService,
};
