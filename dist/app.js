import express from 'express';
import cors from 'cors';
import { aboutRouter } from './app/models/About/about.routes.js';
import { educationRouter } from './app/models/Education/education.routes.js';
import { experienceRoutes } from './app/models/Experience/experience.routes.js';
import { projectRouter } from './app/models/projects/project.routes.js';
import { skillRouter } from './app/models/Skill/skill.routes.js';
import { socialRouter } from './app/models/socilaLink/socialLInk.routes.js';
import { userRouter } from './app/models/user/user.routes.js';
const app = express();
app.use(cors());
app.use(express.json());
app.get('/', (req, res) => {
    res.send('your template is creating');
});
app.use('/api/about', aboutRouter);
app.use('/api/education', educationRouter);
app.use('/api/experience', experienceRoutes);
app.use('/api/project', projectRouter);
app.use('/api/skill', skillRouter);
app.use('/api/social', socialRouter);
app.use('/api/user', userRouter);
export default app;
//# sourceMappingURL=app.js.map