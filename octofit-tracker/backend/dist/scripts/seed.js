import '../config/database.js';
import mongoose from 'mongoose';
import { User } from '../models/user.js';
import { Team } from '../models/team.js';
import { Activity } from '../models/activity.js';
import { LeaderboardEntry } from '../models/leaderboard.js';
import { Workout } from '../models/workout.js';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await new Promise((resolve, reject) => {
            if (mongoose.connection.readyState === 1) {
                resolve();
                return;
            }
            mongoose.connection.once('open', () => resolve());
            mongoose.connection.once('error', (error) => reject(error));
        });
        await mongoose.connection.db?.dropDatabase().catch(() => undefined);
        const users = await User.insertMany([
            {
                name: 'Maya Chen',
                email: 'maya@example.com',
                role: 'captain',
                fitnessGoal: 'Improve endurance',
            },
            {
                name: 'Jordan Rivera',
                email: 'jordan@example.com',
                role: 'member',
                fitnessGoal: 'Build strength',
            },
            {
                name: 'Sage Patel',
                email: 'sage@example.com',
                role: 'member',
                fitnessGoal: 'Increase mobility',
            },
        ]);
        await Team.insertMany([
            {
                name: 'Northwind Runners',
                sport: 'Running',
                members: ['Maya Chen', 'Jordan Rivera'],
                city: 'Seattle',
            },
            {
                name: 'Peak Strength Club',
                sport: 'Strength',
                members: ['Sage Patel'],
                city: 'Denver',
            },
        ]);
        await Activity.insertMany([
            {
                type: 'Run',
                durationMinutes: 34,
                distanceKm: 5.2,
                caloriesBurned: 320,
                completedAt: new Date('2026-07-22T06:30:00Z'),
            },
            {
                type: 'Cycling',
                durationMinutes: 48,
                distanceKm: 18.4,
                caloriesBurned: 460,
                completedAt: new Date('2026-07-23T18:00:00Z'),
            },
            {
                type: 'Yoga',
                durationMinutes: 30,
                caloriesBurned: 180,
                completedAt: new Date('2026-07-24T07:15:00Z'),
            },
        ]);
        await LeaderboardEntry.insertMany([
            {
                userId: users[0]._id.toString(),
                score: 1280,
                rank: 1,
                streak: 7,
            },
            {
                userId: users[1]._id.toString(),
                score: 1150,
                rank: 2,
                streak: 4,
            },
            {
                userId: users[2]._id.toString(),
                score: 1090,
                rank: 3,
                streak: 3,
            },
        ]);
        await Workout.insertMany([
            {
                name: 'Tempo Run',
                focus: 'Endurance',
                difficulty: 'Intermediate',
                estimatedMinutes: 35,
                equipment: ['Running shoes'],
            },
            {
                name: 'Power Circuit',
                focus: 'Strength',
                difficulty: 'Advanced',
                estimatedMinutes: 45,
                equipment: ['Dumbbells', 'Bench'],
            },
            {
                name: 'Mobility Flow',
                focus: 'Recovery',
                difficulty: 'Beginner',
                estimatedMinutes: 20,
                equipment: ['Yoga mat'],
            },
        ]);
        console.log('Seed the octofit_db database with test data');
        console.log('Database seeding complete');
        await mongoose.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
