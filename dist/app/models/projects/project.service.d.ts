import type { IProject } from "./project.interface.js";
export declare const projectService: {
    createProjectService: (payload: IProject) => Promise<import("mongoose").Document<unknown, {}, IProject, {}, {}> & IProject & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    getAllProjectsService: () => Promise<(import("mongoose").Document<unknown, {}, IProject, {}, {}> & IProject & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    getProjectByIdService: (id: string) => Promise<(import("mongoose").Document<unknown, {}, IProject, {}, {}> & IProject & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    updateProjectService: (id: string, payload: Partial<IProject>) => Promise<(import("mongoose").Document<unknown, {}, IProject, {}, {}> & IProject & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    deleteProjectService: (id: string) => Promise<(import("mongoose").Document<unknown, {}, IProject, {}, {}> & IProject & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
};
//# sourceMappingURL=project.service.d.ts.map