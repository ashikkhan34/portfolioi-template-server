import { createEducationService, deleteEducationService, getAllEducationService, getSingleEducationService, updateEducationService } from "./education.service.js";
// ➕ Create
export const createEducationController = async (req, res) => {
    try {
        const education = await createEducationService(req.body);
        res.status(201).json({ success: true, message: "Education created successfully", data: education });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Server error", error });
    }
};
// 📜 Get All
export const getAllEducationController = async (_req, res) => {
    try {
        const educationList = await getAllEducationService();
        res.status(200).json({ success: true, data: educationList });
    }
    catch (error) {
        res.status(500).json({ success: false, message: "Server error", error });
    }
};
// 🔍 Get Single
export const getSingleEducationController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                success: false,
                message: 'id is required'
            });
        }
        const education = await getSingleEducationService(id);
        if (!education)
            return res.status(404).json({ success: false, message: "Education not found" });
        res.status(200).json({ success: true, data: education });
    }
    catch (error) {
        res.status(500).json({ success: false, message: "Server error", error });
    }
};
// ✏️ Update
export const updateEducationController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                success: false,
                message: 'id is required'
            });
        }
        const updated = await updateEducationService(id, req.body);
        if (!updated)
            return res.status(404).json({ success: false, message: "Education not found" });
        res.status(200).json({ success: true, message: "Updated successfully", data: updated });
    }
    catch (error) {
        res.status(500).json({ success: false, message: "Server error", error });
    }
};
// 🗑️ Delete
export const deleteEducationController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                success: false,
                message: 'id is required'
            });
        }
        const deleted = await deleteEducationService(id);
        if (!deleted)
            return res.status(404).json({ success: false, message: "Education not found" });
        res.status(200).json({ success: true, message: "Deleted successfully" });
    }
    catch (error) {
        res.status(500).json({ success: false, message: "Server error", error });
    }
};
//# sourceMappingURL=education.controller.js.map