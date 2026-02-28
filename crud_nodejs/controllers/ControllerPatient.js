const modelPatient=require('../models/ModelPatient')

exports.getPatient=(req,res)=>{
    modelPatient.getPatient((err,results)=>{
        if(err){
            console.error("erreur:",err)
            return
        }  
        res.json(results)
    })
}

exports.createPatient=(req,res)=>{
    let newData={ 
        nom:req.body.nom,
        prenom:req.body.prenom,
        date_naiss:req.body.dns, 
        adresse:req.body.adresse
    }
    modelPatient.createPatient(newData,(err,result)=>{ 
        if(err) throw err
        res.json({message:"Enregistrement avec succes"})
    }) 
}
//GET patient BY=chercher par id,nom 
exports.getPatientById=(req,res)=>{
    let id=req.params.id
    modelPatient.getPatientById(id,(err,results)=>{
        if(err){
            console.error("erreur:",err)
            return
        }  
        res.json(results)
    }) 
}
exports.edit=(req,res)=>{
    let updateData={ 
        nom:req.body.nom,
        prenom:req.body.prenom,
        date_naiss:req.body.dns, 
        adresse:req.body.adresse
    }
    let id=req.params.id 
    modelPatient.updatePatient(id,updateData,(err,results)=>{ 
        if(err) throw err
        res.json({message:"Modification avec succes"}) 
    })

}

exports.deletePatient=(req,res)=>{
    let id=req.params.id
    modelPatient.deletePatient(id,(err,results)=>{
        if(err){
            console.error("erreur:",err)
            return
        }  
        res.json(results)
    }) 
}