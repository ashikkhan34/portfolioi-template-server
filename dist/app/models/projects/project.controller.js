import { projectService } from "./project.service.js";
// 🔹 Create
const createProjectController = async (req, res) => {
    try {
        const project = await projectService.createProjectService(req.body);
        res.status(201).json({
            success: true,
            message: "Project added successfully",
            data: project,
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Failed to add project" });
    }
};
// 🔹 Get All
const getAllProjectsController = async (_req, res) => {
    try {
        const projects = await projectService.getAllProjectsService();
        res.status(200).json({ success: true, data: projects });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Failed to fetch projects" });
    }
};
// 🔹 Get One
const getProjectByIdController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const project = await projectService.getProjectByIdService(id);
        if (!project) {
            return res.status(404).json({ success: false, message: "Project not found" });
        }
        res.status(200).json({ success: true, data: project });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Failed to fetch project" });
    }
};
// 🔹 Update
const updateProjectController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const updated = await projectService.updateProjectService(id, req.body);
        res.status(200).json({ success: true, message: "Project updated", data: updated });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Failed to update project" });
    }
};
// 🔹 Delete
const deleteProjectController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        await projectService.deleteProjectService(id);
        res.status(200).json({ success: true, message: "Project deleted successfully" });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Failed to delete project" });
    }
};
export const projectController = {
    createProjectController,
    getAllProjectsController,
    getProjectByIdController,
    updateProjectController,
    deleteProjectController
};
//# sourceMappingURL=project.controller.js.map