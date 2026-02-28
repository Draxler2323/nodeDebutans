const db=require('../database/connection')
//get 
exports.getArticle=(callback)=>{
    let sql="SELECT * FROM article"
    db.query(sql,callback)
}
//post
exports.createArticle=(newArticle,callback)=>{
    let sql="INSERT INTO article SET ?"
    db.query(sql,newArticle,callback)
}
//put
exports.updateArticle=(id,updateArticle,callback)=>{
    let sql="UPDATE article SET ? WHERE id=?"
    db.query(sql,[updateArticle,id],callback)

}
//delete
exports.deleteArticle=(id,callback)=>{
    let sql="DELETE FROM article WHERE id=?"
    db.query(sql,[id],callback)
}
//get BY
exports.getArticleById=(id,callback)=>{
    let sql="SELECT * FROM article WHERE id=?"
    db.query(sql,[id],callback)
}