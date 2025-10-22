import type { ISkill } from "./skill.interface.js";
export declare const skillService: {
    createSkillService: (payload: ISkill) => Promise<import("mongoose").Document<unknown, {}, ISkill, {}, {}> & ISkill & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    getAllSkillsService: () => Promise<(import("mongoose").Document<unknown, {}, ISkill, {}, {}> & ISkill & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    getSkillByIdService: (id: string) => Promise<(import("mongoose").Document<unknown, {}, ISkill, {}, {}> & ISkill & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    updateSkillService: (id: string, payload: Partial<ISkill>) => Promise<(import("mongoose").Document<unknown, {}, ISkill, {}, {}> & ISkill & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    deleteSkillService: (id: string) => Promise<(import("mongoose").Document<unknown, {}, ISkill, {}, {}> & ISkill & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
};
//# sourceMappingURL=skill.service.d.ts.map