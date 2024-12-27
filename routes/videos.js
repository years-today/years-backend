// routes/videos.js
const express = require('express');
const router = express.Router();
const {
    getVideosByDate,
    getRandomVideos,
    getVideosByDayAndMonth
} = require('../db/videosModule');

/**
 * GET /api/videos/by-date
 * Fetch videos by a specific date
 * Query Params: date (ISO 8601 format, e.g., '2011-10-13T15:44:46Z')
 */
router.get('/by-date', async (req, res) => {
    const { date } = req.query;

    if (!date) {
        return res.status(400).json({ error: 'Query parameter "date" is required' });
    }

    try {
        const videos = await getVideosByDate(date);
        res.json(videos);
    } catch (err) {
        console.error('❌ Error fetching videos by date:', err);
        res.status(500).json({ error: 'Failed to fetch videos by date' });
    }
});

/**
 * GET /api/videos/random
 * Fetch N random videos
 * Query Params: count (number of random videos to fetch)
 */
router.get('/random', async (req, res) => {
    const { count } = req.query;
    const N = parseInt(count, 10);

    if (isNaN(N) || N <= 0) {
        return res.status(400).json({ error: 'Query parameter "count" must be a positive number' });
    }

    try {
        const videos = await getRandomVideos(N);
        res.json(videos);
    } catch (err) {
        console.error('❌ Error fetching random videos:', err);
        res.status(500).json({ error: 'Failed to fetch random videos' });
    }
});

/**
 * GET /api/videos/by-day-month
 * Fetch videos by a specific day and month across any year
 * Query Params: day (e.g., '13'), month (e.g., '10')
 */
router.get('/by-day-month', async (req, res) => {
    const { day, month } = req.query;

    if (!day || !month) {
        return res.status(400).json({ error: 'Query parameters "day" and "month" are required' });
    }

    try {
        const videos = await getVideosByDayAndMonth(day, month);
        res.json(videos);
    } catch (err) {
        console.error('❌ Error fetching videos by day and month:', err);
        res.status(500).json({ error: 'Failed to fetch videos by day and month' });
    }
});

module.exports = router;
