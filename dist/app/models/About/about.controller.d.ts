import type { Request, Response } from "express";
export declare const aboutController: {
    createAboutController: (req: Request, res: Response) => Promise<void>;
    getAAboutController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    getAllAboutController: (req: Request, res: Response) => Promise<void>;
    updateAAboutController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    deleteAAboutController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
};
//# sourceMappingURL=about.controller.d.ts.map