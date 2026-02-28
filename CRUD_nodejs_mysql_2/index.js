var express=require('express')
var bodyparser=require('body-parser')
var app=express()
const conn=require('./connection')
// app.use(express.json())
// app.use(express.urlencoded({extended:true}))
app.use(bodyparser.json())
app.use(bodyparser.urlencoded({extended:false}))




app.get('/article' , (req , res)=>{
    const sql = "SELECT * FROM article"
    conn.query(sql, (err, results) => {
      if (err) {
        console.error("Error reading records:", err)
        return
      }
      res.send(results)
       
    })

})
app.get('/salarie' , (req , res)=>{
    const sql = "SELECT * FROM salarie"
    conn.query(sql, (err, results) => {
      if (err) {
        console.error("Error reading records:", err)
        return
      }
   res.send(results)
    })

})
app.get('/infirmier' , (req , res)=>{
    const sql = "SELECT * FROM infirmier"
    conn.query(sql, (err, results) => {
      if (err) {
        console.error("Error reading records:", err)
        return
      }
   res.send(results)
    })

})
app.post('/addarticle' , (req , res)=>{
    // const {libelle,qte,prix,solde}=req.body
    var libelle=req.body.libelle
    var qte=req.body.qte
    var prix=req.body.prix
    var solde=req.body.solde
    const sql = "INSERT INTO article (libelle,qte,prix,solde) VALUES (?,?,?,?)"
    conn.query(sql, [libelle,qte,prix,solde], (err, result) => {
      if (err) {
        console.error("Error creating record:", err)
        return
      }
      console.log(`New record added with ID: ${result.insertId}`)
    })
//    res.send('hello from simple server :)')

})
app.listen(5000,()=>{
    console.log('Server listening at http://localhost:5000')
})
