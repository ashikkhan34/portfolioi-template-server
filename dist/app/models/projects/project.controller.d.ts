import type { Request, Response } from "express";
export declare const projectController: {
    createProjectController: (req: Request, res: Response) => Promise<void>;
    getAllProjectsController: (_req: Request, res: Response) => Promise<void>;
    getProjectByIdController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    updateProjectController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    deleteProjectController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
};
//# sourceMappingURL=project.controller.d.ts.map