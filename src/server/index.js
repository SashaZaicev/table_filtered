const express = require('express')
const app = express()
const {rateLimit} = require('express-rate-limit')
const cors = require('cors')
const mysql = require('mysql')

const envPath = require('node:path').join(__dirname, '.env.local')
if (require('node:fs').existsSync(envPath)) process.loadEnvFile(envPath)
if (require.main === module && (!process.env.DB_USER || !process.env.DB_PASSWORD || !process.env.DB_HOST)) {
    throw new Error('Set DB_HOST, DB_USER and DB_PASSWORD in the server environment or .env.local')
}
const db = mysql.createPool({
    port: Number(process.env.DB_PORT || 3306),
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: "filteredtable",
});

app.use(cors({ origin: ['http://localhost:3000', 'http://127.0.0.1:3000', 'https://sashazaicev.github.io'] }))
app.use(express.json())
app.use(express.urlencoded({extended: true}))

const limitReads = rateLimit({ windowMs: 60_000, limit: 60, standardHeaders: true, legacyHeaders: false })
app.get('/api/get', limitReads, (req, res) => {
    const sqlSelect = "SELECT * FROM transport";
    db.query(sqlSelect, (err, result) => {
        if (err) return res.sendStatus(500)
        res.send(result)
        // console.log(result)
    });
})

module.exports = {app, db}
if (require.main === module) app.listen(Number(process.env.API_PORT || 3001), '127.0.0.1', () => {
    console.log('running on port', process.env.API_PORT || 3001)
});
