var conn=require('./connection')

let veterinaire=function(veterinaire){
    this.id=veterinaire.id;
    this.nom=veterinaire.nom;
    this.prenom=veterinaire.prenom;
    this.tel=veterinaire.tel;
    this.adresse=veterinaire.adresse;
};
 
veterinaire.getAll=(result)=>{
 
        conn.query('SELECT * FROM veterinaire',(err,rows)=>{
            if (err){
                console.log('Erreur:',err)
                result(null,err)
            }
            else{
                console.log('Liste:',rows)
                result(null,rows)
            }
               

        });
 
};

module.exports=veterinaire