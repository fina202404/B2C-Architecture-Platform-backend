import { Schema, model, Document, Types } from "mongoose";

export interface IProject extends Document {
  title: string;
  description: string;
  serviceId: string;
  clientId: Types.ObjectId;   
  architectId?: Types.ObjectId;
  status: "Proposal Pending" | "In Progress" | "Completed";
}

const projectSchema = new Schema<IProject>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  serviceId: { type: String, required: true },
  clientId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  architectId: { type: Schema.Types.ObjectId, ref: "User" },
  status: { type: String, default: "Proposal Pending" }
}, { timestamps: true });

export default model<IProject>("Project", projectSchema);
