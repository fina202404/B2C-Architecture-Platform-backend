import { Schema, model, Document, Types } from "mongoose";

export interface IConsultation extends Document {
  clientId: Types.ObjectId;
  architectId: Types.ObjectId;
  startTime: Date;
  paymentIntentId: string;
  status: "Scheduled" | "Completed" | "Cancelled";
}

const consultationSchema = new Schema<IConsultation>(
  {
    clientId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    architectId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    startTime: { type: Date, required: true },
    paymentIntentId: { type: String, required: true },
    status: { type: String, enum: ["Scheduled", "Completed", "Cancelled"], default: "Scheduled" }
  },
  { timestamps: true }
);

export default model<IConsultation>("Consultation", consultationSchema);