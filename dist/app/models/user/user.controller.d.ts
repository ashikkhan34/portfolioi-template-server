import type { Request, Response } from "express";
export declare const userController: {
    createUserController: (req: Request, res: Response) => Promise<void>;
    getAllUsersController: (_req: Request, res: Response) => Promise<void>;
    getUserByIdController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    updateUserController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
    deleteUserController: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
};
//# sourceMappingURL=user.controller.d.ts.map