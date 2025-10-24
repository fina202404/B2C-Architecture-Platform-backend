import { Schema, model, Document, Types } from "mongoose";

export interface IAvailability extends Document {
  architectId: Types.ObjectId;
  startTime: Date;
  endTime: Date;
}

const availabilitySchema = new Schema<IAvailability>({
  architectId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true }
});

export default model<IAvailability>("Availability", availabilitySchema);