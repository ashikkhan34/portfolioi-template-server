import { userService } from "./user.service.js";
// 🔹 Create User
const createUserController = async (req, res) => {
    try {
        const user = await userService.createUserService(req.body);
        res.status(201).json({ success: true, message: "User created", data: user });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Failed to create user" });
    }
};
// 🔹 Get All Users
const getAllUsersController = async (_req, res) => {
    try {
        const users = await userService.getAllUsersService();
        res.status(200).json({ success: true, data: users });
    }
    catch (error) {
        res.status(500).json({ success: false, message: "Failed to fetch users" });
    }
};
// 🔹 Get Single User
const getUserByIdController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const user = await userService.getUserByIdService(id);
        if (!user)
            return res.status(404).json({ success: false, message: "User not found" });
        res.status(200).json({ success: true, data: user });
    }
    catch (error) {
        res.status(500).json({ success: false, message: "Failed to fetch user" });
    }
};
// 🔹 Update User
const updateUserController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const updated = await userService.updateUserService(id, req.body);
        res.status(200).json({ success: true, message: "User updated", data: updated });
    }
    catch (error) {
        res.status(500).json({ success: false, message: "Failed to update user" });
    }
};
// 🔹 Delete User
const deleteUserController = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) {
            return res.status(404).json({
                message: 'id is required',
                success: false
            });
        }
        const user = await userService.deleteUserService(id);
        if (!user)
            res.status(200).json({ success: true, message: "User deleted" });
    }
    catch (error) {
        res.status(500).json({ success: false, message: "Failed to delete user" });
    }
};
export const userController = {
    createUserController,
    getAllUsersController,
    getUserByIdController,
    updateUserController,
    deleteUserController
};
//# sourceMappingURL=user.controller.js.map