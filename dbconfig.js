const mysql = require('mysql2')
let db = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:'animalrescue'
})
db.connect((err)=>
{
    if(err)console.log(err)
        else console.log("Connected")
})
module.exports = db