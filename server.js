const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let signals = [];

app.post('/webhook', (req, res) => {
    const data = req.body;
    signals.unshift({ ...data, time: new Date().toLocaleTimeString() });
    if (signals.length > 20) signals.pop();
    console.log('Got signal:', data);
    res.status(200).send('OK');
});

app.get('/signals', (req, res) => {
    res.json(signals);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server is running'));
