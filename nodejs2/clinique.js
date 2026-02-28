var express=require('express')
var bodyparser=require('body-parser')
const mysql=require('mysql2')

const port=2000
var app=express() 
app.use(bodyparser.urlencoded({extended: false}))

// Create a connection to the database
const con = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'clinique'
  });
// Connect to the database
con.connect((err) => {
    if (err) throw err;
    console.log('Connected to MySQL Database!');
    
    // // Example query
    // con.query('SELECT * FROM salarie', (err, results, fields) => {
    //   if (err) throw err;
    //   console.log(results);
    // });
  
    // Close the connection
    con.end();
  });
/**
 * class Patient
 */
class Patient{
    constructor(id,nom,prenom,dn,adresse){
        this.id=id;
        this.nom=nom;
        this.prenom=prenom;
        this.dn=dn;
        this.adresse=adresse;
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
    get getDn(){
        return this.dn
    }
    set setDn(d){
        this.dn=d
    }
    get getAdresse(){
        return this.adresse
    }
    set setAdresse(a){
        this.adresse=a
    }

}
/**
 * class docteur
 */
class Docteur{
    constructor(id,nom,prenom,sexe,adresse,fonction){
        this.id=id;
        this.nom=nom;
        this.prenom=prenom;
        this.sexe=sexe;
        this.adresse=adresse;
        this.fonction=fonction;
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
    set setSexe(s){
        this.sexe=s
    }
    get getAdresse(){
        return this.adresse
    }
    set setAdresse(a){
        this.adresse=a
    }
    get getFonction(){
        return this.fonction
    }
    set setFonction(f){
        this.fonction=f
    }

}
app.post('/docadd' , (req , res)=>{
    const doc=new Docteur(12,'xx','yy','m','buja','dr')
    doc.setId=req.body.id
    doc.setNom=req.body.nom
    doc.setPrenom=req.body.prenom
    doc.setSexe=req.body.sexe
    doc.setAdresse=req.body.adresse
    doc.setFonction=req.body.fonction
   res.send(`Id:${doc.getId}, Nom:${doc.getNom}, Prrenom:${doc.getPrenom}, Sexe${doc.getSexe} Adresse:${doc.getAdresse}, Fonction:${doc.getFonction}`)

})

app.get('/article' , (req , res)=>{ 
    // Example query
    con.query('SELECT * FROM article', (err, results) => {
      if (err){
          res.status(500).send('Erreur serveur');
      } else{
          res.json(results);
      }
      
    });
//     const pat=new Patient(122,'x','y','cv',23)
//     pat.setId=234455
//     pat.setNom='salumu'
//     pat.setPrenom='bin salumu'
//     pat.setAdresse='kindu'
//     pat.setDn=23_07_2014
//    res.send(`Id:${pat.getId}, Nom:${pat.getNom}, Prenom:${pat.getPrenom}, Adress:${pat.getAdresse}, Datnais:${pat.getDn}`) 
}); 
app.post('/add' , (req , res)=>{
    const pat=new Patient(12,'xx','yy',24,'buja')
    pat.setId=req.body.id
    pat.setNom=req.body.nom
    pat.setPrenom=req.body.prenom
    pat.setAdresse=req.body.adresse
    pat.setDn=req.body.dn
   res.send(`Id:${pat.getId}, Nom:${pat.getNom}, Prrenom:${pat.getPrenom}, Adresse:${pat.getAdresse}, Datnaiss:${pat.getDn}`)

})
app.listen(port,()=>{
    console.log(`server  listening on port http://localhost:${port}`);
});
