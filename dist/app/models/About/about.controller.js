import { aboutService } from "./about.service.js";
const createAboutController = async (req, res) => {
    try {
        const about = await aboutService.createAboutService(req.body);
        res.status(201).json({
            message: "data added successfully",
            success: "true",
            data: about,
        });
    }
    catch (error) {
        console.log(error);
    }
};
const getAllAboutController = async (req, res) => {
    try {
        const allData = await aboutService.getAllAboutService();
        res.status(200).json({
            message: "get all data",
            success: true,
            data: allData,
        });
    }
    catch (error) {
        console.log(error);
    }
};
const getAAboutController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                success: false,
                message: "id is required",
            });
        }
        const about = await aboutService.getAAboutService(id);
        if (!about)
            return res.status(404).json({ message: "data not found" });
        res.status(200).json({
            message: "get a about ",
            success: "true",
            data: about,
        });
    }
    catch (err) {
        console.log(err);
    }
};
const updateAAboutController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                success: false,
                message: "id is required",
            });
        }
        const about = await aboutService.updateAboutService(id, req.body);
        if (!about)
            return res.status(404).json({ message: "data not found" });
        res.status(200).json({
            message: "update about section ",
            success: "true",
            data: about,
        });
    }
    catch (err) {
        console.log(err);
    }
};
const deleteAAboutController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                success: false,
                message: "id is required",
            });
        }
        const about = await aboutService.deleteAboutService(id);
        if (!about)
            return res.status(404).json({ message: "data not found" });
        res.status(200).json({
            message: "delete about section ",
            success: "true",
            data: about,
        });
    }
    catch (err) {
        console.log(err);
    }
};
export const aboutController = {
    createAboutController,
    getAAboutController,
    getAllAboutController,
    updateAAboutController,
    deleteAAboutController
};
//# sourceMappingURL=about.controller.js.map