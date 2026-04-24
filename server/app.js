const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();

app.use(cors());
app.use(express.json({ limit: '50mb' })); // Increased limit for large data

app.post('/save-results', (req, res) => {
    const newData = req.body;
    const filePath = 'vouchers_data.json';
    let resultsArray = [];

    // 1. Check if file exists and read current data
    if (fs.existsSync(filePath)) {
        try {
            const fileContent = fs.readFileSync(filePath, 'utf8');
            resultsArray = JSON.parse(fileContent);
        } catch (e) {
            // If file is empty or corrupted, start fresh
            resultsArray = [];
        }
    }

    // 2. Add the new brand result
    resultsArray.push(newData);

    // 3. Write the whole thing back as a pretty-printed JSON
    fs.writeFileSync(filePath, JSON.stringify(resultsArray, null, 2));

    console.log(`✅ Saved data for: ${newData.storeName}`);
    res.sendStatus(200);
});

app.listen(3000, () => console.log('🚀 Storage server running on http://localhost:3000'));