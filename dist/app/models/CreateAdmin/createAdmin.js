import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { userModel } from '../user/user.model.js';
import bcrypt from 'bcryptjs';
dotenv.config();
const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        const existUser = await userModel.findOne({ email: 'ashikkhan314167@gmail.com' });
        if (existUser) {
            console.log('user already exit');
            process.exit(0);
        }
        const hashedPassword = await bcrypt.hash("Ashikkhan@123", 10);
        const adminUser = await userModel.create({
            name: 'Ashik kahn',
            email: 'ashikkhan314167@gmail.com',
            password: hashedPassword,
            role: 'admin',
            createdAt: new Date(),
            updatedAt: new Date(),
        });
        console.log('admin created', adminUser);
        process.exit(0);
    }
    catch (error) {
        console.log(error);
        process.exit(0);
    }
};
createAdmin();
//# sourceMappingURL=createAdmin.js.map