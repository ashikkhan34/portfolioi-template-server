import type { Request, Response } from "express";
export declare const experienceController: {
    createExperienceController: (req: Request, res: Response) => Promise<void>;
    getAllExperienceController: (req: Request, res: Response) => Promise<void>;
    deleteExperienceController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    getAExperienceController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    updateExperienceController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
};
//# sourceMappingURL=experience.controller.d.ts.map