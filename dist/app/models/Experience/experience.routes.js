import express from "express";
import { experienceController } from "./experience.controller.js";
const router = express.Router();
router.post("/create-experience", experienceController.createExperienceController);
router.get("/", experienceController.getAllExperienceController);
router.delete("/:id", experienceController.deleteExperienceController);
router.put('/update/:id', experienceController.updateExperienceController);
router.get('/:id', experienceController.getAExperienceController);
export const experienceRoutes = router;
//# sourceMappingURL=experience.routes.js.map