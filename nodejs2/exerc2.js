class Agents{
    constructor(nom,salaire,prime){
        this.nom=nom;
        this.salaire=salaire;
        this.prime=prime;
        this.avance=100000
    }
    get getNom(){
        return this.nom
    }
    set setNom(nm){
        this.nom=nm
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
    get getAvance(){
        return this.avance
    }
    totsal(){
        return parseInt(parseInt(this.salaire)+parseInt(this.prime))
    }
    
}

let compt=()=>{
    let ag=new Agents('xx',00,00)
    let n=ag.setNom='azed'
    let sa=ag.setSalaire=1000000
    let pr=ag.setPrime=500000
    let tot=ag.totsal()
    let net=parseInt(parseInt(tot)-parseInt(ag.avance))
    console.log(`Nom de l'agent:${ag.getNom}`)
    console.log(`Salaire de l'agent:${ag.getSalaire}`)
    console.log(`Prime de l'agent:${ag.getPrime}`)
    console.log(`Total sal:${ag.totsal()}`)
    console.log(`Avance de:${ag.getAvance}`)
    console.log(`Rest sal:${net}`)
}
compt()