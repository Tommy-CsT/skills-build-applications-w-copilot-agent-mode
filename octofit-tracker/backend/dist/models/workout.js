import mongoose, { Schema } from 'mongoose';
const workoutSchema = new Schema({
    name: { type: String, required: true },
    focus: { type: String, required: true },
    difficulty: { type: String, required: true },
    estimatedMinutes: { type: Number, required: true },
    equipment: [{ type: String, required: true }],
});
export const Workout = mongoose.model('Workout', workoutSchema);
