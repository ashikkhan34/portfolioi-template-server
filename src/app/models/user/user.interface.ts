export interface IUser {
  name: string;
  email: string;
  password: string;
  role?: "user" | "admin"; // Optional, default "user"
  createdAt?: Date;
  updatedAt?: Date;
}
