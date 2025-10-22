import { skillService } from "./skill.service.js";
// 🔹 Create
const createSkillController = async (req, res) => {
    try {
        const skill = await skillService.createSkillService(req.body);
        res.status(201).json({
            success: true,
            message: "Skill added successfully",
            data: skill,
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Failed to add skill" });
    }
};
// 🔹 Get All
const getAllSkillsController = async (_req, res) => {
    try {
        const skills = await skillService.getAllSkillsService();
        res.status(200).json({ success: true, data: skills });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Failed to fetch skills" });
    }
};
// 🔹 Get One
const getSkillByIdController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const skill = await skillService.getSkillByIdService(id);
        if (!skill) {
            return res.status(404).json({ success: false, message: "Skill not found" });
        }
        res.status(200).json({ success: true, data: skill });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Failed to fetch skill" });
    }
};
// 🔹 Update
const updateSkillController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const updated = await skillService.updateSkillService(id, req.body);
        res.status(200).json({ success: true, message: "Skill updated", data: updated });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Failed to update skill" });
    }
};
// 🔹 Delete
const deleteSkillController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        await skillService.deleteSkillService(id);
        res.status(200).json({ success: true, message: "Skill deleted successfully" });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Failed to delete skill" });
    }
};
export const skillController = {
    createSkillController,
    getAllSkillsController,
    getSkillByIdController,
    updateSkillController,
    deleteSkillController
};
//# sourceMappingURL=skill.controller.js.map