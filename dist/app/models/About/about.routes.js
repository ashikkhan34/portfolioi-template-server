import express from 'express';
import { aboutController } from './about.controller.js';
const router = express.Router();
router.post('/create-about', aboutController.createAboutController);
router.get('/', aboutController.getAllAboutController);
router.get('/:id', aboutController.getAAboutController);
router.put('/update/:id', aboutController.updateAAboutController);
router.delete('/delete/:id', aboutController.deleteAAboutController);
export const aboutRouter = router;
//# sourceMappingURL=about.routes.js.map