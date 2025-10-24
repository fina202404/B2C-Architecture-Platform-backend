import { Schema, model, Document, Types } from "mongoose";

export interface IArchitect extends Document {
  userId: Types.ObjectId;
  specialties: string[];
  bio: string;
  portfolio: { imageUrl: string; description: string }[];
  isDeleted: boolean;
}

const architectSchema = new Schema<IArchitect>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  specialties: [{ type: String, required: true }],
  bio: { type: String },
  portfolio: [
    {
      imageUrl: { type: String },
      description: { type: String }
    }
  ],
  isDeleted: { type: Boolean, default: false }
}, { timestamps: true });

export default model<IArchitect>("Architect", architectSchema);
