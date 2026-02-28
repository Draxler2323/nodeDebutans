var express=require('express')
var bodyparser=require('body-parser')
 
var veterinaire=require('./veterinaireModule')
const port=8081
var app=express() 
app.use(bodyparser.urlencoded({extended: false}))

class Animal{
    constructor(id,nom,race,propriete){
        this.id=id;
        this.nom=nom;
        this.race=race;
        this.propriete=propriete;
    }
    get getId(){
        return this.id
    }
    set setId(i){
        this.id=i
    }
    get getNom(){
        return this.nom
    }
    set setNom(n){
        this.nom=n
    }
    get getRace(){
        return this.race
    }
    set setRace(r){
        this.race=r
    }
    get getPropriete(){
        return this.propriete
    }
    set setPropriete(p){
        this.propriete=p
    }
}

 

app.get('/liste' ,(req , res)=>{
     // get all vaterinaire
     veterinaire.getAll((err,veterinaire)=>{
         res.send(veterinaire)
     })
     

})
app.post('/Addani' , (req , res)=>{
    const ani=new Animal(22,'zebre','vpn')
    ani.setId=req.body.id
    ani.setNom=req.body.nom
    ani.setRace=req.body.race
    ani.setPropriete=req.body.propriete

   res.send(`Id ani:${ani.getId}, Nom:${ani.getNom}, Race:${ani.getRace}, Propri:${ani.getPropriete}`)

})


app.listen(port,()=>{
    console.log(`server  listening on port http://localhost:${port}`)
})
