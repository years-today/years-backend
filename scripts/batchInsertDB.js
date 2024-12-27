// insertVideos.js

const AWS = require('aws-sdk');
const {readFileSync} = require("fs");
// const {parseJsonFile} = require('parseJsonFile')

// todo: get json
videoData = JSON.parse(readFileSync('./message.json', 'utf8'));

// Configure DynamoDB Local
AWS.config.update({
    region: 'us-east-1',
    endpoint: 'http://localhost:8000',
    accessKeyId: 'fakeMyKeyId',
    secretAccessKey: 'fakeSecretKey'
});

const dynamoDB = new AWS.DynamoDB.DocumentClient();

const insertVideos = async () => {
    for (const video of videoData.videos) {
        const params = {
            TableName: 'Videos',
            Item: {
                id: video.id,
                author: video.author,
                datePublished: video.datePublished,
                description: video.description,
                link: video.link,
                title: video.title
            }
        };

        try {
            await dynamoDB.put(params).promise();
            console.log(`✅ Video inserted: ${video.id}`);
        } catch (error) {
            console.error(`❌ Error inserting video ${video.id}:`, error);
        }
    }

    console.log('🎉 All videos inserted successfully!');
};

// Run the insertion
insertVideos();
