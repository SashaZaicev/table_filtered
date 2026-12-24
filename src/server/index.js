const express = require('express')
const app = express()
const {rateLimit} = require('express-rate-limit')
const cors = require('cors')
const mysql = require('mysql')

const db = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD,
    database: "filteredtable",
});

app.use(cors())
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
if (require.main === module) app.listen(3001, () => {
    console.log('running on port 3001')
});
