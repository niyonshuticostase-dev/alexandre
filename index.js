import express from 'express'
import mysql from 'mysql2';
const app =express();
app.use(express.json());
const port =3000;
const db =mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"rwandatvet"
});
db.connect((err)=>{
    if(err){
        throw err;
    }
    console.log('database connected successfull');
});
//creat insert
app.post('/stdents',(req,res)=>{
    const{name,email,trade}=req.body;

    const sql='INSERT INTO students (name, email, trade) VALUES(?, ?, ?)';
   
    db.query(sql,name,email,trade),(err, result)=>{
        if(err)

        })


app.listen(port,()=>{
    console.log(`Server  running on http:/localhost:${port}`)
});