// getting-started.js
import mongoose from "mongoose";
import app from "./app.js";
import dotenv from 'dotenv';
dotenv.config();
main().catch(err => console.log(err));
const port = process.env.PORT || 5000;
async function main() {
    await mongoose.connect(process.env.MONGODB_URL);
    // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
    app.listen(port, () => {
        console.log(`Example app listening on port ${port}`);
    });
}
//# sourceMappingURL=server.js.map