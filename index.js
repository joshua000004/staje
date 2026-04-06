const express = require('express');
const app = express();
const port = 3000;
require('dotenv').config();
app.use(express.json());
// Routes
const whatsappRoutes = require('./routes/whatsapp.js');
app.use('/api', whatsappRoutes);



const mysql = require('mysql2');
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'online_shop'
});

db.connect((err) => {
    if (err) {
        console.error(' Error connecting to database:', err);
        return;
    }
    console.log(' Connected to database');
});
app.get('/', (req, res) => {
    res.send('Server is running...');
});

app.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`);
});
