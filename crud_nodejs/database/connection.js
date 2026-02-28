var mysql=require('mysql')
var con=mysql.createConnection({
    host    :'localhost',
    user    :'root',
    password:"",
    database:'clinique'
})
con.connect((err)=>{
    if(err) throw err
    console.log('connection successfully')

})

module.exports=con;