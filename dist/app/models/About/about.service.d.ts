import type { IAbout } from "./about.interface.js";
export declare const aboutService: {
    createAboutService: (payload: IAbout) => Promise<import("mongoose").Document<unknown, {}, IAbout, {}, {}> & IAbout & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    getAAboutService: (id: string) => Promise<(import("mongoose").Document<unknown, {}, IAbout, {}, {}> & IAbout & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    getAllAboutService: () => Promise<(import("mongoose").Document<unknown, {}, IAbout, {}, {}> & IAbout & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    updateAboutService: (id: string, payload: Partial<IAbout>) => Promise<(import("mongoose").Document<unknown, {}, IAbout, {}, {}> & IAbout & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    deleteAboutService: (id: string) => Promise<(import("mongoose").Document<unknown, {}, IAbout, {}, {}> & IAbout & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
};
//# sourceMappingURL=about.service.d.ts.map