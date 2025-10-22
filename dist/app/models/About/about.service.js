import { aboutModel } from "./about.model.js";
const createAboutService = async (payload) => {
    const about = await aboutModel.create(payload);
    return about;
};
const getAllAboutService = async () => {
    const allAbout = aboutModel.find();
    return allAbout;
};
const getAAboutService = async (id) => {
    const about = await aboutModel.findById(id);
    return about;
};
const deleteAboutService = async (id) => {
    const about = await aboutModel.findByIdAndDelete(id);
    return about;
};
const updateAboutService = async (id, payload) => {
    const update = await aboutModel.findByIdAndUpdate(id, { $set: payload }, { new: true, runValidators: true });
    return update;
};
export const aboutService = {
    createAboutService,
    getAAboutService,
    getAllAboutService,
    updateAboutService,
    deleteAboutService
};
//# sourceMappingURL=about.service.js.map