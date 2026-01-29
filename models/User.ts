import mongoose, { Schema, model, models } from "mongoose";
import { UserRole } from "@/lib/roles";

const UserSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
        type: String,
        enum: Object.values(UserRole),
        default: UserRole.CUSTOMER
    },
    createdAt: { type: Date, default: Date.now },
});

const User = models.User || model("User", UserSchema);
export default User;
