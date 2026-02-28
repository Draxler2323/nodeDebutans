var http=require('http')
var express=require('express')
var bodyparser=require('body-parser')
const port=9000
var app=express()
app.use(bodyparser.urlencoded({extended:false})) 
    app.get('/home' , (req , res)=>{ 
        let agent={
            nom:'draxler',
            prenom:'azed',
            salaire:100000,
            prime:300000,
            totsal(){
                return parseInt(parseInt(salaire)+parseInt(prime))
            }
            
        }
        let nom=agent.nom
        let prenom=agent.prenom
        let salaire=agent.salaire
        let prime=agent.prime
        let total=agent.totsal()
    res.send("<html>\
    <head></head>\
        <body>\
        Nom:<h3>"+nom+"</h3>\
        Prenom:<h3>"+prenom+"</h3>\
        Salaire:<h3>"+salaire+"</h3>\
        Prime:<h3>"+prime+"</h3>\
        Total:<h3>"+total+"</h3>\
        </body>\
    </html>") 
    })
    app.post('/save' , (req , res)=>{
    
        var nom=req.body.nom
        var prenom=req.body.prenom
        var nationalite=req.body.nationalite
        var club=req.body.club
       res.send("<html>\
       <head></head>\
           <body>\
           Nom:<h3>"+nom+"</h3>\
           Prenom:<h3>"+prenom+"</h3>\
           Nationalite:<h3>"+nationalite+"</h3>\
           Club:<h3>"+club+"</h3>\
           </body>\
       </html>")
    
    })
    
app.listen(port)