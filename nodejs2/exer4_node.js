var http=require('http')
 
let equipe={
    titre:'Real madrid',
    nom1:'Dean : 24',
    nom2:'Arda : 15',
    nom3:'Carreras : 18',
    nom4:'Asencio : 35',
    nom5:'Gonzalo : 30'
}



http.createServer((req,res)=>{
    let titre=equipe.titre
    let nom1=equipe.nom1
    let nom2=equipe.nom2
    let nom3=equipe.nom3
    let nom4=equipe.nom4
    let nom5=equipe.nom5
res.end("<html>\
<head></head>\
    <body>\
    <h1>"+titre+"</h1>\
    <h3>"+nom1+"</h3>\
    <h3>"+nom2+"</h3>\
    <h3>"+nom3+"</h3>\
    <h3>"+nom4+"</h3>\
    <h3>"+nom5+"</h3>\
    </body>\
</html>")    
}).listen(3000)