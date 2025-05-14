const express = require("express")
const app = express()
const cors = require("cors")
const mysql = require("mysql")

app.use(cors())
const db = mysql.createConnection({
    user : "root",
    host : "127.0.0.1",
    port : 3306,
    password : "",
    database : "noname"
})
app.get("/", (req, res) => {
    res.send("Fut a szeró")
}
)
app.get("/szobak", (req, res) => {
    const sql = "SELECT * FROM `szobak`";
    db.query(sql, (err, result) => {
        if (err) return res.json(err);
        return res.json(result)
    })
})  
app.get("/szobak", (req, res) => {
    const sql = "SELECT* FROM `szobak`";
    db.query(sql, (err, result) => {
        if (err) return res.json(err);
        return res.json(result)
    })
})  
app.listen(3001)





