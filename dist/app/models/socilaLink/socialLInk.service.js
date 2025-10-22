import { socialLinkModel } from "./socialLInk.model.js";
// 🔹 Create a new social link
const createSocialService = async (payload) => {
    const social = await socialLinkModel.create(payload);
    return social;
};
// 🔹 Get all social links
const getAllSocialsService = async () => {
    const socials = await socialLinkModel.find();
    return socials;
};
// 🔹 Get single social link by ID
const getSocialByIdService = async (id) => {
    const social = await socialLinkModel.findById(id);
    return social;
};
// 🔹 Update social link
const updateSocialService = async (id, payload) => {
    const updated = await socialLinkModel.findByIdAndUpdate(id, payload, { new: true });
    return updated;
};
// 🔹 Delete social link
const deleteSocialService = async (id) => {
    const deleted = await socialLinkModel.findByIdAndDelete(id);
    return deleted;
};
export const socialService = {
    createSocialService,
    getAllSocialsService,
    getSocialByIdService,
    updateSocialService,
    deleteSocialService,
};
//# sourceMappingURL=socialLInk.service.js.map