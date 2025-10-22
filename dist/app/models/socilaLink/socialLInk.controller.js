import { socialService } from "./socialLInk.service.js";
const createSocialController = async (req, res) => {
    try {
        const result = await socialService.createSocialService(req.body);
        res.status(201).json({ success: true, message: "Social link created", data: result });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Failed to create social link" });
    }
};
const getAllSocialsController = async (req, res) => {
    try {
        const result = await socialService.getAllSocialsService();
        res.status(200).json({ success: true, data: result });
    }
    catch (error) {
        res.status(500).json({ success: false, message: "Failed to fetch socials" });
    }
};
const getSocialByIdController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const result = await socialService.getSocialByIdService(id);
        if (!result)
            return res.status(404).json({ success: false, message: "Social not found" });
        res.status(200).json({ success: true, data: result });
    }
    catch (error) {
        res.status(500).json({ success: false, message: "Failed to get social link" });
    }
};
const updateSocialController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const result = await socialService.updateSocialService(id, req.body);
        res.status(200).json({ success: true, message: "Social link updated", data: result });
    }
    catch (error) {
        res.status(500).json({ success: false, message: "Failed to update social link" });
    }
};
const deleteSocialController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const result = await socialService.deleteSocialService(id);
        res.status(200).json({ success: true, message: "Social link deleted", data: result });
    }
    catch (error) {
        res.status(500).json({ success: false, message: "Failed to delete social link" });
    }
};
export const socialController = {
    createSocialController,
    getAllSocialsController,
    getSocialByIdController,
    updateSocialController,
    deleteSocialController
};
//# sourceMappingURL=socialLInk.controller.js.map