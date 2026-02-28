var express=require('express')
var bodyparser=require('body-parser')
const port=7000
var app=express()
app.use(bodyparser.urlencoded({extended: false}))
/**
 * class enseignat
 */
class Enseignant{
    constructor(nom,prenom,sexe,tel,diplome,salaire,fonction,matricule){
        this.nom=nom;
        this.prenom=prenom;
        this.sexe=sexe;
        this.tel=tel;
        this.diplome=diplome;
        this.salaire=salaire;
        this.fonction=fonction;
        this.matricule=matricule;

    }
    get getNom(){
        return this.nom
    }
    set setNom(n){
        this.nom=n
    }
    get getPrenom(){
        return this.prenom
    }
    set setPrenom(pn){
        this.prenom=pn
    }
    get getSexe(){
        return this.sexe
    }
    set setSexe(s){
        this.sexe=s
    }
    get getTel(){
        return this.tel
    }
    set setTel(t){
        this.tel=t
    }
    get getDiplome(){
        return this.diplome
    }
    set setDiplome(d){
        this.diplome=d
    }
    get getSalaire(){
        return this.salaire
    }
    set setSalaire(sl){
        this.salaire=sl
    }
    get getFoction(){
        return this.fonction
    }
    set setFonction(f){
        this.fonction=f
    }
    get getMatricule(){
        return this.matricule
    }
    set setMatricule(m){
        this.matricule=m
    }
}
app.get('/enseignant' , (req , res)=>{
    const ens=new Enseignant('xx','yy')
    ens.setNom='juli'
    ens.setPrenom='carre'
    ens.setSexe='M'
    ens.setTel=9977665
    ens.setDiplome='licence'
    ens.setSalaire=800000
    ens.setFonction='enseignant'
    ens.setMatricule=12223
   res.send("<html>\
   <head></head>\
       <body>\
       Nom:<h3>"+ens.getNom+"</h3>\
       Prenom:<h3>"+ens.getPrenom+"</h3>\
       Sexe:<h3>"+ens.getSexe+"</h3>\
       Tel:<h3>"+ens.getTel+"</h3>\
       Diplome:<h3>"+ens.getDiplome+"</h3>\
       Salaire:<h3>"+ens.getSalaire+"</h3>\
       Fonction:<h3>"+ens.getFoction+"</h3>\
       Matr:<h3>"+ens.getMatricule+"</h3>\
       </body>\
   </html>")

})

app.post('/ensAdd' , (req , res)=>{
    const ens=new Enseignant('xx','yy')
    ens.setNom=req.body.nom
    ens.setPrenom=req.body.prenom
    ens.setSexe=req.body.sexe
    ens.setTel=req.body.tel
    ens.setDiplome=req.body.diplome
    ens.setSalaire=req.body.salaire
    ens.setFonction=req.body.fonction
    ens.setMatricule=req.body.matricule

   res.send("<html>\
   <head></head>\
       <body>\
       Nom:<h3>"+ens.getNom+"</h3>\
       Prenom:<h3>"+ens.getPrenom+"</h3>\
       Sexe:<h3>"+ens.getSexe+"</h3>\
       Tel:<h3>"+ens.getTel+"</h3>\
       Diplome:<h3>"+ens.getDiplome+"</h3>\
       Salaire:<h3>"+ens.getSalaire+"</h3>\
       Fonction:<h3>"+ens.getFoction+"</h3>\
       Matr:<h3>"+ens.getMatricule+"</h3>\
       </body>\
   </html>")

})


app.listen(port)