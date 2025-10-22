import express from "express";
import { projectController } from "./project.controller.js";
const router = express.Router();
router.post("/create-project", projectController.createProjectController);
router.get("/", projectController.getAllProjectsController);
router.get("/:id", projectController.getProjectByIdController);
router.put("/:id", projectController.updateProjectController);
router.delete("/:id", projectController.deleteProjectController);
export const projectRouter = router;
//# sourceMappingURL=project.routes.js.map