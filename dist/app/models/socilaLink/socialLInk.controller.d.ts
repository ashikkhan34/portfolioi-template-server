import type { Request, Response } from "express";
export declare const socialController: {
    createSocialController: (req: Request, res: Response) => Promise<void>;
    getAllSocialsController: (req: Request, res: Response) => Promise<void>;
    getSocialByIdController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    updateSocialController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    deleteSocialController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
};
//# sourceMappingURL=socialLInk.controller.d.ts.map