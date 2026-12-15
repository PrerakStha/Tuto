import mongoose from "mongoose";

const availabilitySchema = new mongoose.Schema(
  {
    tutor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    date: { type: String, required: true }, 
    startTime: { type: String, required: true }, 
    endTime: { type: String, required: true }, 
    isBooked: { type: Boolean, default: false },
  },
  { timestamps: true },
);

availabilitySchema.index({ tutor: 1, date: 1, startTime: 1 });

export default mongoose.model("Availability", availabilitySchema);