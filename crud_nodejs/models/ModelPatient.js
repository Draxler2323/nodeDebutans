const db=require('../database/connection')
//get / getall
exports.getPatient=(callback)=>{
    let sql="SELECT * FROM patient"
    db.query(sql,callback) 
}
//post
exports.createPatient=(newPatient,callback)=>{
    let sql="INSERT INTO patient SET ?"
    db.query(sql,newPatient,callback)
}
//put
exports.updatePatient=(id,updatePatient,callback)=>{
    let sql="UPDATE  patient SET ? WHERE id=?"
    db.query(sql,[updatePatient,id],callback)
}
//delete
exports.deletePatient=(id,callback)=>{
    let sql="DELETE FROM  patient   WHERE id=?"
    db.query(sql,[id],callback)
}
//GET patient BY=chercher par id,nom 
exports.getPatientById=(id,callback)=>{
    let sql="SELECT * FROM  patient   WHERE id=?"
    db.query(sql,[id],callback)
}