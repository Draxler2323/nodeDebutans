var  express=require('express')
var  bodyparser=require('body-parser')
// var con=require('./database/connection')

var app=express()
app.use(bodyparser.json())
app.use(bodyparser.urlencoded({extended:false}))
const port=4000
const  routePatient= require('./routes/routepatient')
const routeArticle= require('./routes/routearticle')

app.get('/' , (req , res)=>{ 
        res.send('AZED SERVER') 
})

app.use('/patient',routePatient)
app.use('/article',routeArticle)
 
app.listen(port,()=>{
    console.log(`Server is listeneing at http://localhost:${port}`)
})