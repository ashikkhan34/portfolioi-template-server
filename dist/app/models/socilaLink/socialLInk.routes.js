import express from "express";
import { socialController } from "./socialLInk.controller.js";
const router = express.Router();
router.post("/create", socialController.createSocialController);
router.get("/", socialController.getAllSocialsController);
router.get("/:id", socialController.getSocialByIdController);
router.put("/:id", socialController.updateSocialController);
router.delete("/:id", socialController.deleteSocialController);
export const socialRouter = router;
//# sourceMappingURL=socialLInk.routes.js.map