var http=require('http')
let person={
    nom:"Nathan"
}



http.createServer((req,res)=>{
    res.end('bonjour '+person.nom)
}).listen(8080)