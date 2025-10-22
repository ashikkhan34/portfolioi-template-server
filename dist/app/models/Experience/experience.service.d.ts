import type { IExperience } from "./experience.interface.js";
export declare const experienceService: {
    createExperienceService: (payload: IExperience) => Promise<import("mongoose").Document<unknown, {}, IExperience, {}, {}> & IExperience & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    getAllExperienceService: () => Promise<(import("mongoose").Document<unknown, {}, IExperience, {}, {}> & IExperience & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    deleteExperienceService: (id: string) => Promise<(import("mongoose").Document<unknown, {}, IExperience, {}, {}> & IExperience & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    getAExperienceService: (id: string) => Promise<(import("mongoose").Document<unknown, {}, IExperience, {}, {}> & IExperience & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    updateExperienceService: (id: string, payload: Partial<IExperience>) => Promise<(import("mongoose").Document<unknown, {}, IExperience, {}, {}> & IExperience & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
};
//# sourceMappingURL=experience.service.d.ts.map