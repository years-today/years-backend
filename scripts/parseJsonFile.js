// service/jsonParseService.js
const fs = require('fs');
const path = require('path');


// this is SO inefficient, *oleg* ... should b in a DB eventually

const parseJsonFile = (filePath) => {
    try {
        const absolutePath = path.resolve(filePath);
        const fileContent = fs.readFileSync(absolutePath, 'utf-8');
        const jsonData = JSON.parse(fileContent);
        return jsonData;
    } catch (error) {
        console.error('Error reading or parsing the file:', error);
        throw error;
    }
};

module.exports = {
    parseJsonFile
};