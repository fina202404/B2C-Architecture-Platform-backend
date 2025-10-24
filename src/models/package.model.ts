import { Schema, model, Document } from "mongoose";

export interface IPackage extends Document {
  name: string;
  description: string;
  price: number;
  duration: number;
  isActive: boolean;
}

const packageSchema = new Schema<IPackage>(
  {
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    duration: { type: Number, required: true },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export default model<IPackage>("Package", packageSchema);