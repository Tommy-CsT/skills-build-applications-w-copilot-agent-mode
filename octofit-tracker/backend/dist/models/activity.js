import mongoose, { Schema } from 'mongoose';
const activitySchema = new Schema({
    type: { type: String, required: true },
    durationMinutes: { type: Number, required: true },
    distanceKm: Number,
    caloriesBurned: { type: Number, required: true },
    completedAt: { type: Date, default: Date.now },
});
export const Activity = mongoose.model('Activity', activitySchema);
