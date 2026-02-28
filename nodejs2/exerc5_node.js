var http=require('http')

let agent={
    nom:'draxler',
    prenom:'azed',
    salaire:100000,
    prime:300000,
    totsal(){
        return parseInt(parseInt(salaire)+parseInt(prime))
    }
    
}
http.createServer((req,res)=>{
    let nom=agent.nom
    let prenom=agent.prenom
    let salaire=agent.salaire
    let prime=agent.prime
    let total=agent.totsal()
    res.end('Nom agent :'+agent.nom)
    
}).listen(5000)