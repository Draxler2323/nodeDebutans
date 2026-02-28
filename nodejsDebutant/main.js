// const {add,message}=require('./operations')
// let n1=70
// let n2=60
// let nom="Nathan"
// console.log(add(n1,n2))
// console.log(message(nom))
var express=require('express')
var bodyparser=require('body-parser')
const {Agent}=require('./operations')
const port=8082
var app=express() 
app.use(bodyparser.urlencoded({extended: false}))

app.get('/Ag1' , (req , res)=>{
    const ag=new Agent('xx',400,300)
ag.setNom='azed'
ag.setSalaire=10000
ag.setPrime=2000

   res.send(`Son nom:${ag.getNom},Son salaire:${ag.getSalaire},Son prime:${ag.getPrime},Total salaire:${ag.getTotal}`)

})
app.post('/AddAg1' , (req , res)=>{
    const ag=new Agent('xx',400,300)
    ag.setNom=req.body.nom
    ag.setSalaire=req.body.salaire
    ag.setPrime=req.body.prime

   res.send(`Son nom:${ag.getNom},Son salaire:${ag.getSalaire},Son prime:${ag.getPrime},Total salaire:${ag.getTotal}`)

})
app.listen(port,()=>console.log('server is running...'))