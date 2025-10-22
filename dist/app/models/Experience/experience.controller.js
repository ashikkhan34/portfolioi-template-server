import { experienceService } from "./experience.service.js";
// 🔹 Create Experience
const createExperienceController = async (req, res) => {
    try {
        const experience = await experienceService.createExperienceService(req.body);
        res.status(201).json({
            message: "Experience added successfully",
            success: true,
            data: experience,
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Failed to add experience" });
    }
};
// 🔹 Get All Experiences
const getAllExperienceController = async (req, res) => {
    try {
        const experiences = await experienceService.getAllExperienceService();
        res.status(200).json({
            message: "All experiences fetched successfully",
            success: true,
            data: experiences,
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Failed to fetch experiences" });
    }
};
const getAExperienceController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const experiences = await experienceService.getAExperienceService(id);
        res.status(200).json({
            message: "All experiences fetched successfully",
            success: true,
            data: experiences,
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Failed to fetch experiences" });
    }
};
const updateExperienceController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const experiences = await experienceService.updateExperienceService(id, req.body);
        res.status(200).json({
            message: "A experiences update successfully",
            success: true,
            data: experiences,
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Failed to fetch experiences" });
    }
};
// 🔹 Delete Experience
const deleteExperienceController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const result = await experienceService.deleteExperienceService(id);
        res.status(200).json({
            message: "Experience deleted successfully",
            success: true,
            data: result,
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Failed to delete experience" });
    }
};
export const experienceController = {
    createExperienceController,
    getAllExperienceController,
    deleteExperienceController,
    getAExperienceController,
    updateExperienceController
};
//# sourceMappingURL=experience.controller.js.map