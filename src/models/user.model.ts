import { Schema, model, Document } from "mongoose";
import { Types } from "mongoose";

export interface IUser extends Document {
  _id: string;
  fullName: string;
  email: string;
  password: string;
  role: "Client" | "Architect" | "Admin";
  profileType?: "Private" | "Corporate" | "Public Entity";
  isVerified: boolean;
  otpCode?: string | undefined; 
  otpExpiresAt?: Date | undefined;
  isDeleted: boolean; 
  isActive: boolean;
}

const userSchema = new Schema<IUser>({
  // userId: { type: String, unique: true, required: true },
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["Client", "Architect", "Admin"], default: "Client" },
  profileType: { type: String },
  isVerified: { type: Boolean, default: false },
  otpCode: { type: String, default: null },
  otpExpiresAt: { type: Date, default: null },
  isDeleted: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default model<IUser>("User", userSchema);