class Agent{
   constractor(nom,salaire,prime){
      this.nom=nom;
      this.salaire=salaire;
      this.prime=prime;
   }
   get getTotal(){
      return parseInt(parseInt(this.salaire)+parseInt(this.prime))
   }
   get getNom(){
      return this.nom
   }
   set setNom(n){
      this.nom=n
   }
   get getSalaire(){
      return this.salaire
   }
   set setSalaire(sal){
      this.salaire=sal
   }
   get getPrime(){
      return this.prime
   }
   set setPrime(pri){
      this.prime=pri
   }
 }

 module.exports={Agent}
 