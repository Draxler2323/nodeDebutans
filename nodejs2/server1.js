var http=require('http')
var express=require('express')
var bodyparser=require('body-parser')
const { parse } = require('path')
const port=8000
var server=express()
class Article{
   constructor(libele,qte,prix){
      this.libele=libele;
      this.qte=qte;
      this.prix=prix;
      this.reduction=3;
      this.red=parseInt(this.getTotal*this.reduction)/100
   }
   
   get getLibele(){
      return this.libele
   }
   set setLibele(lib){
      this.libele=lib
   }
   get getQte(){
      return this.qte
   }
   set setQte(qt){
      this.qte=qt
   }
   get getPrix(){
      return this.prix
   }
   set setPrix(pr){
      this.prix=pr
   }
   get getTotal(){
      return parseInt(parseInt(this.qte)*parseInt(this.prix))
   }
   get getReduction(){
      return this.reduction
   }

}
class Banque{
   constructor(num_compte,nom_client,depot,retrait){
      this.num_compte=num_compte;
      this.nom_client=nom_client;
      this.depot=depot;
      this.solde=500000;
      this.retrait=retrait;
   }
   get getNum_compte(){
      return this.num_compte
   }
   set setNum_compte(nc){
      this.num_compte=nc
   }
   get getNom_client(){
      return this.nom_client
   }
   set setNom_client(nmc){
      this.nom_client=nmc
   }
   get getDepot(){
      return this.depot
   }
   set setDepot(dp){
      this.depot=dp
   }
   get getRetrait(){
      return this.retrait
   }
   set setRetrait(rt){
      this.retrait=rt
   }
    
   sold(){
      return parseInt(parseInt(this.depot)+parseInt(this.solde))
   }
   soldrest(){
      return parseInt(parseInt(this.solde)-parseInt(this.retrait))
   }
   
}

server.use(bodyparser.urlencoded({extended: false}))
server.get('/article' , (req , res)=>{
   const mse=new Article('xxx',500,200)
   let net=0
   mse.setLibele='sac a dos'
   mse.setQte=1500
   mse.setPrix=15000
   if (mse.qte>2500) {
      net=mse.getTotal-mse.red
      
   }
   else{
      net=mse.getTotal
      
   }
    

   res.send(`Libelle:${mse.getLibele}, Qte:${mse.getQte}, Prix:${mse.getPrix}, reduction:${mse.red}, Net${net}`)

})
server.post('/valide' , (req , res)=>{
   const mse=new Article('xxx',500,200)
   mse.setLibele=req.body.libelle
   mse.setQte=req.body.qte
   mse.setPrix=req.body.prix
   res.send(`Libelle:${mse.getLibele}, Qte:${mse.getQte}, Prix:${mse.getPrix}, Total:${mse.getTotal}`)

})
server.get('/depot' , (req , res)=>{
   const ban=new Banque(556677,'draxler',13000000)
   ban.setNum_compte=122318
   ban.setNom_client='julian'
   ban.setDepot=3000000
   
   res.send(`Num compt:${ban.getNum_compte}, Nom cl:${ban.getNom_client}, Depot:${ban.getDepot}, Solde:${ban.sold()}`)

})
server.get('/retrait' , (req , res)=>{
   const ban=new Banque(556677,'draxler',130000)
   ban.setNum_compte=122318
   ban.setNom_client='julian'
   ban.setRetrait=200000
   res.send(`Num compt:${ban.getNum_compte}, Nom cl:${ban.getNom_client}, Retrait:${ban.getRetrait}, Solde:${ban.soldrest()}`)

})
server.listen(port)