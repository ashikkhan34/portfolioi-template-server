import express from "express";
import { skillController } from "./skill.controller.js";
const router = express.Router();
router.post("/create-skill", skillController.createSkillController);
router.get("/", skillController.getAllSkillsController);
router.get("/:id", skillController.getSkillByIdController);
router.put("/:id", skillController.updateSkillController);
router.delete("/:id", skillController.deleteSkillController);
export const skillRouter = router;
//# sourceMappingURL=skill.routes.js.map