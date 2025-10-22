import type { Request, Response } from "express";
export declare const skillController: {
    createSkillController: (req: Request, res: Response) => Promise<void>;
    getAllSkillsController: (_req: Request, res: Response) => Promise<void>;
    getSkillByIdController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    updateSkillController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    deleteSkillController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
};
//# sourceMappingURL=skill.controller.d.ts.map