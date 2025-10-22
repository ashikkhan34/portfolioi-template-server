export declare const socialService: {
    createSocialService: (payload: any) => Promise<import("mongoose").Document<unknown, {}, import("./socialLInk.interface.js").ISocialLink, {}, {}> & import("./socialLInk.interface.js").ISocialLink & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    getAllSocialsService: () => Promise<(import("mongoose").Document<unknown, {}, import("./socialLInk.interface.js").ISocialLink, {}, {}> & import("./socialLInk.interface.js").ISocialLink & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    getSocialByIdService: (id: string) => Promise<(import("mongoose").Document<unknown, {}, import("./socialLInk.interface.js").ISocialLink, {}, {}> & import("./socialLInk.interface.js").ISocialLink & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    updateSocialService: (id: string, payload: any) => Promise<(import("mongoose").Document<unknown, {}, import("./socialLInk.interface.js").ISocialLink, {}, {}> & import("./socialLInk.interface.js").ISocialLink & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    deleteSocialService: (id: string) => Promise<(import("mongoose").Document<unknown, {}, import("./socialLInk.interface.js").ISocialLink, {}, {}> & import("./socialLInk.interface.js").ISocialLink & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
};
//# sourceMappingURL=socialLInk.service.d.ts.map