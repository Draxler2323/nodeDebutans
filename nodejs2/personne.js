var express=require('express')
var bodyparser=require('body-parser')
const port=4000
var app=express() 
app.use(bodyparser.urlencoded({extended: false}))
/**
 * classe Personne
 */
class Personne{
    constructor(id,nom,prenom,sexe,age){
        this.id=id;
        this.nom=nom;
        this.prenom=prenom;
        this.sexe=sexe;
        this.age=age;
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
    set setNom(nm){
        this.nom=nm
    }
    get getPrenom(){
        return this.prenom
    }
    set setPrenom(pnm){
        this.prenom=pnm
    }
    get getSexe(){
        return this.sexe
    }
    set setSexe(sx){
        this.sexe=sx
    }
    get getAge(){
        return this.age
    }
    set setAge(ag){
        this.age=ag
    }

}

app.get('/' , (req , res)=>{ 
   res.send('hello from simple server :)') 
}) 
app.post('/add' , (req , res)=>{
    const per=new Personne(12,'xx','yy',24,'m')
    per.setId=req.body.id
    per.setNom=req.body.nom
    per.setPrenom=req.body.prenom
    per.setAge=req.body.age
    per.setSexe=req.body.sexe
   res.send(`Id:${per.getId}, Nom:${per.getNom}, Prrenom:${per.getPrenom}, Age:${per.getAge}, Sexe:${per.getAge}`)

})
app.listen(port)








