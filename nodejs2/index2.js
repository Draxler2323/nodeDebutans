
let personne={

    nom:"Nathan",
    age:12,
    montant:9000

}

class Salarie{

    constructor(salbase){
        this.salbase=salbase;
    }
    get getSalbase(){
        return this.salbase;
    }
    set setSalbase(sal){
        this.salbase=sal
    }
}
let App=()=>{

    let nom=personne.nom
    let age=personne.age
    let montant=personne.montant
    let sal2=new Salarie(400)
    let salb=sal2.setSalbase=800
    console.log(`salaire de base:${sal2.getSalbase}`)

    console.log(`Nom:${nom}`)
    console.log(`Age:${age}`)
    if(montant>8000){
        const red=parseInt(montant)*5/100

        console.log(`Reduction de 5%:${red}`)
        const net=parseInt(montant)-parseInt(red)
        console.log(`Net:${net}`)
        
    }
    else{
        const red=parseInt(montant)*3/100

        console.log(`Reduction de 3%:${red}`)
        const net=parseInt(montant)-parseInt(red)
        console.log(`Net:${net}`)  
    }
}

App()