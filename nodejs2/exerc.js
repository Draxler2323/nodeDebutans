var http=require('http')
let reservation={
    nom:'salumu',
    motif:'mariage',
    montant:500000,
    nombj:1,
    bonnus:5,
}



http.createServer((req,res)=>{
    let nom=reservation.nom
    let motif=reservation.motif
    let montant=reservation.montant
    let nombj=reservation.nombj
    let bonnus=reservation.bonnus
    let tot=0
    
    if (nombj==1) {
        tot=parseInt(parseInt(nombj)*parseInt(montant))
        
    }
    else if (nombj>1) {
        tot=parseInt(nombj*montant)-parseInt(nombj*montant)*bonnus/100
    }



res.end("<html>\
<head></head>\
    <body>\
    Nom:<h3>"+nom+"</h3>\
    Motif:<h3>"+motif+"</h3>\
    Montant:<h3>"+montant+"</h3>\
    Jours:<h3>"+nombj+"</h3>\
    Reduction:<h3>"+bonnus+"</h3>\
    Total:<h3>"+tot+"</h3>\
    </body>\
</html>")
}).listen(8080)