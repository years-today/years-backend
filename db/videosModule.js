const AWS = require('aws-sdk');

// ✅ Configure AWS SDK for DynamoDB Local
AWS.config.update({
    region: 'us-east-1',
    endpoint: 'http://localhost:8000',
    accessKeyId: 'fakeMyKeyId',
    secretAccessKey: 'fakeSecretKey'
});

const dynamoDB = new AWS.DynamoDB.DocumentClient();

/**
 * 📅 Get videos published on a specific date
 * @param {string} datePublished - ISO8601 date string (e.g., '2011-10-13T15:44:46Z')
 * @returns {Promise<Array>} - List of videos published on the given date
 */
const getVideosByDate = async (datePublished) => {
    const params = {
        TableName: 'Videos',
        IndexName: 'DateIndex', // Ensure this GSI exists in your table
        KeyConditionExpression: 'datePublished = :datePublished',
        ExpressionAttributeValues: {
            ':datePublished': datePublished
        }
    };

    try {
        const data = await dynamoDB.query(params).promise();
        console.log(`✅ Retrieved ${data.Items.length} video(s) for date: ${datePublished}`);
        return data.Items;
    } catch (err) {
        console.error('❌ Error querying videos by date:', err);
        throw new Error('Failed to fetch videos by date');
    }
};

/**
 * 🎲 Fetch N random videos from the database
 * @param {number} N - Number of random videos to retrieve
 * @returns {Promise<Array>} - List of N random videos
 */
const getRandomVideos = async (N) => {
    try {
        // Scan DynamoDB for a larger subset of items
        const scanParams = {
            TableName: 'Videos',
            Limit: N * 2 // Fetch more items than needed for randomness
        };

        const data = await dynamoDB.scan(scanParams).promise();

        if (!data.Items || data.Items.length === 0) {
            console.log('⚠️ No videos found in the database.');
            return [];
        }

        console.log(`✅ Scanned ${data.Items.length} items from DynamoDB.`);

        // Randomly shuffle and select N items
        const shuffled = data.Items.sort(() => 0.5 - Math.random());
        const randomVideos = shuffled.slice(0, N);

        console.log(`✅ Returning ${randomVideos.length} random video(s).`);
        return randomVideos;
    } catch (error) {
        console.error('❌ Error fetching random videos:', error);
        throw new Error('Failed to fetch random videos');
    }
};

/**
 * 📆 Get all videos published on a specific day and month across any year
 * @param {string} day - Day of the month (e.g., '13')
 * @param {string} month - Month (e.g., '10')
 * @returns {Promise<Array>} - List of videos matching the day and month
 */
const getVideosByDayAndMonth = async (day, month) => {
    const dateSubstring = `-${month.padStart(2, '0')}-${day.padStart(2, '0')}`; // Format as '-MM-DD'
    console.log(`🔍 Searching for videos published on day ${day}, month ${month} in any year.`);

    let params = {
        TableName: 'Videos',
        FilterExpression: 'contains(datePublished, :dateSubstring)',
        ExpressionAttributeValues: {
            ':dateSubstring': dateSubstring
        }
    };

    let allVideos = [];
    let lastEvaluatedKey = null;

    try {
        do {
            const data = await dynamoDB.scan(params).promise();

            if (data.Items) {
                allVideos = allVideos.concat(data.Items);
            }

            lastEvaluatedKey = data.LastEvaluatedKey;
            params.ExclusiveStartKey = lastEvaluatedKey;
        } while (lastEvaluatedKey);

        console.log(`✅ Found ${allVideos.length} video(s) for day ${day}, month ${month}.`);
        return allVideos;
    } catch (error) {
        console.error('❌ Error fetching videos by day and month:', error);
        throw new Error('Failed to fetch videos by day and month');
    }
};

// ✅ Export Functions
module.exports = {
    getVideosByDate,
    getRandomVideos,
    getVideosByDayAndMonth
};
