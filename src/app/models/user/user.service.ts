
import bcrypt from "bcryptjs";
import type { IUser } from "./user.interface.js";
import { userModel } from "./user.model.js";

// 🔹 Create new user
const createUserService = async (payLoad: IUser):Promise<IUser>=> {
  const user = await userModel.create(payLoad);
  return user;
};

// 🔹 Get all users
const getAllUsersService = async () => {
  return await userModel.find();
};

// 🔹 Get single user by ID
const getUserByIdService = async (id: string) => {
  return await userModel.findById(id);
};

// 🔹 Update user
const updateUserService = async (id: string, payload: Partial<IUser>) => {
  return await userModel.findByIdAndUpdate(id, payload, { new: true });
};

// 🔹 Delete user
const deleteUserService = async (id: string) => {
  return await userModel.findByIdAndDelete(id);
};

export const userService = {
  createUserService,
  getAllUsersService,
  getUserByIdService,
  updateUserService,
  deleteUserService,
};
