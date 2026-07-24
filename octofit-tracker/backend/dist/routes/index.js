import { Router } from 'express';
import { Activity } from '../models/activity.js';
import { LeaderboardEntry } from '../models/leaderboard.js';
import { Team } from '../models/team.js';
import { User } from '../models/user.js';
import { Workout } from '../models/workout.js';
import { getApiBaseUrl } from '../utils/baseUrl.js';
const router = Router();
router.get('/api/users/', async (_req, res) => {
    try {
        const users = await User.find({}).lean();
        res.json({
            baseUrl: getApiBaseUrl(),
            resource: 'users',
            data: users,
        });
    }
    catch (error) {
        res.status(500).json({ error: 'Unable to load users' });
    }
});
router.get('/api/teams/', async (_req, res) => {
    try {
        const teams = await Team.find({}).lean();
        res.json({
            baseUrl: getApiBaseUrl(),
            resource: 'teams',
            data: teams,
        });
    }
    catch (error) {
        res.status(500).json({ error: 'Unable to load teams' });
    }
});
router.get('/api/activities/', async (_req, res) => {
    try {
        const activities = await Activity.find({}).lean();
        res.json({
            baseUrl: getApiBaseUrl(),
            resource: 'activities',
            data: activities,
        });
    }
    catch (error) {
        res.status(500).json({ error: 'Unable to load activities' });
    }
});
router.get('/api/leaderboard/', async (_req, res) => {
    try {
        const leaderboard = await LeaderboardEntry.find({}).lean();
        res.json({
            baseUrl: getApiBaseUrl(),
            resource: 'leaderboard',
            data: leaderboard,
        });
    }
    catch (error) {
        res.status(500).json({ error: 'Unable to load leaderboard' });
    }
});
router.get('/api/workouts/', async (_req, res) => {
    try {
        const workouts = await Workout.find({}).lean();
        res.json({
            baseUrl: getApiBaseUrl(),
            resource: 'workouts',
            data: workouts,
        });
    }
    catch (error) {
        res.status(500).json({ error: 'Unable to load workouts' });
    }
});
export default router;
