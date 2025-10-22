import type { IEducation } from "./education.interface.js";
export declare const createEducationService: (payload: IEducation) => Promise<import("mongoose").Document<unknown, {}, IEducation, {}, {}> & IEducation & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export declare const getAllEducationService: () => Promise<(import("mongoose").Document<unknown, {}, IEducation, {}, {}> & IEducation & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
})[]>;
export declare const getSingleEducationService: (id: string) => Promise<(import("mongoose").Document<unknown, {}, IEducation, {}, {}> & IEducation & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}) | null>;
export declare const updateEducationService: (id: string, payload: Partial<IEducation>) => Promise<(import("mongoose").Document<unknown, {}, IEducation, {}, {}> & IEducation & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}) | null>;
export declare const deleteEducationService: (id: string) => Promise<(import("mongoose").Document<unknown, {}, IEducation, {}, {}> & IEducation & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}) | null>;
//# sourceMappingURL=education.service.d.ts.map