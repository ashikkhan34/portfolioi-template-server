import type { Types } from "mongoose";


export interface IPortfolioData {
  name: string;
  title: string; // যেমন "Frontend Developer"
  email: string;
  phone?: string;
  location?: string;
  about: Types.ObjectId;
  skills: Types.ObjectId[];
  projects: Types.ObjectId[];
  experiences: Types.ObjectId[];
  education: Types.ObjectId;
  socialLinks: Types.ObjectId[];
}
