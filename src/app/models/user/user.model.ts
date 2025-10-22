import { model, Schema } from "mongoose";
import type { IUser } from "./user.interface.js";

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
  },
  { timestamps: true }
);

export const userModel = model<IUser>("User", UserSchema);
