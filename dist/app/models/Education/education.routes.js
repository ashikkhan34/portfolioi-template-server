import express from "express";
import { createEducationController, getAllEducationController, getSingleEducationController, updateEducationController, deleteEducationController, } from "./education.controller.js";
const router = express.Router();
router.post("/create-education", createEducationController);
router.get("/", getAllEducationController);
router.get("/:id", getSingleEducationController);
router.put("/:id", updateEducationController);
router.delete("/:id", deleteEducationController);
export const educationRouter = router;
//# sourceMappingURL=education.routes.js.map