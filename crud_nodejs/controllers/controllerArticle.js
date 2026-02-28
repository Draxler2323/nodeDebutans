const modelArticle=require('../models/ModelArticle')
exports.getArticle=(req,res)=>{
    modelArticle.getArticle((err,result)=>{
        if (err) {
            console.error("erreur",err)
            return
        }
        res.json(result)
    })
        
}

exports.createArticle=(req,res)=>{
    let newData={
        libelle:req.body.libelle,
        qte:req.body.qte,
        prix:req.body.prix,
        solde:req.body.solde
    }
    modelArticle.createArticle(newData,(err,result)=>{
        if (err) throw err 
        res.json({message:"Enregistrement avec succes"})
    })
}
exports.updateArticle=(req,res)=>{
    let updatedata={
        libelle:req.body.libelle,
        qte:req.body.qte,
        prix:req.body.prix,
        solde:req.body.solde
    }
     
    let id=req.params.id
    modelArticle.updateArticle(id,updatedata,(err,result)=>{
        if (err) throw err
        res.json({message:"modification avec succes"})
    })
}
exports.deleteArticle=(req,res)=>{
    let id=req.params.id
    modelArticle.deleteArticle(id,(err,result)=>{
        if (err) {
            console.error("erreur",err)
            return
        }
        res.json(result)
    })
}
