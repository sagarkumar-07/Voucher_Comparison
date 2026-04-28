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

const callLLM = async (prompt)=>{

    try{
    const response = await fetch('https://ail.buyhatke.com/api/v1/chat', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        input: prompt,
        store: false
    })
    });
    const data = await response.json();
    console.log("Raw LLM Response:", data);
    const chatMessage = data.output.find(item => item.type === 'message')?.content;

    console.log("AI Response:", chatMessage);
    }
    catch(err){
        console.error("Error calling LLM:", err);
    }
}

callLLM("Hello, can you tell me a joke?");

app.listen(3000, () => console.log('🚀 Storage server running on http://localhost:3000'));