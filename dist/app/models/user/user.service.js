import bcrypt from "bcryptjs";
import { userModel } from "./user.model.js";
// 🔹 Create new user
const createUserService = async (payLoad) => {
    const user = await userModel.create(payLoad);
    return user;
};
// 🔹 Get all users
const getAllUsersService = async () => {
    return await userModel.find();
};
// 🔹 Get single user by ID
const getUserByIdService = async (id) => {
    return await userModel.findById(id);
};
// 🔹 Update user
const updateUserService = async (id, payload) => {
    return await userModel.findByIdAndUpdate(id, payload, { new: true });
};
// 🔹 Delete user
const deleteUserService = async (id) => {
    return await userModel.findByIdAndDelete(id);
};
export const userService = {
    createUserService,
    getAllUsersService,
    getUserByIdService,
    updateUserService,
    deleteUserService,
};
//# sourceMappingURL=user.service.js.map